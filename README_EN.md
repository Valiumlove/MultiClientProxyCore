# MultiClientProxyCore · Multi-Client Proxy Rule Core

[简体中文](README.md) | **English**

[![Stars](https://img.shields.io/github/stars/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/stargazers)
[![Forks](https://img.shields.io/github/forks/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/network/members)
[![Sync](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml/badge.svg)](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml)
[![Last build](https://img.shields.io/github/last-commit/Valiumlove/MultiClientProxyCore/main?label=last%20build)](https://github.com/Valiumlove/MultiClientProxyCore/tree/main)
[![jsdelivr stats](https://data.jsdelivr.com/v1/package/gh/Valiumlove/MultiClientProxyCore/badge?style=rounded)](https://www.jsdelivr.com/package/gh/Valiumlove/MultiClientProxyCore)

**1,186 rule sets × 8 clients, fetched directly from the original upstream sources and rebuilt automatically every day** — ready to subscribe in Surge / Mihomo / Quantumult X / Loon / Shadowrocket / Stash / Sing-box / Egern.

- 🌐 **Browse online**: [Lanxu Space](https://lanxu-space.pages.dev) — search rules, modules and rewrites in one place, one-click import
- 🔄 **Updates**: GitHub Actions rebuilds from the original upstreams every day at **08:00 (Beijing time)**; can also be triggered manually
- 🧱 **Self-built pipeline**: no dependency on any third-party aggregator — every rule is fetched from its upstream and generated in each client's native syntax
- 📌 **Principle**: a rule file is only rewritten when its content actually changes upstream. Occasionally a commit contains only `index/` / `state.json` metadata (no rule content changed)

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

> One file per rule set, named after the upstream rule (e.g. `Advertising.list`, `Direct.yaml`).
> Each client directory also contains an auto-generated [`README.md`](rules/Surge/README.md) with **copy-paste import snippets** and raw links to every rule set.


## Open a client's rule directory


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


## Usage

Raw URL template:

```
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/<Client>/<RuleName>.<ext>
```

If `raw.githubusercontent.com` is unstable from your network, use the jsDelivr mirror:

```
https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@main/rules/<Client>/<RuleName>.<ext>
```

### Surge

```ini
[Rule]
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Advertising.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Direct.list,DIRECT
```

### Mihomo / Stash

```yaml
rule-providers:
  advertising:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Mihomo/Advertising.yaml"
    path: ./ruleset/advertising.yaml
    interval: 86400

rules:
  - RULE-SET,advertising,REJECT
```

### Quantumult X

```ini
[filter_remote]
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Advertising.list, tag=Advertising, force-policy=reject, update-interval=86400
```

### Sing-box

```json
{
  "type": "remote",
  "tag": "advertising",
  "format": "source",
  "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/SingBox/Advertising.json",
  "download_detour": "direct"
}
```

### Egern

```yaml
rules:
  - rule_set: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Egern/Advertising.yaml"
    policy: Reject
    update_interval: 86400
```

> Syntax differs considerably between clients and versions; the snippets above are minimal examples — refer to each client's own documentation for details.

> [!CAUTION]
>
> **Do not repost or publish this repository to mainland China in any form.**

## Acknowledgements

Rule data is fetched directly from upstream open-source projects including [ACL4SSR](https://github.com/ACL4SSR/ACL4SSR), [v2fly/domain-list-community](https://github.com/v2fly/domain-list-community), [LM-Firefly/Rules](https://github.com/LM-Firefly/Rules), [SukkaW/Surge](https://github.com/SukkaW/Surge) and [Loyalsoldier/surge-rules](https://github.com/Loyalsoldier/surge-rules). Thanks to their maintainers.
