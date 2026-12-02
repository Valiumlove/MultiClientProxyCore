# 第三方声明 · Third-Party Notices

本仓库的规则数据（`rules/`、`index/`）由构建管线直接抓取自下列上游项目及数据来源。各来源的许可证声明状态和适用范围见下表。相关数据的权利归其各自的权利人所有；本项目不主张对第三方上游数据享有版权或其他权利。本仓库原创代码与文档的许可见根目录 [LICENSE](../LICENSE)。

*Rule data in this repository (`rules/`, `index/`) is fetched directly from the upstream projects and data sources listed below; each source's license declaration status and scope are given in the table. Rights in the upstream data remain with their respective rights holders. This project does not claim copyright or other ownership rights over third-party upstream data. For this project's own code and documentation, see the root [LICENSE](../LICENSE).*

许可证信息核对于 2026-12-01（许可证名称与原文链接复核于 2026-12-02；其后因来源增删两次修订名单与计数，见文末变更记录）：33 个 GitHub 仓库的许可证信息以各仓库在 GitHub 上的声明为准；Telegram CIDR 列表以其官方发布页的声明状态为准。“使用规则集数量”为该上游在 `config/providers.json` 中出现的规则集数量。
*License information verified on 2026-12-01 (license names and full-text links re-checked on 2026-12-02; the source list and counts were revised the same day for source additions/removals, see the change log at the end): for the 33 GitHub repositories, as declared in each repository on GitHub; for the Telegram CIDR list, as the declaration status of its official publication page. "Rule sets used" counts how many rule sets in `config/providers.json` draw from that upstream.*

> ⚠️ **关于未声明许可证的来源**：下表标注「未声明许可证」的来源，是指截至本文件核查日期，未能在相应 GitHub 仓库的许可证声明中找到明确的开源许可证信息。不能仅凭仓库公开或未声明许可证，就推定相关数据可以自由复制、修改或再分发，也不能据此认定其属于公共领域。本项目不将这些数据纳入根目录 MIT 许可证的授权范围，也不声称已经取得相关数据的再分发授权。用量最大的是 LM-Firefly/Rules（430 个规则集），请勿误认为这些规则因被收录进本仓库而获得了 MIT 或其他授权。相关权利及授权情况应以实际权利人的声明和有效授权为准。根目录 LICENSE 中的 MIT 仅适用于本项目原创代码与文档，不适用于第三方规则数据。
>
> *Sources marked "No license declared" indicate that no explicit open-source license declaration was found in the corresponding GitHub repository as of the verification date. Public availability or the absence of a license declaration does not establish permission to copy, modify, or redistribute the data, nor does it establish that the data is in the public domain. This project does not include these data within the scope of the root MIT license and does not claim to have obtained redistribution authorization for them. The largest such source is LM-Firefly/Rules (430 rule sets). Inclusion in this repository does not grant MIT or any other license to those rules. Rights and permissions must be determined from the relevant rights holders' statements and valid authorizations. The MIT license in the root LICENSE applies only to this project's original code and documentation, not to third-party rule data.*

## 已核实 · Verified

