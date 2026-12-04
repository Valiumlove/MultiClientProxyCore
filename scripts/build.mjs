// build.mjs — MultiClientProxyCore 自建规则流水线（零依赖，Node 20+）
// 不再依赖 magicrule.pages.dev：按 config/providers.json 的种子表，
// 直接抓取各规则的原始上游（v2fly / LM-Firefly / ACL4SSR / Sukka 等 33 个来源），
// 解析 6 种语法为统一规则模型，再按 8 个客户端各自的语法输出。
// 用法：node scripts/build.mjs [--only Surge] [--rules 115,Apple] [--out <dir>]
import { mkdir, writeFile, readFile, access, appendFile, readdir, rm } from "node:fs/promises";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const ONLY_CLIENT = opt("--only");
const ONLY_RULES = opt("--rules") ? opt("--rules").split(",") : null;
const OUT = opt("--out") || ROOT;

const CLIENTS = ["Surge", "Mihomo", "QuantumultX", "Loon", "Shadowrocket", "Stash", "SingBox", "Egern"];
const EXT = { Surge: "list", Loon: "list", Shadowrocket: "list", QuantumultX: "list", Stash: "yaml", Mihomo: "yaml", Egern: "yaml", SingBox: "json" };
const AUTHOR = "MultiClientProxyCore";
const REPO_URL = "https://github.com/Valiumlove/MultiClientProxyCore";
const SITE_URL = "https://lanxu-space.pages.dev";
// 手动触发时可带 force_rewrite：把全部规则文件的文件头一次性换成新署名
// （正文逐字不变，UPDATED 保留内容最后变化的时间）。定时运行不带此开关。
const FORCE_REWRITE = process.env.FORCE_REWRITE === "1";

// 统一模型的类型与基准顺序
const TYPE_ORDER = ["DOMAIN", "DOMAIN-SUFFIX", "DOMAIN-KEYWORD", "DOMAIN-WILDCARD", "DOMAIN-REGEX", "USER-AGENT", "URL-REGEX", "IP-CIDR", "IP-CIDR6", "IP-ASN", "PROCESS-NAME"];
const IP_TYPES = new Set(["IP-CIDR", "IP-CIDR6", "IP-ASN"]);

// ---------- 抓取（带缓存与重试） ----------
const cache = new Map();
function mirrorOf(url) {
  const m = url.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/);
  return m ? `https://cdn.jsdelivr.net/gh/${m[1]}/${m[2]}@${m[3]}/${m[4]}` : null;
}
async function fetchText(url, tries = 3) {
  if (cache.has(url)) return cache.get(url);
  const candidates = [url, mirrorOf(url)].filter(Boolean);
  let last;
  for (let i = 0; i < tries; i++) {
    for (const u of candidates) {
      try {
        const res = await fetch(u, {
          signal: AbortSignal.timeout(45000),
          headers: {
            "User-Agent": "MultiClientProxyCore-build/1.0",
            // GitHub API（如 DLC 目录树）带 token 提高限额；无 token 时行为与之前一致
            ...(u.startsWith("https://api.github.com/") && process.env.GITHUB_TOKEN
              ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
          },
          redirect: "follow",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        cache.set(url, text);
        return text;
      } catch (e) { last = e; }
    }
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  throw last;
}
async function mapPool(items, size, fn) {
  // 真正的工作队列：慢任务不再拖住整批（原实现按批 Promise.all 等待）
  let i = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (i < items.length) await fn(items[i++]);
  }));
}

// ---------- 解析器：各家语法 → [{type, value}] ----------
const MODEL_TYPES = new Set(TYPE_ORDER);
function normDomain(v) { return v.trim().toLowerCase().replace(/\.$/, ""); }
function pushEntry(out, type, value) {
  if (!MODEL_TYPES.has(type) || !value) return;
  if (type.startsWith("DOMAIN") && type !== "DOMAIN-REGEX" && type !== "DOMAIN-KEYWORD") value = normDomain(value);
  if (type === "DOMAIN" || type === "DOMAIN-SUFFIX" || type === "DOMAIN-WILDCARD") value = normDomain(value);
  out.push({ type, value: String(value).trim() });
}

// Surge 系行规则（LM-Firefly / Hackl0us / Loyalsoldier / ACL4SSR .list / Sukka non_ip）
function parseSurgeList(text, out = []) {
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim().replace(/\s+\/\/.*$/, "");
    if (!line || line.startsWith("#") || line.startsWith("//") || line.startsWith(";")) continue;
    const parts = line.split(",");
    const type = (parts[0] || "").trim().toUpperCase();
    if (MODEL_TYPES.has(type) && parts[1] !== undefined) {
      pushEntry(out, type, parts[1]);
    } else if (!line.includes(",") || parts.length === 1) {
      const v = line.replace(/,$/, "");
      if (/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(v)) pushEntry(out, "IP-CIDR", v);
      else if (/^[0-9a-fA-F:]+\/\d+$/.test(v) && v.includes(":")) pushEntry(out, "IP-CIDR6", v);
      else if (v.includes("*")) pushEntry(out, "DOMAIN-WILDCARD", v);
      else if (/^[a-zA-Z0-9.*-]+(\.[a-zA-Z0-9-]+)+$/.test(v)) pushEntry(out, "DOMAIN-SUFFIX", v);
    }
  }
  return out;
}

// Clash YAML（payload 列表）：classical 是逗号行规则；domain 行为是 +.后缀 / 裸域名 / *.通配
function parseClashYaml(text, out = []) {
  for (const raw of text.split(/\r?\n/)) {
    const m = raw.match(/^\s*-\s*(?:'([^']*)'|"([^"]*)"|(\S.*))$/);
    if (!m) continue;
    const item = (m[1] ?? m[2] ?? m[3] ?? "").trim();
    if (!item) continue;
    if (item.includes(",")) { parseSurgeList(item, out); continue; }
    if (item.startsWith("+.")) pushEntry(out, "DOMAIN-SUFFIX", item.slice(2));
    else if (item.includes("*")) pushEntry(out, "DOMAIN-WILDCARD", item);
    else if (/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(item)) pushEntry(out, "IP-CIDR", item);
    else if (/^[0-9a-fA-F:]+\/\d+$/.test(item) && item.includes(":")) pushEntry(out, "IP-CIDR6", item);
    else pushEntry(out, "DOMAIN", item);
  }
  return out;
}

// Quantumult X filter → 模型（剥掉行尾策略）
const QX_MAP = { "HOST": "DOMAIN", "HOST-SUFFIX": "DOMAIN-SUFFIX", "HOST-KEYWORD": "DOMAIN-KEYWORD", "HOST-WILDCARD": "DOMAIN-WILDCARD", "IP-CIDR": "IP-CIDR", "IP6-CIDR": "IP-CIDR6", "USER-AGENT": "USER-AGENT", "IP-ASN": "IP-ASN" };
function parseQX(text, out = []) {
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith(";")) continue;
    const parts = line.split(",");
    const t = QX_MAP[(parts[0] || "").trim().toUpperCase()];
    if (t && parts[1] !== undefined) pushEntry(out, t, parts[1]);
  }
  return out;
}

