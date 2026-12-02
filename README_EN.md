# MultiClientProxyCore · Multi-Client Proxy Rule Core

[简体中文](README.md) | **English**

[![Stars](https://img.shields.io/github/stars/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/stargazers)
[![Forks](https://img.shields.io/github/forks/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/network/members)
[![Sync](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml/badge.svg)](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml)
[![Last commit](https://img.shields.io/github/last-commit/Valiumlove/MultiClientProxyCore/main?label=last%20commit)](https://github.com/Valiumlove/MultiClientProxyCore/tree/main)
[![jsdelivr stats](https://data.jsdelivr.com/v1/package/gh/Valiumlove/MultiClientProxyCore/badge?style=rounded)](https://www.jsdelivr.com/package/gh/Valiumlove/MultiClientProxyCore)

**MultiClientProxyCore is a multi-client proxy rule build system: every day it fetches the same rule data directly from the original upstream sources and automatically generates eight ready-to-subscribe rule sets, each in its client's native syntax — with no third-party aggregator in between.**

**🌐 Companion website: [Lanxu Space](https://lanxu-space.pages.dev) — browse rules, modules and icon sets online, with one-click copy.**

> Find it useful? Give it a ⭐ **Star** — it also helps more people discover this repository.

## Supported clients

| Client | Format | Directory | Upstream product |
| --- | --- | --- | --- |
| Surge | `.list` | `rules/Surge/` | `rules` |
| Mihomo (Clash Meta) | `.yaml` | `rules/Mihomo/` | `classical` |
| Quantumult X | `.list` | `rules/QuantumultX/` | `rules` |
| Loon | `.list` | `rules/Loon/` | `rules` |
| Shadowrocket | `.list` | `rules/Shadowrocket/` | `rules` |
| Stash | `.yaml` | `rules/Stash/` | `classical` |
| Sing-box | `.json` | `rules/SingBox/` | `source` |
| Egern | `.yaml` | `rules/Egern/` | `rules` |

> One file per rule set, named after the upstream rule (e.g. `Advertising.list`, `Direct.yaml`). Each client directory also contains an auto-generated `README.md` with copy-paste import snippets and links to every rule set.

## Quick start

- 🌐 **Browse online**: [Lanxu Space](https://lanxu-space.pages.dev) — search rules, modules, rewrites and icon sets in one place, one-click import
- 📥 **Subscription URL template**:

```
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/<Client>/<RuleName>.<ext>
```

If `raw.githubusercontent.com` is unstable from your network, use the jsDelivr mirror:

```
https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@release/rules/<Client>/<RuleName>.<ext>
```

> 🗜️ **Binary formats recommended for large sets**: large rule sets such as `Advertising` and `ChinaIPs` also ship as compiled binaries (`.srs` for SingBox, `.mrs` for Mihomo) that load faster and use less memory: `https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/binary/SingBox/<RuleName>.srs` and `.../binary/Mihomo/<RuleName>.mrs`, compiled daily alongside the text versions. Note: rule sets containing keyword/regex entries have no domain `.mrs` (they cannot be represented losslessly) — use the text version for those; see `binary/README.md` for details.
> Subscription links now point to the `release` artifact branch (the same build output as `main`, synced daily); previously published `main`-branch links keep working and do not need to be replaced.

Full rule link tables per client:

| Client | Rule directory (import snippets + all rule links) |
| --- | --- |
| Surge | [rules/Surge/README.md](rules/Surge/README.md) |
| Mihomo (Clash Meta) | [rules/Mihomo/README.md](rules/Mihomo/README.md) |
| Quantumult X | [rules/QuantumultX/README.md](rules/QuantumultX/README.md) |
| Loon | [rules/Loon/README.md](rules/Loon/README.md) |
| Shadowrocket | [rules/Shadowrocket/README.md](rules/Shadowrocket/README.md) |
| Stash | [rules/Stash/README.md](rules/Stash/README.md) |
| Sing-box | [rules/SingBox/README.md](rules/SingBox/README.md) |
| Egern | [rules/Egern/README.md](rules/Egern/README.md) |

### Import examples

Surge:

```ini
[Rule]
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Surge/Advertising.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Surge/Direct.list,DIRECT
```

Mihomo / Stash:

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

Quantumult X:

```ini
[filter_remote]
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/QuantumultX/Advertising.list, tag=Advertising, force-policy=reject, update-interval=86400
```

Sing-box:

```json
{
  "type": "remote",
  "tag": "advertising",
  "format": "source",
  "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Advertising.json",
  "download_detour": "direct"
}
```

Egern:

```yaml
rules:
  - rule_set: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Egern/Advertising.yaml"
    policy: Reject
    update_interval: 86400
```

> Syntax differs considerably between clients and versions; the snippets above are minimal examples — refer to each client's own documentation for details.

## Architecture & differentiation

```
Original upstreams (ACL4SSR / v2fly / SukkaW / LM-Firefly / Loyalsoldier, …)
        │  Build triggered daily at 08:17 (Beijing time) by GitHub Actions
        ▼
Direct fetch with fallback ── raw + jsDelivr dual channel; a rule that
                             cannot be fetched is carried over, never dropped
        ▼
Semantic normalization ── one parser for each upstream's format and
                          semantics (v2fly categories, +. suffixes,
                          AdGuard syntax, …)
        ▼
Native generation ── output per client syntax: .list / .yaml / .json
        ▼
Index & state ── index/ subscription indexes + state.json checksums
                 (file size, SHA-256)
        ▼
Distribution ── GitHub raw / jsDelivr CDN / Lanxu Space search & import
```

Unlike rule repositories that collect ready-made files, the point here is the build itself:

- **One dataset, eight consistent builds**: every client's version of a rule comes from the same build and the same upstream snapshot — no version skew between clients.
- **Straight from upstream, no aggregator**: nothing is redistributed second-hand through a third-party aggregation site, so upstream changes land the same day.
- **Failures never drop rules**: when a rule cannot be built in a given run, its previous version is carried over and kept in the index instead of silently disappearing from your subscription.
- **No rewrite without change**: a rule file is only rewritten when upstream actually changed it. Occasionally a commit therefore contains only `index/` / `state.json` metadata.

## Build status

The build is public — don't take the badges' word for it:

- **Build history**: [GitHub Actions runs](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml) — every build's outcome and full log; the build success rate is whatever that history shows.
- **Current state**: [state.json](state.json) — records the file path, size and SHA-256 of every rule for every client, so you can verify that the file you downloaded matches the repository. (About 3.2 MB; GitHub's API does not return content previews for files over 1 MB, so an empty preview is expected — download it or use the raw link to inspect it.)
- **Subscription indexes**: [index/](index/) — the per-client index files that front-ends such as Lanxu Space load from.
- **CDN distribution requests**: the jsDelivr badge above reflects requests for this repository's files served via jsDelivr (repository-level statistics, covering rule files, indexes and more). It is not a count of unique users or of subscription calls alone — and it is a signal independent of repository page views.

## How it differs from existing solutions

The upstream projects are excellent in their own right, and this project builds on them. The difference is the shape:

| Dimension | Subscribing to a single upstream (e.g. SukkaW, ACL4SSR) | MultiClientProxyCore |
| --- | --- | --- |
| Client coverage | Each focuses on 1–2 clients | One dataset generated into 8 clients' native formats |
| Best for | Single-client users — subscribing upstream directly is perfectly fine | People using several clients, or sharing configs with others |
| Update cadence | Each upstream maintains its own schedule | One daily build; all eight clients updated to the same upstream snapshot at the same time |
| When an upstream breaks | That subscription simply stops working | Dual-channel fetch fallback; failed builds carry the previous version over instead of dropping it |
| Finding & importing rules | Hunt through each project's repository file by file | One-stop search and one-click import on Lanxu Space; full link tables in every client directory |

## Rule types by client

The table below shows **which rule types this builder actually emits for each client** (not each client's full capability list). Types present in the unified model but not emitted for a client never disappear silently: the per-rule `dropped` field in `index/<client>.json` records exactly how many entries were not emitted.

| Rule type | Surge | Loon | Shadowrocket | QuantumultX | Stash | Mihomo | Egern | SingBox |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DOMAIN | ✓ | ✓ | ✓ | ✓ (HOST) | ✓ | ✓ | ✓ | ✓ |
| DOMAIN-SUFFIX | ✓ | ✓ | ✓ | ✓ (HOST-SUFFIX) | ✓ | ✓ | ✓ | ✓ |
| DOMAIN-KEYWORD | ✓ | ✓ | ✓ | ✓ (HOST-KEYWORD) | ✓ | ✓ | ✓ | ✓ |
| DOMAIN-WILDCARD | ✓ | ✓ | ✓ | ✓ (HOST-WILDCARD) | ✓ | ✓ | ✓ | — |
| DOMAIN-REGEX | — | — | — | — | — | ✓ | — | ✓ |
| USER-AGENT | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ | — |
| URL-REGEX | ✓ | ✓ | ✓ | — | — | — | ✓ | — |
| IP-CIDR | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| IP-CIDR6 | ✓ | ✓ | ✓ | ✓ (IP6-CIDR) | ✓ | ✓ | ✓ | ✓ (merged into ip_cidr) |
| IP-ASN | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| PROCESS-NAME | ✓ | ✓ | ✓ | — | — | — | — | ✓ |

Notes: DOMAIN-WILDCARD in Loon requires Loon 3.5.3 or later; older versions cannot parse those lines. DOMAIN-REGEX for Mihomo is emitted for its classical behavior only.

## Rename & removal notice

The following rule sets will be renamed in the **next build cycle**, and their subscription URLs will change accordingly: `Apple APNs` → `AppleAPNs`; `Assassin'sCreed-Odyssey` → `AssassinsCreed-Odyssey`; `Assassin'sCreed-Origins` → `AssassinsCreed-Origins`. After the rename, files at the old URLs will be kept for one additional release cycle before removal — please switch your subscriptions to the new URLs during that window.

In the same batch: `HBOHK` and `HuluUSA` were removed — no maintained regional source exists for them (the candidate source, blackmatrix7/ios_rule_script, has been archived and is no longer updated, so it was not adopted). `HBOUSA` and `HuluJP` now use only their regional sources (orsonleu and ACL4SSR respectively) instead of being diluted with generic lists.

## FAQ

**Why not just use SukkaW / ACL4SSR directly?**
If you only use one client, subscribing to the upstream directly is a great choice — the data here comes from those projects in the first place. This project simply turns "the same data, usable in every client" into an automatic pipeline. The cost it removes is maintaining several separate upstream subscriptions when you run two or three clients, or share configs with people who do.

**Do you maintain the rule content yourself?**
No. The content comes from upstream open-source projects; this project fetches it, normalizes its semantics and builds it for eight clients. The 1,184 rule sets are not hand-reviewed one by one. If you spot a content problem, please report it to the corresponding upstream as well — and feel free to open an issue here so we can pin down whether it is a content issue or a build issue.

**After format conversion, are the rule semantics identical to upstream?**
We make no such claim. The conversion handles each upstream's semantic conventions case by case (for example how v2fly categories expand, Loyalsoldier's `+.` suffix semantics, AdGuard's `||domain^` syntax), but known differences remain: the Advertising rule's exact-domain (`DOMAIN`) count is currently 1,332 against 226,325 suffix (`DOMAIN-SUFFIX`) entries — suffix coverage is nearly identical to what early aggregator sites produced, the exact-domain count is not — and 22 rule sets, whose upstream sources were never disclosed or whose category names cannot be mapped, are carried over long-term from a frozen previous version instead of being rebuilt; each is marked `stale` with a `frozen_since` date in the index. The item-by-item list and the difference data are in [docs/compatibility-exceptions.md](docs/compatibility-exceptions.md). The build script and state.json are public; you are welcome to verify.

**If an upstream goes down, will my subscription break?**
Not because of a single failed build. Fetching uses both raw and jsDelivr channels, and a rule that cannot be built in a run is carried over from its previous version and kept in the index, marked `stale` with a `frozen_since` date. To state it plainly: the 22 known rule sets are not a short-term carry-over — 13 of them, whose original aggregation sources were never disclosed, have been frozen since 2026-08-27, and 9, whose v2fly category names cannot be mapped, since late November 2026. They stay in the index only so existing subscriptions keep working, not because their content is fresh; see [docs/compatibility-exceptions.md](docs/compatibility-exceptions.md) for the item-by-item list. Occasional carry-overs of any other rule normally recover in the next daily build.

**How often is it updated?**
Automatically every day at 08:17 (Beijing time), and manually triggerable. Rule files whose content did not change are not rewritten, so some commits contain only `index/` and `state.json` metadata.

**Can I request a feature or report a problem?**
Yes — issues and PRs are welcome; see the next section.

> [!CAUTION]
>
> **Maintainer's position: please do not repost or publish this repository to mainland China.** This is a statement of the maintainer's position on their own compilation and distribution; it does not modify any right granted by an upstream license. See [CAUTION](CAUTION).

## Contributing & license

- **Issues / PRs**: build-script, format-conversion and upstream category-mapping problems are handled in this repository; problems with rule content itself are best reported to the corresponding upstream project.
- **Do not hand-edit** `rules/`, `index/` or `state.json`: they are fully generated by the build pipeline, and manual edits will be overwritten by the next build.
- **License**: the original build scripts and documentation are under the MIT License (see [LICENSE](LICENSE) and [LICENSES/CODE-MIT.txt](LICENSES/CODE-MIT.txt)); rule data remains under each upstream project's own license (see [LICENSES/THIRD-PARTY-NOTICES.md](LICENSES/THIRD-PARTY-NOTICES.md)), and this project claims no rights over upstream data.

## Acknowledgements

Rule data is fetched directly from upstream open-source projects including [ACL4SSR](https://github.com/ACL4SSR/ACL4SSR), [v2fly/domain-list-community](https://github.com/v2fly/domain-list-community), [LM-Firefly/Rules](https://github.com/LM-Firefly/Rules), [SukkaW/Surge](https://github.com/SukkaW/Surge) and [Loyalsoldier/surge-rules](https://github.com/Loyalsoldier/surge-rules). Thanks to their maintainers.