| 上游项目 Upstream | 仓库 Repository | 许可证 License | 使用规则集数量 Rule sets used |
| --- | --- | --- | --- |
| ACL4SSR | https://github.com/ACL4SSR/ACL4SSR | [CC BY-SA 4.0](https://github.com/ACL4SSR/ACL4SSR/blob/master/LICENCE) | 118 |
| v2fly/domain-list-community | https://github.com/v2fly/domain-list-community | [MIT](https://github.com/v2fly/domain-list-community/blob/master/LICENSE) | 982 |
| SukkaW/Surge | https://github.com/SukkaW/Surge | [AGPL-3.0](https://github.com/SukkaW/Surge/blob/master/LICENSE)（例外见说明） | 17（经 ruleset.skk.moe 分发） |
| Loyalsoldier/surge-rules | https://github.com/Loyalsoldier/surge-rules | [GPL-3.0](https://github.com/Loyalsoldier/surge-rules/blob/master/LICENSE) | 6 |
| Loyalsoldier/clash-rules | https://github.com/Loyalsoldier/clash-rules | [GPL-3.0](https://github.com/Loyalsoldier/clash-rules/blob/master/LICENSE) | 8 |
| LM-Firefly/Rules | https://github.com/LM-Firefly/Rules | 未在其仓库中声明许可证 · No license declared in its repository | 430 |
| sve1r/Rules-For-Quantumult-X | https://github.com/sve1r/Rules-For-Quantumult-X | [MIT](https://github.com/sve1r/Rules-For-Quantumult-X/blob/main/LICENSE) | 23 |
| dler-io/Rules | https://github.com/dler-io/Rules | 未在其仓库中声明许可证 · No license declared in its repository | 12 |
| GeQ1an/Rules | https://github.com/GeQ1an/Rules | 未在其仓库中声明许可证 · No license declared in its repository | 9 |
| Hackl0us/SS-Rule-Snippet | https://github.com/Hackl0us/SS-Rule-Snippet | 声明存在冲突：LICENSE 文件为 AGPL-3.0；README 标注 CC BY-NC-SA 4.0，见说明 | 7 |
| VPSDance/ai-proxy-rules | https://github.com/VPSDance/ai-proxy-rules | [MIT](https://github.com/VPSDance/ai-proxy-rules/blob/main/LICENSE) | 4 |
| AdguardTeam/AdGuardSDNSFilter | https://github.com/AdguardTeam/AdGuardSDNSFilter | [GPL-3.0](https://github.com/AdguardTeam/AdGuardSDNSFilter/blob/master/LICENSE) | 2 |
| an0na/R | https://github.com/an0na/R | 未在其仓库中声明许可证 · No license declared in its repository | 2 |
| NobyDa/Script | https://github.com/NobyDa/Script | [GPL-3.0](https://github.com/NobyDa/Script/blob/master/LICENSE) | 1 |
| jinxinkai/clash-ai-rules | https://github.com/jinxinkai/clash-ai-rules | 未在其仓库中声明许可证 · No license declared in its repository | 2 |
| Elysian-Realme/FuGfConfig | https://github.com/Elysian-Realme/FuGfConfig | [MIT](https://github.com/Elysian-Realme/FuGfConfig/blob/main/LICENSE) | 2 |
| FQrabbit/SSTap-Rule | https://github.com/FQrabbit/SSTap-Rule | [Apache-2.0](https://github.com/FQrabbit/SSTap-Rule/blob/master/LICENSE) | 2 |
| limbopro/Adblock4limbo | https://github.com/limbopro/Adblock4limbo | [MIT](https://github.com/limbopro/Adblock4limbo/blob/main/LICENSE) | 1 |
| scomper/surge-list | https://github.com/scomper/surge-list | 未在其仓库中声明许可证 · No license declared in its repository | 1 |
| ttyyss2233/Tool | https://github.com/ttyyss2233/Tool | 未在其仓库中声明许可证 · No license declared in its repository | 1 |
| LuzMasonj/Quantumult | https://github.com/LuzMasonj/Quantumult | 未在其仓库中声明许可证 · No license declared in its repository | 1 |
| VirgilClyne/GetSomeFries | https://github.com/VirgilClyne/GetSomeFries | [GPL-3.0](https://github.com/VirgilClyne/GetSomeFries/blob/main/LICENSE) | 1 |
| Hackl0us/GeoIP2-CN | https://github.com/Hackl0us/GeoIP2-CN | [GPL-3.0](https://github.com/Hackl0us/GeoIP2-CN/blob/master/LICENSE) | 1 |
| misakaio/chnroutes2 | https://github.com/misakaio/chnroutes2 | [CC BY-SA 4.0](https://github.com/misakaio/chnroutes2/blob/master/LICENSE) | 1 |
| tkzc11/QX-Rules | https://github.com/tkzc11/QX-Rules | 未在其仓库中声明许可证 · No license declared in its repository | 1 |
| QiuSimons/Netflix_IP | https://github.com/QiuSimons/Netflix_IP | 未在其仓库中声明许可证 · No license declared in its repository | 1 |
| tugepaopao/Image-Storage | https://github.com/tugepaopao/Image-Storage | 未在其仓库中声明许可证 · No license declared in its repository | 1 |
| Semporia/Quantumult-X | https://github.com/Semporia/Quantumult-X | 未在其仓库中声明许可证 · No license declared in its repository | 1 |
| Mazetsz/ACL4SSR | https://github.com/Mazetsz/ACL4SSR | [CC BY-SA 4.0](https://github.com/Mazetsz/ACL4SSR/blob/master/LICENCE) | 1 |
| tengyuankoo/qx（已更名为 JeffGu88/qx） | https://github.com/JeffGu88/qx | 未在其仓库中声明许可证 · No license declared in its repository | 2 |
| luuanng/surge（已更名为 orsonleu/surge） | https://github.com/orsonleu/surge | 未在其仓库中声明许可证 · No license declared in its repository | 1 |

