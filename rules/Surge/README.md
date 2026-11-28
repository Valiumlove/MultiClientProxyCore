# Surge 规则目录

> 上游：各原始规则源（v2fly / LM-Firefly / ACL4SSR / Sukka 等，见 [config/providers.json](../../config/providers.json)） · 本目录每天自动更新 · 本页由 [scripts/build.mjs](../../scripts/build.mjs) 生成，请勿手动编辑。

- 原始地址前缀：`https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/`
- 国内镜像（jsDelivr）：`https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@main/rules/Surge/`
- 规则数：**1186** · 总行数：**1002303**

## 常用规则（可直接复制）

> 下面的示例可直接粘贴到客户端配置里；策略名（`REJECT`/`Reject`、`DIRECT`/`Direct`、`PROXY`/`Proxy`）按客户端写法替换成你自己的策略组。

```ini
[Rule]
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Advertising.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AdvertisingLite.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Privacy.list,REJECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Direct.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/China.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Global.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lan.list,DIRECT
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YouTube.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Netflix.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Telegram.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenAI.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Spotify.list,PROXY
RULE-SET,https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Steam.list,PROXY
```

## 全部规则（1186）

<details>
<summary>展开全部 1186 条</summary>

| 规则 | 说明 | 条数 | 更新时间 | 原始链接 |
| --- | --- | ---: | --- | --- |
| 115 | 115网盘 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/115.list) |
| 12306 | 铁路12306 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/12306.list) |
| 17173 | 17173 | 57 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/17173.list) |
| 178 | 178游戏网 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/178.list) |
| 17zuoye | 一起作业 | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/17zuoye.list) |
| 1Password | 1Password密码管理 | 15 | 2026-11-27T09:33:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/1Password.list) |
| 2KGames | 2K Games游戏 | 6 | 2026-11-27T09:28:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/2KGames.list) |
| 360 | 奇虎360 | 259 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/360.list) |
| 360Cloud | 360云计算 | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/360Cloud.list) |
| 36kr | 36氪 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/36kr.list) |
| 4399 | 4399小游戏 | 63 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/4399.list) |
| 51Job | 前程无忧 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/51Job.list) |
| 56 | 56网 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/56.list) |
| 58TongCheng | 58同城 | 75 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/58TongCheng.list) |
| 6JianFang | 六间房 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/6JianFang.list) |
| 800Best | 800best电商 | 29 | 2026-11-27T09:34:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/800Best.list) |
| 8btc | 8btc | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/8btc.list) |
| 9News | 9News | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/9News.list) |
| 9to5 | 9to5Mac | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/9to5.list) |
| AAMGame | AAMGame游戏平台 | 5 | 2026-11-27T09:29:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AAMGame.list) |
| ABC | 农业银行 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ABC.list) |
| ACG | 动漫游戏 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ACG.list) |
| AFP | 法新社 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AFP.list) |
| AMD | AMD | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AMD.list) |
| AMP | Google AMP | 6 | 2026-11-27T09:29:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AMP.list) |
| AOL | AOL | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AOL.list) |
| AP | 美联社 | 2 | 2026-11-27T09:24:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AP.list) |
| ASUS | 华硕 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ASUS.list) |
| ATT | AT&T | 135 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ATT.list) |
| ATTWatchTV | AT&T WatchTV | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ATTWatchTV.list) |
| AWS | Amazon Web Services | 77 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AWS.list) |
| AbemaTV | AbemaTV | 24 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AbemaTV.list) |
| AcFun | AcFun弹幕视频网 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AcFun.list) |
| AccuWeather | AccuWeather天气 | 2 | 2026-11-27T09:27:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AccuWeather.list) |
| Acer | 宏碁 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Acer.list) |
| Actalis | Actalis证书 | 2 | 2026-11-27T09:25:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Actalis.list) |
| AdGuard | AdGuard 广告拦截与隐私保护 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AdGuard.list) |
| AdGuardSDNSFilter | AdGuard DNS Filter | 195139 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AdGuardSDNSFilter.list) |
| AdGuardSDNSFilterDirect | AdGuardS DNS Filter Direct | 195139 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AdGuardSDNSFilterDirect.list) |
| Adidas | 阿迪达斯 | 90 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Adidas.list) |
| Adobe | Adobe | 277 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Adobe.list) |
| AdobeActivation | Adobe激活验证 | 134 | 2026-11-27T09:35:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AdobeActivation.list) |
| Advertising | 去广告 | 228477 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Advertising.list) |
| AdvertisingLite | 去广告精简版 | 196070 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AdvertisingLite.list) |
| AdvertisingMiTV | 小米电视广告 | 1775 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AdvertisingMiTV.list) |
| Aerogard | Aerogard驱蚊 | 3 | 2026-11-27T09:33:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Aerogard.list) |
| Agora | 声网 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Agora.list) |
| AiQiCha | 爱企查 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AiQiCha.list) |
| AiXcoder | AiXcoder AI 编程助手 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AiXcoder.list) |
| AirChina | 中国国际航空 | 40 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AirChina.list) |
| AirWick | Air Wick空气清新剂 | 40 | 2026-11-27T09:31:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AirWick.list) |
| Airbnb | Airbnb | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Airbnb.list) |
| Akamai | Akamai | 81 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Akamai.list) |
| AkamaiCloud | Akamai云计算 | 357 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AkamaiCloud.list) |
| Akiko | Akiko服装 | 3 | 2026-11-27T09:34:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Akiko.list) |
| AlJazeera | 半岛电视台 | 7 | 2026-11-27T09:33:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AlJazeera.list) |
| AliGames | 阿里游戏 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AliGames.list) |
| AliPay | 支付宝 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AliPay.list) |
| Alibaba | 阿里巴巴 | 1628 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Alibaba.list) |
| Aliyun | 阿里云 | 89 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Aliyun.list) |
| AliyunDrive | 阿里云盘 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AliyunDrive.list) |
| All4 | All 4 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/All4.list) |
| Alphabet | Alphabet 集团 | 1134 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Alphabet.list) |
| Amazon | Amazon | 292 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Amazon.list) |
| AmazonCloud | Amazon云计算 | 5157 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AmazonCloud.list) |
| AmazonPrimeVideo | Amazon Prime Video | 28 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AmazonPrimeVideo.list) |
| AnTianKeJi | 安天科技 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AnTianKeJi.list) |
| Anaconda | Anaconda Python 数据科学平台 | 4 | 2026-11-27T09:35:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Anaconda.list) |
| AnandTech | AnandTech科技 | 1 | 2026-11-27T09:27:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AnandTech.list) |
| Android | Android | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Android.list) |
| AndroidDownload | Android 应用下载 | 11 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AndroidDownload.list) |
| Anexia | Anexia云 | 33 | 2026-11-27T09:37:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Anexia.list) |
| Anime | 动漫媒体 | 21 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Anime.list) |
| Anjuke | 安居客 | 8 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Anjuke.list) |
| Anker | Anker | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Anker.list) |
| AnnasArchive | Anna's Archive电子书检索 | 8 | 2026-11-27T09:28:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AnnasArchive.list) |
| Anthropic | Anthropic | 55 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Anthropic.list) |
| Antivirus | 杀毒与安全软件 | 166 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Antivirus.list) |
| ApiFox | Apifox | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ApiFox.list) |
| ApiPost | ApiPost | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ApiPost.list) |
| Apkpure | APKPure | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Apkpure.list) |
| AppStore | App Store | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppStore.list) |
| Apple | Apple | 1916 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Apple.list) |
| Apple APNs | Apple APNs | 12 | 2026-11-27T09:55:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Apple APNs.list) |
| AppleCDN | Apple CDN | 36 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleCDN.list) |
| AppleDev | Apple开发者 | 55 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleDev.list) |
| AppleDirect | Apple 直连 | 36 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleDirect.list) |
| AppleFirmware | Apple固件 | 178 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleFirmware.list) |
| AppleHardware | Apple硬件 | 226 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleHardware.list) |
| AppleIntelligence | Apple 智能服务 | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleIntelligence.list) |
| AppleMedia | Apple媒体服务 | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleMedia.list) |
| AppleMusic | Apple Music | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleMusic.list) |
| AppleNews | Apple News | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleNews.list) |
| ApplePKI | Apple证书 | 8 | 2026-11-27T09:26:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ApplePKI.list) |
| ApplePodcasts | Apple 播客 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ApplePodcasts.list) |
| AppleProxy | Apple代理 | 68 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleProxy.list) |
| AppleTV | Apple TV | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleTV.list) |
| AppleUpdate | Apple 更新服务 | 97 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AppleUpdate.list) |
| ArchLinux | Arch Linux | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ArchLinux.list) |
| ArchiveOfOurOwn | AO3同人作品存档 | 4 | 2026-11-27T09:32:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ArchiveOfOurOwn.list) |
| ArchiveToday | Archive.today网页快照 | 7 | 2026-11-27T09:25:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ArchiveToday.list) |
| Arphic | 文鼎科技 | 4 | 2026-11-27T09:30:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Arphic.list) |
| ArtStation | ArtStation | 2 | 2026-11-27T09:36:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ArtStation.list) |
| Asahi | 朝日新闻 | 7 | 2026-11-27T09:34:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Asahi.list) |
| AsianMedia | 亚洲媒体 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/AsianMedia.list) |
| Asobo | Asobo游戏工作室 | 3 | 2026-11-27T09:32:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Asobo.list) |
| Assassin'sCreed-Odyssey | 刺客教条 奥德赛 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Assassin'sCreed-Odyssey.list) |
| Assassin'sCreed-Origins | 刺客教条 起源 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Assassin'sCreed-Origins.list) |
| Atlassian | Atlassian | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Atlassian.list) |
| Autodesk | Autodesk 欧特克 | 558 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Autodesk.list) |
| Aviasales | Aviasales机票 | 3 | 2026-11-27T09:30:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Aviasales.list) |
| Azure | Microsoft Azure | 154 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Azure.list) |
| BBC | BBC | 41 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BBC.list) |
| BJYouth | 北京青年报 | 4 | 2026-11-27T09:27:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BJYouth.list) |
| BMW | 宝马 | 730 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BMW.list) |
| BOC | 中国银行 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BOC.list) |
| BOCOM | 交通银行 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BOCOM.list) |
| Bahamut | 巴哈姆特 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bahamut.list) |
| BaiFenDian | 百分点 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BaiFenDian.list) |
| BaiShanYunKeJi | 白山耘科技 | 59 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BaiShanYunKeJi.list) |
| Baidu | 百度 | 337 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Baidu.list) |
| BaiduCloud | 百度云计算 | 141 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BaiduCloud.list) |
| Bandcamp | Bandcamp音乐 | 2 | 2026-11-27T09:26:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bandcamp.list) |
| Bangumi | Bangumi番组 | 3 | 2026-11-27T09:30:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bangumi.list) |
| BaoFengYingYin | 暴风影音 | 16 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BaoFengYingYin.list) |
| Barrons | 巴伦周刊 | 4 | 2026-11-27T09:27:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Barrons.list) |
| BeStore | 良品铺子 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BeStore.list) |
| Beats | Beats | 717 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Beats.list) |
| Beget | Beget托管 | 14 | 2026-11-27T09:30:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Beget.list) |
| Beisen | 北森 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Beisen.list) |
| BestTV | 百视通 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BestTV.list) |
| Bestbuy | 百思买 | 82 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bestbuy.list) |
| Bethesda | Bethesda游戏 | 6 | 2026-11-27T09:33:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bethesda.list) |
| BetterExplained | BetterExplained数学编程 | 1 | 2026-11-27T09:36:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BetterExplained.list) |
| BianFeng | 边锋网络 | 100 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BianFeng.list) |
| BiliBili | 哔哩哔哩 | 127 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BiliBili.list) |
| BiliBiliGame | B站游戏平台 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BiliBiliGame.list) |
| Binance | 币安交易所 | 48 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Binance.list) |
| Bing | 必应 | 41 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bing.list) |
| BitAuto | 易车 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BitAuto.list) |
| BitSquare | Bisq交易所 | 3 | 2026-11-27T09:27:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BitSquare.list) |
| Bitwarden | Bitwarden 密码管理 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bitwarden.list) |
| Blender | Blender三维 | 3 | 2026-11-27T09:26:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Blender.list) |
| Blizzard | 暴雪娱乐 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Blizzard.list) |
| Blogspot | Blogger / Blogspot | 76 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Blogspot.list) |
| Bloomberg | 彭博 | 61 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bloomberg.list) |
| BlueArchive | 蔚蓝档案 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BlueArchive.list) |
| Blued | Blued | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Blued.list) |
| BluepochGames | 深蓝互动游戏 | 1 | 2026-11-27T09:24:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BluepochGames.list) |
| Blurams | Blurams 智能安防 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Blurams.list) |
| BoXun | 博讯 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BoXun.list) |
| Bohemia | Bohemia游戏 | 9 | 2026-11-27T09:29:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bohemia.list) |
| Booking | Booking预订 | 3 | 2026-11-27T09:28:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Booking.list) |
| Books | 博客来 | 2 | 2026-11-27T09:35:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Books.list) |
| Bootcss | BootCDN | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bootcss.list) |
| Brave | Brave 浏览器 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Brave.list) |
| Bridgestone | 普利司通轮胎 | 98 | 2026-11-27T09:35:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bridgestone.list) |
| BrightCove | BrightCove | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BrightCove.list) |
| Brilliant | Brilliant 在线学习 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Brilliant.list) |
| BuBeiDanCi | 不背单词 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BuBeiDanCi.list) |
| Bushiroad | Bushiroad娱乐 | 32 | 2026-11-27T09:34:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bushiroad.list) |
| BuyMeACoffee | Buy Me a Coffee | 2 | 2026-11-27T09:33:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/BuyMeACoffee.list) |
| Buypass | Buypass | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Buypass.list) |
| Bybit | Bybit交易所 | 16 | 2026-11-27T09:29:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Bybit.list) |
| ByteDance | 字节跳动 | 980 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ByteDance.list) |
| ByteDanceAI | 字节跳动国际 AI | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ByteDanceAI.list) |
| CAS | CA证书机构 | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CAS.list) |
| CBS | CBS | 42 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CBS.list) |
| CCB | 建设银行 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CCB.list) |
| CCTV | 央视 | 54 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CCTV.list) |
| CDEK | CDEK快递 | 3 | 2026-11-27T09:37:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CDEK.list) |
| CDN77 | CDN77 | 2 | 2026-11-27T09:25:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CDN77.list) |
| CEB | 光大银行 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CEB.list) |
| CGB | 广发银行 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CGB.list) |
| CHT | 中华电信 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CHT.list) |
| CIBN | CIBN互联网电视 | 71 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CIBN.list) |
| CITIC | 中信银行 | 30 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CITIC.list) |
| CKJR | 创客匠人 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CKJR.list) |
| CMB | 招商银行 | 39 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CMB.list) |
| CNB | CNB代码托管 | 2 | 2026-11-27T09:29:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CNB.list) |
| CNET | CNET科技 | 5 | 2026-11-27T09:37:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CNET.list) |
| CNKI | 中国知网 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CNKI.list) |
| CNN | CNN | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CNN.list) |
| CNNIC | 中国互联网络信息中心 | 50 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CNNIC.list) |
| CSDN | CSDN | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CSDN.list) |
| CSPAN | C-SPAN国会 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CSPAN.list) |
| CTYun | 天翼云 | 67 | 2026-11-27T09:24:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CTYun.list) |
| CUHK | 香港中文大学 | 8 | 2026-11-27T09:25:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CUHK.list) |
| CWSeed | CW Seed | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CWSeed.list) |
| CableTV | Cable TV | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CableTV.list) |
| CaiNiao | 菜鸟裹裹 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CaiNiao.list) |
| CaiXinChuanMei | 财新传媒 | 24 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CaiXinChuanMei.list) |
| CalgonCarbon | Calgon Carbon | 19 | 2026-11-27T09:30:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CalgonCarbon.list) |
| Camera360 | Camera360 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Camera360.list) |
| Canon | 佳能 | 71 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Canon.list) |
| Canva | Canva 在线设计 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Canva.list) |
| CapitalOnline | 资本在线 | 2 | 2026-11-27T09:37:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CapitalOnline.list) |
| CasImages | Casimages图片托管 | 1 | 2026-11-27T09:29:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CasImages.list) |
| Certinomis | Certinomis证书 | 2 | 2026-11-27T09:30:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Certinomis.list) |
| Certum | Certum证书 | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Certum.list) |
| ChangYou | 畅游 | 9 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChangYou.list) |
| Chegg | Chegg学习平台 | 2 | 2026-11-27T09:36:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Chegg.list) |
| ChengTongWangPan | 城通网盘 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChengTongWangPan.list) |
| China | 中国 | 12753 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/China.list) |
| ChinaASN | 中国ASN | 5076 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaASN.list) |
| ChinaBroadnet | 中国广电 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaBroadnet.list) |
| ChinaGame | 中国游戏 | 314 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaGame.list) |
| ChinaIPTV | IPTV中国大陆地区 | 2297 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaIPTV.list) |
| ChinaIPs | 中国IP | 18116 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaIPs.list) |
| ChinaMedia | 中国媒体 | 239 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaMedia.list) |
| ChinaMobile | 中国移动 | 56 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaMobile.list) |
| ChinaNews | 中国新闻网 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaNews.list) |
| ChinaPost | 中国邮政 | 19 | 2026-11-27T09:31:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaPost.list) |
| ChinaSo | 中国搜索 | 2 | 2026-11-27T09:36:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaSo.list) |
| ChinaTelecom | 中国电信 | 92 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaTelecom.list) |
| ChinaUnicom | 中国联通 | 48 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChinaUnicom.list) |
| Chinaz | 站长之家 | 2 | 2026-11-27T09:34:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Chinaz.list) |
| ChineseAcademyOfSciences | 中国科学院文献情报中心 | 43 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChineseAcademyOfSciences.list) |
| ChuangKeTie | 创客贴 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChuangKeTie.list) |
| ChunYou | 纯游 | 40 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ChunYou.list) |
| Cisco | 思科 | 123 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Cisco.list) |
| CityUHK | 香港城市大学 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CityUHK.list) |
| Clarivate | 科睿唯安 | 5 | 2026-11-27T09:37:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Clarivate.list) |
| Clearasil | Clearasil护肤 | 3 | 2026-11-27T09:29:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Clearasil.list) |
| CloudCone | CloudCone VPS | 4 | 2026-11-27T09:30:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CloudCone.list) |
| CloudConvert | 格式转换 | 1 | 2026-11-27T09:35:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CloudConvert.list) |
| CloudNS | ClouDNS | 2 | 2026-11-27T09:35:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CloudNS.list) |
| Cloudflare | Cloudflare | 99 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Cloudflare.list) |
| CloudflareIPFS | Cloudflare IPFS | 2 | 2026-11-27T09:26:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CloudflareIPFS.list) |
| Cloudinary | Cloudinary图片管理 | 2 | 2026-11-27T09:36:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Cloudinary.list) |
| Clubhouse | Clubhouse | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Clubhouse.list) |
| ClubhouseIP | Clubhouse IP | 104 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ClubhouseIP.list) |
| CnBlogs | 博客园 | 8 | 2026-11-27T09:29:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CnBlogs.list) |
| Code | Code.org编程教育 | 1 | 2026-11-27T09:34:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Code.list) |
| Codeberg | Codeberg 代码托管 | 2 | 2026-11-27T09:33:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Codeberg.list) |
| Codecademy | Codecademy编程学习 | 1 | 2026-11-27T09:37:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Codecademy.list) |
| Codeforces | Codeforces 编程竞赛 | 1 | 2026-11-27T09:28:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Codeforces.list) |
| Coding | Coding.net代码托管 | 2 | 2026-11-27T09:35:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Coding.list) |
| Coinone | Coinone交易所 | 3 | 2026-11-27T09:35:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Coinone.list) |
| Collabora | Collabora办公 | 4 | 2026-11-27T09:29:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Collabora.list) |
| ColorfulClouds | 彩云天气 | 6 | 2026-11-27T09:24:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ColorfulClouds.list) |
| Communication | 通信服务 | 160 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Communication.list) |
| Comodo | Comodo | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Comodo.list) |
| ComssOne | Comss资讯 | 9 | 2026-11-27T09:30:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ComssOne.list) |
| ConnectivityCheck | 网络连通检测 | 28 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ConnectivityCheck.list) |
| Container | 容器与云原生 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Container.list) |
| Contentful | Contentful CMS | 2 | 2026-11-27T09:26:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Contentful.list) |
| CoolAPK | 酷安 | 3 | 2026-11-27T09:32:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CoolAPK.list) |
| Copilot | Microsoft Copilot | 417 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Copilot.list) |
| CopyManga | 拷贝漫画 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CopyManga.list) |
| Corel | Corel软件 | 5 | 2026-11-27T09:34:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Corel.list) |
| Costco | 好市多/开市客 | 3 | 2026-11-27T09:26:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Costco.list) |
| Coupang | Coupang电商 | 2 | 2026-11-27T09:28:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Coupang.list) |
| Coursera | Coursera 在线课程 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Coursera.list) |
| CowLevel | CowLevel游戏社区 | 2 | 2026-11-27T09:35:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CowLevel.list) |
| CowTransfer | 奶牛快传 | 3 | 2026-11-27T09:26:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CowTransfer.list) |
| Cryptocurrency | 加密货币 | 241 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Cryptocurrency.list) |
| CurseForge | CurseForge游戏模组 | 2 | 2026-11-27T09:36:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CurseForge.list) |
| Cursor | Cursor AI 编程工具 | 5 | 2026-11-27T09:34:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Cursor.list) |
| CyberTrust | CyberTrust证书认证 | 2 | 2026-11-27T09:24:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/CyberTrust.list) |
| Cygames | Cygames游戏 | 6 | 2026-11-27T09:30:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Cygames.list) |
| DAZN | DAZN | 27 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DAZN.list) |
| DDNS | 动态域名解析 | 111 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DDNS.list) |
| DJI | 大疆 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DJI.list) |
| DMIT | DMIT云服务器 | 2 | 2026-11-27T09:26:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DMIT.list) |
| DMM | DMM | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DMM.list) |
| DNS | DNS | 121 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DNS.list) |
| DNSPod | DNSPod | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DNSPod.list) |
| DaMai | 红马传媒(大麦网) | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DaMai.list) |
| Dailymail | 每日邮报 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dailymail.list) |
| Dailymotion | Dailymotion | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dailymotion.list) |
| DanDanZan | 蛋蛋赞 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DanDanZan.list) |
| Dandanplay | 弹弹Play | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dandanplay.list) |
| DangDang | 当当 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DangDang.list) |
| Dart | Dart编程语言 | 3 | 2026-11-27T09:36:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dart.list) |
| Debian | Debian | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Debian.list) |
| Dedao | 得到 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dedao.list) |
| DeepSeek | DeepSeek AI | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DeepSeek.list) |
| Deepin | 深度科技 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Deepin.list) |
| Deezer | Deezer | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Deezer.list) |
| Dell | 戴尔 | 314 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dell.list) |
| Deppon | 德邦快递 | 3 | 2026-11-27T09:33:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Deppon.list) |
| Deribit | Deribit期权 | 2 | 2026-11-27T09:27:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Deribit.list) |
| Dettol | 滴露 | 35 | 2026-11-27T09:30:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dettol.list) |
| Developer | 开发者 | 718 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Developer.list) |
| DeviantArt | DeviantArt | 3 | 2026-11-27T09:31:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DeviantArt.list) |
| Dewu | 得物 | 45 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dewu.list) |
| DiDi | 滴滴出行 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DiDi.list) |
| DiLianWangLuo | 帝联网络 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DiLianWangLuo.list) |
| DiSiFanShi | 第四范式 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DiSiFanShi.list) |
| DianCeWangKe | 点测网科 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DianCeWangKe.list) |
| DigiCert | DigiCert | 75 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DigiCert.list) |
| DigitalOcean | DigitalOcean | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DigitalOcean.list) |
| DingDaTech | 丁丁地图 | 5 | 2026-11-27T09:31:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DingDaTech.list) |
| DingDong | 叮咚买菜 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DingDong.list) |
| DingTalk | 钉钉 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DingTalk.list) |
| DingXiangYuan | 丁香园 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DingXiangYuan.list) |
| Direct | 直连 | 307 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Direct.list) |
| Discord | Discord | 31 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Discord.list) |
| Discourse | Discourse论坛平台 | 3 | 2026-11-27T09:35:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Discourse.list) |
| DiscoveryPlus | Discovery+ | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DiscoveryPlus.list) |
| Discuz | Discuz论坛 | 3 | 2026-11-27T09:25:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Discuz.list) |
| Disney | Disney | 250 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Disney.list) |
| Disqus | Disqus | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Disqus.list) |
| DoH | 加密 DNS | 127 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DoH.list) |
| Docker | Docker | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Docker.list) |
| Domob | 多盟 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Domob.list) |
| DongCheDi | 懂车帝 | 8 | 2026-11-27T09:28:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DongCheDi.list) |
| Dood | Dood | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dood.list) |
| DouBan | 豆瓣 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DouBan.list) |
| DouYin | 抖音 | 90 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DouYin.list) |
| Douyu | 斗鱼 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Douyu.list) |
| DowJones | 道琼斯 | 4 | 2026-11-27T09:32:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DowJones.list) |
| Download | 下载 | 39 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Download.list) |
| Dribbble | Dribbble设计 | 2 | 2026-11-27T09:29:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dribbble.list) |
| Dropbox | Dropbox | 27 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dropbox.list) |
| DtDNS | DtDNS | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DtDNS.list) |
| Dubox | 百度网盘国际版 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dubox.list) |
| Duckduckgo | DuckDuckGo | 44 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Duckduckgo.list) |
| DuiTang | 堆糖图片 | 2 | 2026-11-27T09:33:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DuiTang.list) |
| DuoWan | 多玩 | 27 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DuoWan.list) |
| Duolingo | 多邻国 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Duolingo.list) |
| Durex | 杜蕾斯 | 62 | 2026-11-27T09:37:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Durex.list) |
| DuyaoSS | 虎牙斗鱼CDN | 2 | 2026-11-27T09:36:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DuyaoSS.list) |
| Dwion | Dwion CDN | 14 | 2026-11-27T09:29:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dwion.list) |
| DynDNS | DynDNS | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/DynDNS.list) |
| Dynu | Dynu | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Dynu.list) |
| EA | EA | 173 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/EA.list) |
| ECommerce | 电子商务 | 1331 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ECommerce.list) |
| ESET | ESET杀毒 | 9 | 2026-11-27T09:28:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ESET.list) |
| EastMoney | 东方财富 | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/EastMoney.list) |
| Ebuyer | Ebuyer电子 | 1 | 2026-11-27T09:36:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ebuyer.list) |
| Economist | 经济学人 | 4 | 2026-11-27T09:37:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Economist.list) |
| EduHK | 香港教育大学 | 3 | 2026-11-27T09:28:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/EduHK.list) |
| Egghead | Egghead编程教程 | 1 | 2026-11-27T09:33:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Egghead.list) |
| Electron | Electron跨平台框架 | 1 | 2026-11-27T09:37:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Electron.list) |
| Eleme | 饿了么 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Eleme.list) |
| Elsevier | Elsevier学术 | 14 | 2026-11-27T09:25:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Elsevier.list) |
| Embark | Embark游戏工作室 | 4 | 2026-11-27T09:33:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Embark.list) |
| Embl | EMBL | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Embl.list) |
| Emby | Emby | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Emby.list) |
| Emojipedia | Emojipedia | 4 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Emojipedia.list) |
| EncoreTVB | Encore TVB | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/EncoreTVB.list) |
| Eneba | Eneba游戏交易 | 2 | 2026-11-27T09:28:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Eneba.list) |
| Enfa | 美赞臣 | 31 | 2026-11-27T09:37:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Enfa.list) |
| Entrust | Entrust证书认证 | 10 | 2026-11-27T09:36:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Entrust.list) |
| Envato | Envato创意 | 4 | 2026-11-27T09:34:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Envato.list) |
| Epic | Epic Games | 17 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Epic.list) |
| EpicBrowser | Epic隐私浏览器 | 1 | 2026-11-27T09:31:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/EpicBrowser.list) |
| EscapeFromTarkov | 逃离塔科夫 | 3 | 2026-11-27T09:31:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/EscapeFromTarkov.list) |
| Espn | ESPN | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Espn.list) |
| Everbright | 光大集团 | 15 | 2026-11-27T09:24:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Everbright.list) |
| Evernote | 印象笔记 | 1 | 2026-11-27T09:34:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Evernote.list) |
| FACEIT | FACEIT电竞平台 | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FACEIT.list) |
| FCBox | 菜鸟丰巢 | 2 | 2026-11-27T09:35:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FCBox.list) |
| FIBank | FIBank银行 | 3 | 2026-11-27T09:26:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FIBank.list) |
| FOXNOW | FOX NOW | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FOXNOW.list) |
| FT | 金融时报 | 22 | 2026-11-27T09:30:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FT.list) |
| FZDM | 泛宅 | 2 | 2026-11-27T09:26:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FZDM.list) |
| Facebook | Facebook | 592 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Facebook.list) |
| FamilyMart | 全家便利店 | 7 | 2026-11-27T09:27:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FamilyMart.list) |
| FanFou | 饭否科技 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FanFou.list) |
| Fandom | Fandom百科 | 12 | 2026-11-27T09:36:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Fandom.list) |
| FangZhengDianZi | 方正电子 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FangZhengDianZi.list) |
| Farfetch | Farfetch奢侈品 | 8 | 2026-11-27T09:26:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Farfetch.list) |
| Faronics | Faronics | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Faronics.list) |
| FastStone | FastStone看图 | 1 | 2026-11-27T09:36:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FastStone.list) |
| Fastlane | Fastlane自动化发布 | 2 | 2026-11-27T09:26:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Fastlane.list) |
| Fastly | Fastly CDN | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Fastly.list) |
| Fedora | Fedora Linux | 6 | 2026-11-27T09:35:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Fedora.list) |
| Feedly | Feedly阅读器 | 1 | 2026-11-27T09:37:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Feedly.list) |
| FeiZhu | 飞猪 | 20 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FeiZhu.list) |
| Feishu | 飞书 字节跳动企业协作办公平台 | 43 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Feishu.list) |
| FengXiaWangLuo | 凤侠网络 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FengXiaWangLuo.list) |
| FengXing | 风行视频 | 7 | 2026-11-27T09:36:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FengXing.list) |
| Figma | Figma 设计协作 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Figma.list) |
| Fiio | 飞傲 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Fiio.list) |
| Finish | Finish亮碟 | 41 | 2026-11-27T09:34:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Finish.list) |
| Flickr | Flickr相册 | 5 | 2026-11-27T09:35:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Flickr.list) |
| FlipBoard | Flipboard | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FlipBoard.list) |
| FlowUs | FlowUs协作 | 2 | 2026-11-27T09:26:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FlowUs.list) |
| Flowwow | Flowwow鲜花 | 2 | 2026-11-27T09:28:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Flowwow.list) |
| Flutter | Flutter跨平台框架 | 3 | 2026-11-27T09:27:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Flutter.list) |
| FontAwesome | FontAwesome图标 | 2 | 2026-11-27T09:32:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FontAwesome.list) |
| FontExplorer | FontExplorer字体 | 1 | 2026-11-27T09:36:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FontExplorer.list) |
| FontShop | FontShop字体 | 4 | 2026-11-27T09:29:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FontShop.list) |
| Fonts | Fonts.com字体 | 2 | 2026-11-27T09:28:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Fonts.list) |
| FontsInUse | FontsInUse | 1 | 2026-11-27T09:35:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FontsInUse.list) |
| Forbes | 福布斯 | 2 | 2026-11-27T09:25:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Forbes.list) |
| Forza | Forza赛车游戏 | 5 | 2026-11-27T09:31:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Forza.list) |
| Fox | Fox | 262 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Fox.list) |
| Framer | Framer设计 | 5 | 2026-11-27T09:28:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Framer.list) |
| FreeCodeCamp | FreeCodeCamp编程学习 | 1 | 2026-11-27T09:34:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FreeCodeCamp.list) |
| Freenode | Freenode IRC网络 | 1 | 2026-11-27T09:36:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Freenode.list) |
| FuboTV | FuboTV | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FuboTV.list) |
| FunPay | FunPay游戏交易 | 3 | 2026-11-27T09:25:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/FunPay.list) |
| Funshion | 风行网 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Funshion.list) |
| GGSel | GGsel游戏账号 | 2 | 2026-11-27T09:24:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GGSel.list) |
| GMOInternet | GMO互联网 | 157 | 2026-11-27T09:35:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GMOInternet.list) |
| Gaijin | Gaijin游戏 | 13 | 2026-11-27T09:27:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gaijin.list) |
| Game | 游戏 | 1207 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Game.list) |
| GameDownload | 游戏下载 | 20 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GameDownload.list) |
| GamerSky | 游民星空 | 6 | 2026-11-27T09:25:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GamerSky.list) |
| Gamesplanet | Gamesplanet游戏销售 | 3 | 2026-11-27T09:26:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gamesplanet.list) |
| Gandi | Gandi域名 | 1 | 2026-11-27T09:34:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gandi.list) |
| Gannett | Gannett传媒 | 5 | 2026-11-27T09:30:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gannett.list) |
| GaoDe | 高德 | 9 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GaoDe.list) |
| Garena | Garena | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Garena.list) |
| GateIO | Gate.io交易所 | 8 | 2026-11-27T09:34:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GateIO.list) |
| GeeTest | 极验验证 | 2 | 2026-11-27T09:34:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GeeTest.list) |
| Geely | 吉利 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Geely.list) |
| Gemini | Gemini | 50 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gemini.list) |
| Gettyimages | Getty Images | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gettyimages.list) |
| Getui | 个推 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Getui.list) |
| Gigabyte | 技嘉 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gigabyte.list) |
| Gismeteo | Gismeteo天气 | 7 | 2026-11-27T09:34:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gismeteo.list) |
| GitBook | GitBook | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GitBook.list) |
| GitHub | GitHub | 72 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GitHub.list) |
| GitLab | GitLab | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GitLab.list) |
| Gitee | Gitee 码云 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gitee.list) |
| Global | 全球 | 32427 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Global.list) |
| GlobalAI | 全球AI | 439 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalAI.list) |
| GlobalCDN | 全球CDN服务 | 197 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalCDN.list) |
| GlobalCloud | 全球云计算 | 7654 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalCloud.list) |
| GlobalGame | 全球游戏 | 886 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalGame.list) |
| GlobalIPTV | IPTV全球 | 2814 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalIPTV.list) |
| GlobalMedia | 全球媒体 | 1679 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalMedia.list) |
| GlobalNetDisk | 全球网盘服务 | 59 | 2026-11-27T09:26:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalNetDisk.list) |
| GlobalScholar | 全球学术 | 320 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalScholar.list) |
| GlobalSign | Globalsign | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GlobalSign.list) |
| Globo | Globo传媒 | 40 | 2026-11-27T09:27:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Globo.list) |
| Glyphs | Glyphs字体 | 1 | 2026-11-27T09:26:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Glyphs.list) |
| GoDaddy | GoDaddy域名 | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GoDaddy.list) |
| Gog | GOG | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gog.list) |
| Golang | Go编程语言 | 8 | 2026-11-27T09:31:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Golang.list) |
| Goodreads | Goodreads | 2 | 2026-11-27T09:26:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Goodreads.list) |
| Google | Google | 1389 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Google.list) |
| GoogleDeepMind | Google DeepMind | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GoogleDeepMind.list) |
| GoogleEarth | Google Earth | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GoogleEarth.list) |
| GoogleFCM | 谷歌推送 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GoogleFCM.list) |
| GooglePlay | Google Play 商店 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GooglePlay.list) |
| GoogleRegistry | Google 域名注册服务 | 13 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GoogleRegistry.list) |
| GoogleVoice | Google Voice | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GoogleVoice.list) |
| GovCN | GovernmentCN | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GovCN.list) |
| Gracg | Gracg插画 | 2 | 2026-11-27T09:32:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gracg.list) |
| GrapheneOS | GrapheneOS | 16 | 2026-11-27T09:36:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GrapheneOS.list) |
| Grok | Grok AI | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Grok.list) |
| Groq | Groq AI | 1 | 2026-11-27T09:24:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Groq.list) |
| Gucci | 古驰 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Gucci.list) |
| GuiGuDongLi | 硅谷动力 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/GuiGuDongLi.list) |
| Guokr | 果壳 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Guokr.list) |
| HBO | HBO | 95 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HBO.list) |
| HBOHK | HBO(香港) | 52 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HBOHK.list) |
| HBOUSA | HBO(美国) | 53 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HBOUSA.list) |
| HCaptcha | hCaptcha验证 | 3 | 2026-11-27T09:37:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HCaptcha.list) |
| HKBN | 香港宽频 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HKBN.list) |
| HKBU | 香港浸会大学 | 3 | 2026-11-27T09:34:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HKBU.list) |
| HKETGroup | 香港经济日报 | 13 | 2026-11-27T09:29:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HKETGroup.list) |
| HKOpenTV | 香港开电视 | 2 | 2026-11-27T09:27:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HKOpenTV.list) |
| HKU | 香港大学 | 4 | 2026-11-27T09:26:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HKU.list) |
| HKUST | 香港科技大学 | 4 | 2026-11-27T09:26:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HKUST.list) |
| HKedcity | 香港教育城 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HKedcity.list) |
| HM | H&M | 2 | 2026-11-27T09:27:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HM.list) |
| HP | 惠普 | 159 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HP.list) |
| HSBC | 汇丰银行 | 48 | 2026-11-27T09:37:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HSBC.list) |
| HWTV | HWTV | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HWTV.list) |
| Haier | 海尔 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Haier.list) |
| HainanAirlines | 海南航空 | 4 | 2026-11-27T09:27:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HainanAirlines.list) |
| HamiVideo | Hami Video | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HamiVideo.list) |
| HanYi | 汉仪 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HanYi.list) |
| HashiCorp | HashiCorp | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HashiCorp.list) |
| Haskell | Haskell编程语言 | 3 | 2026-11-27T09:30:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Haskell.list) |
| HeMa | 盒马 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HeMa.list) |
| HeroGame | 英雄互娱 | 5 | 2026-11-27T09:32:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HeroGame.list) |
| Heroku | Heroku | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Heroku.list) |
| Hetzner | Hetzner云 | 15 | 2026-11-27T09:37:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Hetzner.list) |
| HiNet | HiNet | 597 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HiNet.list) |
| HibyMusic | 海贝音乐 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HibyMusic.list) |
| Hijacking | 反劫持 | 221 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Hijacking.list) |
| Hikvision | 海康威视 | 8 | 2026-11-27T09:37:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Hikvision.list) |
| HoYoverse | 米哈游HoYoverse | 12 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HoYoverse.list) |
| HomeDepot | Home Depot | 2 | 2026-11-27T09:31:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HomeDepot.list) |
| Homebrew | Homebrew包管理器 | 2 | 2026-11-27T09:31:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Homebrew.list) |
| HongKongPost | 香港邮政证书 | 2 | 2026-11-27T09:29:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HongKongPost.list) |
| Hpplay | 乐播投屏 | 6 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Hpplay.list) |
| HuJiang | 沪江教育 | 5 | 2026-11-27T09:31:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuJiang.list) |
| HuPun | 湖畔直播 | 5 | 2026-11-27T09:25:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuPun.list) |
| HuYa | 虎牙 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuYa.list) |
| HuaShuTV | 华数TV | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuaShuTV.list) |
| Huawei | 华为 | 402 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Huawei.list) |
| HuaweiCloud | 华为云计算 | 393 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuaweiCloud.list) |
| Huffpost | 赫芬顿邮报 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Huffpost.list) |
| HuggingFace | Hugging Face | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuggingFace.list) |
| Hulu | Hulu | 59 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Hulu.list) |
| HuluJP | Hulu(日本) | 58 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuluJP.list) |
| HuluUSA | Hulu(美国) | 58 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HuluUSA.list) |
| HumbleBundle | Humble Bundle | 2 | 2026-11-27T09:34:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HumbleBundle.list) |
| HunanTV | 湖南TV | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HunanTV.list) |
| Hupu | 虎扑 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Hupu.list) |
| HurricaneElectric | Hurricane Electric | 1 | 2026-11-27T09:33:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/HurricaneElectric.list) |
| IBKR | 盈透证券 | 21 | 2026-11-27T09:28:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IBKR.list) |
| IBM | IBM | 21 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IBM.list) |
| ICBC | 中国工商银行 | 58 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ICBC.list) |
| ICable | 香港有线电视 | 6 | 2026-11-27T09:30:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ICable.list) |
| IDG | IDG集团 | 8 | 2026-11-27T09:28:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IDG.list) |
| IEEE | IEEE | 54 | 2026-11-27T09:35:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IEEE.list) |
| IFast | iFAST金融 | 14 | 2026-11-27T09:28:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IFast.list) |
| IHuman | 洪恩教育 | 2 | 2026-11-27T09:30:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IHuman.list) |
| IINA | IINA播放器 | 1 | 2026-11-27T09:35:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IINA.list) |
| IKEA | 宜家 | 95 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IKEA.list) |
| IMDB | IMDb | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IMDB.list) |
| IPFS | IPFS 分布式存储 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IPFS.list) |
| IShuMei | 数美安全 | 10 | 2026-11-27T09:27:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IShuMei.list) |
| ITV | ITV | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ITV.list) |
| IXsystems | TrueNAS存储 | 2 | 2026-11-27T09:35:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IXsystems.list) |
| Identrust | Identrust | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Identrust.list) |
| ImageBam | ImageBam图片 | 1 | 2026-11-27T09:25:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ImageBam.list) |
| ImageCurl | ImageCurl图片 | 3 | 2026-11-27T09:31:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ImageCurl.list) |
| ImageShack | ImageShack图片 | 2 | 2026-11-27T09:31:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ImageShack.list) |
| ImageTwist | ImageTwist图片 | 1 | 2026-11-27T09:25:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ImageTwist.list) |
| ImgBB | ImgBB图片 | 3 | 2026-11-27T09:34:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ImgBB.list) |
| Imgix | Imgix图片CDN | 2 | 2026-11-27T09:36:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Imgix.list) |
| Imgur | Imgur | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Imgur.list) |
| ImperialCollege | 帝国理工 | 4 | 2026-11-27T09:24:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ImperialCollege.list) |
| InShot | InShot编辑 | 3 | 2026-11-27T09:25:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/InShot.list) |
| InoReader | Inoreader阅读器 | 1 | 2026-11-27T09:29:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/InoReader.list) |
| Insider | Insider商业 | 16 | 2026-11-27T09:33:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Insider.list) |
| Instagram | Instagram | 76 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Instagram.list) |
| IntSig | 合合信息 | 5 | 2026-11-27T09:33:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/IntSig.list) |
| Intel | 英特尔 | 299 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Intel.list) |
| Intercom | Intercom | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Intercom.list) |
| Intuit | Intuit财务 | 35 | 2026-11-27T09:33:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Intuit.list) |
| ItchIo | itch.io独立游戏 | 2 | 2026-11-27T09:34:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ItchIo.list) |
| JLC | 嘉立创 | 43 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JLC.list) |
| JOOX | JOOX | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JOOX.list) |
| JTExpress | 极兔速递 | 22 | 2026-11-27T09:33:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JTExpress.list) |
| Japonx | Japonx | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Japonx.list) |
| JetBrainsAI | JetBrains AI | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JetBrainsAI.list) |
| Jetbrains | JetBrains | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Jetbrains.list) |
| Jfrog | JFrog | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Jfrog.list) |
| JiBenCaoZuo | 基本操作 | 3 | 2026-11-27T09:27:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JiBenCaoZuo.list) |
| JiGuang | 极光推送 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JiGuang.list) |
| JianGuoYun | 坚果云 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JianGuoYun.list) |
| JianShu | 简书 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JianShu.list) |
| JieMian | 界面新闻 | 8 | 2026-11-27T09:25:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JieMian.list) |
| JinJiangWenXue | 晋江文学 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JinJiangWenXue.list) |
| JingDong | 京东 | 249 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JingDong.list) |
| JingDongCloud | 京东云计算 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JingDongCloud.list) |
| JiyuKobo | 积蓄工房 | 1 | 2026-11-27T09:33:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JiyuKobo.list) |
| Johren | Johren游戏平台 | 2 | 2026-11-27T09:34:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Johren.list) |
| Jquery | jQuery | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Jquery.list) |
| Jsdelivr | jsDelivr | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Jsdelivr.list) |
| JuShuiTan | 聚水潭ERP | 24 | 2026-11-27T09:27:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JuShuiTan.list) |
| JueJin | 掘金 | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/JueJin.list) |
| Jwplayer | JW Player | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Jwplayer.list) |
| KKBOX | KKBOX | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KKBOX.list) |
| KKTV | KKTV | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KKTV.list) |
| Kaggle | Kaggle 数据科学 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Kaggle.list) |
| KakaoTalk | KakaoTalk | 15 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KakaoTalk.list) |
| Kantv | Kan TV | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Kantv.list) |
| KeChuang | 科创 | 2 | 2026-11-27T09:31:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KeChuang.list) |
| Keep | Keep | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Keep.list) |
| Keybase | Keybase加密 | 2 | 2026-11-27T09:28:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Keybase.list) |
| KhanAcademy | 可汗学院 | 2 | 2026-11-27T09:30:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KhanAcademy.list) |
| Kick | Kick直播 | 1 | 2026-11-27T09:32:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Kick.list) |
| Kindle | Amazon Kindle | 20 | 2026-11-27T09:31:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Kindle.list) |
| KingSmith | 金史密斯 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KingSmith.list) |
| Kingsoft | 金山软件 | 264 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Kingsoft.list) |
| KingsoftCloud | 金山云计算 | 53 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KingsoftCloud.list) |
| Konami | Konami科乐美 | 19 | 2026-11-27T09:31:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Konami.list) |
| KooLearn | 新东方在线 | 3 | 2026-11-27T09:34:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KooLearn.list) |
| KouDaiShiShang | 口袋时尚 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KouDaiShiShang.list) |
| Kraken | Kraken交易所 | 2 | 2026-11-27T09:24:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Kraken.list) |
| Ku6 | 酷6 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ku6.list) |
| KuCoin | KuCoin交易所 | 2 | 2026-11-27T09:25:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KuCoin.list) |
| KuKeMusic | 库客音乐 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KuKeMusic.list) |
| KuaiDi100 | 快递100 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KuaiDi100.list) |
| KuaiShou | 快手 | 694 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KuaiShou.list) |
| KuangShi | 旷视 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KuangShi.list) |
| Kubernetes | Kubernetes | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Kubernetes.list) |
| KugouKuwo | 酷狗/酷我 | 110 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KugouKuwo.list) |
| KuroGames | 库洛游戏 | 13 | 2026-11-27T09:36:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KuroGames.list) |
| KyodoNews | 共同通讯社 | 9 | 2026-11-27T09:26:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/KyodoNews.list) |
| LG | LG | 98 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LG.list) |
| Lan | 本地局域网地址 | 191 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lan.list) |
| LanZou | 蓝奏云 | 28 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LanZou.list) |
| Laracasts | Laracasts教程 | 1 | 2026-11-27T09:33:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Laracasts.list) |
| LastFM | Last.fm | 34 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LastFM.list) |
| LastPass | LastPass | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LastPass.list) |
| Launchpad | Launchpad代码托管 | 5 | 2026-11-27T09:25:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Launchpad.list) |
| LeJu | 乐居 | 23 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LeJu.list) |
| LeTV | 乐视 | 14 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LeTV.list) |
| Lenovo | 联想 | 63 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lenovo.list) |
| LetsEncrypt | Let's Encrypt SSL证书 | 3 | 2026-11-27T09:35:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LetsEncrypt.list) |
| LiTV | LiTV | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LiTV.list) |
| LiZhi | 荔枝FM | 6 | 2026-11-27T09:30:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LiZhi.list) |
| Lianjia | 链家 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lianjia.list) |
| LibGen | Library Genesis | 8 | 2026-11-27T09:30:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LibGen.list) |
| Liberapay | Liberapay赞助 | 2 | 2026-11-27T09:28:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Liberapay.list) |
| LiePin | 猎聘 | 3 | 2026-11-27T09:37:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LiePin.list) |
| Lighter | Lighter DeFi | 3 | 2026-11-27T09:37:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lighter.list) |
| Likee | Likee短视频 | 35 | 2026-11-27T09:35:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Likee.list) |
| Limelight | Limelight | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Limelight.list) |
| LinakeSi | 乐言科技 | 4 | 2026-11-27T09:35:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LinakeSi.list) |
| Line | Line | 41 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Line.list) |
| LineTV | Line TV | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LineTV.list) |
| Linguee | Linguee翻译 | 2 | 2026-11-27T09:29:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Linguee.list) |
| LinkedIn | 领英 | 12 | 2026-11-27T09:25:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LinkedIn.list) |
| Linotype | Linotype字体 | 1 | 2026-11-27T09:28:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Linotype.list) |
| Linux | Linux操作系统 | 1 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Linux.list) |
| LinuxDo | Linux技术社区 | 2 | 2026-11-27T09:37:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LinuxDo.list) |
| LivePerson | LivePerson | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LivePerson.list) |
| LocalBitcoins | LocalBitcoins | 2 | 2026-11-27T09:28:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LocalBitcoins.list) |
| Logitech | 罗技 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Logitech.list) |
| LondonReal | London Real | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LondonReal.list) |
| LongBridge | 长桥证券 | 12 | 2026-11-27T09:26:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LongBridge.list) |
| LouisVuitton | 路易威登 | 3 | 2026-11-27T09:32:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LouisVuitton.list) |
| Lowiro | Lowiro Arcaea | 1 | 2026-11-27T09:29:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lowiro.list) |
| LuDaShi | 鲁大师 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LuDaShi.list) |
| LuckinCoffee | 瑞幸咖啡 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LuckinCoffee.list) |
| Lumion | Lumion渲染 | 6 | 2026-11-27T09:35:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lumion.list) |
| LvMiLianChuang | 绿米联创 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/LvMiLianChuang.list) |
| Lysol | 来苏尔 | 9 | 2026-11-27T09:27:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Lysol.list) |
| MDN | MDN Web文档 | 9 | 2026-11-27T09:29:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MDN.list) |
| MEGA | MEGA | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MEGA.list) |
| MIT | 麻省理工 | 4 | 2026-11-27T09:26:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MIT.list) |
| MOMOShop | MOMO購物網 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MOMOShop.list) |
| MOOV | MOOV | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MOOV.list) |
| MUJI | 无印良品 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MUJI.list) |
| MVideo | M.Video电子 | 3 | 2026-11-27T09:34:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MVideo.list) |
| MXRoute | MXRoute邮件 | 5 | 2026-11-27T09:35:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MXRoute.list) |
| MZed | MZed影视教育 | 1 | 2026-11-27T09:27:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MZed.list) |
| MaFengWo | 马蜂窝 | 3 | 2026-11-27T09:32:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MaFengWo.list) |
| Madshi | Madshi渲染 | 4 | 2026-11-27T09:25:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Madshi.list) |
| Magnit | Magnit零售 | 4 | 2026-11-27T09:24:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Magnit.list) |
| MailCom | mail.com邮件 | 4 | 2026-11-27T09:31:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MailCom.list) |
| Mailru | Mail.ru | 300 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mailru.list) |
| Mainichi | 每日新闻 | 10 | 2026-11-27T09:26:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mainichi.list) |
| Manorama | Manorama | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Manorama.list) |
| MaoCloud | 猫云 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MaoCloud.list) |
| Mapbox | Mapbox地图 | 2 | 2026-11-27T09:33:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mapbox.list) |
| Marketing | 思杰马克丁软件 | 56 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Marketing.list) |
| Marvel | 漫威 | 10 | 2026-11-27T09:29:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Marvel.list) |
| MasterClass | MasterClass | 1 | 2026-11-27T09:36:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MasterClass.list) |
| Mastercard | 万事达卡 | 184 | 2026-11-27T09:30:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mastercard.list) |
| Matrix | Matrix 即时通信 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Matrix.list) |
| McDonalds | 麦当劳 | 47 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/McDonalds.list) |
| MeWatch | MeWatch | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MeWatch.list) |
| MeadJohnson | 美赞臣营养 | 6 | 2026-11-27T09:28:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MeadJohnson.list) |
| Medium | Medium写作平台 | 2 | 2026-11-27T09:36:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Medium.list) |
| MeiTu | 美图 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MeiTu.list) |
| MeiTuan | 美团 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MeiTuan.list) |
| MeiZu | 魅族 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MeiZu.list) |
| MetaBrainz | MetaBrainz数据 | 8 | 2026-11-27T09:27:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MetaBrainz.list) |
| Metacritic | Metacritic | 1 | 2026-11-27T09:30:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Metacritic.list) |
| MiWu | 米物 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MiWu.list) |
| Microsoft | Microsoft | 961 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Microsoft.list) |
| MicrosoftDev | Microsoft 开发服务 | 80 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MicrosoftDev.list) |
| MicrosoftEdge | Microsoft Edge | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MicrosoftEdge.list) |
| MicrosoftPKI | 微软证书 | 6 | 2026-11-27T09:32:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MicrosoftPKI.list) |
| MicrosoftProxy | Microsoft 代理 | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MicrosoftProxy.list) |
| Midea | 美的 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Midea.list) |
| Migu | 咪咕 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Migu.list) |
| MikroTik | MikroTik路由 | 4 | 2026-11-27T09:37:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MikroTik.list) |
| MingLueZhaoHui | 明略昭辉 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MingLueZhaoHui.list) |
| Mini | MINI汽车 | 215 | 2026-11-27T09:34:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mini.list) |
| Miniso | 名创优品 | 36 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Miniso.list) |
| Misskey | Misskey社交 | 34 | 2026-11-27T09:25:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Misskey.list) |
| Mocha | Mocha.js测试框架 | 1 | 2026-11-27T09:30:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mocha.list) |
| Modrinth | Modrinth模组 | 1 | 2026-11-27T09:32:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Modrinth.list) |
| Mogujie | 蘑菇街 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mogujie.list) |
| Mojang | Mojang游戏 | 6 | 2026-11-27T09:24:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mojang.list) |
| Moji | 墨迹天气 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Moji.list) |
| MongoDB | MongoDB | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MongoDB.list) |
| Monotype | Monotype字体 | 14 | 2026-11-27T09:33:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Monotype.list) |
| Moonvy | Moonvy视频 | 2 | 2026-11-27T09:31:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Moonvy.list) |
| Morisawa | 森泽字体 | 2 | 2026-11-27T09:32:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Morisawa.list) |
| Mortein | Mortein杀虫 | 11 | 2026-11-27T09:25:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mortein.list) |
| Motorola | 摩托罗拉 | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Motorola.list) |
| MoveFree | MoveFree维骨力 | 7 | 2026-11-27T09:25:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MoveFree.list) |
| Mozilla | Mozilla | 88 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mozilla.list) |
| Mucinex | Mucinex感冒药 | 8 | 2026-11-27T09:26:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Mucinex.list) |
| Musixmatch | Musixmatch歌词 | 2 | 2026-11-27T09:24:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Musixmatch.list) |
| My5 | My5 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/My5.list) |
| MyFonts | MyFonts字体 | 2 | 2026-11-27T09:31:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MyFonts.list) |
| MyRadio | MyRadio电台 | 2 | 2026-11-27T09:25:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/MyRadio.list) |
| N26 | N26银行 | 3 | 2026-11-27T09:27:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/N26.list) |
| NBC | NBC | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NBC.list) |
| NBCUniversal | NBC环球 | 33 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NBCUniversal.list) |
| NGA | NGA | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NGA.list) |
| NGAA | 新流云 | 29 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NGAA.list) |
| NHK | 日本放送协会 | 4 | 2026-11-27T09:37:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NHK.list) |
| NICru | RU域名注册 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NICru.list) |
| NPM | NPM 包管理 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NPM.list) |
| NTPService | NTP服务 | 86 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NTPService.list) |
| NYPost | 纽约邮报 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NYPost.list) |
| NYTimes | 纽约时报 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NYTimes.list) |
| Narwal | 云鲸扫地机 | 2 | 2026-11-27T09:36:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Narwal.list) |
| Naver | Naver | 250 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Naver.list) |
| NaverTV | Naver TV | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NaverTV.list) |
| Neowin | Neowin科技 | 2 | 2026-11-27T09:34:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Neowin.list) |
| NetCup | NetCup托管 | 24 | 2026-11-27T09:37:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NetCup.list) |
| NetEase | 网易 | 190 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NetEase.list) |
| NetEaseMusic | 网易云音乐 | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NetEaseMusic.list) |
| NeteaseCloud | 网易云计算 | 106 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NeteaseCloud.list) |
| Netflix | Netflix | 1620 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Netflix.list) |
| Netlify | Netlify网站托管 | 10 | 2026-11-27T09:31:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Netlify.list) |
| Newegg | 新蛋 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Newegg.list) |
| NewsCorp | 新闻集团 | 152 | 2026-11-27T09:29:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NewsCorp.list) |
| Nexo | Nexo借贷 | 2 | 2026-11-27T09:37:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nexo.list) |
| Nexon | Nexon网游 | 6 | 2026-11-27T09:27:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nexon.list) |
| Nginx | Nginx | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nginx.list) |
| Niconico | Niconico | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Niconico.list) |
| Nike | 耐克 | 196 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nike.list) |
| Nikkei | 日经 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nikkei.list) |
| Nintendo | 任天堂 | 130 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nintendo.list) |
| NoIP | No-IP 动态 DNS | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NoIP.list) |
| NodeSeek | NodeSeek VPS社区 | 7 | 2026-11-27T09:33:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NodeSeek.list) |
| Nordstrom | Nordstrom | 2 | 2026-11-27T09:36:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nordstrom.list) |
| Notion | Notion | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Notion.list) |
| Novel | 网络小说 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Novel.list) |
| NowCoder | 牛客网 | 4 | 2026-11-27T09:27:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NowCoder.list) |
| NowTV | Now TV | 6 | 2026-11-27T09:26:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/NowTV.list) |
| Nurofen | Nurofen布洛芬 | 28 | 2026-11-27T09:30:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nurofen.list) |
| Nvidia | 英伟达 | 68 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Nvidia.list) |
| OKAApps | OKA Apps | 1 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OKAApps.list) |
| OKX | OKX交易所 | 10 | 2026-11-27T09:28:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OKX.list) |
| OP | OnePiece | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OP.list) |
| OPPO | OPPO | 73 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OPPO.list) |
| OSChina | 开源中国 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OSChina.list) |
| OTPBank | OTP银行 | 12 | 2026-11-27T09:25:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OTPBank.list) |
| OUP | 牛津大学出版 | 29 | 2026-11-27T09:24:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OUP.list) |
| Oculus | Oculus VR | 17 | 2026-11-27T09:27:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Oculus.list) |
| OkJike | 即刻 | 5 | 2026-11-27T09:35:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OkJike.list) |
| OneDrive | OneDrive | 24 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OneDrive.list) |
| OneKey | OneKey钱包 | 4 | 2026-11-27T09:25:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OneKey.list) |
| OnePlus | 一加 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OnePlus.list) |
| OpenAI | OpenAI | 60 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenAI.list) |
| OpenCollective | Open Collective | 1 | 2026-11-27T09:33:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenCollective.list) |
| OpenJSFoundation | OpenJS基金会 | 13 | 2026-11-27T09:30:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenJSFoundation.list) |
| OpenSourceInsights | 开源分析 | 4 | 2026-11-27T09:27:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenSourceInsights.list) |
| OpenSpeedTest | OpenSpeedTest | 4 | 2026-11-27T09:36:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenSpeedTest.list) |
| OpenStreetMap | OpenStreetMap | 9 | 2026-11-27T09:36:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenStreetMap.list) |
| OpenWeather | OpenWeather | 2 | 2026-11-27T09:26:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenWeather.list) |
| OpenWrt | OpenWrt | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OpenWrt.list) |
| Opera | Opera浏览器 | 34 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Opera.list) |
| Oreilly | O'Reilly | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Oreilly.list) |
| OrganicMaps | Organic Maps | 2 | 2026-11-27T09:27:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OrganicMaps.list) |
| Origin | Origin | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Origin.list) |
| Osu | osu!音游 | 9 | 2026-11-27T09:32:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Osu.list) |
| OuPeng | 欧朋浏览器 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/OuPeng.list) |
| Ozon | Ozon电商 | 63 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ozon.list) |
| PBS | PBS | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PBS.list) |
| PCCW | 电讯盈科 | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PCCW.list) |
| PChomeTW | PChome Online 網路家庭 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PChomeTW.list) |
| PPTV | PPTV | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PPTV.list) |
| PSBC | 中国邮政储蓄银行 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PSBC.list) |
| PStorage | PStorage云存储 | 1 | 2026-11-27T09:31:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PStorage.list) |
| PUBG | PUBG绝地求生 | 4 | 2026-11-27T09:29:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PUBG.list) |
| PageCDN | PageCDN | 2 | 2026-11-27T09:32:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PageCDN.list) |
| Pandora | Pandora | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pandora.list) |
| PandoraTV | Pandora TV | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PandoraTV.list) |
| PasswordManager | 密码管理 | 17 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PasswordManager.list) |
| Pastebin | Pastebin文本分享 | 1 | 2026-11-27T09:36:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pastebin.list) |
| Patreon | Patreon创作者赞助 | 4 | 2026-11-27T09:27:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Patreon.list) |
| Pawchive | Pawchive图片 | 2 | 2026-11-27T09:31:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pawchive.list) |
| PayPal | PayPal | 249 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PayPal.list) |
| Pearson | 培生教育 | 93 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pearson.list) |
| Peppy | peppy音游 | 10 | 2026-11-27T09:31:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Peppy.list) |
| Perl | Perl编程语言 | 5 | 2026-11-27T09:28:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Perl.list) |
| Perplexity | Perplexity AI | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Perplexity.list) |
| Pgyer | 蒲公英内测 | 3 | 2026-11-27T09:28:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pgyer.list) |
| Phoenix | 凤凰网 | 6 | 2026-11-27T09:28:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Phoenix.list) |
| Picsee | PicSee | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Picsee.list) |
| PikPak | PikPak | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PikPak.list) |
| Pinduoduo | 拼多多 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pinduoduo.list) |
| PingAn | 平安 | 38 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PingAn.list) |
| Pinterest | Pinterest | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pinterest.list) |
| PixHost | PixHost图片 | 1 | 2026-11-27T09:34:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PixHost.list) |
| Pixiv | Pixiv | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pixiv.list) |
| Pixnet | 痞客邦 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pixnet.list) |
| PlayCover | PlayCover游戏运行 | 2 | 2026-11-27T09:29:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PlayCover.list) |
| PlayStation | PlayStation | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PlayStation.list) |
| Plex | Plex媒体服务器 | 4 | 2026-11-27T09:34:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Plex.list) |
| PlutoTV | Pluto TV | 2 | 2026-11-27T09:28:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PlutoTV.list) |
| PocketCasts | Pocket Casts | 2 | 2026-11-27T09:32:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PocketCasts.list) |
| Poe | Poe AI | 2 | 2026-11-27T09:32:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Poe.list) |
| PoloCloud | PoloCloud | 2 | 2026-11-27T09:27:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PoloCloud.list) |
| PolyU | 香港理工 | 5 | 2026-11-27T09:25:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PolyU.list) |
| Polymer | Google Polymer | 2 | 2026-11-27T09:31:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Polymer.list) |
| Polyv | Polyv视频云 | 2 | 2026-11-27T09:33:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Polyv.list) |
| PostImages | PostImages图片 | 2 | 2026-11-27T09:30:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PostImages.list) |
| PotatoChat | Potato Chat | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PotatoChat.list) |
| PrimeVideo | Prime Video | 24 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PrimeVideo.list) |
| Privacy | 隐私保护 | 40413 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Privacy.list) |
| PrivateTracker | PT下载 | 122 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/PrivateTracker.list) |
| ProQuest | ProQuest学术 | 2 | 2026-11-27T09:37:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ProQuest.list) |
| Progress | Progress软件 | 6 | 2026-11-27T09:28:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Progress.list) |
| ProjectSekai | 世界计划音游 | 2 | 2026-11-27T09:27:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ProjectSekai.list) |
| Protonmail | ProtonMail | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Protonmail.list) |
| Pugpig | Pugpig出版 | 3 | 2026-11-27T09:29:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Pugpig.list) |
| Purikonejp | 公主连结 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Purikonejp.list) |
| Python | Python | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Python.list) |
| QCC | 企查查 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QCC.list) |
| QNAP | 威联通QNAP | 8 | 2026-11-27T09:34:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QNAP.list) |
| QWeather | 和风天气 | 5 | 2026-11-27T09:28:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QWeather.list) |
| QiAnXin | 奇安信 | 7 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QiAnXin.list) |
| QiMao | 七猫小说 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QiMao.list) |
| QiNiuYun | 七牛云 | 53 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QiNiuYun.list) |
| QiXin | 企查宝 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QiXin.list) |
| QingCloud | 青云QingCloud | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QingCloud.list) |
| QingTingFM | 蜻蜓 FM | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QingTingFM.list) |
| Qobuz | Qobuz | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Qobuz.list) |
| Qt | Qt跨平台框架 | 2 | 2026-11-27T09:26:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Qt.list) |
| Qualcomm | 高通 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Qualcomm.list) |
| Quantil | Quantil CDN | 1 | 2026-11-27T09:27:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Quantil.list) |
| QuickConnect | QuickConnect | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/QuickConnect.list) |
| Quora | Quora | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Quora.list) |
| Qwant | Qwant搜索 | 4 | 2026-11-27T09:33:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Qwant.list) |
| RB | 利洁时 | 457 | 2026-11-27T09:27:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RB.list) |
| REAGroup | REA房产 | 32 | 2026-11-27T09:32:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/REAGroup.list) |
| REGru | REG.RU域名 | 3 | 2026-11-27T09:37:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/REGru.list) |
| RSSHub | RSSHub聚合工具 | 1 | 2026-11-27T09:25:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RSSHub.list) |
| RTHK | 香港电台 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RTHK.list) |
| Radiko | Radiko日本电台 | 3 | 2026-11-27T09:36:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Radiko.list) |
| RaiffeisenBank | Raiffeisen银行 | 16 | 2026-11-27T09:26:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RaiffeisenBank.list) |
| Rakuten | 乐天 | 37 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Rakuten.list) |
| Rarbg | RARBG | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Rarbg.list) |
| Razer | 雷蛇 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Razer.list) |
| ReadTheDocs | Read the Docs 文档服务 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ReadTheDocs.list) |
| RealType | RealType字体 | 2 | 2026-11-27T09:25:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RealType.list) |
| Reddit | Reddit | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Reddit.list) |
| Redis | Redis | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Redis.list) |
| RedotPay | RedotPay支付 | 5 | 2026-11-27T09:34:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RedotPay.list) |
| RemoteControl | 远程控制 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RemoteControl.list) |
| RemoteDesktop | 远程桌面 | 9 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RemoteDesktop.list) |
| Renren | 人人网 | 2 | 2026-11-27T09:29:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Renren.list) |
| Reuters | 路透社 | 4 | 2026-11-27T09:29:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Reuters.list) |
| Riot | Riot Games | 55 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Riot.list) |
| Roblox | Roblox | 51 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Roblox.list) |
| Rockstar | Rockstar Games | 10 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Rockstar.list) |
| Roku | Roku流媒体 | 6 | 2026-11-27T09:36:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Roku.list) |
| RuanMei | 软媒 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RuanMei.list) |
| Ruby | Ruby编程语言 | 2 | 2026-11-27T09:36:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ruby.list) |
| RubyChina | Ruby China社区 | 2 | 2026-11-27T09:28:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/RubyChina.list) |
| Rumble | Rumble视频 | 2 | 2026-11-27T09:32:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Rumble.list) |
| Rust | Rust 语言生态 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Rust.list) |
| Ruten | 露天拍卖 | 2 | 2026-11-27T09:29:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ruten.list) |
| SB | SB DNS服务 | 8 | 2026-11-27T09:33:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SB.list) |
| SCI | Web of Science | 2 | 2026-11-27T09:34:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SCI.list) |
| SCMP | 南华早报 | 2 | 2026-11-27T09:24:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SCMP.list) |
| SFExpress | 顺丰速运 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SFExpress.list) |
| SMTiaoJiaoShi | 教师平台 | 2 | 2026-11-27T09:29:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SMTiaoJiaoShi.list) |
| SMZDM | 什么值得买 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SMZDM.list) |
| SNK | SNK游戏 | 3 | 2026-11-27T09:30:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SNK.list) |
| SNodeHome | SNode智能家居 | 3 | 2026-11-27T09:34:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SNodeHome.list) |
| SSLCom | SSL.com证书 | 2 | 2026-11-27T09:32:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SSLCom.list) |
| STOExpress | 申通快递 | 6 | 2026-11-27T09:33:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/STOExpress.list) |
| STUN | STUN / WebRTC 服务 | 359 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/STUN.list) |
| SVP | SVP视频增强 | 1 | 2026-11-27T09:34:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SVP.list) |
| SafePal | SafePal钱包 | 2 | 2026-11-27T09:29:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SafePal.list) |
| Salesforce | Salesforce | 49 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Salesforce.list) |
| Samsung | 三星 | 28 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Samsung.list) |
| Sankei | 产经新闻 | 30 | 2026-11-27T09:37:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sankei.list) |
| Scala | Scala编程语言 | 2 | 2026-11-27T09:29:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Scala.list) |
| Scaleflex | Scaleflex | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Scaleflex.list) |
| Scholar | 学术 | 245 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Scholar.list) |
| Schoopia | 同学派 | 2 | 2026-11-27T09:36:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Schoopia.list) |
| Schwab | 嘉信理财 | 9 | 2026-11-27T09:31:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Schwab.list) |
| SciHub | Sci-Hub学术 | 6 | 2026-11-27T09:27:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SciHub.list) |
| ScienceDirect | ScienceDirect 科学文献 | 2 | 2026-11-27T09:33:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ScienceDirect.list) |
| Seasun | 西山居 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Seasun.list) |
| Sectigo | Sectigo | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sectigo.list) |
| SegmentFault | 思否开发者社区 | 2 | 2026-11-27T09:25:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SegmentFault.list) |
| Selectel | Selectel云 | 24 | 2026-11-27T09:33:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Selectel.list) |
| Sentry | Sentry 错误监控 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sentry.list) |
| ServicePipe | ServicePipe | 2 | 2026-11-27T09:30:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ServicePipe.list) |
| Shanbay | 扇贝 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Shanbay.list) |
| ShangHaiJuXiao | 上海聚效 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ShangHaiJuXiao.list) |
| Shanling | 山灵音响 | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Shanling.list) |
| ShareThis | ShareThis分享 | 1 | 2026-11-27T09:34:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ShareThis.list) |
| ShenMa | 神马 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ShenMa.list) |
| ShiJiChaoXing | 世纪超星 | 33 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ShiJiChaoXing.list) |
| ShiNongZhiKe | 识农智能科技 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ShiNongZhiKe.list) |
| Shopee | Shopee | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Shopee.list) |
| Shopify | Shopify | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Shopify.list) |
| Showtime | Showtime流媒体 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Showtime.list) |
| Signal | Signal | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Signal.list) |
| Sina | 新浪 | 141 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sina.list) |
| SingTaoNews | 星岛日报 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SingTaoNews.list) |
| Siri | Siri | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Siri.list) |
| SitePoint | SitePoint | 1 | 2026-11-27T09:24:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SitePoint.list) |
| Skillshare | Skillshare | 1 | 2026-11-27T09:25:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Skillshare.list) |
| Sky | Sky | 13 | 2026-11-27T09:29:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sky.list) |
| SkyGO | Sky GO | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SkyGO.list) |
| Slack | Slack | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Slack.list) |
| Sling | Sling TV | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sling.list) |
| SmarTone | 数码通 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SmarTone.list) |
| Snap | Snapchat | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Snap.list) |
| SocialMediaGlobal | 全球社交媒体 | 627 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SocialMediaGlobal.list) |
| SoftBank | 软银 | 20 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SoftBank.list) |
| Sogou | 搜狗 | 40 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sogou.list) |
| Sohu | 搜狐 | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sohu.list) |
| Sony | 索尼 | 130 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Sony.list) |
| SouFang | 搜房 | 11 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SouFang.list) |
| SoundCloud | SoundCloud | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SoundCloud.list) |
| SourceForge | SourceForge | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SourceForge.list) |
| SourceHut | SourceHut代码托管 | 2 | 2026-11-27T09:28:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SourceHut.list) |
| SpaceMail | SpaceMail邮件 | 1 | 2026-11-27T09:33:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SpaceMail.list) |
| SpaceX | SpaceX | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SpaceX.list) |
| Spaceship | Spaceship域名 | 2 | 2026-11-27T09:28:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Spaceship.list) |
| Spark | Spark | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Spark.list) |
| Speedtest | Speedtest | 3536 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Speedtest.list) |
| Spiceworks | Spiceworks社区 | 2 | 2026-11-27T09:34:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Spiceworks.list) |
| Spotify | Spotify | 40 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Spotify.list) |
| Springer | Springer学术 | 5 | 2026-11-27T09:37:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Springer.list) |
| SquareUp | Square支付 | 12 | 2026-11-27T09:26:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SquareUp.list) |
| StackPath | StackPath CDN | 2 | 2026-11-27T09:32:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/StackPath.list) |
| Stackexchange | Stack Exchange | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Stackexchange.list) |
| Stage1st | Stage1st论坛 | 2 | 2026-11-27T09:30:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Stage1st.list) |
| StandardChartered | 渣打银行 | 4 | 2026-11-27T09:25:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/StandardChartered.list) |
| StarPlus | Star+流媒体 | 6 | 2026-11-27T09:37:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/StarPlus.list) |
| StarWorld | StarWorld游戏平台 | 25 | 2026-11-27T09:30:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/StarWorld.list) |
| Starbucks | 星巴克 | 67 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Starbucks.list) |
| StarfieldTech | Starfield SSL | 1 | 2026-11-27T09:29:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/StarfieldTech.list) |
| Startpage | Startpage搜索 | 2 | 2026-11-27T09:35:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Startpage.list) |
| StaticFile | Staticfile前端CDN | 2 | 2026-11-27T09:34:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/StaticFile.list) |
| Steam | Steam | 98 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Steam.list) |
| SteamCN | Steam中国 | 17 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SteamCN.list) |
| SteamUnlocked | SteamUnlocked游戏资源 | 1 | 2026-11-27T09:28:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SteamUnlocked.list) |
| Steemit | Steemit | 1 | 2026-11-27T09:31:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Steemit.list) |
| StraitsX | StraitsX支付 | 3 | 2026-11-27T09:24:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/StraitsX.list) |
| Streamable | Streamable视频 | 2 | 2026-11-27T09:27:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Streamable.list) |
| Strepsils | Strepsils润喉 | 33 | 2026-11-27T09:34:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Strepsils.list) |
| Stripe | Stripe 支付服务 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Stripe.list) |
| SuNing | 苏宁 | 31 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SuNing.list) |
| SublimeText | Sublime Text | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SublimeText.list) |
| SuiShiChuanMei | 随视传媒 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SuiShiChuanMei.list) |
| SumKoo | 数木科技 | 10 | 2026-11-27T09:36:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SumKoo.list) |
| Supercell | Supercell | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Supercell.list) |
| SurugaYa | 駿河屋 | 2 | 2026-11-27T09:29:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SurugaYa.list) |
| Swift | Swift | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Swift.list) |
| SwissSign | SwissSign证书 | 31 | 2026-11-27T09:28:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SwissSign.list) |
| SymantecPKI | 赛门铁克证书 | 5 | 2026-11-27T09:34:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/SymantecPKI.list) |
| Synology | 群晖 | 20 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Synology.list) |
| TCL | TCL | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TCL.list) |
| TGBus | 电玩巴士 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TGBus.list) |
| TIDAL | TIDAL | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TIDAL.list) |
| TMDB | TMDB 影视数据库 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TMDB.list) |
| TMTPost | 钛媒体 | 8 | 2026-11-27T09:37:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TMTPost.list) |
| TVB | TVB | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TVB.list) |
| TVDB | TVDB 影视数据库 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TVDB.list) |
| TVer | TVer | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TVer.list) |
| TWCA | TWCA证书 | 1 | 2026-11-27T09:30:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TWCA.list) |
| TaiKang | 泰康 | 59 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TaiKang.list) |
| TaiWanGood | 台湾好 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TaiWanGood.list) |
| TaiheMusic | 太合音乐 | 9 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TaiheMusic.list) |
| Tailscale | Tailscale 组网 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tailscale.list) |
| TakeTwo | Take-Two Interactive | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TakeTwo.list) |
| Taomee | 淘米 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Taomee.list) |
| TapTap | TapTap | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TapTap.list) |
| Target | Target零售 | 3 | 2026-11-27T09:33:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Target.list) |
| TaylorFrancis | Taylor&Francis | 4 | 2026-11-27T09:32:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TaylorFrancis.list) |
| TeX | TeX排版 | 4 | 2026-11-27T09:33:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TeX.list) |
| TeamSpeak | TeamSpeak语音通讯 | 3 | 2026-11-27T09:25:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TeamSpeak.list) |
| TeamViewer | TeamViewer | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TeamViewer.list) |
| Teambition | Teambition | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Teambition.list) |
| TechTimes | TechTimes | 1 | 2026-11-27T09:27:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TechTimes.list) |
| Technogym | Technogym健身 | 8 | 2026-11-27T09:30:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Technogym.list) |
| Telegram | Telegram | 68 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Telegram.list) |
| TempMail | 临时邮箱 | 1 | 2026-11-27T09:35:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TempMail.list) |
| Tencent | 腾讯 | 2707 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tencent.list) |
| TencentCloud | 腾讯云计算 | 2358 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TencentCloud.list) |
| TencentDev | 腾讯开发服务 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TencentDev.list) |
| TencentLoLMobile | 腾讯英雄联盟手游 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TencentLoLMobile.list) |
| TencentTME | 腾讯音乐娱乐 | 45 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TencentTME.list) |
| TencentVideo | 腾讯视频 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TencentVideo.list) |
| TendCloud | 腾云数据 | 5 | 2026-11-27T09:32:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TendCloud.list) |
| TeraBox | TeraBox | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TeraBox.list) |
| Termux | Termux终端 | 3 | 2026-11-27T09:28:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Termux.list) |
| Tesla | 特斯拉 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tesla.list) |
| TestFlight | TestFlight | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TestFlight.list) |
| TheGuardian | 卫报 | 9 | 2026-11-27T09:32:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TheGuardian.list) |
| TheLinuxFoundation | Linux基金会 | 17 | 2026-11-27T09:31:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TheLinuxFoundation.list) |
| TheSun | 太阳报 | 7 | 2026-11-27T09:36:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TheSun.list) |
| TheTimes | 泰晤士报 | 9 | 2026-11-27T09:36:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TheTimes.list) |
| TheType | TheType字体 | 3 | 2026-11-27T09:25:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TheType.list) |
| ThomsonReuters | 汤森路透 | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ThomsonReuters.list) |
| Threads | Threads社交 | 2 | 2026-11-27T09:36:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Threads.list) |
| TianCity | 天畅网络 | 2 | 2026-11-27T09:32:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TianCity.list) |
| TianTianKanKan | 天天看看 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TianTianKanKan.list) |
| TianWeiChengXin | 天威诚信 | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TianWeiChengXin.list) |
| TianYaForum | 天涯社区 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TianYaForum.list) |
| Tidelift | Tidelift赞助 | 1 | 2026-11-27T09:26:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tidelift.list) |
| TigerFintech | 老虎证券 | 19 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TigerFintech.list) |
| TikTok | TikTok | 67 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TikTok.list) |
| Timeweb | Timeweb托管 | 5 | 2026-11-27T09:31:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Timeweb.list) |
| TokyoSports | 东京体育 | 2 | 2026-11-27T09:36:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TokyoSports.list) |
| Tonec | IDM下载器 | 3 | 2026-11-27T09:30:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tonec.list) |
| TongCheng | 同程 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TongCheng.list) |
| TrackerNetwork | Tracker游戏统计 | 3 | 2026-11-27T09:33:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TrackerNetwork.list) |
| Trae | Trae AI 编程 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Trae.list) |
| TranslateWiki | Translatewiki | 2 | 2026-11-27T09:37:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TranslateWiki.list) |
| Trello | Trello 项目管理 | 2 | 2026-11-27T09:29:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Trello.list) |
| TrustAsia | 天威诚信证书 | 11 | 2026-11-27T09:30:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TrustAsia.list) |
| Trustwave | Trustwave安全 | 1 | 2026-11-27T09:25:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Trustwave.list) |
| Tubi | Tubi流媒体 | 4 | 2026-11-27T09:32:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tubi.list) |
| Tumblr | Tumblr | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tumblr.list) |
| Tutanota | Tuta 加密邮件 | 6 | 2026-11-27T09:24:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Tutanota.list) |
| Twilio | Twilio通信 | 3 | 2026-11-27T09:31:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Twilio.list) |
| Twitch | Twitch | 59 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Twitch.list) |
| Twitter | Twitter | 36 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Twitter.list) |
| TypeNetwork | TypeNetwork字体 | 1 | 2026-11-27T09:32:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/TypeNetwork.list) |
| Typekit | Adobe Fonts | 2 | 2026-11-27T09:31:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Typekit.list) |
| Typography | Typography字体 | 1 | 2026-11-27T09:29:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Typography.list) |
| U17 | 有妖气 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/U17.list) |
| UBI | 育碧 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UBI.list) |
| UC | UC浏览器 | 42 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UC.list) |
| UCloud | 优刻得 | 59 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UCloud.list) |
| UOLiv | 利物浦大学 | 4 | 2026-11-27T09:30:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UOLiv.list) |
| UPYun | 又拍云 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UPYun.list) |
| URLShortener | URL 短链接 | 1 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/URLShortener.list) |
| UUChat | UU游戏语音 | 22 | 2026-11-27T09:35:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UUChat.list) |
| Uber | Uber | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Uber.list) |
| Ubisoft | 育碧游戏 | 31 | 2026-11-27T09:33:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ubisoft.list) |
| Ubuntu | Ubuntu | 54 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ubuntu.list) |
| UbuntuKylin | 优麒麟 | 2 | 2026-11-27T09:25:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UbuntuKylin.list) |
| Udacity | Udacity教育 | 1 | 2026-11-27T09:31:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Udacity.list) |
| Udemy | Udemy 在线课程 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Udemy.list) |
| Umeng | 友盟+ | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Umeng.list) |
| UnionPay | 中国银联 | 53 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UnionPay.list) |
| Unity | Unity | 18 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Unity.list) |
| UsersDrive | UsersDrive文件托管 | 2 | 2026-11-27T09:32:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/UsersDrive.list) |
| V8 | V8 JavaScript引擎 | 2 | 2026-11-27T09:32:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/V8.list) |
| VGTime | VGTime游戏资讯 | 1 | 2026-11-27T09:31:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VGTime.list) |
| VISA | VISA | 160 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VISA.list) |
| VK | VK | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VK.list) |
| VMware | VMware虚拟化 | 104 | 2026-11-27T09:32:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VMware.list) |
| VRCDN | VRCDN直播 | 3 | 2026-11-27T09:31:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VRCDN.list) |
| VRChat | VRChat社交 | 3 | 2026-11-27T09:34:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VRChat.list) |
| Vancl | 凡客 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Vancl.list) |
| Vanish | Vanish衣物护理 | 47 | 2026-11-27T09:31:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Vanish.list) |
| Vaptcha | Vaptcha验证 | 2 | 2026-11-27T09:29:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Vaptcha.list) |
| Veet | Veet脱毛 | 45 | 2026-11-27T09:31:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Veet.list) |
| Vercel | Vercel | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Vercel.list) |
| Verisign | Verisign | 33 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Verisign.list) |
| Verizon | Verizon | 183 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Verizon.list) |
| VidolTV | Vidol TV | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VidolTV.list) |
| VikACG | VikACG | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VikACG.list) |
| Viki | Viki | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Viki.list) |
| Vimeo | Vimeo | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Vimeo.list) |
| VipShop | 唯品会 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VipShop.list) |
| VisualArts | Visual Arts游戏 | 14 | 2026-11-27T09:35:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VisualArts.list) |
| Viu | Viu视频 | 6 | 2026-11-27T09:24:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Viu.list) |
| ViuTV | ViuTV | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ViuTV.list) |
| Vivo | vivo | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Vivo.list) |
| VoIP | VoIP 通信 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/VoIP.list) |
| Volcengine | 火山引擎 | 279 | 2026-11-27T09:33:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Volcengine.list) |
| Voxmedia | Vox Media | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Voxmedia.list) |
| Vultr | Vultr云服务器 | 1 | 2026-11-27T09:33:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Vultr.list) |
| WBGames | WB Games | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WBGames.list) |
| WISeKey | WISeKey安全 | 4 | 2026-11-27T09:26:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WISeKey.list) |
| WIX | WIX | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WIX.list) |
| WPS | WPS Office | 13 | 2026-11-27T09:36:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WPS.list) |
| WSJ | 华尔街日报 | 13 | 2026-11-27T09:37:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WSJ.list) |
| Wallhaven | Wallhaven壁纸 | 2 | 2026-11-27T09:26:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wallhaven.list) |
| Walmart | Walmart | 10 | 2026-11-27T09:28:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Walmart.list) |
| WanFang | 万方数据 | 2 | 2026-11-27T09:30:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WanFang.list) |
| WanKaHuanJu | 玩咖欢聚 | 29 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WanKaHuanJu.list) |
| WanMeiShiJie | 完美世界 | 11 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WanMeiShiJie.list) |
| WangSuKeJi | 网宿科技 | 189 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WangSuKeJi.list) |
| WangXinKeJi | 网心科技 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WangXinKeJi.list) |
| WarGaming | Wargaming游戏 | 12 | 2026-11-27T09:27:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WarGaming.list) |
| Wasu | 华数传媒 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wasu.list) |
| WeChat | 微信 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WeChat.list) |
| WeTV | WeTV | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WeTV.list) |
| WeatherCN | 华风天气 | 5 | 2026-11-27T09:35:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WeatherCN.list) |
| WebArchive | 网络存档 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WebArchive.list) |
| WebEx | WebEx会议 | 16 | 2026-11-27T09:26:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WebEx.list) |
| WebType | WebType字体 | 1 | 2026-11-27T09:35:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WebType.list) |
| WeiPhone | 威锋网 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WeiPhone.list) |
| WeiZhiYunDong | 微至云动 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WeiZhiYunDong.list) |
| Weibo | 微博 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Weibo.list) |
| WenJuanXing | 问卷星 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WenJuanXing.list) |
| WenShuShu | 文叔叔传输 | 12 | 2026-11-27T09:33:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WenShuShu.list) |
| Westerndigital | 西部数据 | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Westerndigital.list) |
| Whatsapp | WhatsApp | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Whatsapp.list) |
| WholeFoods | Whole Foods | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WholeFoods.list) |
| Whoosh | Whoosh出行 | 2 | 2026-11-27T09:26:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Whoosh.list) |
| WiFiMaster | WiFi万能钥匙 | 62 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WiFiMaster.list) |
| WikiCN | 中文百科 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WikiCN.list) |
| WikiDot | Wikidot | 2 | 2026-11-27T09:32:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WikiDot.list) |
| WikiHow | WikiHow百科 | 1 | 2026-11-27T09:27:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WikiHow.list) |
| Wikimedia | 维基媒体 | 20 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wikimedia.list) |
| Wikipedia | 维基 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wikipedia.list) |
| WildRift | 英雄联盟手游 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WildRift.list) |
| Wildberries | Wildberries | 114 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wildberries.list) |
| Windsurf | Windsurf AI 编程 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Windsurf.list) |
| Windy | Windy 天气预报与可视化平台 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Windy.list) |
| Wise | Wise汇款 | 2 | 2026-11-27T09:27:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wise.list) |
| Wish | Wish电商 | 1 | 2026-11-27T09:29:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wish.list) |
| Wistia | Wistia视频 | 3 | 2026-11-27T09:26:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wistia.list) |
| WoLai | 我来 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/WoLai.list) |
| Woolite | Woolite洗涤 | 7 | 2026-11-27T09:35:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Woolite.list) |
| Wordpress | WordPress | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Wordpress.list) |
| X5 | X5零售 | 35 | 2026-11-27T09:31:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/X5.list) |
| XD | XD设计社区 | 12 | 2026-11-27T09:28:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XD.list) |
| XDA | XDA开发者社区 | 4 | 2026-11-27T09:30:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XDA.list) |
| XEdge | XEdge加速 | 4 | 2026-11-27T09:29:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XEdge.list) |
| XTom | xTom服务器 | 12 | 2026-11-27T09:33:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XTom.list) |
| Xbox | Xbox | 45 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Xbox.list) |
| XiMaLaYa | 喜马拉雅 | 19 | 2026-11-27T09:31:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiMaLaYa.list) |
| XiamiMusic | 虾米音乐 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiamiMusic.list) |
| XianYu | 闲鱼 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XianYu.list) |
| XiaoGouKeJi | 小狗科技 | 23 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiaoGouKeJi.list) |
| XiaoHeihe | 小黑盒 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiaoHeihe.list) |
| XiaoHongShu | 小红书 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiaoHongShu.list) |
| XiaoMi | 小米 | 197 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiaoMi.list) |
| XiaoYuZhou | 小宇宙播客 | 5 | 2026-11-27T09:35:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiaoYuZhou.list) |
| XiaoYuanKeJi | 小源科技 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiaoYuanKeJi.list) |
| XiaomiAI | 小米 AI | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XiaomiAI.list) |
| XieCheng | 携程 | 29 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XieCheng.list) |
| XueErSi | 学而思 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XueErSi.list) |
| XueQiu | 雪球 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/XueQiu.list) |
| Xunlei | 迅雷 | 37 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Xunlei.list) |
| YCombinator | Y Combinator | 2 | 2026-11-27T09:28:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YCombinator.list) |
| YNet | Ynet传媒 | 3 | 2026-11-27T09:27:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YNet.list) |
| YTOExpress | 圆通速递 | 43 | 2026-11-27T09:32:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YTOExpress.list) |
| YY | YY 直播 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YY.list) |
| YYeTs | 人人影视 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YYeTs.list) |
| Yahoo | Yahoo | 178 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Yahoo.list) |
| Yandex | Yandex | 215 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Yandex.list) |
| YiXiaKeJi | 一下科技 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YiXiaKeJi.list) |
| YiZhiBo | 易直播 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YiZhiBo.list) |
| YnoProject | Yno同人游戏 | 1 | 2026-11-27T09:36:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YnoProject.list) |
| YoStar | Yostar游戏 | 9 | 2026-11-27T09:29:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YoStar.list) |
| Yokaverse | 姚记乐元素 | 7 | 2026-11-27T09:32:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Yokaverse.list) |
| Yomiuri | 读卖新闻 | 13 | 2026-11-27T09:26:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Yomiuri.list) |
| YouMengChuangXiang | 游梦创想 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YouMengChuangXiang.list) |
| YouMind | YouMind | 3 | 2026-11-27T09:28:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YouMind.list) |
| YouTube | YouTube | 190 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YouTube.list) |
| YouTubeMusic | YouTube Music | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YouTubeMusic.list) |
| YouZan | 有赞 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YouZan.list) |
| Youku | 优酷 | 62 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Youku.list) |
| YuKeTang | 雨课堂 | 2 | 2026-11-27T09:31:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YuKeTang.list) |
| YuanBei | 圆贝信息 | 5 | 2026-11-27T09:34:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YuanBei.list) |
| YuanFuDao | 猿辅导 | 92 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YuanFuDao.list) |
| YunFanJiaSu | 云帆加速 | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YunFanJiaSu.list) |
| YundaExpress | 韵达快递 | 9 | 2026-11-27T09:25:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/YundaExpress.list) |
| ZB | 直播吧 | 4 | 2026-11-27T09:36:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZB.list) |
| ZDNS | 国家工程研究中心 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZDNS.list) |
| ZTE | 中兴通讯 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZTE.list) |
| ZTOExpress | 中通快递 | 13 | 2026-11-27T09:25:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZTOExpress.list) |
| Zaobao | 联合早报 | 3 | 2026-11-27T09:30:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zaobao.list) |
| Zee | Zee | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zee.list) |
| ZeeTV | Zee TV | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZeeTV.list) |
| Zendesk | Zendesk | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zendesk.list) |
| Zeplin | Zeplin设计交付 | 2 | 2026-11-27T09:37:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zeplin.list) |
| ZhangYue | 掌阅 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhangYue.list) |
| ZhiYinManKe | 知音漫客 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhiYinManKe.list) |
| ZhiYunZhong | 智云众 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhiYunZhong.list) |
| Zhihu | 知乎 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zhihu.list) |
| ZhongGuoShiHua | 中国石化 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhongGuoShiHua.list) |
| ZhongWeiShiJi | 中维世纪 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhongWeiShiJi.list) |
| ZhongYuanYiShang | 中元易尚 | 10 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhongYuanYiShang.list) |
| ZhuBaJie | 猪八戒 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhuBaJie.list) |
| ZhuanZhuan | 转转 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZhuanZhuan.list) |
| Ziroom | 自如 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Ziroom.list) |
| Zoho | Zoho | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zoho.list) |
| Zoom | Zoom 视频会议 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zoom.list) |
| Zotero | Zotero 文献管理 | 1 | 2026-11-27T09:32:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zotero.list) |
| Zscaler | Zscaler安全 | 17 | 2026-11-27T09:36:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zscaler.list) |
| ZuoYeBang | 作业帮 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ZuoYeBang.list) |
| Zynga | Zynga社交游戏 | 3 | 2026-11-27T09:26:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/Zynga.list) |
| eBay | eBay | 370 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/eBay.list) |
| edX | edX 在线课程 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/edX.list) |
| friDay | friDay影音 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/friDay.list) |
| iCloud | iCloud | 56 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/iCloud.list) |
| iCloudPrivateRelay | iCloud Private Relay | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/iCloudPrivateRelay.list) |
| iFlytek | 科大讯飞 | 152 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/iFlytek.list) |
| iQIYI | 爱奇艺 | 83 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/iQIYI.list) |
| iQIYIIntl | 爱奇艺国际版 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/iQIYIIntl.list) |
| iTalkBB | iTalkBB | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/iTalkBB.list) |
| iTunes | Apple iTunes | 101 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/iTunes.list) |
| ifanr | 爱范儿 | 36 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/ifanr.list) |
| myTVSUPER | myTV SUPER | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/Surge/myTVSUPER.list) |

</details>
