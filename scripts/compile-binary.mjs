#!/usr/bin/env node
// 二进制规则集合编译：把已构建的 SingBox JSON 规则集编译为 sing-box .srs 与 mihomo .mrs。
// 纯新增产物，写入 binary/ 目录；文本版规则仍是权威版本，本脚本失败不影响文本版。
// 覆盖口径（如实记录，不静默出残缺集）：
//   .srs：纯域名/IP 集直接编译原 JSON；含 process_name 的混合集拆为 -domain / -ip 两份
//         （process_name 在 .srs 中无对应字段，拆分时舍弃并计数）；空集跳过。
//   .mrs：domain 行为只接受 DOMAIN（裸行）与 DOMAIN-SUFFIX（+. 前缀）；含 DOMAIN-KEYWORD /
//         DOMAIN-REGEX 的规则不生成 domain .mrs（避免残缺集冒充全集）；ipcidr 行为用裸 CIDR。
// 依赖环境变量 SING_BOX / MIHOMO 指向两个官方二进制（CI 中下载固定版本后注入）。
import { readFile, writeFile, mkdir, rm, mkdtemp } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { tmpdir } from "node:os";

const run = promisify(execFile);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SING_BOX = process.env.SING_BOX || "sing-box";
const MIHOMO = process.env.MIHOMO || "mihomo";
const DOMAIN_KEYS = ["domain", "domain_suffix", "domain_keyword", "domain_regex"];

async function main() {
  // 注意：mihomo 没有 version 子命令（传 version 会直接启动核心并挂起），查版本用 -v；sing-box 用 version
  for (const [bin, env, arg] of [[SING_BOX, "SING_BOX", "version"], [MIHOMO, "MIHOMO", "-v"]]) {
    try { await run(bin, [arg], { timeout: 15000 }); } catch { console.error(`compile-binary: 找不到二进制 ${bin}（环境变量 ${env}）`); process.exit(1); }
  }
  const index = JSON.parse(await readFile(join(ROOT, "index", "SingBox.json"), "utf-8"));
  const tmp = await mkdtemp(join(tmpdir(), "mcpc-bin-"));
  // 先编译到临时目录，全部完成后再整体换入 binary/：中途失败不留下残缺产物，
  // CI 里这一步挂掉时仓库里保留的仍是上一版完整二进制集。
  const stage = await mkdtemp(join(ROOT, ".binary-stage-"));
  const outSing = join(stage, "SingBox");
  const outMihomo = join(stage, "Mihomo");
  await mkdir(outSing, { recursive: true });
  await mkdir(outMihomo, { recursive: true });
  let srs = 0, mrs = 0, skippedMrsDomain = 0, droppedProcess = 0, empty = 0, failed = 0;

  const compileSrs = async (srcObj, dst) => {
    const src = join(tmp, `srs-${Math.random().toString(36).slice(2)}.json`);
    await writeFile(src, JSON.stringify(srcObj));
    await run(SING_BOX, ["rule-set", "compile", src, "-o", dst], { timeout: 180000 });
    srs++;
  };
  const compileMrs = async (behavior, lines, dst) => {
    const src = join(tmp, `mrs-${Math.random().toString(36).slice(2)}.txt`);
    await writeFile(src, lines.join("\n") + "\n");
    await run(MIHOMO, ["convert-ruleset", behavior, "text", src, dst], { timeout: 180000 });
    mrs++;
  };

  // 并发编译：两个官方二进制都是单文件单调用，串行太慢；并发默认 6（COMPILE_JOBS 可调）
  const queue = [...index.rules];
  const workerCount = Math.max(1, Math.min(Number(process.env.COMPILE_JOBS || 6), queue.length));
  const workers = Array.from({ length: workerCount }, async () => {
    while (queue.length) {
      const entry = queue.shift();
      const name = entry.name;
    try {
      const srcJson = JSON.parse(await readFile(join(ROOT, "rules", "SingBox", `${name}.json`), "utf-8"));
      const rule = {};
      for (const r of srcJson.rules || []) for (const [k, v] of Object.entries(r)) rule[k] = [...(rule[k] || []), ...v];
      const keys = Object.keys(rule).filter((k) => rule[k]?.length);
      if (!keys.length) { empty++; continue; }
      const hasDomain = keys.some((k) => DOMAIN_KEYS.includes(k));
      const hasIp = keys.includes("ip_cidr");
      const hasProcess = keys.includes("process_name");
      // ---- .srs ----
      if (!hasProcess) {
        await compileSrs(srcJson, join(outSing, `${name}.srs`));
      } else {
        droppedProcess++;
        const dom = {}; for (const k of DOMAIN_KEYS) if (rule[k]) dom[k] = rule[k];
        if (Object.keys(dom).length) await compileSrs({ version: srcJson.version ?? 5, rules: [dom] }, join(outSing, `${name}-domain.srs`));
        if (hasIp) await compileSrs({ version: srcJson.version ?? 5, rules: [{ ip_cidr: rule.ip_cidr }] }, join(outSing, `${name}-ip.srs`));
      }
      // ---- .mrs ----
      if (hasDomain) {
        if (rule.domain_keyword?.length || rule.domain_regex?.length) skippedMrsDomain++;
        else {
          const lines = [...(rule.domain || []), ...(rule.domain_suffix || []).map((v) => `+.${v}`)];
          if (lines.length) await compileMrs("domain", lines, join(outMihomo, `${name}.mrs`));
        }
      }
      if (hasIp) await compileMrs("ipcidr", rule.ip_cidr, join(outMihomo, `${name}-ip.mrs`));
      } catch (e) {
        failed++;
        console.error(`compile-binary: ${name} 失败: ${e.message?.slice(0, 200)}`);
      }
    }
  });
  await Promise.all(workers);

  const readme = [
    "# 二进制规则集（.srs / .mrs）", "",
    "由 CI 在每次构建后从 `rules/SingBox/*.json` 编译生成（sing-box v1.14.7 / mihomo v1.19.34），与文本版同源。文本版仍是权威版本；二进制版适合在大规则集上降低解析开销。", "",
    `- SingBox .srs：${srs} 个。纯集与原规则同名；含 process_name 的混合集拆为 \`<规则>-domain.srs\` / \`<规则>-ip.srs\`（process_name 在 .srs 中无对应字段，拆分时舍弃，共 ${droppedProcess} 条）。`,
    `- Mihomo .mrs：${mrs} 个。域名集为 \`<规则>.mrs\`，IP 集为 \`<规则>-ip.mrs\`。含 DOMAIN-KEYWORD / DOMAIN-REGEX 的规则不生成域名 .mrs（mihomo 二进制格式无法表达这两种类型，出残缺集会误导使用者），共 ${skippedMrsDomain} 条跳过。`,
    `- 空集跳过 ${empty} 条；编译失败 ${failed} 条（见 CI 日志）。`,
    "",
  ].join("\n");
  await writeFile(join(stage, "README.md"), readme);
  await rm(join(ROOT, "binary"), { recursive: true, force: true });
  const { rename } = await import("node:fs/promises");
  await rename(stage, join(ROOT, "binary"));
  console.log(`compile-binary: .srs ${srs} 个，.mrs ${mrs} 个，跳过 mrs 域名集 ${skippedMrsDomain}，process_name 拆分 ${droppedProcess}，空集 ${empty}，失败 ${failed}`);
  if (srs === 0 && mrs === 0) process.exit(1);
}

await main();