// Sukka domainset：.foo = 后缀，裸域名 = 精确，含 * = 通配
function parseSukkaDomainset(text, out = []) {
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("+.")) pushEntry(out, "DOMAIN-SUFFIX", line.slice(2));
    else if (line.startsWith(".")) pushEntry(out, "DOMAIN-SUFFIX", line.slice(1));
    else if (line.includes("*")) pushEntry(out, "DOMAIN-WILDCARD", line);
    else pushEntry(out, "DOMAIN", line);
  }
  return out;
}

// AdGuard DNS 语法：||domain^ 为拦截（→后缀），@@ 为例外，/.../ 正则跳过
// mode="block"（默认）只收拦截条目；mode="allow"（*Direct 变体）只收 @@ 例外条目——
// 例外是上游明确不拦截的域名，作为直连/放行列表输出，避免 Direct 变体与拦截版内容完全重复。
function parseAdGuard(text, out = [], mode = "block") {
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("!")) continue;
    const isAllow = line.startsWith("@@");
    if (isAllow !== (mode === "allow")) continue;
    const m = line.replace(/^@@/, "").match(/^\|\|([a-zA-Z0-9.*-]+)\^/);
    if (m) {
      if (/^\d+\.\d+\.\d+\.\d+$/.test(m[1])) pushEntry(out, "IP-CIDR", `${m[1]}/32`);
      else if (m[1].includes("*")) pushEntry(out, "DOMAIN-WILDCARD", m[1]);
      else pushEntry(out, "DOMAIN-SUFFIX", m[1]); // AdGuard 语法中 ||domain^ 覆盖该域名及其子域名，与上方注释一致
    }
  }
  return out;
}

// v2fly DLC：include 递归展开（支持属性选择性包含）；plain/domain:=后缀 full:=精确 keyword:=关键词 regexp:=正则(→DOMAIN-REGEX)
// 属性语义（上游 README）：条目可带 @attr 标记；include:list @a @-b 表示只收带 @a 且不带 @b 的条目（是过滤，不是标记）。
const dlcCache = new Map();
let dlcFileSet = null;
async function dlcCategoryText(cat) {
  if (dlcCache.has(cat)) return dlcCache.get(cat);
  const text = await fetchText(`https://raw.githubusercontent.com/v2fly/domain-list-community/master/data/${cat}`);
  dlcCache.set(cat, text);
  return text;
}
// 展开一个 DLC 分类，返回带 attrs 的条目 [{type, value, attrs}]。
// 失败策略：循环引用静默终止（seen 按路径维护）；嵌套深度超过上限 6 抛错——宁可整条规则沿用旧版，
// 也不静默丢弃深层条目（当前上游实测最深 5 层，未触发）；抓取失败向上抛错（由规则级完整性保护沿用上一版）；
// 仅嵌套 include 指向不存在的分类（404）时按上游数据问题容忍为空（当前上游实测无悬空引用，此路径未激活）。
async function dlcEntries(cat, depth = 0, seen = new Set()) {
  if (seen.has(cat)) return [];
  if (depth > 6) throw new Error(`DLC include 嵌套深度超过上限 6: ${cat}`);
  seen.add(cat);
  let text;
  try { text = await dlcCategoryText(cat); }
  catch (e) {
    if (depth > 0 && /HTTP 404/.test(e.message || "")) { console.error(`  DLC include 目标不存在: ${cat}（按空处理）`); return []; }
    throw e;
  }
  const entries = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const tokens = line.split(/\s+/);
    const head = tokens[0];
    const rest = tokens.slice(1);
    if (head.startsWith("include:")) {
      const required = [], excluded = [];
      for (const t of rest) {
        if (t.startsWith("#")) break;
        if (t.startsWith("@-")) excluded.push(t.slice(2));
        else if (t.startsWith("@")) required.push(t.slice(1));
      }
      const sub = await dlcEntries(head.slice(8).trim(), depth + 1, new Set(seen));
      for (const e of sub) {
        if (required.every((a) => e.attrs.includes(a)) && excluded.every((a) => !e.attrs.includes(a))) entries.push(e);
      }
      continue;
    }
    const attrs = [];
    for (const t of rest) {
      if (t.startsWith("#")) break;
      if (t.startsWith("@")) attrs.push(t.slice(1));
    }
    if (head.startsWith("full:")) entries.push({ type: "DOMAIN", value: head.slice(5), attrs });
    else if (head.startsWith("keyword:")) entries.push({ type: "DOMAIN-KEYWORD", value: head.slice(8), attrs });
    else if (head.startsWith("regexp:")) entries.push({ type: "DOMAIN-REGEX", value: head.slice(7), attrs });
    else if (head.startsWith("domain:")) entries.push({ type: "DOMAIN-SUFFIX", value: head.slice(7), attrs });
    else entries.push({ type: "DOMAIN-SUFFIX", value: head, attrs });
  }
  return entries;
}
async function parseDLC(cat, out = []) {
  for (const e of await dlcEntries(cat)) pushEntry(out, e.type, e.value);
  return out;
}
function kebab(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2").toLowerCase();
}
const DLC_OVERRIDES = { "360": "qihoo360", AppleTV: "apple-tvplus", BaiShanYunKeJi: "baishancloud", Bootcss: "bootcdn", ChineseAcademyOfSciences: "cas", Copilot: "github-copilot", Epic: "epicgames", GaoDe: "amap", GlobalAI: "category-ai-!cn", JingDong: "jd", KakaoTalk: "kakao", KugouKuwo: "kugou", LeTV: "le", NTPService: "category-ntp", QiNiuYun: "qiniu", Scholar: "category-scholar-!cn", ShiJiChaoXing: "chaoxing", TaiheMusic: "taihe", TigerFintech: "itiger", WangSuKeJi: "wangsu", WanMeiShiJie: "wanmei", XieCheng: "ctrip", China: "geolocation-cn", Game: "category-games", Developer: "category-dev", BiliBiliGame: "bilibili-game", ByteDanceAI: "bytedance-ai-!cn", CSPAN: "c-span", CityUHK: "cityu-hk", DoH: "category-doh", ECommerce: "category-ecommerce", Gemini: "google-gemini", GoogleDeepMind: "google-deepmind", JetBrainsAI: "jetbrains-ai", NICru: "nic-ru", NPM: "npmjs", Showtime: "showtimeanytime", SingTaoNews: "singtaonewscorp", VoIP: "category-voip", WholeFoods: "wholefoodsmarket", ChinaGame: "category-games-cn", GlobalGame: "category-games-!cn", GlobalCDN: "category-cdn-!cn", AndroidDownload: "category-android-app-download", PasswordManager: "category-password-management", Grok: "xai", SocialMediaGlobal: "category-social-media-!cn", URLShortener: "shorturl" };
let dlcTreePromise = null;
async function resolveDlcCategory(ruleName) {
  if (!dlcFileSet) {
    // 记忆化进行中的请求：并发的首批调用共享同一次拉取，失败则清掉以便后续重试
    dlcTreePromise ??= fetchText("https://api.github.com/repos/v2fly/domain-list-community/git/trees/master?recursive=1")
      .then((t) => { dlcFileSet = new Set(JSON.parse(t).tree.filter((x) => x.path.startsWith("data/") && x.type === "blob").map((x) => x.path.slice(5))); })
      .catch((e) => { dlcTreePromise = null; throw e; });
    await dlcTreePromise;
  }
  if (DLC_OVERRIDES[ruleName] && dlcFileSet.has(DLC_OVERRIDES[ruleName])) return DLC_OVERRIDES[ruleName];
  const k = kebab(ruleName);
  for (const cand of [ruleName.toLowerCase(), k, `category-${k}`, `category-${k}s`, `geolocation-${k}`]) {
    if (dlcFileSet.has(cand)) return cand;
  }
  return null;
}