已核实：32 / 32 个上游来源（31 个 GitHub 仓库 + 1 个 Telegram CIDR 列表，见下）。其中 17 家至少存在一项许可证声明（其中 1 家存在许可证声明冲突，见说明），14 家未声明许可证，另有 1 个非代码数据来源单列于下节。

*Verified: 32 of 32 upstream sources (31 GitHub repos + 1 Telegram CIDR list below). 17 have at least one license declaration, 1 of which has conflicting license declarations (see Notes); 14 declare none, plus 1 non-code data source listed separately below.*

未声明许可证的来源共 14 家：LM-Firefly/Rules（430 个规则集，用量最大）、dler-io/Rules（12）、GeQ1an/Rules（9）、an0na/R、jinxinkai/clash-ai-rules、scomper/surge-list、ttyyss2233/Tool、LuzMasonj/Quantumult、tkzc11/QX-Rules、QiuSimons/Netflix_IP、tugepaopao/Image-Storage、Semporia/Quantumult-X、JeffGu88/qx（原 tengyuankoo/qx）、orsonleu/surge（原 luuanng/surge）。其中 LM-Firefly 一家就占 430 个规则集，是全部规则集的重要组成部分，但它未声明任何许可证——这批数据不因被收录进本仓库而获得 MIT 或任何其他授权；其余 13 家各用 1–12 个规则集。

## 非代码资源 · Non-code resource

| 上游项目 Upstream | 地址 Address | 许可证 License | 使用规则集数量 Rule sets used |
| --- | --- | --- | --- |
| Telegram CIDR 列表 | https://core.telegram.org/resources/cidr.txt | 非代码数据来源；其发布页未附许可证声明，本仓库不对该数据主张权利，使用条件以 Telegram 官方页面为准。本条仅记录数据来源及其发布页面的许可证声明状态，不代表本项目已取得该数据的再分发授权 · Non-code data source; no license statement is attached to its publication page, this project claims no rights over it, and any terms are those of Telegram's official page. This entry records only the data source and the license-declaration status of its publication page; it does not mean this project has obtained redistribution authorization for the data | 1 |

## 说明 · Notes

- 上游总数 32 = 31 个 GitHub 仓库 + Telegram CIDR 列表，与 `config/providers.json` 中的计数一致。另有 2 个仓库已更名（tengyuankoo/qx → JeffGu88/qx、luuanng/surge → orsonleu/surge），旧地址 GitHub 会自动跳转，抓取不受影响。
- SukkaW/Surge 的实际抓取地址为 `ruleset.skk.moe`（`List/…` 路径），许可证判断依据是上游仓库的 LICENSE 文件与 README 声明，而非分发域名：其数据以 AGPL-3.0 分享，但据其 README，`List/ip/china_ip.conf` 为例外，以 CC BY-SA 2.0 分享（其 IPv4 原始数据来自 misakaio/chnroutes2）。本仓库 17 个使用 Sukka 数据的规则集中，只有 China 规则集的 Sukka 来源部分包含该文件，其余 16 个不涉及此例外。Sukka README 将该文件标注为 CC BY-SA 2.0；其 README 同时注明原始 IPv4 数据来源为 misakaio/chnroutes2，而该来源仓库声明 CC BY-SA 4.0。本文件分别记录两处许可证声明，不对两者之间的授权关系及许可证版本差异作法律认定。
- Hackl0us/SS-Rule-Snippet 的声明存在冲突：其仓库 LICENSE 文件为 GNU AGPL Version 3（GitHub 识别为 AGPL-3.0），但其 README 明确展示 CC BY-NC-SA 4.0 标识。本文件在表格中标注为「声明存在冲突」，并在此并列记录两种声明。在上游维护者明确解释两种声明的关系之前，本文件不判断哪一种许可证适用于本仓库实际抓取的规则内容。
- NobyDa/Script 已核实为 GPL-3.0，但同作者的 NobyDa/ND-AD 是单独核对的 MIT，不可类推——两者结果不同（ND-AD 已于 2026-12-02 第三次更新起不再被任何规则集使用，见变更记录）。
- 关于许可证版本后缀：表中 GPL-3.0 / AGPL-3.0 为 GitHub 识别的 SPDX 标识；经查上述仓库的许可证文件与 README，未见 `-only` 或 `-or-later` 的明确声明，本文件按识别结果记录，不替上游认定 only/or-later。Apache-2.0 来源 FQrabbit/SSTap-Rule 的仓库根目录未见 NOTICE 文件（2026-12-02 核查）。各许可证全文见表中链接。
- 有许可证来源的义务要点（仅作概述，具体以各许可证全文及其适用条件为准）：CC BY-SA 4.0 要求适当署名、提供许可证信息，并在分发改编材料时遵循相同方式共享要求；GPL-3.0 对受其约束的衍生作品及其分发规定相应义务；AGPL-3.0 除相关分发义务外，还包含特定网络交互场景下的源代码提供要求；MIT 要求保留版权和许可声明；Apache-2.0 除保留相关声明外，还规定了修改标注、专利授权等事项；如上游分发材料包含 NOTICE 文件，分发时应按其第 4 节保留其中适用的归属声明，Apache-2.0 并不一概要求项目自行创建 NOTICE 文件（具体适用范围以许可证文本为准）。本文件用于记录上游来源及其许可证声明，不构成对本仓库是否产生特定许可证义务的法律结论。各许可证的适用范围以各上游实际授权及其许可证文本为准。需要说明的是，本文件本身不能自动替代各上游许可证所要求的完整归属声明（包括上游提供的作者、版权声明、原始材料链接、许可证链接及适用时的修改说明）。
- 本文件中的「未声明许可证」仅表示截至核查日期，GitHub License API 未识别到许可证，且仓库 `license` 字段未提供许可证信息；不代表已经排除仓库其他文件、外部页面或权利人另行授权的可能性。

