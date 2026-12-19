# 二进制规则集（.srs / .mrs）

由 CI 在每次构建后从 `rules/SingBox/*.json` 编译生成（sing-box v1.14.7 / mihomo v1.19.34），与文本版同源。文本版仍是权威版本；二进制版适合在大规则集上降低解析开销。

- SingBox .srs：1204 个。纯集与原规则同名；含 process_name 的混合集拆为 `<规则>-domain.srs` / `<规则>-ip.srs`（process_name 在 .srs 中无对应字段，拆分时舍弃，共 42 条）。
- Mihomo .mrs：1182 个。域名集为 `<规则>.mrs`，IP 集为 `<规则>-ip.mrs`。含 DOMAIN-KEYWORD / DOMAIN-REGEX 的规则不生成域名 .mrs（mihomo 二进制格式无法表达这两种类型，出残缺集会误导使用者），共 63 条跳过。
- 空集跳过 1 条；编译失败 0 条（见 CI 日志）。