// 按 URL 特征选解析器
async function fetchProvider(url, ruleName) {
  if (url === "https://github.com/v2fly/domain-list-community") {
    const cat = await resolveDlcCategory(ruleName);
    // 分类无法解析时整条规则构建失败、沿用旧版，不再静默返回空——旧行为会让多来源规则悄悄缺一整块 DLC 内容
    if (!cat) throw new Error(`DLC 分类无法解析: ${ruleName}`);
    return parseDLC(cat);
  }
  const text = await fetchText(url);
  if (url.includes("ruleset.skk.moe") && url.includes("/domainset/")) return parseSukkaDomainset(text);
  if (url.includes("adguardteam.github.io")) return parseAdGuard(text, [], ruleName.endsWith("Direct") ? "allow" : "block");
  if (/^\s*payload:/m.test(text)) return parseClashYaml(text);
  const lines = text.split(/\r?\n/).filter((l) => l.trim() && !l.startsWith("#"));
  const qxHits = lines.filter((l) => /^(host|host-suffix|host-keyword|host-wildcard|ip6-cidr),/i.test(l)).length;
  if (qxHits >= 2) return parseQX(text);
  return parseSurgeList(text);
}

// ---------- 输出器：统一模型 → 各客户端语法 ----------
// 域名值合法性：含空格、逗号、斜杠、冒号的值在任何客户端都永远匹配不上
// （如 ChinaMedia 上游混入的 "domestic media.cc"），进模型前直接丢弃。
// 注意只按“不可能出现在主机名里”的字符过滤——中文/日文 IDN 域名是合法条目，不能误杀。
const VALUE_BAD_CHARS = /[\s,\/:]/;
// CIDR 归一化：主机位非零的写法（如 118.144.88.215/28）掩码到网络地址；
// 解析不了的值原样返回（null），不丢数据。
function normCidr(value) {
  const m = /^(.+)\/(\d{1,3})$/.exec(value);
  if (!m) return null;
  const addr = m[1];
  const pfx = Number(m[2]);
  if (addr.includes(":")) {
    let hex = addr;
    if (hex.includes("::")) {
      const halves = hex.split("::");
      if (halves.length !== 2) return null;
      const lp = halves[0] ? halves[0].split(":") : [];
      const rp = halves[1] ? halves[1].split(":") : [];
      if (lp.length + rp.length > 7) return null;
      hex = [...lp, ...Array(8 - lp.length - rp.length).fill("0"), ...rp].join(":");
    }
    const parts = hex.split(":");
    if (parts.length !== 8 || parts.some((p) => !/^[0-9a-fA-F]{1,4}$/.test(p)) || pfx > 128) return null;
    let n = 0n;
    for (const p of parts) n = (n << 16n) | BigInt(parseInt(p, 16));
    const hostBits = 128n - BigInt(pfx);
    const masked = hostBits === 128n ? 0n : (n >> hostBits) << hostBits;
    if (masked === n) return value;
    const groups = [];
    for (let i = 0; i < 8; i++) groups.unshift(Number((masked >> BigInt(i * 16)) & 0xffffn));
    let bestStart = -1, bestLen = 0, curStart = -1, curLen = 0;
    groups.forEach((g, i) => {
      if (g === 0) { if (curStart < 0) curStart = i; curLen++; if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; } }
      else { curStart = -1; curLen = 0; }
    });
    const hp = groups.map((g) => g.toString(16));
    const rendered = bestLen >= 2 ? hp.slice(0, bestStart).join(":") + "::" + hp.slice(bestStart + bestLen).join(":") : hp.join(":");
    return rendered + "/" + pfx;
  }
  const parts = addr.split(".");
  if (parts.length !== 4 || parts.some((p) => !/^\d{1,3}$/.test(p) || Number(p) > 255) || pfx > 32) return null;
  let n = 0n;
  for (const p of parts) n = (n << 8n) | BigInt(Number(p));
  const hostBits = 32n - BigInt(pfx);
  const masked = hostBits === 32n ? 0n : (n >> hostBits) << hostBits;
  if (masked === n) return value;
  const octs = [];
  for (let i = 0; i < 4; i++) octs.unshift(Number((masked >> BigInt(i * 8)) & 0xffn));
  return octs.join(".") + "/" + pfx;
}
// 返回清理后的值；返回 null 表示该条目不合法、应丢弃。
function sanitizeEntry(type, value) {
  if (type === "DOMAIN" || type === "DOMAIN-SUFFIX" || type === "DOMAIN-WILDCARD" || type === "DOMAIN-KEYWORD") return VALUE_BAD_CHARS.test(value) ? null : value;
  if (type === "IP-CIDR" || type === "IP-CIDR6") return normCidr(value) ?? value;
  return value;
}
function sortedModel(entries) {
  const model = new Map();
  for (const { type, value } of entries) {
    const v = sanitizeEntry(type, value);
    if (v === null) continue;
    if (!model.has(type)) model.set(type, new Set());
    model.get(type).add(v);
  }
  for (const [t, set] of model) model.set(t, [...set].sort());
  return model;
}
// 覆盖去重：DOMAIN 被同规则的 DOMAIN-SUFFIX 覆盖（相等或为其子域）、DOMAIN-SUFFIX 被更宽的
// DOMAIN-SUFFIX 覆盖时，该条目在后缀匹配语义下不可达，删除不改变任何客户端的匹配结果。
function pruneCovered(model) {
  const suffixes = model.get("DOMAIN-SUFFIX");
  if (!suffixes?.length) return 0;
  const sufSet = new Set(suffixes);
  const coveredByParent = (d) => { let i = d.indexOf("."); while (i !== -1) { if (sufSet.has(d.slice(i + 1))) return true; i = d.indexOf(".", i + 1); } return false; };
  let pruned = 0;
  const doms = model.get("DOMAIN");
  if (doms) {
    const kept = doms.filter((d) => !sufSet.has(d) && !coveredByParent(d));
    pruned += doms.length - kept.length;
    if (kept.length) model.set("DOMAIN", kept); else model.delete("DOMAIN");
  }
  const keptSuf = suffixes.filter((x) => !coveredByParent(x));
  pruned += suffixes.length - keptSuf.length;
  if (keptSuf.length) model.set("DOMAIN-SUFFIX", keptSuf); else model.delete("DOMAIN-SUFFIX");
  return pruned;
}
function ts() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`;
}
function header(name, counts, extra = [], meta = null) {
  const lines = [`# NAME: ${name}`, `# AUTHOR: ${AUTHOR}`, `# REPO: ${REPO_URL}`, `# SITE: ${SITE_URL}`, `# UPDATED: ${ts()}`];
  // 来源与许可证逐条标注（数据来自 LICENSES/THIRD-PARTY-NOTICES.md 的审计结果）；SingBox 为 JSON 无注释，不在此列
  if (meta) lines.push(`# SOURCES: ${meta.sources.join(" ")}`, `# LICENSE: ${meta.licenses.join("; ")}`);
  lines.push(...extra);
  for (const [t, n] of counts) lines.push(`# ${t}: ${n}`);
  return lines;
}
const pick = (model, types) => types.filter((t) => model.has(t)).map((t) => [t, model.get(t)]);

