// 构建器单元测试：六个解析器 + 八个输出器 + 覆盖去重。
// 运行：node --test tests/（CI 见 .github/workflows/validate.yml）
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSurgeList, parseClashYaml, parseQX, parseSukkaDomainset, parseAdGuard, parseDLC, emitSurgeLike, emitQX, emitClash, emitEgern, emitSingBox, sortedModel, pruneCovered } from "../scripts/build.mjs";

const pairs = (entries) => entries.map((e) => `${e.type}:${e.value}`);

test("parseSurgeList：类型行、裸域名、裸通配、裸 CIDR", () => {
  assert.deepEqual(pairs(parseSurgeList("DOMAIN,exact.com\n*.example.com\nplain.org\nIP-CIDR,10.0.0.0/8\n# comment")),
    ["DOMAIN:exact.com", "DOMAIN-WILDCARD:*.example.com", "DOMAIN-SUFFIX:plain.org", "IP-CIDR:10.0.0.0/8"]);
});

test("parseClashYaml：domain 行为与 classical 行", () => {
  const text = "payload:\n  - '+.a.com'\n  - 'b.com'\n  - '*.c.com'\n  - 'DOMAIN-SUFFIX,d.com'\n  - '1.2.3.0/24'";
  assert.deepEqual(pairs(parseClashYaml(text)),
    ["DOMAIN-SUFFIX:a.com", "DOMAIN:b.com", "DOMAIN-WILDCARD:*.c.com", "DOMAIN-SUFFIX:d.com", "IP-CIDR:1.2.3.0/24"]);
});

test("parseQX：HOST 系列映射并剥掉策略", () => {
  assert.deepEqual(pairs(parseQX("HOST-SUFFIX,a.com,proxy\nIP6-CIDR,2001:db8::/32,proxy")),
    ["DOMAIN-SUFFIX:a.com", "IP-CIDR6:2001:db8::/32"]);
});

test("parseSukkaDomainset：. 与 +. 都是后缀，裸域名是精确", () => {
  assert.deepEqual(pairs(parseSukkaDomainset(".a.com\n+.b.com\nc.com\n*.d.com")),
    ["DOMAIN-SUFFIX:a.com", "DOMAIN-SUFFIX:b.com", "DOMAIN:c.com", "DOMAIN-WILDCARD:*.d.com"]);
});

test("parseAdGuard：block 只收拦截、allow 只收 @@ 例外", () => {
  const text = "||ads.com^\n@@||good.com^\n||1.2.3.4^";
  assert.deepEqual(pairs(parseAdGuard(text)), ["DOMAIN-SUFFIX:ads.com", "IP-CIDR:1.2.3.4/32"]);
  assert.deepEqual(pairs(parseAdGuard(text, [], "allow")), ["DOMAIN-SUFFIX:good.com"]);
});

// DLC 测试用本地 fetch 桩按分类名返回夹具文本（dlcEntries 走 fetchText → 全局 fetch）
const DLC_FIXTURES = {
  alpha: "example.com\nfull:exact.com\nkeyword:kw\nregexp:^ads\\.\ninclude:beta\n",
  beta: "sub.beta.com\n",
  gamma: "include:delta @cn\n",
  delta: "a.com @cn\nb.com @us\nc.com\n",
};
globalThis.fetch = async (url) => {
  const cat = String(url).split("/data/").pop();
  if (DLC_FIXTURES[cat] !== undefined) return { ok: true, status: 200, text: async () => DLC_FIXTURES[cat] };
  return { ok: false, status: 404, text: async () => "" };
};

test("parseDLC：四种条目类型与 include 展开", async () => {
  const got = pairs(await parseDLC("alpha"));
  for (const want of ["DOMAIN-SUFFIX:example.com", "DOMAIN:exact.com", "DOMAIN-KEYWORD:kw", "DOMAIN-REGEX:^ads\\.", "DOMAIN-SUFFIX:sub.beta.com"])
    assert.ok(got.includes(want), `missing ${want}`);
});

