# 兼容性例外清单 · Compatibility Exceptions

本文件逐条列出当前**无法由构建管线重新构建、暂时沿用上一版内容**的规则集，以及已知的内容差异。README 的 FAQ 只做概要说明，细节以本清单为准。

*This document lists, item by item, the rule sets that the build pipeline currently cannot rebuild and therefore carries over from their previous version, together with known content differences. The README FAQ summarizes; this list is the detailed record.*

- 核对日期 / Verified: 2026-12-01
- 核对方法 / Method: 以 `config/providers.json` 的来源配置、`scripts/build.mjs` 的 v2fly DLC 分类解析逻辑（含显式映射表与候选名规则）、v2fly/domain-list-community 当前文件树，以及 `state.json` 的校验记录交叉核对。文件大小与 SHA-256 为 Surge 版当前沿用文件的数值；「沿用内容时间戳」为该文件头部的 `# UPDATED` 时间。
- 说明 / Note: 本清单会随上游变化。某条规则的来源被公开、或 v2fly DLC 新增对应分类后，下一次每日构建会自动恢复更新，该条目即应移除。

## A 组：上游来源未公开（13 条）

种子数据中没有可用的抓取地址（早期聚合站未披露其来源），因此无法重新构建。

| 规则 | 中文名 | 沿用内容时间戳 | 大小 (bytes) | SHA-256（前 12 位） |
| --- | --- | --- | --- | --- |
| AdvertisingMiTV | 小米电视广告 | 2026-11-17 15:37:27 | 45724 | 89e47a9f5f5d |
| AppStore | App Store | 2026-08-27 10:05:44 | 235 | d9f6a5aa6166 |
| AsianMedia | 亚洲媒体 | 2026-08-27 10:07:31 | 852 | 948a3b724096 |
| BuBeiDanCi | 不背单词 | 2026-08-27 10:06:21 | 276 | 9fe42c64c377 |
| ChinaIPTV | IPTV中国大陆地区 | 2026-08-27 10:16:54 | 74674 | f065d7c5bacf |
| GlobalIPTV | IPTV全球 | 2026-08-27 10:15:14 | 91146 | 0e3d34b28946 |
| GlobalScholar | 全球学术 | 2026-11-17 19:02:52 | 9157 | 698ee01f52e6 |
| GoogleVoice | Google Voice | 2026-08-27 10:16:50 | 217 | 412155b767ce |
| MicrosoftEdge | Microsoft Edge | 2026-08-27 10:01:14 | 319 | bb03460b140d |
| QuickConnect | QuickConnect | 2026-08-27 09:56:28 | 391 | d677faf856c3 |
| Siri | Siri | 2026-08-27 10:06:38 | 258 | 8ecfcd8c27c9 |
| TestFlight | TestFlight | 2026-08-27 09:56:12 | 265 | 66c79763ed51 |
| Weibo | 微博 | 2026-08-27 10:16:58 | 308 | 9ebf34c70cf7 |

## B 组：v2fly DLC 无对应分类（9 条）

来源仅指向 v2fly/domain-list-community，但按构建脚本的解析规则（显式映射 → 小写名 → 连字符名 → `category-` 前缀等候选）均未命中 DLC 当前文件树中的任何分类。

| 规则 | 中文名 | 沿用内容时间戳 | 大小 (bytes) | SHA-256（前 12 位） |
| --- | --- | --- | --- | --- |
| 1Password | 1Password密码管理 | 2026-10-29 11:25:31 | 666 | ec7896df855e |
| BestTV | 百视通 | 2026-08-27 10:01:56 | 376 | f5775022bdb4 |
| Brave | Brave 浏览器 | 2026-08-27 10:05:02 | 375 | 38252bf75f7b |
| DingDong | 叮咚买菜 | 2026-08-27 10:07:40 | 421 | 2c78d4d8a192 |
| GlobalNetDisk | 全球网盘服务 | 2026-10-29 10:39:36 | 1909 | 46352cc7646b |
| HKOpenTV | 香港开电视 | 2026-08-27 09:43:09 | 246 | ddd27b8f9e40 |
| LuckinCoffee | 瑞幸咖啡 | 2026-08-27 10:00:20 | 283 | 7443fa8441c2 |
| NowTV | Now TV | 2026-08-27 09:42:15 | 339 | 9d7b75e826bb |
| YundaExpress | 韵达快递 | 2026-08-27 09:41:14 | 440 | 4f4f62561b56 |

## 已知内容差异：Advertising

- 当前 `Advertising.list`（Surge 版，2026-12-01 实测）：精确域名 `DOMAIN` 1,332 条，后缀域名 `DOMAIN-SUFFIX` 226,325 条，另有 IP 类规则 1,318 条。
- 与早期聚合站产物的对比（2026-11-28 迁移至自建管线时测得）：精确域名约少 1.7 万条，后缀覆盖基本一致。差异原因是 Sukka 域集（domainset）格式变化导致一部分精确域名不再以相同形式提供，并非构建过程丢失。
- 该规则仍在每日正常构建，本条仅为差异说明，不属于沿用例外。
