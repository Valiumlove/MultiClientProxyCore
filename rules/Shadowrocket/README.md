# Shadowrocket 规则目录

> 上游：各原始规则源（v2fly / LM-Firefly / ACL4SSR / Sukka 等，见 [config/providers.json](../../config/providers.json)） · 本目录每天自动更新 · 本页由 [scripts/build.mjs](../../scripts/build.mjs) 生成，请勿手动编辑。

- 原始地址前缀：`https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/`
- 国内镜像（jsDelivr）：`https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@release/rules/Shadowrocket/`
- 规则数：**1184** · 总行数：**756911**

## 常用规则（可直接复制）

> 下面的示例可直接粘贴到客户端配置里；策略名（`REJECT`/`Reject`、`DIRECT`/`Direct`、`PROXY`/`Proxy`）按客户端写法替换成你自己的策略组。

```ini
[Rule]
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Advertising.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AdvertisingLite.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Privacy.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Direct.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/China.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Global.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lan.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YouTube.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Netflix.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Telegram.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenAI.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Spotify.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Steam.list,PROXY
```

## 全部规则（1184）

<details>
<summary>展开全部 1184 条</summary>

| 说明 | 原始链接 |
| --- | --- |
| 115网盘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/115.list) |
| 铁路12306 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/12306.list) |
| 17173 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/17173.list) |
| 178游戏网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/178.list) |
| 一起作业 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/17zuoye.list) |
| 1Password密码管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/1Password.list) |
| 2K Games游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/2KGames.list) |
| 奇虎360 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/360.list) |
| 360云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/360Cloud.list) |
| 36氪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/36kr.list) |
| 4399小游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/4399.list) |
| 前程无忧 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/51Job.list) |
| 56网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/56.list) |
| 58同城 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/58TongCheng.list) |
| 六间房 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/6JianFang.list) |
| 800best电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/800Best.list) |
| 8btc | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/8btc.list) |
| 9News | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/9News.list) |
| 9to5Mac | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/9to5.list) |
| AAMGame游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AAMGame.list) |
| 农业银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ABC.list) |
| 动漫游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ACG.list) |
| 法新社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AFP.list) |
| AMD | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AMD.list) |
| Google AMP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AMP.list) |
| AOL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AOL.list) |
| 美联社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AP.list) |
| 华硕 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ASUS.list) |
| AT&T | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ATT.list) |
| AT&T WatchTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ATTWatchTV.list) |
| Amazon Web Services | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AWS.list) |
| AbemaTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AbemaTV.list) |
| AcFun弹幕视频网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AcFun.list) |
| AccuWeather天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AccuWeather.list) |
| 宏碁 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Acer.list) |
| Actalis证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Actalis.list) |
| AdGuard 广告拦截与隐私保护 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AdGuard.list) |
| AdGuard DNS Filter | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AdGuardSDNSFilter.list) |
| AdGuardS DNS Filter Direct | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AdGuardSDNSFilterDirect.list) |
| 阿迪达斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Adidas.list) |
| Adobe | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Adobe.list) |
| Adobe激活验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AdobeActivation.list) |
| 去广告 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Advertising.list) |
| 去广告精简版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AdvertisingLite.list) |
| 小米电视广告 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AdvertisingMiTV.list) |
| Aerogard驱蚊 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Aerogard.list) |
| 声网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Agora.list) |
| 爱企查 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AiQiCha.list) |
| AiXcoder AI 编程助手 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AiXcoder.list) |
| 中国国际航空 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AirChina.list) |
| Air Wick空气清新剂 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AirWick.list) |
| Airbnb | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Airbnb.list) |
| Akamai | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Akamai.list) |
| Akamai云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AkamaiCloud.list) |
| Akiko服装 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Akiko.list) |
| 半岛电视台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AlJazeera.list) |
| 阿里游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AliGames.list) |
| 支付宝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AliPay.list) |
| 阿里巴巴 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Alibaba.list) |
| 阿里云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Aliyun.list) |
| 阿里云盘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AliyunDrive.list) |
| All 4 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/All4.list) |
| Alphabet 集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Alphabet.list) |
| Amazon | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Amazon.list) |
| Amazon云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AmazonCloud.list) |
| Amazon Prime Video | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AmazonPrimeVideo.list) |
| 安天科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AnTianKeJi.list) |
| Anaconda Python 数据科学平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Anaconda.list) |
| AnandTech科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AnandTech.list) |
| Android | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Android.list) |
| Android 应用下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AndroidDownload.list) |
| Anexia云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Anexia.list) |
| 动漫媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Anime.list) |
| 安居客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Anjuke.list) |
| Anker | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Anker.list) |
| Anna's Archive电子书检索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AnnasArchive.list) |
| Anthropic | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Anthropic.list) |
| 杀毒与安全软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Antivirus.list) |
| Apifox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ApiFox.list) |
| ApiPost | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ApiPost.list) |
| APKPure | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Apkpure.list) |
| App Store | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppStore.list) |
| Apple | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Apple.list) |
| Apple APNs | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleAPNs.list) |
| Apple CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleCDN.list) |
| Apple开发者 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleDev.list) |
| Apple 直连 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleDirect.list) |
| Apple固件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleFirmware.list) |
| Apple硬件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleHardware.list) |
| Apple 智能服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleIntelligence.list) |
| Apple媒体服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleMedia.list) |
| Apple Music | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleMusic.list) |
| Apple News | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleNews.list) |
| Apple证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ApplePKI.list) |
| Apple 播客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ApplePodcasts.list) |
| Apple代理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleProxy.list) |
| Apple TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleTV.list) |
| Apple 更新服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AppleUpdate.list) |
| Arch Linux | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ArchLinux.list) |
| AO3同人作品存档 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ArchiveOfOurOwn.list) |
| Archive.today网页快照 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ArchiveToday.list) |
| 文鼎科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Arphic.list) |
| ArtStation | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ArtStation.list) |
| 朝日新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Asahi.list) |
| 亚洲媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AsianMedia.list) |
| Asobo游戏工作室 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Asobo.list) |
| 刺客教条 奥德赛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AssassinsCreed-Odyssey.list) |
| 刺客教条 起源 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/AssassinsCreed-Origins.list) |
| Atlassian | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Atlassian.list) |
| Autodesk 欧特克 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Autodesk.list) |
| Aviasales机票 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Aviasales.list) |
| Microsoft Azure | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Azure.list) |
| BBC | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BBC.list) |
| 北京青年报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BJYouth.list) |
| 宝马 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BMW.list) |
| 中国银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BOC.list) |
| 交通银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BOCOM.list) |
| 巴哈姆特 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bahamut.list) |
| 百分点 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BaiFenDian.list) |
| 白山耘科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BaiShanYunKeJi.list) |
| 百度 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Baidu.list) |
| 百度云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BaiduCloud.list) |
| Bandcamp音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bandcamp.list) |
| Bangumi番组 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bangumi.list) |
| 暴风影音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BaoFengYingYin.list) |
| 巴伦周刊 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Barrons.list) |
| 良品铺子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BeStore.list) |
| Beats | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Beats.list) |
| Beget托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Beget.list) |
| 北森 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Beisen.list) |
| 百视通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BestTV.list) |
| 百思买 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bestbuy.list) |
| Bethesda游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bethesda.list) |
| BetterExplained数学编程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BetterExplained.list) |
| 边锋网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BianFeng.list) |
| 哔哩哔哩 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BiliBili.list) |
| B站游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BiliBiliGame.list) |
| 币安交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Binance.list) |
| 必应 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bing.list) |
| 易车 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BitAuto.list) |
| Bisq交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BitSquare.list) |
| Bitwarden 密码管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bitwarden.list) |
| Blender三维 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Blender.list) |
| 暴雪娱乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Blizzard.list) |
| Blogger / Blogspot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Blogspot.list) |
| 彭博 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bloomberg.list) |
| 蔚蓝档案 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BlueArchive.list) |
| Blued | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Blued.list) |
| 深蓝互动游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BluepochGames.list) |
| Blurams 智能安防 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Blurams.list) |
| 博讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BoXun.list) |
| Bohemia游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bohemia.list) |
| Booking预订 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Booking.list) |
| 博客来 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Books.list) |
| BootCDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bootcss.list) |
| Brave 浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Brave.list) |
| 普利司通轮胎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bridgestone.list) |
| BrightCove | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BrightCove.list) |
| Brilliant 在线学习 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Brilliant.list) |
| 不背单词 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BuBeiDanCi.list) |
| Bushiroad娱乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bushiroad.list) |
| Buy Me a Coffee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/BuyMeACoffee.list) |
| Buypass | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Buypass.list) |
| Bybit交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Bybit.list) |
| 字节跳动 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ByteDance.list) |
| 字节跳动国际 AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ByteDanceAI.list) |
| CA证书机构 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CAS.list) |
| CBS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CBS.list) |
| 建设银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CCB.list) |
| 央视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CCTV.list) |
| CDEK快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CDEK.list) |
| CDN77 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CDN77.list) |
| 光大银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CEB.list) |
| 广发银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CGB.list) |
| 中华电信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CHT.list) |
| CIBN互联网电视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CIBN.list) |
| 中信银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CITIC.list) |
| 创客匠人 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CKJR.list) |
| 招商银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CMB.list) |
| CNB代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CNB.list) |
| CNET科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CNET.list) |
| 中国知网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CNKI.list) |
| CNN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CNN.list) |
| 中国互联网络信息中心 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CNNIC.list) |
| CSDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CSDN.list) |
| C-SPAN国会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CSPAN.list) |
| 天翼云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CTYun.list) |
| 香港中文大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CUHK.list) |
| CW Seed | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CWSeed.list) |
| Cable TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CableTV.list) |
| 菜鸟裹裹 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CaiNiao.list) |
| 财新传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CaiXinChuanMei.list) |
| Calgon Carbon | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CalgonCarbon.list) |
| Camera360 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Camera360.list) |
| 佳能 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Canon.list) |
| Canva 在线设计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Canva.list) |
| 资本在线 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CapitalOnline.list) |
| Casimages图片托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CasImages.list) |
| Certinomis证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Certinomis.list) |
| Certum证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Certum.list) |
| 畅游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChangYou.list) |
| Chegg学习平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Chegg.list) |
| 城通网盘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChengTongWangPan.list) |
| 中国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/China.list) |
| 中国ASN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaASN.list) |
| 中国广电 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaBroadnet.list) |
| 中国游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaGame.list) |
| IPTV中国大陆地区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaIPTV.list) |
| 中国IP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaIPs.list) |
| 中国媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaMedia.list) |
| 中国移动 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaMobile.list) |
| 中国新闻网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaNews.list) |
| 中国邮政 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaPost.list) |
| 中国搜索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaSo.list) |
| 中国电信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaTelecom.list) |
| 中国联通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChinaUnicom.list) |
| 站长之家 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Chinaz.list) |
| 中国科学院文献情报中心 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChineseAcademyOfSciences.list) |
| 创客贴 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChuangKeTie.list) |
| 纯游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ChunYou.list) |
| 思科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Cisco.list) |
| 香港城市大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CityUHK.list) |
| 科睿唯安 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Clarivate.list) |
| Clearasil护肤 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Clearasil.list) |
| CloudCone VPS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CloudCone.list) |
| 格式转换 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CloudConvert.list) |
| ClouDNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CloudNS.list) |
| Cloudflare | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Cloudflare.list) |
| Cloudflare IPFS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CloudflareIPFS.list) |
| Cloudinary图片管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Cloudinary.list) |
| Clubhouse | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Clubhouse.list) |
| Clubhouse IP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ClubhouseIP.list) |
| 博客园 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CnBlogs.list) |
| Code.org编程教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Code.list) |
| Codeberg 代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Codeberg.list) |
| Codecademy编程学习 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Codecademy.list) |
| Codeforces 编程竞赛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Codeforces.list) |
| Coding.net代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Coding.list) |
| Coinone交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Coinone.list) |
| Collabora办公 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Collabora.list) |
| 彩云天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ColorfulClouds.list) |
| 通信服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Communication.list) |
| Comodo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Comodo.list) |
| Comss资讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ComssOne.list) |
| 网络连通检测 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ConnectivityCheck.list) |
| 容器与云原生 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Container.list) |
| Contentful CMS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Contentful.list) |
| 酷安 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CoolAPK.list) |
| Microsoft Copilot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Copilot.list) |
| 拷贝漫画 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CopyManga.list) |
| Corel软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Corel.list) |
| 好市多/开市客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Costco.list) |
| Coupang电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Coupang.list) |
| Coursera 在线课程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Coursera.list) |
| CowLevel游戏社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CowLevel.list) |
| 奶牛快传 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CowTransfer.list) |
| 加密货币 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Cryptocurrency.list) |
| CurseForge游戏模组 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CurseForge.list) |
| Cursor AI 编程工具 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Cursor.list) |
| CyberTrust证书认证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/CyberTrust.list) |
| Cygames游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Cygames.list) |
| DAZN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DAZN.list) |
| 动态域名解析 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DDNS.list) |
| 大疆 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DJI.list) |
| DMIT云服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DMIT.list) |
| DMM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DMM.list) |
| DNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DNS.list) |
| DNSPod | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DNSPod.list) |
| 红马传媒(大麦网) | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DaMai.list) |
| 每日邮报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dailymail.list) |
| Dailymotion | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dailymotion.list) |
| 蛋蛋赞 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DanDanZan.list) |
| 弹弹Play | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dandanplay.list) |
| 当当 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DangDang.list) |
| Dart编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dart.list) |
| Debian | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Debian.list) |
| 得到 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dedao.list) |
| DeepSeek AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DeepSeek.list) |
| 深度科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Deepin.list) |
| Deezer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Deezer.list) |
| 戴尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dell.list) |
| 德邦快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Deppon.list) |
| Deribit期权 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Deribit.list) |
| 滴露 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dettol.list) |
| 开发者 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Developer.list) |
| DeviantArt | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DeviantArt.list) |
| 得物 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dewu.list) |
| 滴滴出行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DiDi.list) |
| 帝联网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DiLianWangLuo.list) |
| 第四范式 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DiSiFanShi.list) |
| 点测网科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DianCeWangKe.list) |
| DigiCert | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DigiCert.list) |
| DigitalOcean | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DigitalOcean.list) |
| 丁丁地图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DingDaTech.list) |
| 叮咚买菜 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DingDong.list) |
| 钉钉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DingTalk.list) |
| 丁香园 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DingXiangYuan.list) |
| 直连 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Direct.list) |
| Discord | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Discord.list) |
| Discourse论坛平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Discourse.list) |
| Discovery+ | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DiscoveryPlus.list) |
| Discuz论坛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Discuz.list) |
| Disney | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Disney.list) |
| Disqus | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Disqus.list) |
| 加密 DNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DoH.list) |
| Docker | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Docker.list) |
| 多盟 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Domob.list) |
| 懂车帝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DongCheDi.list) |
| Dood | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dood.list) |
| 豆瓣 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DouBan.list) |
| 抖音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DouYin.list) |
| 斗鱼 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Douyu.list) |
| 道琼斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DowJones.list) |
| 下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Download.list) |
| Dribbble设计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dribbble.list) |
| Dropbox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dropbox.list) |
| DtDNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DtDNS.list) |
| 百度网盘国际版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dubox.list) |
| DuckDuckGo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Duckduckgo.list) |
| 堆糖图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DuiTang.list) |
| 多玩 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DuoWan.list) |
| 多邻国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Duolingo.list) |
| 杜蕾斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Durex.list) |
| 虎牙斗鱼CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DuyaoSS.list) |
| Dwion CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dwion.list) |
| DynDNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/DynDNS.list) |
| Dynu | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Dynu.list) |
| EA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/EA.list) |
| 电子商务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ECommerce.list) |
| ESET杀毒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ESET.list) |
| 东方财富 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/EastMoney.list) |
| Ebuyer电子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ebuyer.list) |
| 经济学人 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Economist.list) |
| 香港教育大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/EduHK.list) |
| Egghead编程教程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Egghead.list) |
| Electron跨平台框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Electron.list) |
| 饿了么 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Eleme.list) |
| Elsevier学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Elsevier.list) |
| Embark游戏工作室 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Embark.list) |
| EMBL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Embl.list) |
| Emby | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Emby.list) |
| Emojipedia | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Emojipedia.list) |
| Encore TVB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/EncoreTVB.list) |
| Eneba游戏交易 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Eneba.list) |
| 美赞臣 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Enfa.list) |
| Entrust证书认证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Entrust.list) |
| Envato创意 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Envato.list) |
| Epic Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Epic.list) |
| Epic隐私浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/EpicBrowser.list) |
| 逃离塔科夫 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/EscapeFromTarkov.list) |
| ESPN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Espn.list) |
| 光大集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Everbright.list) |
| 印象笔记 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Evernote.list) |
| FACEIT电竞平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FACEIT.list) |
| 菜鸟丰巢 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FCBox.list) |
| FIBank银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FIBank.list) |
| FOX NOW | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FOXNOW.list) |
| 金融时报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FT.list) |
| 泛宅 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FZDM.list) |
| Facebook | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Facebook.list) |
| 全家便利店 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FamilyMart.list) |
| 饭否科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FanFou.list) |
| Fandom百科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Fandom.list) |
| 方正电子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FangZhengDianZi.list) |
| Farfetch奢侈品 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Farfetch.list) |
| Faronics | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Faronics.list) |
| FastStone看图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FastStone.list) |
| Fastlane自动化发布 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Fastlane.list) |
| Fastly CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Fastly.list) |
| Fedora Linux | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Fedora.list) |
| Feedly阅读器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Feedly.list) |
| 飞猪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FeiZhu.list) |
| 飞书 字节跳动企业协作办公平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Feishu.list) |
| 凤侠网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FengXiaWangLuo.list) |
| 风行视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FengXing.list) |
| Figma 设计协作 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Figma.list) |
| 飞傲 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Fiio.list) |
| Finish亮碟 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Finish.list) |
| Flickr相册 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Flickr.list) |
| Flipboard | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FlipBoard.list) |
| FlowUs协作 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FlowUs.list) |
| Flowwow鲜花 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Flowwow.list) |
| Flutter跨平台框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Flutter.list) |
| FontAwesome图标 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FontAwesome.list) |
| FontExplorer字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FontExplorer.list) |
| FontShop字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FontShop.list) |
| Fonts.com字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Fonts.list) |
| FontsInUse | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FontsInUse.list) |
| 福布斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Forbes.list) |
| Forza赛车游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Forza.list) |
| Fox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Fox.list) |
| Framer设计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Framer.list) |
| FreeCodeCamp编程学习 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FreeCodeCamp.list) |
| Freenode IRC网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Freenode.list) |
| FuboTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FuboTV.list) |
| FunPay游戏交易 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/FunPay.list) |
| 风行网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Funshion.list) |
| GGsel游戏账号 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GGSel.list) |
| GMO互联网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GMOInternet.list) |
| Gaijin游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gaijin.list) |
| 游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Game.list) |
| 游戏下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GameDownload.list) |
| 游民星空 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GamerSky.list) |
| Gamesplanet游戏销售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gamesplanet.list) |
| Gandi域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gandi.list) |
| Gannett传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gannett.list) |
| 高德 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GaoDe.list) |
| Garena | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Garena.list) |
| Gate.io交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GateIO.list) |
| 极验验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GeeTest.list) |
| 吉利 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Geely.list) |
| Gemini | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gemini.list) |
| Getty Images | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gettyimages.list) |
| 个推 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Getui.list) |
| 技嘉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gigabyte.list) |
| Gismeteo天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gismeteo.list) |
| GitBook | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GitBook.list) |
| GitHub | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GitHub.list) |
| GitLab | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GitLab.list) |
| Gitee 码云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gitee.list) |
| 全球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Global.list) |
| 全球AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalAI.list) |
| 全球CDN服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalCDN.list) |
| 全球云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalCloud.list) |
| 全球游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalGame.list) |
| IPTV全球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalIPTV.list) |
| 全球媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalMedia.list) |
| 全球网盘服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalNetDisk.list) |
| 全球学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalScholar.list) |
| Globalsign | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GlobalSign.list) |
| Globo传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Globo.list) |
| Glyphs字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Glyphs.list) |
| GoDaddy域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GoDaddy.list) |
| GOG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gog.list) |
| Go编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Golang.list) |
| Goodreads | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Goodreads.list) |
| Google | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Google.list) |
| Google DeepMind | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GoogleDeepMind.list) |
| Google Earth | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GoogleEarth.list) |
| 谷歌推送 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GoogleFCM.list) |
| Google Play 商店 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GooglePlay.list) |
| Google 域名注册服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GoogleRegistry.list) |
| Google Voice | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GoogleVoice.list) |
| GovernmentCN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GovCN.list) |
| Gracg插画 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gracg.list) |
| GrapheneOS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GrapheneOS.list) |
| Grok AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Grok.list) |
| Groq AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Groq.list) |
| 古驰 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Gucci.list) |
| 硅谷动力 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/GuiGuDongLi.list) |
| 果壳 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Guokr.list) |
| HBO | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HBO.list) |
| HBO(美国) | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HBOUSA.list) |
| hCaptcha验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HCaptcha.list) |
| 香港宽频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HKBN.list) |
| 香港浸会大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HKBU.list) |
| 香港经济日报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HKETGroup.list) |
| 香港开电视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HKOpenTV.list) |
| 香港大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HKU.list) |
| 香港科技大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HKUST.list) |
| 香港教育城 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HKedcity.list) |
| H&M | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HM.list) |
| 惠普 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HP.list) |
| 汇丰银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HSBC.list) |
| HWTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HWTV.list) |
| 海尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Haier.list) |
| 海南航空 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HainanAirlines.list) |
| Hami Video | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HamiVideo.list) |
| 汉仪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HanYi.list) |
| HashiCorp | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HashiCorp.list) |
| Haskell编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Haskell.list) |
| 盒马 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HeMa.list) |
| 英雄互娱 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HeroGame.list) |
| Heroku | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Heroku.list) |
| Hetzner云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Hetzner.list) |
| HiNet | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HiNet.list) |
| 海贝音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HibyMusic.list) |
| 反劫持 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Hijacking.list) |
| 海康威视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Hikvision.list) |
| 米哈游HoYoverse | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HoYoverse.list) |
| Home Depot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HomeDepot.list) |
| Homebrew包管理器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Homebrew.list) |
| 香港邮政证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HongKongPost.list) |
| 乐播投屏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Hpplay.list) |
| 沪江教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HuJiang.list) |
| 湖畔直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HuPun.list) |
| 虎牙 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HuYa.list) |
| 华数TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HuaShuTV.list) |
| 华为 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Huawei.list) |
| 华为云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HuaweiCloud.list) |
| 赫芬顿邮报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Huffpost.list) |
| Hugging Face | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HuggingFace.list) |
| Hulu | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Hulu.list) |
| Hulu(日本) | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HuluJP.list) |
| Humble Bundle | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HumbleBundle.list) |
| 湖南TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HunanTV.list) |
| 虎扑 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Hupu.list) |
| Hurricane Electric | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/HurricaneElectric.list) |
| 盈透证券 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IBKR.list) |
| IBM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IBM.list) |
| 中国工商银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ICBC.list) |
| 香港有线电视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ICable.list) |
| IDG集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IDG.list) |
| IEEE | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IEEE.list) |
| iFAST金融 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IFast.list) |
| 洪恩教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IHuman.list) |
| IINA播放器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IINA.list) |
| 宜家 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IKEA.list) |
| IMDb | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IMDB.list) |
| IPFS 分布式存储 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IPFS.list) |
| 数美安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IShuMei.list) |
| ITV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ITV.list) |
| TrueNAS存储 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IXsystems.list) |
| Identrust | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Identrust.list) |
| ImageBam图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ImageBam.list) |
| ImageCurl图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ImageCurl.list) |
| ImageShack图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ImageShack.list) |
| ImageTwist图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ImageTwist.list) |
| ImgBB图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ImgBB.list) |
| Imgix图片CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Imgix.list) |
| Imgur | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Imgur.list) |
| 帝国理工 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ImperialCollege.list) |
| InShot编辑 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/InShot.list) |
| Inoreader阅读器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/InoReader.list) |
| Insider商业 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Insider.list) |
| Instagram | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Instagram.list) |
| 合合信息 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/IntSig.list) |
| 英特尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Intel.list) |
| Intercom | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Intercom.list) |
| Intuit财务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Intuit.list) |
| itch.io独立游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ItchIo.list) |
| 嘉立创 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JLC.list) |
| JOOX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JOOX.list) |
| 极兔速递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JTExpress.list) |
| Japonx | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Japonx.list) |
| JetBrains AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JetBrainsAI.list) |
| JetBrains | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Jetbrains.list) |
| JFrog | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Jfrog.list) |
| 基本操作 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JiBenCaoZuo.list) |
| 极光推送 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JiGuang.list) |
| 坚果云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JianGuoYun.list) |
| 简书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JianShu.list) |
| 界面新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JieMian.list) |
| 晋江文学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JinJiangWenXue.list) |
| 京东 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JingDong.list) |
| 京东云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JingDongCloud.list) |
| 积蓄工房 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JiyuKobo.list) |
| Johren游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Johren.list) |
| jQuery | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Jquery.list) |
| jsDelivr | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Jsdelivr.list) |
| 聚水潭ERP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JuShuiTan.list) |
| 掘金 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/JueJin.list) |
| JW Player | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Jwplayer.list) |
| KKBOX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KKBOX.list) |
| KKTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KKTV.list) |
| Kaggle 数据科学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Kaggle.list) |
| KakaoTalk | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KakaoTalk.list) |
| Kan TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Kantv.list) |
| 科创 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KeChuang.list) |
| Keep | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Keep.list) |
| Keybase加密 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Keybase.list) |
| 可汗学院 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KhanAcademy.list) |
| Kick直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Kick.list) |
| Amazon Kindle | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Kindle.list) |
| 金史密斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KingSmith.list) |
| 金山软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Kingsoft.list) |
| 金山云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KingsoftCloud.list) |
| Konami科乐美 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Konami.list) |
| 新东方在线 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KooLearn.list) |
| 口袋时尚 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KouDaiShiShang.list) |
| Kraken交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Kraken.list) |
| 酷6 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ku6.list) |
| KuCoin交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KuCoin.list) |
| 库客音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KuKeMusic.list) |
| 快递100 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KuaiDi100.list) |
| 快手 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KuaiShou.list) |
| 旷视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KuangShi.list) |
| Kubernetes | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Kubernetes.list) |
| 酷狗/酷我 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KugouKuwo.list) |
| 库洛游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KuroGames.list) |
| 共同通讯社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/KyodoNews.list) |
| LG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LG.list) |
| 本地局域网地址 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lan.list) |
| 蓝奏云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LanZou.list) |
| Laracasts教程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Laracasts.list) |
| Last.fm | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LastFM.list) |
| LastPass | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LastPass.list) |
| Launchpad代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Launchpad.list) |
| 乐居 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LeJu.list) |
| 乐视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LeTV.list) |
| 联想 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lenovo.list) |
| Let's Encrypt SSL证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LetsEncrypt.list) |
| LiTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LiTV.list) |
| 荔枝FM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LiZhi.list) |
| 链家 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lianjia.list) |
| Library Genesis | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LibGen.list) |
| Liberapay赞助 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Liberapay.list) |
| 猎聘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LiePin.list) |
| Lighter DeFi | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lighter.list) |
| Likee短视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Likee.list) |
| Limelight | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Limelight.list) |
| 乐言科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LinakeSi.list) |
| Line | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Line.list) |
| Line TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LineTV.list) |
| Linguee翻译 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Linguee.list) |
| 领英 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LinkedIn.list) |
| Linotype字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Linotype.list) |
| Linux操作系统 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Linux.list) |
| Linux技术社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LinuxDo.list) |
| LivePerson | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LivePerson.list) |
| LocalBitcoins | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LocalBitcoins.list) |
| 罗技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Logitech.list) |
| London Real | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LondonReal.list) |
| 长桥证券 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LongBridge.list) |
| 路易威登 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LouisVuitton.list) |
| Lowiro Arcaea | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lowiro.list) |
| 鲁大师 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LuDaShi.list) |
| 瑞幸咖啡 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LuckinCoffee.list) |
| Lumion渲染 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lumion.list) |
| 绿米联创 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/LvMiLianChuang.list) |
| 来苏尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Lysol.list) |
| MDN Web文档 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MDN.list) |
| MEGA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MEGA.list) |
| 麻省理工 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MIT.list) |
| MOMO購物網 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MOMOShop.list) |
| MOOV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MOOV.list) |
| 无印良品 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MUJI.list) |
| M.Video电子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MVideo.list) |
| MXRoute邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MXRoute.list) |
| MZed影视教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MZed.list) |
| 马蜂窝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MaFengWo.list) |
| Madshi渲染 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Madshi.list) |
| Magnit零售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Magnit.list) |
| mail.com邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MailCom.list) |
| Mail.ru | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mailru.list) |
| 每日新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mainichi.list) |
| Manorama | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Manorama.list) |
| 猫云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MaoCloud.list) |
| Mapbox地图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mapbox.list) |
| 思杰马克丁软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Marketing.list) |
| 漫威 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Marvel.list) |
| MasterClass | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MasterClass.list) |
| 万事达卡 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mastercard.list) |
| Matrix 即时通信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Matrix.list) |
| 麦当劳 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/McDonalds.list) |
| MeWatch | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MeWatch.list) |
| 美赞臣营养 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MeadJohnson.list) |
| Medium写作平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Medium.list) |
| 美图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MeiTu.list) |
| 美团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MeiTuan.list) |
| 魅族 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MeiZu.list) |
| MetaBrainz数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MetaBrainz.list) |
| Metacritic | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Metacritic.list) |
| 米物 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MiWu.list) |
| Microsoft | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Microsoft.list) |
| Microsoft 开发服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MicrosoftDev.list) |
| Microsoft Edge | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MicrosoftEdge.list) |
| 微软证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MicrosoftPKI.list) |
| Microsoft 代理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MicrosoftProxy.list) |
| 美的 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Midea.list) |
| 咪咕 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Migu.list) |
| MikroTik路由 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MikroTik.list) |
| 明略昭辉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MingLueZhaoHui.list) |
| MINI汽车 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mini.list) |
| 名创优品 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Miniso.list) |
| Misskey社交 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Misskey.list) |
| Mocha.js测试框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mocha.list) |
| Modrinth模组 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Modrinth.list) |
| 蘑菇街 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mogujie.list) |
| Mojang游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mojang.list) |
| 墨迹天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Moji.list) |
| MongoDB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MongoDB.list) |
| Monotype字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Monotype.list) |
| Moonvy视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Moonvy.list) |
| 森泽字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Morisawa.list) |
| Mortein杀虫 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mortein.list) |
| 摩托罗拉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Motorola.list) |
| MoveFree维骨力 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MoveFree.list) |
| Mozilla | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mozilla.list) |
| Mucinex感冒药 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Mucinex.list) |
| Musixmatch歌词 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Musixmatch.list) |
| My5 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/My5.list) |
| MyFonts字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MyFonts.list) |
| MyRadio电台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/MyRadio.list) |
| N26银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/N26.list) |
| NBC | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NBC.list) |
| NBC环球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NBCUniversal.list) |
| NGA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NGA.list) |
| 新流云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NGAA.list) |
| 日本放送协会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NHK.list) |
| RU域名注册 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NICru.list) |
| NPM 包管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NPM.list) |
| NTP服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NTPService.list) |
| 纽约邮报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NYPost.list) |
| 纽约时报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NYTimes.list) |
| 云鲸扫地机 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Narwal.list) |
| Naver | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Naver.list) |
| Naver TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NaverTV.list) |
| Neowin科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Neowin.list) |
| NetCup托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NetCup.list) |
| 网易 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NetEase.list) |
| 网易云音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NetEaseMusic.list) |
| 网易云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NeteaseCloud.list) |
| Netflix | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Netflix.list) |
| Netlify网站托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Netlify.list) |
| 新蛋 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Newegg.list) |
| 新闻集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NewsCorp.list) |
| Nexo借贷 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nexo.list) |
| Nexon网游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nexon.list) |
| Nginx | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nginx.list) |
| Niconico | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Niconico.list) |
| 耐克 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nike.list) |
| 日经 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nikkei.list) |
| 任天堂 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nintendo.list) |
| No-IP 动态 DNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NoIP.list) |
| NodeSeek VPS社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NodeSeek.list) |
| Nordstrom | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nordstrom.list) |
| Notion | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Notion.list) |
| 网络小说 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Novel.list) |
| 牛客网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NowCoder.list) |
| Now TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/NowTV.list) |
| Nurofen布洛芬 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nurofen.list) |
| 英伟达 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Nvidia.list) |
| OKA Apps | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OKAApps.list) |
| OKX交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OKX.list) |
| OnePiece | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OP.list) |
| OPPO | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OPPO.list) |
| 开源中国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OSChina.list) |
| OTP银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OTPBank.list) |
| 牛津大学出版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OUP.list) |
| Oculus VR | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Oculus.list) |
| 即刻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OkJike.list) |
| OneDrive | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OneDrive.list) |
| OneKey钱包 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OneKey.list) |
| 一加 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OnePlus.list) |
| OpenAI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenAI.list) |
| Open Collective | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenCollective.list) |
| OpenJS基金会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenJSFoundation.list) |
| 开源分析 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenSourceInsights.list) |
| OpenSpeedTest | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenSpeedTest.list) |
| OpenStreetMap | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenStreetMap.list) |
| OpenWeather | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenWeather.list) |
| OpenWrt | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OpenWrt.list) |
| Opera浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Opera.list) |
| O'Reilly | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Oreilly.list) |
| Organic Maps | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OrganicMaps.list) |
| Origin | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Origin.list) |
| osu!音游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Osu.list) |
| 欧朋浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/OuPeng.list) |
| Ozon电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ozon.list) |
| PBS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PBS.list) |
| 电讯盈科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PCCW.list) |
| PChome Online 網路家庭 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PChomeTW.list) |
| PPTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PPTV.list) |
| 中国邮政储蓄银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PSBC.list) |
| PStorage云存储 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PStorage.list) |
| PUBG绝地求生 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PUBG.list) |
| PageCDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PageCDN.list) |
| Pandora | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pandora.list) |
| Pandora TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PandoraTV.list) |
| 密码管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PasswordManager.list) |
| Pastebin文本分享 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pastebin.list) |
| Patreon创作者赞助 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Patreon.list) |
| Pawchive图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pawchive.list) |
| PayPal | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PayPal.list) |
| 培生教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pearson.list) |
| peppy音游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Peppy.list) |
| Perl编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Perl.list) |
| Perplexity AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Perplexity.list) |
| 蒲公英内测 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pgyer.list) |
| 凤凰网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Phoenix.list) |
| PicSee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Picsee.list) |
| PikPak | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PikPak.list) |
| 拼多多 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pinduoduo.list) |
| 平安 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PingAn.list) |
| Pinterest | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pinterest.list) |
| PixHost图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PixHost.list) |
| Pixiv | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pixiv.list) |
| 痞客邦 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pixnet.list) |
| PlayCover游戏运行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PlayCover.list) |
| PlayStation | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PlayStation.list) |
| Plex媒体服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Plex.list) |
| Pluto TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PlutoTV.list) |
| Pocket Casts | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PocketCasts.list) |
| Poe AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Poe.list) |
| PoloCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PoloCloud.list) |
| 香港理工 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PolyU.list) |
| Google Polymer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Polymer.list) |
| Polyv视频云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Polyv.list) |
| PostImages图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PostImages.list) |
| Potato Chat | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PotatoChat.list) |
| Prime Video | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PrimeVideo.list) |
| 隐私保护 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Privacy.list) |
| PT下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/PrivateTracker.list) |
| ProQuest学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ProQuest.list) |
| Progress软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Progress.list) |
| 世界计划音游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ProjectSekai.list) |
| ProtonMail | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Protonmail.list) |
| Pugpig出版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Pugpig.list) |
| 公主连结 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Purikonejp.list) |
| Python | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Python.list) |
| 企查查 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QCC.list) |
| 威联通QNAP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QNAP.list) |
| 和风天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QWeather.list) |
| 奇安信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QiAnXin.list) |
| 七猫小说 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QiMao.list) |
| 七牛云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QiNiuYun.list) |
| 企查宝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QiXin.list) |
| 青云QingCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QingCloud.list) |
| 蜻蜓 FM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QingTingFM.list) |
| Qobuz | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Qobuz.list) |
| Qt跨平台框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Qt.list) |
| 高通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Qualcomm.list) |
| Quantil CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Quantil.list) |
| QuickConnect | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/QuickConnect.list) |
| Quora | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Quora.list) |
| Qwant搜索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Qwant.list) |
| 利洁时 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RB.list) |
| REA房产 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/REAGroup.list) |
| REG.RU域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/REGru.list) |
| RSSHub聚合工具 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RSSHub.list) |
| 香港电台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RTHK.list) |
| Radiko日本电台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Radiko.list) |
| Raiffeisen银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RaiffeisenBank.list) |
| 乐天 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Rakuten.list) |
| RARBG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Rarbg.list) |
| 雷蛇 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Razer.list) |
| Read the Docs 文档服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ReadTheDocs.list) |
| RealType字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RealType.list) |
| Reddit | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Reddit.list) |
| Redis | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Redis.list) |
| RedotPay支付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RedotPay.list) |
| 远程控制 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RemoteControl.list) |
| 远程桌面 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RemoteDesktop.list) |
| 人人网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Renren.list) |
| 路透社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Reuters.list) |
| Riot Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Riot.list) |
| Roblox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Roblox.list) |
| Rockstar Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Rockstar.list) |
| Roku流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Roku.list) |
| 软媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RuanMei.list) |
| Ruby编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ruby.list) |
| Ruby China社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/RubyChina.list) |
| Rumble视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Rumble.list) |
| Rust 语言生态 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Rust.list) |
| 露天拍卖 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ruten.list) |
| SB DNS服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SB.list) |
| Web of Science | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SCI.list) |
| 南华早报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SCMP.list) |
| 顺丰速运 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SFExpress.list) |
| 教师平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SMTiaoJiaoShi.list) |
| 什么值得买 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SMZDM.list) |
| SNK游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SNK.list) |
| SNode智能家居 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SNodeHome.list) |
| SSL.com证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SSLCom.list) |
| 申通快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/STOExpress.list) |
| STUN / WebRTC 服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/STUN.list) |
| SVP视频增强 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SVP.list) |
| SafePal钱包 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SafePal.list) |
| Salesforce | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Salesforce.list) |
| 三星 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Samsung.list) |
| 产经新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sankei.list) |
| Scala编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Scala.list) |
| Scaleflex | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Scaleflex.list) |
| 学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Scholar.list) |
| 同学派 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Schoopia.list) |
| 嘉信理财 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Schwab.list) |
| Sci-Hub学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SciHub.list) |
| ScienceDirect 科学文献 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ScienceDirect.list) |
| 西山居 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Seasun.list) |
| Sectigo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sectigo.list) |
| 思否开发者社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SegmentFault.list) |
| Selectel云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Selectel.list) |
| Sentry 错误监控 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sentry.list) |
| ServicePipe | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ServicePipe.list) |
| 扇贝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Shanbay.list) |
| 上海聚效 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ShangHaiJuXiao.list) |
| 山灵音响 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Shanling.list) |
| ShareThis分享 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ShareThis.list) |
| 神马 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ShenMa.list) |
| 世纪超星 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ShiJiChaoXing.list) |
| 识农智能科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ShiNongZhiKe.list) |
| Shopee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Shopee.list) |
| Shopify | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Shopify.list) |
| Showtime流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Showtime.list) |
| Signal | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Signal.list) |
| 新浪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sina.list) |
| 星岛日报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SingTaoNews.list) |
| Siri | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Siri.list) |
| SitePoint | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SitePoint.list) |
| Skillshare | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Skillshare.list) |
| Sky | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sky.list) |
| Sky GO | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SkyGO.list) |
| Slack | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Slack.list) |
| Sling TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sling.list) |
| 数码通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SmarTone.list) |
| Snapchat | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Snap.list) |
| 全球社交媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SocialMediaGlobal.list) |
| 软银 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SoftBank.list) |
| 搜狗 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sogou.list) |
| 搜狐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sohu.list) |
| 索尼 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Sony.list) |
| 搜房 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SouFang.list) |
| SoundCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SoundCloud.list) |
| SourceForge | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SourceForge.list) |
| SourceHut代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SourceHut.list) |
| SpaceMail邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SpaceMail.list) |
| SpaceX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SpaceX.list) |
| Spaceship域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Spaceship.list) |
| Spark | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Spark.list) |
| Speedtest | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Speedtest.list) |
| Spiceworks社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Spiceworks.list) |
| Spotify | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Spotify.list) |
| Springer学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Springer.list) |
| Square支付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SquareUp.list) |
| StackPath CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/StackPath.list) |
| Stack Exchange | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Stackexchange.list) |
| Stage1st论坛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Stage1st.list) |
| 渣打银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/StandardChartered.list) |
| Star+流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/StarPlus.list) |
| StarWorld游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/StarWorld.list) |
| 星巴克 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Starbucks.list) |
| Starfield SSL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/StarfieldTech.list) |
| Startpage搜索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Startpage.list) |
| Staticfile前端CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/StaticFile.list) |
| Steam | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Steam.list) |
| Steam中国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SteamCN.list) |
| SteamUnlocked游戏资源 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SteamUnlocked.list) |
| Steemit | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Steemit.list) |
| StraitsX支付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/StraitsX.list) |
| Streamable视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Streamable.list) |
| Strepsils润喉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Strepsils.list) |
| Stripe 支付服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Stripe.list) |
| 苏宁 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SuNing.list) |
| Sublime Text | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SublimeText.list) |
| 随视传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SuiShiChuanMei.list) |
| 数木科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SumKoo.list) |
| Supercell | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Supercell.list) |
| 駿河屋 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SurugaYa.list) |
| Swift | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Swift.list) |
| SwissSign证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SwissSign.list) |
| 赛门铁克证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/SymantecPKI.list) |
| 群晖 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Synology.list) |
| TCL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TCL.list) |
| 电玩巴士 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TGBus.list) |
| TIDAL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TIDAL.list) |
| TMDB 影视数据库 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TMDB.list) |
| 钛媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TMTPost.list) |
| TVB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TVB.list) |
| TVDB 影视数据库 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TVDB.list) |
| TVer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TVer.list) |
| TWCA证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TWCA.list) |
| 泰康 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TaiKang.list) |
| 台湾好 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TaiWanGood.list) |
| 太合音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TaiheMusic.list) |
| Tailscale 组网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tailscale.list) |
| Take-Two Interactive | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TakeTwo.list) |
| 淘米 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Taomee.list) |
| TapTap | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TapTap.list) |
| Target零售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Target.list) |
| Taylor&Francis | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TaylorFrancis.list) |
| TeX排版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TeX.list) |
| TeamSpeak语音通讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TeamSpeak.list) |
| TeamViewer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TeamViewer.list) |
| Teambition | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Teambition.list) |
| TechTimes | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TechTimes.list) |
| Technogym健身 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Technogym.list) |
| Telegram | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Telegram.list) |
| 临时邮箱 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TempMail.list) |
| 腾讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tencent.list) |
| 腾讯云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TencentCloud.list) |
| 腾讯开发服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TencentDev.list) |
| 腾讯英雄联盟手游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TencentLoLMobile.list) |
| 腾讯音乐娱乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TencentTME.list) |
| 腾讯视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TencentVideo.list) |
| 腾云数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TendCloud.list) |
| TeraBox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TeraBox.list) |
| Termux终端 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Termux.list) |
| 特斯拉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tesla.list) |
| TestFlight | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TestFlight.list) |
| 卫报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TheGuardian.list) |
| Linux基金会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TheLinuxFoundation.list) |
| 太阳报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TheSun.list) |
| 泰晤士报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TheTimes.list) |
| TheType字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TheType.list) |
| 汤森路透 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ThomsonReuters.list) |
| Threads社交 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Threads.list) |
| 天畅网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TianCity.list) |
| 天天看看 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TianTianKanKan.list) |
| 天威诚信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TianWeiChengXin.list) |
| 天涯社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TianYaForum.list) |
| Tidelift赞助 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tidelift.list) |
| 老虎证券 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TigerFintech.list) |
| TikTok | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TikTok.list) |
| Timeweb托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Timeweb.list) |
| 东京体育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TokyoSports.list) |
| IDM下载器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tonec.list) |
| 同程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TongCheng.list) |
| Tracker游戏统计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TrackerNetwork.list) |
| Trae AI 编程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Trae.list) |
| Translatewiki | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TranslateWiki.list) |
| Trello 项目管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Trello.list) |
| 天威诚信证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TrustAsia.list) |
| Trustwave安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Trustwave.list) |
| Tubi流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tubi.list) |
| Tumblr | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tumblr.list) |
| Tuta 加密邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Tutanota.list) |
| Twilio通信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Twilio.list) |
| Twitch | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Twitch.list) |
| Twitter | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Twitter.list) |
| TypeNetwork字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/TypeNetwork.list) |
| Adobe Fonts | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Typekit.list) |
| Typography字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Typography.list) |
| 有妖气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/U17.list) |
| 育碧 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UBI.list) |
| UC浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UC.list) |
| 优刻得 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UCloud.list) |
| 利物浦大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UOLiv.list) |
| 又拍云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UPYun.list) |
| URL 短链接 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/URLShortener.list) |
| UU游戏语音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UUChat.list) |
| Uber | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Uber.list) |
| 育碧游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ubisoft.list) |
| Ubuntu | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ubuntu.list) |
| 优麒麟 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UbuntuKylin.list) |
| Udacity教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Udacity.list) |
| Udemy 在线课程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Udemy.list) |
| 友盟+ | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Umeng.list) |
| 中国银联 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UnionPay.list) |
| Unity | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Unity.list) |
| UsersDrive文件托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/UsersDrive.list) |
| V8 JavaScript引擎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/V8.list) |
| VGTime游戏资讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VGTime.list) |
| VISA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VISA.list) |
| VK | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VK.list) |
| VMware虚拟化 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VMware.list) |
| VRCDN直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VRCDN.list) |
| VRChat社交 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VRChat.list) |
| 凡客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Vancl.list) |
| Vanish衣物护理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Vanish.list) |
| Vaptcha验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Vaptcha.list) |
| Veet脱毛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Veet.list) |
| Vercel | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Vercel.list) |
| Verisign | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Verisign.list) |
| Verizon | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Verizon.list) |
| Vidol TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VidolTV.list) |
| VikACG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VikACG.list) |
| Viki | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Viki.list) |
| Vimeo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Vimeo.list) |
| 唯品会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VipShop.list) |
| Visual Arts游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VisualArts.list) |
| Viu视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Viu.list) |
| ViuTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ViuTV.list) |
| vivo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Vivo.list) |
| VoIP 通信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/VoIP.list) |
| 火山引擎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Volcengine.list) |
| Vox Media | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Voxmedia.list) |
| Vultr云服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Vultr.list) |
| WB Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WBGames.list) |
| WISeKey安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WISeKey.list) |
| WIX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WIX.list) |
| WPS Office | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WPS.list) |
| 华尔街日报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WSJ.list) |
| Wallhaven壁纸 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wallhaven.list) |
| Walmart | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Walmart.list) |
| 万方数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WanFang.list) |
| 玩咖欢聚 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WanKaHuanJu.list) |
| 完美世界 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WanMeiShiJie.list) |
| 网宿科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WangSuKeJi.list) |
| 网心科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WangXinKeJi.list) |
| Wargaming游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WarGaming.list) |
| 华数传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wasu.list) |
| 微信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WeChat.list) |
| WeTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WeTV.list) |
| 华风天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WeatherCN.list) |
| 网络存档 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WebArchive.list) |
| WebEx会议 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WebEx.list) |
| WebType字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WebType.list) |
| 威锋网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WeiPhone.list) |
| 微至云动 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WeiZhiYunDong.list) |
| 微博 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Weibo.list) |
| 问卷星 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WenJuanXing.list) |
| 文叔叔传输 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WenShuShu.list) |
| 西部数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Westerndigital.list) |
| WhatsApp | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Whatsapp.list) |
| Whole Foods | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WholeFoods.list) |
| Whoosh出行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Whoosh.list) |
| WiFi万能钥匙 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WiFiMaster.list) |
| 中文百科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WikiCN.list) |
| Wikidot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WikiDot.list) |
| WikiHow百科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WikiHow.list) |
| 维基媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wikimedia.list) |
| 维基 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wikipedia.list) |
| 英雄联盟手游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WildRift.list) |
| Wildberries | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wildberries.list) |
| Windsurf AI 编程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Windsurf.list) |
| Windy 天气预报与可视化平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Windy.list) |
| Wise汇款 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wise.list) |
| Wish电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wish.list) |
| Wistia视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wistia.list) |
| 我来 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/WoLai.list) |
| Woolite洗涤 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Woolite.list) |
| WordPress | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Wordpress.list) |
| X5零售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/X5.list) |
| XD设计社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XD.list) |
| XDA开发者社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XDA.list) |
| XEdge加速 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XEdge.list) |
| xTom服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XTom.list) |
| Xbox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Xbox.list) |
| 喜马拉雅 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiMaLaYa.list) |
| 虾米音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiamiMusic.list) |
| 闲鱼 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XianYu.list) |
| 小狗科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiaoGouKeJi.list) |
| 小黑盒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiaoHeihe.list) |
| 小红书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiaoHongShu.list) |
| 小米 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiaoMi.list) |
| 小宇宙播客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiaoYuZhou.list) |
| 小源科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiaoYuanKeJi.list) |
| 小米 AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XiaomiAI.list) |
| 携程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XieCheng.list) |
| 学而思 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XueErSi.list) |
| 雪球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/XueQiu.list) |
| 迅雷 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Xunlei.list) |
| Y Combinator | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YCombinator.list) |
| Ynet传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YNet.list) |
| 圆通速递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YTOExpress.list) |
| YY 直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YY.list) |
| 人人影视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YYeTs.list) |
| Yahoo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Yahoo.list) |
| Yandex | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Yandex.list) |
| 一下科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YiXiaKeJi.list) |
| 易直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YiZhiBo.list) |
| Yno同人游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YnoProject.list) |
| Yostar游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YoStar.list) |
| 姚记乐元素 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Yokaverse.list) |
| 读卖新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Yomiuri.list) |
| 游梦创想 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YouMengChuangXiang.list) |
| YouMind | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YouMind.list) |
| YouTube | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YouTube.list) |
| YouTube Music | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YouTubeMusic.list) |
| 有赞 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YouZan.list) |
| 优酷 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Youku.list) |
| 雨课堂 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YuKeTang.list) |
| 圆贝信息 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YuanBei.list) |
| 猿辅导 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YuanFuDao.list) |
| 云帆加速 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YunFanJiaSu.list) |
| 韵达快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/YundaExpress.list) |
| 直播吧 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZB.list) |
| 国家工程研究中心 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZDNS.list) |
| 中兴通讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZTE.list) |
| 中通快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZTOExpress.list) |
| 联合早报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zaobao.list) |
| Zee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zee.list) |
| Zee TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZeeTV.list) |
| Zendesk | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zendesk.list) |
| Zeplin设计交付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zeplin.list) |
| 掌阅 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhangYue.list) |
| 知音漫客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhiYinManKe.list) |
| 智云众 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhiYunZhong.list) |
| 知乎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zhihu.list) |
| 中国石化 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhongGuoShiHua.list) |
| 中维世纪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhongWeiShiJi.list) |
| 中元易尚 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhongYuanYiShang.list) |
| 猪八戒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhuBaJie.list) |
| 转转 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZhuanZhuan.list) |
| 自如 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Ziroom.list) |
| Zoho | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zoho.list) |
| Zoom 视频会议 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zoom.list) |
| Zotero 文献管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zotero.list) |
| Zscaler安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zscaler.list) |
| 作业帮 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ZuoYeBang.list) |
| Zynga社交游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/Zynga.list) |
| eBay | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/eBay.list) |
| edX 在线课程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/edX.list) |
| friDay影音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/friDay.list) |
| iCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/iCloud.list) |
| iCloud Private Relay | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/iCloudPrivateRelay.list) |
| 科大讯飞 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/iFlytek.list) |
| 爱奇艺 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/iQIYI.list) |
| 爱奇艺国际版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/iQIYIIntl.list) |
| iTalkBB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/iTalkBB.list) |
| Apple iTunes | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/iTunes.list) |
| 爱范儿 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/ifanr.list) |
| myTV SUPER | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/Shadowrocket/myTVSUPER.list) |

</details>