test("parseDLC：include 属性过滤（@cn 只收带 cn 标记的条目）", async () => {
  assert.deepEqual(pairs(await parseDLC("gamma")), ["DOMAIN-SUFFIX:a.com"]);
});

const fullModel = () => sortedModel([
  { type: "DOMAIN", value: "d.com" }, { type: "DOMAIN-SUFFIX", value: "s.com" }, { type: "DOMAIN-KEYWORD", value: "kw" },
  { type: "DOMAIN-WILDCARD", value: "*.w.com" }, { type: "DOMAIN-REGEX", value: "^r" }, { type: "USER-AGENT", value: "UA" },
  { type: "URL-REGEX", value: "^u" }, { type: "IP-CIDR", value: "1.0.0.0/24" }, { type: "IP-CIDR6", value: "2001:db8::/32" },
  { type: "IP-ASN", value: "AS123" }, { type: "PROCESS-NAME", value: "proc" },
]);

test("emitSurgeLike：含 WILDCARD/PROCESS-NAME，不含 REGEX", () => {
  const { counts } = emitSurgeLike("T", fullModel());
  assert.equal(counts["DOMAIN-WILDCARD"], 1); assert.equal(counts["PROCESS-NAME"], 1);
  assert.equal(counts["DOMAIN-REGEX"], undefined);
});

test("emitClash：Stash 留 USER-AGENT 无 REGEX；Mihomo 留 REGEX 无 USER-AGENT", () => {
  const stash = emitClash("T", fullModel(), true);
  assert.equal(stash.counts["USER-AGENT"], 1); assert.equal(stash.counts["DOMAIN-REGEX"], undefined);
  const mihomo = emitClash("T", fullModel(), false, true);
  assert.equal(mihomo.counts["DOMAIN-REGEX"], 1); assert.equal(mihomo.counts["USER-AGENT"], undefined);
});

test("emitQX：HOST 命名，无 PROCESS-NAME", () => {
  const { counts, text } = emitQX("MyRule", fullModel());
  assert.equal(counts["HOST-WILDCARD"], 1); assert.equal(counts["PROCESS-NAME"], undefined);
  assert.ok(text.includes("HOST,s.com".replace("s.com", "d.com")) || text.includes(",MyRule"));
});

test("emitEgern：set 命名，无 regex 集", () => {
  const { counts } = emitEgern("T", fullModel());
  assert.equal(counts["domain_wildcard_set"], 1); assert.equal(counts["domain_regex_set"], undefined);
});

test("emitSingBox：domain_regex 保留、ip_cidr 合并 v4+v6、无 user_agent", () => {
  const { counts, text } = emitSingBox("T", fullModel());
  assert.equal(counts["domain_regex"], 1); assert.equal(counts["ip_cidr"], 2);
  const parsed = JSON.parse(text);
  assert.equal(parsed.rules[0].user_agent, undefined); assert.equal(parsed.rules[0].domain_suffix[0], "s.com");
});

test("pruneCovered：剪除被后缀覆盖的 DOMAIN 与冗余子后缀", () => {
  const m = sortedModel([
    { type: "DOMAIN", value: "a.example.com" }, { type: "DOMAIN", value: "example.com" }, { type: "DOMAIN", value: "other.org" },
    { type: "DOMAIN-SUFFIX", value: "example.com" }, { type: "DOMAIN-SUFFIX", value: "sub.example.com" }, { type: "DOMAIN-SUFFIX", value: "foo.bar" },
  ]);
  assert.equal(pruneCovered(m), 3);
  assert.deepEqual(m.get("DOMAIN"), ["other.org"]);
  assert.deepEqual(m.get("DOMAIN-SUFFIX"), ["example.com", "foo.bar"]);
});

test("文件头：meta 时带 SOURCES/LICENSE，无 meta 时不带", () => {
  const meta = { sources: ["https://x/1"], licenses: ["MIT"] };
  assert.ok(emitSurgeLike("T", fullModel(), meta).text.includes("# SOURCES: https://x/1"));
  assert.ok(!emitSurgeLike("T", fullModel()).text.includes("# SOURCES:"));
});
