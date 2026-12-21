# MultiClientProxyCore · 多客户端代理规则核心

**简体中文** | [English](README_EN.md)

> [Lanxu Space](https://lanxu-space.pages.dev) 一键导入 · 有用点个 Star 方便找回

[![Stars](https://img.shields.io/github/stars/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/stargazers)
[![Forks](https://img.shields.io/github/forks/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/network/members)
[![Sync](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml/badge.svg)](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml)
[![Last commit](https://img.shields.io/github/last-commit/Valiumlove/MultiClientProxyCore/main?label=最近提交)](https://github.com/Valiumlove/MultiClientProxyCore/tree/main)
[![jsdelivr stats](https://data.jsdelivr.com/v1/package/gh/Valiumlove/MultiClientProxyCore/badge?style=rounded)](https://www.jsdelivr.com/package/gh/Valiumlove/MultiClientProxyCore)

**MultiClientProxyCore 是一个多客户端代理规则构建系统：每天从原始上游直接抓取同一份规则数据，按各客户端的原生语法，自动生成 8 份可直接订阅的规则集——全程不经过任何第三方聚合站。**

**🌐 配套网站：[Lanxu Space](https://lanxu-space.pages.dev) —— 规则、模块、图标集在线浏览，一键复制，点开就能用。**

> 觉得有用？点个 ⭐ **Star** 支持一下，也方便更多人搜到这个仓库。

## 支持的客户端

| 客户端 | 格式 | 目录 | 上游产物 |
| --- | --- | --- | --- |
| Surge | `.list` | `rules/Surge/` | `rules` |
| Mihomo (Clash Meta) | `.yaml` | `rules/Mihomo/` | `classical` |
| Quantumult X | `.list` | `rules/QuantumultX/` | `rules` |
| Loon | `.list` | `rules/Loon/` | `rules` |
| Shadowrocket | `.list` | `rules/Shadowrocket/` | `rules` |
| Stash | `.yaml` | `rules/Stash/` | `classical` |
| Sing-box | `.json` | `rules/SingBox/` | `source` |
| Egern | `.yaml` | `rules/Egern/` | `rules` |

> 一条规则一个文件，以上游规则名命名（如 `Advertising.list`、`Direct.yaml`）。每个客户端目录下都有一份自动生成的 `README.md`，含可直接复制的导入片段与全部规则的链接。

## 立即使用

- 🌐 **在线浏览**：[Lanxu Space](https://lanxu-space.pages.dev) — 规则、模块、重写、图标集一站搜索，一键导入
- 📥 **订阅链接模板**：

```
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/<客户端>/<规则名>.<扩展名>
```

`raw.githubusercontent.com` 访问不稳定时，用 jsDelivr 镜像：

```
https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@release/rules/<客户端>/<规则名>.<扩展名>
```

> 🗜️ **大列表推荐二进制格式**：`Advertising`、`ChinaIPs` 这类大规则集另有编译好的二进制版（SingBox 的 `.srs`、Mihomo 的 `.mrs`），客户端加载更快、内存占用更小，地址为 `https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/binary/SingBox/<规则名>.srs` 与 `.../binary/Mihomo/<规则名>.mrs`，每日随文本版同步编译。注意：含关键词/正则条目的规则没有 `.mrs` 域名集（无法无损表示），这类规则请用文本版；明细见 `binary/README.md`。
> 订阅链接现已指向 `release` 产物分支（与 `main` 为同一批构建产物、每日同步）；此前发布的 `main` 分支链接仍可正常使用，不必急着更换。

各客户端的完整规则链接表：

| 客户端 | 规则目录（导入片段 + 全部规则链接） |
| --- | --- |
| Surge | [rules/Surge/README.md](rules/Surge/README.md) |
| Mihomo (Clash Meta) | [rules/Mihomo/README.md](rules/Mihomo/README.md) |
| Quantumult X | [rules/QuantumultX/README.md](rules/QuantumultX/README.md) |
| Loon | [rules/Loon/README.md](rules/Loon/README.md) |
| Shadowrocket | [rules/Shadowrocket/README.md](rules/Shadowrocket/README.md) |
| Stash | [rules/Stash/README.md](rules/Stash/README.md) |
| Sing-box | [rules/SingBox/README.md](rules/SingBox/README.md) |
| Egern | [rules/Egern/README.md](rules/Egern/README.md) |

### 导入示例

Surge：

```ini
[Rule]
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Surge/Advertising.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Surge/Direct.list,DIRECT
```

Mihomo / Stash：

```yaml
rule-providers:
  advertising:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Mihomo/Advertising.yaml"
    path: ./ruleset/advertising.yaml
    interval: 86400

rules:
  - RULE-SET,advertising,REJECT
```

Quantumult X：

```ini
[filter_remote]
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/QuantumultX/Advertising.list, tag=Advertising, force-policy=reject, update-interval=86400
```

Sing-box：

```json
{
  "type": "remote",
  "tag": "advertising",
  "format": "source",
  "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Advertising.json",
  "download_detour": "direct"
}
```

Egern：

```yaml
rules:
  - rule_set: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Egern/Advertising.yaml"
    policy: Reject
    update_interval: 86400
```

> 各客户端、各版本语法差异较大，以上为最小示例，具体以各客户端自己的文档为准。

## 核心架构与差异化

```
原始上游（ACL4SSR / v2fly / SukkaW / LM-Firefly / Loyalsoldier 等）
        │  每日 08:17（北京时间）由 GitHub Actions 触发构建
        ▼
直抓与兜底 ── raw 与 jsDelivr 双通道抓取；抓不到的规则沿用上一版，不丢弃
        ▼
语义归一化 ── 统一处理各上游的格式与语义约定（v2fly 分类、+. 后缀、AdGuard 语法等）
        ▼
八端原生生成 ── 按每个客户端的语法分别输出 .list / .yaml / .json
        ▼
索引与状态 ── index/ 订阅索引 + state.json 校验记录（文件大小、SHA-256）
        ▼
分发 ── GitHub raw / jsDelivr CDN / Lanxu Space 在线检索与一键导入
```

与「收集现成文件」的规则仓库不同，这里的重点是构建过程本身：

- **一份数据、八端一致**：同一条规则在 8 个客户端里的版本来自同一次构建、同一份上游快照，不会出现各端新旧参差。
- **直抓上游、不经聚合**：不依赖任何第三方聚合站的二次分发，上游更新当天即可同步。
- **失效不丢规则**：某条规则当次构建失败时，自动沿用上一版内容并保留在索引中，不会让订阅静默缺失。
- **正文不变不重写**：只有上游确实变更，才更新规则文件；偶尔会产生只含 `index/`、`state.json` 的元数据提交。

## 自动构建状态

构建过程是公开的，不用只看徽章：

- **构建记录**：[GitHub Actions 运行历史](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml) — 每次构建的成败与完整日志可查，构建成功率以该历史为准。
- **当前状态**：[state.json](state.json) — 记录每个客户端、每条规则的文件路径、大小与 SHA-256 校验值，可自行核对本地拿到的文件是否与仓库一致。（文件约 3.2 MB；GitHub 接口对超过 1 MB 的文件不返回内容预览，看起来为空是正常现象，请下载或用 raw 链接查看。）
- **订阅索引**：[index/](index/) — 各客户端的规则索引文件，Lanxu Space 等前端即基于此加载。
- **CDN 分发请求量**：上方 jsDelivr 徽章反映通过 jsDelivr 访问本仓库文件的请求情况（仓库级统计，包含规则、索引等各类文件），不等同于独立用户数或纯订阅调用量；它与「仓库浏览量」是两个相互独立的信号。

## 与现有方案的区别

上游项目本身都很优秀，本项目构建在它们之上，区别只在形态：

| 维度 | 直接订阅单个上游（如 SukkaW、ACL4SSR） | MultiClientProxyCore |
| --- | --- | --- |
| 客户端覆盖 | 各自专注 1–2 个客户端 | 同一份数据生成 8 个客户端的原生格式 |
| 适合人群 | 只用一个客户端的用户——直接订上游完全够用 | 同时使用多个客户端、或需要给他人分享配置的人 |
| 更新节奏 | 各上游独立维护，节奏不一 | 每日统一构建，八端同一时间更新到同一份上游快照 |
| 上游失效时 | 对应订阅直接不可用 | 双通道抓取兜底；构建失败沿用上一版，不静默丢失 |
| 检索与导入 | 到各项目仓库逐个找文件 | Lanxu Space 一站检索、一键导入；每个客户端目录附全量链接表 |

## 规则类型与客户端支持

下表是**本构建器对各客户端实际输出的规则类型**（不是客户端的全部能力清单）。模型中存在、但某客户端未输出的类型不会静默消失：未输出的条目数逐条记在 `index/<客户端>.json` 每条规则的 `dropped` 字段里。

| 规则类型 | Surge | Loon | Shadowrocket | QuantumultX | Stash | Mihomo | Egern | SingBox |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DOMAIN | ✓ | ✓ | ✓ | ✓（HOST） | ✓ | ✓ | ✓ | ✓ |
| DOMAIN-SUFFIX | ✓ | ✓ | ✓ | ✓（HOST-SUFFIX） | ✓ | ✓ | ✓ | ✓ |
| DOMAIN-KEYWORD | ✓ | ✓ | ✓ | ✓（HOST-KEYWORD） | ✓ | ✓ | ✓ | ✓ |
| DOMAIN-WILDCARD | ✓ | ✓ | ✓ | ✓（HOST-WILDCARD） | ✓ | ✓ | ✓ | — |
| DOMAIN-REGEX | — | — | — | — | — | ✓ | — | ✓ |
| USER-AGENT | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ | — |
| URL-REGEX | ✓ | ✓ | ✓ | — | — | — | ✓ | — |
| IP-CIDR | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| IP-CIDR6 | ✓ | ✓ | ✓ | ✓（IP6-CIDR） | ✓ | ✓ | ✓ | ✓（并入 ip_cidr） |
| IP-ASN | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| PROCESS-NAME | ✓ | ✓ | ✓ | — | — | — | — | ✓ |

注：Loon 的 DOMAIN-WILDCARD 需要 Loon 3.5.3 及以上版本，旧版本无法识别这类行；Mihomo 的 DOMAIN-REGEX 仅在其 classical 行为下输出。

## 更名与下线公告

以下规则集将在**下一构建周期**更名，订阅地址随之变化：`Apple APNs` → `AppleAPNs`；`Assassin'sCreed-Odyssey` → `AssassinsCreed-Odyssey`；`Assassin'sCreed-Origins` → `AssassinsCreed-Origins`。更名后，旧地址文件会再保留一个版本周期才下线，请在过渡期内改用新地址订阅。

同批调整：`HBOHK`、`HuluUSA` 因没有可靠的分区来源（候选来源 blackmatrix7/ios_rule_script 已归档停更，未予采用），已下线；`HBOUSA`、`HuluJP` 改为只用各自的分区来源（orsonleu 与 ACL4SSR），不再混入通用列表。

## FAQ

**为什么不直接用 SukkaW / ACL4SSR？**
只用一个客户端的话，直接订阅上游是很好的选择——本项目的数据本来就来自它们，本项目只是把「同一份数据、多端可用」这件事做成了自动管线。当你同时用两三个客户端、或者要把配置分享给用不同客户端的人时，逐个维护多份上游订阅的成本，就是这个项目想省掉的东西。

**规则内容是你维护的吗？**
不是。内容来自上游开源项目，本项目负责抓取、语义归一化与多端构建，不逐条人工审核 1,184 条规则。发现内容问题，建议优先反馈对应上游；也可以在本仓库提 Issue，我会协助定位是内容问题还是构建问题。

**格式转换之后，规则语义和上游完全一致吗？**
不做这种宣称。转换会逐项处理各上游的语义约定（例如 v2fly 分类的展开方式、Loyalsoldier 的 `+.` 后缀语义、AdGuard 的 `||域名^` 语法），但仍有已知差异：其一，Advertising 的精确域名（`DOMAIN`）条数与早期聚合站产物存在出入——当前为 1,332 条，后缀域名（`DOMAIN-SUFFIX`）226,325 条，后缀覆盖基本一致；其二，现有 22 条规则因上游未公开来源、或分类名无法映射，长期沿用冻结的旧版内容而非重新构建，索引中逐条标有 `stale` 与 `frozen_since`。逐条清单与差异数据见 [docs/compatibility-exceptions.md](docs/compatibility-exceptions.md)。构建脚本与 state.json 都是公开的，欢迎核对。

**上游挂了，我的订阅会断吗？**
不会因为单次构建失败就断。抓取走 raw 与 jsDelivr 双通道；某条规则当次构建不出来时，会自动沿用上一版内容并保留在索引中，索引里会逐条标注 `stale` 与冻结起始日期 `frozen_since`。需要如实说明的是：现有 22 条规则不是短期沿用——其中 13 条因原始聚合来源未公开、内容冻结于 2026-08-27，9 条因 v2fly 分类名无法映射、冻结于 2026-11 月下旬；它们保留在目录里只是为了不让既有订阅失效，不代表内容新鲜，逐条清单见 [docs/compatibility-exceptions.md](docs/compatibility-exceptions.md)。其余规则的偶发沿用通常在下一日构建时恢复。

**多久更新一次？**
每天 08:17（北京时间）自动构建，也可手动触发。正文没有变化的规则文件不会被重写，所以偶尔的提交只包含 `index/` 与 `state.json` 元数据。

**可以给这个项目提需求或报问题吗？**
欢迎 Issue 与 PR，详见下一节。

> [!CAUTION]
>
> **维护者立场：请勿将本仓库转发、发布至中国大陆境内。** 这是维护者对自身汇编与分发行为的立场声明，不改变上游许可证赋予任何人的权利；详见 [CAUTION](CAUTION)。

## 贡献指南与许可

- **提 Issue / PR**：构建脚本、格式转换、上游分类映射的问题在本仓库处理；规则内容本身的问题请优先反馈对应上游。
- **请勿手工编辑** `rules/`、`index/` 与 `state.json`：它们全部由构建管线自动生成，手工修改会在下一次构建时被覆盖。
- **许可**：原创构建脚本与文档采用 MIT 许可证（见 [LICENSE](LICENSE) 与 [LICENSES/CODE-MIT.txt](LICENSES/CODE-MIT.txt)）；规则数据遵循各上游项目各自的许可（清单见 [LICENSES/THIRD-PARTY-NOTICES.md](LICENSES/THIRD-PARTY-NOTICES.md)），本项目对上游数据不主张权利。

## 致谢

规则数据直接抓取自上游开源项目，包括 [ACL4SSR](https://github.com/ACL4SSR/ACL4SSR)、[v2fly/domain-list-community](https://github.com/v2fly/domain-list-community)、[LM-Firefly/Rules](https://github.com/LM-Firefly/Rules)、[SukkaW/Surge](https://github.com/SukkaW/Surge)、[Loyalsoldier/surge-rules](https://github.com/Loyalsoldier/surge-rules) 等，感谢各位维护者。