function emitSurgeLike(name, model, meta = null) {
  const order = ["DOMAIN", "DOMAIN-SUFFIX", "DOMAIN-KEYWORD", "DOMAIN-WILDCARD", "USER-AGENT", "URL-REGEX", "IP-CIDR", "IP-CIDR6", "IP-ASN", "PROCESS-NAME"];
  const groups = pick(model, order);
  const counts = groups.map(([t, v]) => [t, v.length]);
  const head = header(name, counts, [], meta);
  if (model.has("URL-REGEX")) head.push("# DESC: 包含URL-REGEX规则，建议搭配MITM模块使用");
  const body = [];
  for (const [t, vals] of groups) for (const v of vals) body.push(IP_TYPES.has(t) ? `${t},${v},no-resolve` : `${t},${v}`);
  return { text: [...head, "", ...body, ""].join("\n"), counts: Object.fromEntries(counts), lines: body.length };
}

const QX_ORDER = [["DOMAIN", "HOST"], ["DOMAIN-SUFFIX", "HOST-SUFFIX"], ["DOMAIN-WILDCARD", "HOST-WILDCARD"], ["DOMAIN-KEYWORD", "HOST-KEYWORD"], ["USER-AGENT", "USER-AGENT"], ["IP-CIDR", "IP-CIDR"], ["IP-CIDR6", "IP6-CIDR"], ["IP-ASN", "IP-ASN"]];
function emitQX(name, model, meta = null) {
  const groups = QX_ORDER.filter(([m]) => model.has(m)).map(([m, q]) => [q, model.get(m)]);
  const counts = groups.map(([t, v]) => [t, v.length]);
  const body = [];
  for (const [t, vals] of groups) for (const v of vals) body.push(`${t},${v},${name}`);
  return { text: [...header(name, counts, [], meta), "", ...body, ""].join("\n"), counts: Object.fromEntries(counts), lines: body.length };
}

function emitClash(name, model, keepUA, keepRegex = false, meta = null) {
  const order = ["DOMAIN", "DOMAIN-SUFFIX", "DOMAIN-KEYWORD", "DOMAIN-WILDCARD", ...(keepRegex ? ["DOMAIN-REGEX"] : []), "IP-CIDR", "IP-CIDR6", "IP-ASN", ...(keepUA ? ["USER-AGENT"] : [])];
  const groups = pick(model, order);
  const counts = groups.map(([t, v]) => [t, v.length]);
  const body = [];
  for (const [t, vals] of groups) for (const v of vals) body.push(IP_TYPES.has(t) ? `${t},${v},no-resolve` : `${t},${v}`);
  const payload = body.map((l) => `- '${l.replace(/'/g, "''")}'`);
  return { text: [...header(name, counts, ["# BEHAVIOR: classical"], meta), "", "payload:", ...payload, ""].join("\n"), counts: Object.fromEntries(counts), lines: body.length };
}