## 变更记录 · Change log

- 2026-12-02（第二次更新）：移除来源 yjqiang/surge_scripts——其唯一的虎扑模块已从 AdvertisingLite 中移除，该来源不再被任何规则集使用。HBO/Hulu 分区规则集调整：HBOHK、HuluUSA 下线（无在维护的分区来源；候选来源 blackmatrix7/ios_rule_script 已归档停更，未予采用）；HBOUSA 改为只用 orsonleu 的 HBOUSA 列表、HuluJP 改为只用 ACL4SSR 的 HuluJapan 列表，不再混入 LM-Firefly 的通用列表。相应计数修订：LM-Firefly/Rules 434 → 430；上游总数 34 → 33（GitHub 仓库 33 → 32），未声明许可证 15 → 14 家，有许可证声明仍为 18 家。本次修订只涉及来源名单与计数，许可证认定口径与首版一致。
  *2026-12-02 (second update): removed the source yjqiang/surge_scripts — its only hupu module was dropped from AdvertisingLite, leaving it unused by any rule set. HBO/Hulu regional rule sets were adjusted: HBOHK and HuluUSA were removed (no maintained regional source exists; the candidate source blackmatrix7/ios_rule_script has been archived and is no longer updated, so it was not adopted); HBOUSA now uses only orsonleu's HBOUSA list and HuluJP only ACL4SSR's HuluJapan list, without LM-Firefly's generic lists mixed in. Counts revised accordingly: LM-Firefly/Rules 434 → 430; total sources 34 → 33 (GitHub repos 33 → 32); sources without a license declaration 15 → 14, with a declaration unchanged at 18. This update changes only the source list and counts; the license-assessment basis is unchanged from the first version.*
- 2026-12-02（第三次更新）：AdvertisingLite 改为只使用 SukkaW/Surge 的 reject 列表（domainset 与 non_ip 两份），移除其原先的另外三个来源：ACL4SSR 的 BanAD（ACL4SSR 计数 119 → 118）、NobyDa/Script 的 AdRule（计数 2 → 1）与 NobyDa/ND-AD 的 AD_Block（计数 1 → 0，该来源退出名单）。相应地，上游总数 33 → 32（GitHub 仓库 32 → 31），有许可证声明 18 → 17 家，未声明许可证仍为 14 家。本次修订只涉及来源名单与计数，许可证认定口径不变。
  *2026-12-02 (third update): AdvertisingLite now uses only SukkaW/Surge's reject lists (the domainset and non_ip files); its other three sources were removed: ACL4SSR's BanAD (ACL4SSR count 119 → 118), NobyDa/Script's AdRule (count 2 → 1) and NobyDa/ND-AD's AD_Block (count 1 → 0; the source leaves the list). Totals accordingly: sources 33 → 32 (GitHub repos 32 → 31); sources with a license declaration 18 → 17, without unchanged at 14. This update changes only the source list and counts; the license-assessment basis is unchanged.*
