# MultiClientProxyCore · 多客户端代理规则核心

**简体中文** | [English](README_EN.md)

[![Stars](https://img.shields.io/github/stars/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/stargazers)
[![Forks](https://img.shields.io/github/forks/Valiumlove/MultiClientProxyCore?style=flat)](https://github.com/Valiumlove/MultiClientProxyCore/network/members)
[![Sync](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml/badge.svg)](https://github.com/Valiumlove/MultiClientProxyCore/actions/workflows/sync.yml)
[![最新构建](https://img.shields.io/github/last-commit/Valiumlove/MultiClientProxyCore/main?label=最新构建)](https://github.com/Valiumlove/MultiClientProxyCore/tree/main)
[![jsdelivr stats](https://data.jsdelivr.com/v1/package/gh/Valiumlove/MultiClientProxyCore/badge?style=rounded)](https://www.jsdelivr.com/package/gh/Valiumlove/MultiClientProxyCore)

**1,186 条规则 × 8 个客户端，每天自动从原始上游直接抓取构建**，供 Surge / Mihomo / Quantumult X / Loon / Shadowrocket / Stash / Sing-box / Egern 直接订阅。

- 🌐 **在线浏览**：[Lanxu Space](https://lanxu-space.pages.dev) — 规则、模块、重写一站搜索，一键导入
- 🔄 **更新**：GitHub Actions 每天 **08:00（北京时间）** 自动从各原始上游直接抓取构建；也可手动触发
- 🧱 **自建管线**：不依赖任何第三方聚合站，逐条直抓上游、按各客户端原生语法生成
- 📌 **原则**：规则正文不变就不重写规则文件；只有上游确实改了才提交。偶尔会产生只含 `index/`、`state.json` 的元数据提交（正文不变）

> 觉得有用？点个 ⭐ **Star** 支持一下，也方便更多人搜到这个仓库。

## 支持的客户端

| 客户端 | 格式 | 目录 | 上游产物 |
| --- | --- | --- | --- |
| Surge | `.list` | `rules/Surge/` | `rules` |
| Mihomo（Clash Meta） | `.yaml` | `rules/Mihomo/` | `classical` |
| Quantumult X | `.list` | `rules/QuantumultX/` | `rules` |
| Loon | `.list` | `rules/Loon/` | `rules` |
| Shadowrocket | `.list` | `rules/Shadowrocket/` | `rules` |
| Stash | `.yaml` | `rules/Stash/` | `classical` |
| Sing-box | `.json` | `rules/SingBox/` | `source` |
| Egern | `.yaml` | `rules/Egern/` | `rules` |

> 每个规则集一个文件，文件名就是上游规则名（如 `Advertising.list`、`Direct.yaml`）。
> 每个客户端目录下还有一份自动生成的 [`README.md`](rules/Surge/README.md)，里面是**可直接复制的常用规则导入片段**和全部规则的 raw 链接。


## 直接打开各客户端规则目录


| 客户端 | 规则目录（含复制导入示例 + 全部规则链接） |
| --- | --- |
| Surge | [rules/Surge/README.md](rules/Surge/README.md) |
| Mihomo（Clash Meta） | [rules/Mihomo/README.md](rules/Mihomo/README.md) |
| Quantumult X | [rules/QuantumultX/README.md](rules/QuantumultX/README.md) |
| Loon | [rules/Loon/README.md](rules/Loon/README.md) |
| Shadowrocket | [rules/Shadowrocket/README.md](rules/Shadowrocket/README.md) |
| Stash | [rules/Stash/README.md](rules/Stash/README.md) |
| Sing-box | [rules/SingBox/README.md](rules/SingBox/README.md) |
| Egern | [rules/Egern/README.md](rules/Egern/README.md) |


## 使用方法

Raw 地址模板：

```
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/<客户端>/<规则名>.<扩展名>
```

国内访问 `raw.githubusercontent.com` 不稳定时，可用 jsDelivr 镜像：

```
https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@main/rules/<客户端>/<规则名>.<扩展名>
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

> 各客户端语法版本差异较大，上面只是最小示例，具体请以对应客户端文档为准。

> [!CAUTION]
>
> **禁止任何形式转载或发布至中国大陆地区**

## 致谢

规则数据直接抓取自 [ACL4SSR](https://github.com/ACL4SSR/ACL4SSR)、[v2fly/domain-list-community](https://github.com/v2fly/domain-list-community)、[LM-Firefly/Rules](https://github.com/LM-Firefly/Rules)、[SukkaW/Surge](https://github.com/SukkaW/Surge)、[Loyalsoldier/surge-rules](https://github.com/Loyalsoldier/surge-rules) 等上游开源项目，在此致谢。