const EGERN_SETS = [["DOMAIN", "domain_set"], ["DOMAIN-SUFFIX", "domain_suffix_set"], ["DOMAIN-KEYWORD", "domain_keyword_set"], ["DOMAIN-WILDCARD", "domain_wildcard_set"], ["IP-CIDR", "ip_cidr_set"], ["IP-CIDR6", "ip_cidr6_set"], ["IP-ASN", "asn_set"], ["URL-REGEX", "url_regex_set"], ["USER-AGENT", "user_agent_set"]];
function yamlQuote(v, setName) {
  // Quote whenever a plain (unquoted) YAML scalar would not round-trip as the
  // same string: values starting with a YAML indicator character (notably "%",
  // which made percent-encoded USER-AGENT values break whole Egern files),
  // values containing ": " or " #", pure numbers and YAML literals.
  const need =
    setName === "ip_cidr6_set" ||
    setName === "url_regex_set" ||
    v.includes("*") ||
    v === "" ||
    /^[-?:,\[\]{}#&*!|>'"%@`]/.test(v) ||
    /^\s|\s$/.test(v) ||
    /:\s/.test(v) ||
    /:$/.test(v) ||
    /\s#/.test(v) ||
    /^(?:y|yes|n|no|true|false|on|off|null|~)$/i.test(v) ||
    /^[-+]?\d+(?:\.\d+)?$/.test(v);
  return need ? `"${v.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"` : v;
}
function emitEgern(name, model, meta = null) {
  const groups = EGERN_SETS.filter(([m]) => model.has(m)).map(([m, s]) => [s, model.get(m)]);
  const lines = [`# NAME: ${name}`, `# AUTHOR: ${AUTHOR}`, `# REPO: ${REPO_URL}`, `# SITE: ${SITE_URL}`, `# UPDATED: ${ts()}`];
  if (meta) lines.push(`# SOURCES: ${meta.sources.join(" ")}`, `# LICENSE: ${meta.licenses.join("; ")}`);
  if (model.has("IP-CIDR") || model.has("IP-CIDR6")) lines.push("no_resolve: true");
  let total = 0;
  const counts = {};
  for (const [s, vals] of groups) {
    lines.push(`${s}:`);
    for (const v of vals) lines.push(`  - ${yamlQuote(v, s)}`);
    counts[s] = vals.length; total += vals.length;
  }
  lines.push("");
  return { text: lines.join("\n"), counts, lines: total };
}

function emitSingBox(name, model) {
  const rule = {};
  const counts = {};
  const add = (key, vals) => { if (vals?.length) { rule[key] = vals; counts[key] = vals.length; } };
  add("domain", model.get("DOMAIN"));
  add("domain_suffix", model.get("DOMAIN-SUFFIX"));
  add("domain_keyword", model.get("DOMAIN-KEYWORD"));
  add("domain_regex", model.get("DOMAIN-REGEX"));
  const ips = [...(model.get("IP-CIDR") || []), ...(model.get("IP-CIDR6") || [])].sort();
  add("ip_cidr", ips);
  add("process_name", model.get("PROCESS-NAME"));
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return { text: JSON.stringify({ version: 5, rules: [rule] }, null, 2) + "\n", counts, lines: total };
}

const EMITTERS = {
  Surge: emitSurgeLike, Loon: emitSurgeLike, Shadowrocket: emitSurgeLike,
  QuantumultX: emitQX,
  Stash: (n, m, meta) => emitClash(n, m, true, false, meta),
  Mihomo: (n, m, meta) => emitClash(n, m, false, true, meta), // Mihomo classical 支持 DOMAIN-REGEX
  Egern: emitEgern, SingBox: emitSingBox,
};

// 各输出器返回的计数键名 → 统一模型类型（SingBox 的 ip_cidr 合并计数在 emit 处单独处理）
const EMITTED_KEY_TO_MODEL = {
  QuantumultX: Object.fromEntries(QX_ORDER.map(([m, q]) => [q, m])),
  Egern: Object.fromEntries(EGERN_SETS.map(([m, s]) => [s, m])),
  SingBox: { domain: "DOMAIN", domain_suffix: "DOMAIN-SUFFIX", domain_keyword: "DOMAIN-KEYWORD", domain_regex: "DOMAIN-REGEX", process_name: "PROCESS-NAME" },
};

// 各上游仓库的许可证标注（与 LICENSES/THIRD-PARTY-NOTICES.md 审计结果一致；该文件变更时同步更新此处）
const SOURCE_LICENSE = {
  "https://github.com/ACL4SSR/ACL4SSR": "CC BY-SA 4.0",
  "https://github.com/v2fly/domain-list-community": "MIT",
  "https://github.com/Loyalsoldier/surge-rules": "GPL-3.0",
  "https://github.com/Loyalsoldier/clash-rules": "GPL-3.0",
  "https://github.com/LM-Firefly/Rules": "未声明许可证",
  "https://github.com/sve1r/Rules-For-Quantumult-X": "MIT",
  "https://github.com/dler-io/Rules": "未声明许可证",
  "https://github.com/GeQ1an/Rules": "未声明许可证",
  "https://github.com/Hackl0us/SS-Rule-Snippet": "AGPL-3.0 / CC BY-NC-SA 4.0（声明冲突）",
  "https://github.com/VPSDance/ai-proxy-rules": "MIT",
  "https://github.com/AdguardTeam/AdGuardSDNSFilter": "GPL-3.0",
  "https://github.com/an0na/R": "未声明许可证",
  "https://github.com/NobyDa/Script": "GPL-3.0",
  "https://github.com/jinxinkai/clash-ai-rules": "未声明许可证",
  "https://github.com/Elysian-Realme/FuGfConfig": "MIT",
  "https://github.com/FQrabbit/SSTap-Rule": "Apache-2.0",
  "https://github.com/limbopro/Adblock4limbo": "MIT",
  "https://github.com/scomper/surge-list": "未声明许可证",
  "https://github.com/NobyDa/ND-AD": "MIT",
  "https://github.com/ttyyss2233/Tool": "未声明许可证",
  "https://github.com/LuzMasonj/Quantumult": "未声明许可证",
  "https://github.com/VirgilClyne/GetSomeFries": "GPL-3.0",
  "https://github.com/Hackl0us/GeoIP2-CN": "GPL-3.0",
  "https://github.com/misakaio/chnroutes2": "CC BY-SA 4.0",
  "https://github.com/tkzc11/QX-Rules": "未声明许可证",
  "https://github.com/QiuSimons/Netflix_IP": "未声明许可证",
  "https://github.com/tugepaopao/Image-Storage": "未声明许可证",
  "https://github.com/Semporia/Quantumult-X": "未声明许可证",
  "https://github.com/Mazetsz/ACL4SSR": "CC BY-SA 4.0",
  "https://github.com/JeffGu88/qx": "未声明许可证",
  "https://github.com/orsonleu/surge": "未声明许可证",
  "https://github.com/SukkaW/Surge": "AGPL-3.0",
  "https://core.telegram.org/resources/cidr.txt": "非代码数据（未附许可证声明）",
};
function repoKeyOf(url) {
  if (url === "https://github.com/v2fly/domain-list-community") return url;
  const m = url.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//);
  if (m) return `https://github.com/${m[1]}/${m[2]}`;
  if (url.includes("ruleset.skk.moe")) return "https://github.com/SukkaW/Surge";
  if (url.includes("adguardteam.github.io")) return "https://github.com/AdguardTeam/AdGuardSDNSFilter";
  if (url.includes("core.telegram.org")) return "https://core.telegram.org/resources/cidr.txt";
  return url;
}
// 2026-12-02 公告的更名（新名 → 旧名）：旧名文件保留一个构建周期作别名，下个版本删除本表
const RENAMED_FROM = { AppleAPNs: "Apple APNs", "AssassinsCreed-Odyssey": "Assassin'sCreed-Odyssey", "AssassinsCreed-Origins": "Assassin'sCreed-Origins" };

export { parseSurgeList, parseClashYaml, parseQX, parseSukkaDomainset, parseAdGuard, parseDLC, dlcEntries, emitSurgeLike, emitQX, emitClash, emitEgern, emitSingBox, sortedModel, pruneCovered };

// ---------- 主流程 ----------
async function main() {
const seed = JSON.parse(await readFile(join(ROOT, "config", "providers.json"), "utf-8"));
// 仓库根 config.json 是历史遗留的运行参数，此前脚本并未读取；现接回其中两项：
// concurrency（并发数）与 maxShrinkRatio（单条规则允许的最大缩水比例）。其余字段不引用。
let runCfg = {};
try { runCfg = JSON.parse(await readFile(join(ROOT, "config.json"), "utf-8")); } catch {}
const POOL_SIZE = runCfg.concurrency ?? 6;
const SHRINK_RATIO = runCfg.maxShrinkRatio ?? 0.5;
const ruleNames = Object.keys(seed).filter((n) => !ONLY_RULES || ONLY_RULES.includes(n));
const clients = CLIENTS.filter((c) => !ONLY_CLIENT || c === ONLY_CLIENT);
console.log(`规则 ${ruleNames.length} 条，客户端 ${clients.join("/")}`);

const models = new Map();
const rawTotals = new Map();
let prunedTotal = 0;
const failedRules = [];
await mapPool(ruleNames, POOL_SIZE, async (name) => {
  const providers = seed[name].providers || [];
  const entries = [];
  let okProviders = 0, failedProviders = 0;
  for (const url of providers) {
    try { const got = await fetchProvider(url, name); for (const e of got) entries.push(e); okProviders++; }
    catch (e) { failedProviders++; console.error(`  provider 失败 ${name}: ${url} (${e.message})`); }
  }
  // 完整性保护：任一上游抓取失败即视为整条规则本次构建失败（走下方的沿用旧版逻辑），
  // 不用不完整的数据覆盖上一版完整内容——多来源规则尤其如此。
  if (!providers.length || okProviders === 0 || entries.length === 0 || failedProviders > 0) { failedRules.push(name); return; }
  const model = sortedModel(entries);
  rawTotals.set(name, [...model.values()].reduce((a, v) => a + v.length, 0));
  const pruned = pruneCovered(model);
  if (pruned) { prunedTotal += pruned; console.log(`  覆盖去重 ${name}: 剪除 ${pruned} 条被后缀覆盖的条目`); }
  models.set(name, model);
});
console.log(`模型建成 ${models.size} 条，失败 ${failedRules.length} 条`);
if (failedRules.length) console.log("失败规则:", failedRules.join(", "));
// 失败规则若在上次索引里有记录，则沿用旧文件与旧索引条目（不让规则从目录里消失）；
// 真正会丢失的规则超过 5% 才中止。
const prevIndexes = {};
for (const c of clients) {
  try { prevIndexes[c] = JSON.parse(await readFile(join(OUT, "index", `${c}.json`), "utf-8")); } catch { prevIndexes[c] = null; }
}
const prevCover = new Map();
for (const c of clients) for (const r of prevIndexes[c]?.rules || []) if (!prevCover.has(r.name)) prevCover.set(r.name, r);
// 更名规则在旧索引里只有旧名条目：给新名建别名映射，沿用/闸门/冻结起始日都按旧名条目走
for (const [nn, on] of Object.entries(RENAMED_FROM)) if (prevCover.has(on) && !prevCover.has(nn)) prevCover.set(nn, prevCover.get(on));
// 缩水保护：重建“成功”但条目数较上次暴跌（上游半截文件、列表被掏空等）同样视为失败并沿用旧版，
// 避免没报错的缩水静默上线。确属上游永久精简时用 --force 跑一次即可接受新版。被拦规则逐条记入日志。
// 缩水豁免：AdGuardSDNSFilterDirect 于 2026-12-02 按定义改为“只收 @@ 例外”，
// 条目数从约 19.4 万降到约 200，这是预期的一次性缩水，不走缩水保护。
const SHRINK_EXEMPT = new Set(["AdGuardSDNSFilterDirect"]);
if (!args.includes("--force")) {
  const shrunkRules = [];
  for (const [name, model] of models) {
    if (SHRINK_EXEMPT.has(name)) continue;
    const prev = prevCover.get(name);
    if (!prev || !(prev.total_line_count > 100)) continue;
    const n = rawTotals.get(name) ?? 0; // 与缩水保护比较的是去重前的原始条目数，去重是本地确定性变换、不算缩水
    if (n < prev.total_line_count * (1 - SHRINK_RATIO)) shrunkRules.push(name);
  }
  for (const name of shrunkRules) {
    const n = rawTotals.get(name) ?? 0;
    console.error(`缩水保护 ${name}: ${prevCover.get(name).total_line_count} -> ${n}（沿用旧版）`);
    models.delete(name);
    failedRules.push(name);
  }
  if (shrunkRules.length) console.log(`缩水保护拦截 ${shrunkRules.length} 条: ${shrunkRules.join(", ")}`);
}
const lostRules = failedRules.filter((n) => !prevCover.has(n));
console.log(`其中可沿用旧版本 ${failedRules.length - lostRules.length} 条，真正丢失 ${lostRules.length} 条`);
if (lostRules.length / ruleNames.length > 0.05 && !args.includes("--force")) { console.error("丢失率超过 5%，中止（不写任何文件）"); process.exit(1); }
// 新增失败率闸门（config.json 的 maxFailureRatio，默认 2%）：本次失败（含缩水拦截）扣除已知冻结的
// 22 条（见 docs/compatibility-exceptions.md）后占比超限，说明上游整体异常——整批中止、不写任何
// 文件，GitHub 会按 job 失败发邮件；--force 可越过。仅全量构建生效（--only/--rules 子集不适用）。
const FROZEN = new Set(["AdvertisingMiTV", "AppStore", "AsianMedia", "BuBeiDanCi", "ChinaIPTV", "GlobalIPTV", "GlobalScholar", "GoogleVoice", "MicrosoftEdge", "QuickConnect", "Siri", "TestFlight", "Weibo", "1Password", "BestTV", "Brave", "DingDong", "GlobalNetDisk", "HKOpenTV", "LuckinCoffee", "NowTV", "YundaExpress"]);
if (!ONLY_RULES && !ONLY_CLIENT && !args.includes("--force")) {
  const newFail = failedRules.filter((n) => !FROZEN.has(n));
  const maxRatio = runCfg.maxFailureRatio ?? 0.02;
  if (newFail.length / ruleNames.length > maxRatio) { console.error(`新增失败率超限: ${newFail.length}/${ruleNames.length} > ${maxRatio}（新增失败: ${newFail.join(", ")}），中止（不写任何文件）`); process.exit(1); }
}

const metaCache = new Map();
function metaFor(name) {
  if (!metaCache.has(name)) {
    const providers = seed[name].providers || [];
    const licenses = [];
    for (const u of providers) { const lic = SOURCE_LICENSE[repoKeyOf(u)] || "未声明许可证"; if (!licenses.includes(lic)) licenses.push(lic); }
    metaCache.set(name, { sources: providers, licenses });
  }
  return metaCache.get(name);
}
const sha = (s) => createHash("sha256").update(s).digest("hex");
const nowIso = new Date().toISOString();
const today = nowIso.slice(0, 10);
const semanticOf = (text) => sha(text.split("\n").filter((l) => !l.startsWith("#")).join("\n"));
let prevState = null;
try { prevState = JSON.parse(await readFile(join(OUT, "state.json"), "utf-8")); } catch {}
const state = { version: 1, clients: {} };
const summary = { repository: REPO_URL, clients: [] };

const RAW_BASE = "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release"; // 订阅链接指向 release 产物分支（第 12 项迁移）；main 上的同名文件保留兼容
const POPULAR = [["Advertising", "REJECT"], ["AdvertisingLite", "REJECT"], ["Privacy", "REJECT"], ["Direct", "DIRECT"], ["China", "DIRECT"], ["Global", "DIRECT"], ["Lan", "DIRECT"], ["YouTube", "PROXY"], ["Netflix", "PROXY"], ["Telegram", "PROXY"], ["OpenAI", "PROXY"], ["Spotify", "PROXY"], ["Steam", "PROXY"]];
function snippetFor(client, ext) {
  const url = (n) => `${RAW_BASE}/rules/${client}/${n}.${ext}`;
  if (client === "Surge" || client === "Loon" || client === "Shadowrocket")
    return "```ini\n[Rule]\n" + POPULAR.map(([n, p]) => `RULE-SET,${url(n)},${p}`).join("\n") + "\n```";
  if (client === "QuantumultX")
    return "```ini\n[filter_remote]\n" + POPULAR.map(([n, p]) => `${url(n)}, tag=${n}, force-policy=${p.toLowerCase()}, update-interval=86400`).join("\n") + "\n```";
  if (client === "Mihomo" || client === "Stash")
    return "```yaml\nrule-providers:\n" + POPULAR.map(([n]) => `  ${n.toLowerCase()}:\n    type: http\n    behavior: classical\n    url: "${url(n)}"\n    path: ./ruleset/${n.toLowerCase()}.yaml\n    interval: 86400`).join("\n") + "\n```";
  if (client === "SingBox")
    return "```json\n{\n  \"rule_set\": [\n" + POPULAR.map(([n]) => `  {\n    "type": "remote",\n    "tag": "${n.toLowerCase()}",\n    "format": "source",\n    "url": "${url(n)}",\n    "download_detour": "direct"\n  }`).join(",\n") + "\n  ]\n}\n```";
  // Egern
  const cap = (p) => p[0] + p.slice(1).toLowerCase();
  return "```yaml\nrules:\n" + POPULAR.map(([n, p]) => `  - rule_set: "${url(n)}"\n    policy: ${cap(p)}\n    update_interval: 86400`).join("\n") + "\n```";
}
function readmeFor(client, ext, indexRules, totalLines) {
  const rows = indexRules.map((r) => `| ${r.chinese_name || r.name} | [raw](${RAW_BASE}/${r.file}) |`);
  return [
    `# ${client} 规则目录`, "",
    `> 上游：各原始规则源（v2fly / LM-Firefly / ACL4SSR / Sukka 等，见 [config/providers.json](../../config/providers.json)） · 本目录每天自动更新 · 本页由 [scripts/build.mjs](../../scripts/build.mjs) 生成，请勿手动编辑。`, "",
    `- 原始地址前缀：\`${RAW_BASE}/rules/${client}/\``,
    `- 国内镜像（jsDelivr）：\`https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@release/rules/${client}/\``,
    `- 规则数：**${indexRules.length}** · 总行数：**${totalLines}**`, "",
    "## 常用规则（可直接复制）", "",
    "> 下面的示例可直接粘贴到客户端配置里；策略名（`REJECT`/`Reject`、`DIRECT`/`Direct`、`PROXY`/`Proxy`）按客户端写法替换成你自己的策略组。", "",
    snippetFor(client, ext), "",
    `## 全部规则（${indexRules.length}）`, "",
    "<details>",
    `<summary>展开全部 ${indexRules.length} 条</summary>`, "",
    "| 说明 | 原始链接 |",
    "| --- | --- |",
    ...rows, "",
    "</details>", "",
  ].join("\n");
}

// 沿用规则的冻结起始日：优先沿用上次索引已记录的 frozen_since，否则取其 Surge 文件头的 UPDATED 日期
const frozenSince = new Map();
for (const n of failedRules) {
  if (!prevCover.has(n)) continue;
  if (prevCover.get(n).frozen_since) { frozenSince.set(n, prevCover.get(n).frozen_since); continue; }
  try { const head = await readFile(join(OUT, "rules", "Surge", `${n}.list`), "utf-8"); const m = head.match(/# UPDATED: ([0-9]{4}-[0-9]{2}-[0-9]{2})/); if (m) frozenSince.set(n, m[1]); } catch {}
}

for (const client of clients) {
  const ext = EXT[client];
  const indexRules = [];
  const stateRules = {};
  let totalLines = 0, totalBytes = 0, failed = 0;
  for (const name of ruleNames) {
    const model = models.get(name);
    if (!model) {
      let prevEntry = (prevIndexes[client]?.rules || []).find((r) => r.name === name);
      let carriedFromOldName = false;
      if (!prevEntry && RENAMED_FROM[name]) { prevEntry = (prevIndexes[client]?.rules || []).find((r) => r.name === RENAMED_FROM[name]); carriedFromOldName = !!prevEntry; }
      if (prevEntry) {
        // 沿用旧索引条目，文件保持不动；同时如实标记 stale 与冻结起始日，索引消费者可见
        const carriedEntry = carriedFromOldName ? { ...prevEntry, name, file: `rules/${client}/${name}.${ext}`, stale: true } : { ...prevEntry, stale: true };
        if (carriedFromOldName) { try { const oldP = join(OUT, prevEntry.file); const newP = join(OUT, "rules", client, `${name}.${ext}`); if (oldP !== newP) await writeFile(newP, await readFile(oldP, "utf-8")); } catch {} }
        const fsince = prevEntry.frozen_since || frozenSince.get(name);
        if (fsince) carriedEntry.frozen_since = fsince;
        indexRules.push(carriedEntry);
        const prevSt = prevState?.clients?.[client]?.rules?.[name] || (carriedFromOldName ? prevState?.clients?.[client]?.rules?.[RENAMED_FROM[name]] : undefined);
        stateRules[name] = prevSt || { file: prevEntry.file, rule_updated_at: prevEntry.rule_updated_at ?? null, bytes: 0, sha256: "", semantic_sha256: "" };
        if (FORCE_REWRITE) {
          try {
            const fp = join(OUT, prevEntry.file);
            const old = await readFile(fp, "utf-8");
            if (old.startsWith("#") && !old.includes("# SITE:")) {
              const swapped = old
                .replace(/^# AUTHOR: .*$/m, `# AUTHOR: ${AUTHOR}`)
                .replace(/^# REPO: .*$/m, `# REPO: ${REPO_URL}\n# SITE: ${SITE_URL}`);
              if (swapped !== old) {
                await writeFile(fp, swapped);
                stateRules[name] = { ...stateRules[name], bytes: Buffer.byteLength(swapped), sha256: sha(swapped) };
              }
            }
          } catch {}
        }
        totalLines += prevEntry.total_line_count || 0;
      } else failed++;
      continue;
    }
    const { text, counts, lines } = EMITTERS[client](name, model, metaFor(name));
    // 输出丢弃可见化：模型中有、但该客户端输出器未输出的条目（多因其语法不支持该类型），记入索引 dropped
    const keyMap = EMITTED_KEY_TO_MODEL[client] || {};
    const emittedByModel = {};
    for (const [k, n] of Object.entries(counts)) { const t = keyMap[k] || k; emittedByModel[t] = (emittedByModel[t] || 0) + n; }
    if (client === "SingBox") { // ip_cidr 合并 IP-CIDR 与 IP-CIDR6，差额按合并口径记在 IP-CIDR 名下
      const joint = (model.get("IP-CIDR")?.length || 0) + (model.get("IP-CIDR6")?.length || 0);
      const dj = Math.max(joint - (counts.ip_cidr || 0), 0);
      emittedByModel["IP-CIDR"] = (model.get("IP-CIDR")?.length || 0) - dj;
      emittedByModel["IP-CIDR6"] = model.get("IP-CIDR6")?.length || 0;
    }
    const dropped = {};
    for (const [t, vals] of model) { const d = vals.length - (emittedByModel[t] || 0); if (d > 0) dropped[t] = d; }
    const rel = `rules/${client}/${name}.${ext}`;
    const p = join(OUT, rel);
    await mkdir(dirname(p), { recursive: true });
    const semantic = semanticOf(text);
    let oldText = null;
    try { oldText = await readFile(p, "utf-8"); } catch {}
    let finalText = text, updatedAt = today;
    if (oldText !== null && semanticOf(oldText) === semantic) {
      updatedAt = prevState?.clients?.[client]?.rules?.[name]?.rule_updated_at ?? null;
      if (FORCE_REWRITE) {
        // 强制重写：正文与旧文件逐字一致，只换文件头；UPDATED 沿用旧文件的行，
        // 不冒充内容今天变过。
        const oldUpdated = oldText.match(/^# UPDATED: .*$/m)?.[0];
        finalText = oldUpdated ? text.replace(/^# UPDATED: .*$/m, oldUpdated) : text;
        await writeFile(p, finalText);
      } else {
        finalText = oldText; // 正文不变就不重写（保留旧文件头时间戳，提交更干净）
      }
    } else {
      await writeFile(p, text);
    }
    // 更名别名：旧名文件同步一份相同内容，保留一个构建周期（见 RENAMED_FROM）
    if (RENAMED_FROM[name]) { try { await writeFile(join(OUT, "rules", client, `${RENAMED_FROM[name]}.${ext}`), finalText); } catch {} }
    const types = Object.keys(counts).sort();
    const typeCounts = {}; for (const t of types) typeCounts[t] = counts[t];
    const entry = { name, chinese_name: seed[name].chinese_name || "", types, type_counts: typeCounts, total_line_count: lines, rule_updated_at: updatedAt, file: rel };
    if (Object.keys(dropped).length) entry.dropped = dropped;
    indexRules.push(entry);
    stateRules[name] = { file: rel, rule_updated_at: updatedAt, bytes: Buffer.byteLength(finalText), sha256: sha(finalText), semantic_sha256: semantic };
    totalLines += lines; totalBytes += Buffer.byteLength(finalText);
  }
  indexRules.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  const index = { client, rule_file_extension: ext, rule_count: indexRules.length, total_line_count: totalLines, rules: indexRules };
  await mkdir(join(OUT, "index"), { recursive: true });
  await writeFile(join(OUT, "index", `${client}.json`), JSON.stringify(index) + "\n");
  await writeFile(join(OUT, "rules", client, "README.md"), readmeFor(client, ext, indexRules, totalLines));
  state.clients[client] = { rule_count: indexRules.length, rules: stateRules };
  summary.clients.push({ client, rule_count: indexRules.length, total_line_count: totalLines, bytes: totalBytes, failed });
  console.log(`${client}: ${indexRules.length} 条规则，${totalLines} 行`);
}
// 孤儿文件清理（仅全量构建）：已从 providers.json 移除的规则，其旧文件同步删除，
// 保证“索引里没有的规则、目录里也不存在”；子集构建不做清理，避免误删
if (!ONLY_RULES && !ONLY_CLIENT) {
  for (const client of clients) {
    const dir = join(OUT, "rules", client);
    const keep = new Set(ruleNames.map((n) => `${n}.${EXT[client]}`)); keep.add("README.md");
    for (const old of Object.values(RENAMED_FROM)) keep.add(`${old}.${EXT[client]}`);
    for (const f of await readdir(dir)) if (!keep.has(f)) { await rm(join(dir, f)); console.log(`清理孤儿文件: rules/${client}/${f}`); }
  }
}
await writeFile(join(OUT, "index", "summary.json"), JSON.stringify(summary) + "\n");
await writeFile(join(OUT, "state.json"), JSON.stringify(state) + "\n");
// 根 README FAQ 的规则总数与本次构建同步（只替换数字，避免硬编码过期）；仅全量构建执行
if (!ONLY_RULES && !ONLY_CLIENT) {
  const total = ruleNames.length.toLocaleString("en-US");
  for (const [file, re, fmt] of [["README.md", /不逐条人工审核 [\d,]+ 条规则/, (n) => `不逐条人工审核 ${n} 条规则`], ["README_EN.md", /The [\d,]+ rule sets are not hand-reviewed/, (n) => `The ${n} rule sets are not hand-reviewed`]]) {
    try { const rp = join(OUT, file); const rt = await readFile(rp, "utf-8"); const ru = rt.replace(re, fmt(total)); if (ru !== rt) { await writeFile(rp, ru); console.log(`已同步 ${file} 规则总数为 ${total}`); } } catch {}
  }
}
console.log("完成:", nowIso);
// GitHub Actions 构建摘要：失败/沿用情况写入 Step Summary，免得翻日志（本地运行无此环境变量，跳过）
if (process.env.GITHUB_STEP_SUMMARY) {
  const carried = failedRules.filter((n) => prevCover.has(n));
  const ageDays = async (n) => {
    let t = Date.parse(prevCover.get(n)?.rule_updated_at || "");
    if (!Number.isFinite(t)) {
      // 长期沿用的规则在索引里 rule_updated_at 为 null，改读其 Surge 文件头的 UPDATED 时间
      try { const head = await readFile(join(OUT, "rules", "Surge", `${n}.list`), "utf-8"); const m = head.match(/# UPDATED: ([0-9-]+ [0-9:]+)/); if (m) t = Date.parse(m[1]); } catch {}
    }
    return Number.isFinite(t) ? ((Date.now() - t) / 86400000).toFixed(1) : "?";
  };
  const md = ["## 本次构建摘要", "", `- 成功构建: ${models.size} 条`, `- 失败沿用: ${carried.length} 条`, `- 真正丢失: ${lostRules.length} 条`];
  if (prunedTotal) md.push(`- 覆盖去重: 共剪除 ${prunedTotal} 条被后缀覆盖的条目`);
  if (carried.length) { const lines = []; for (const n of carried) lines.push(`- ${n} · ${await ageDays(n)} 天`); md.push("", "沿用明细（规则 · 沿用天数）:", ...lines); }
  if (lostRules.length) md.push("", `真正丢失: ${lostRules.join(", ")}`);
  await appendFile(process.env.GITHUB_STEP_SUMMARY, md.join("\n") + "\n");
}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
