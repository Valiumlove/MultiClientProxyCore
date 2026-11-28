# QuantumultX 规则目录

> 上游：各原始规则源（v2fly / LM-Firefly / ACL4SSR / Sukka 等，见 [config/providers.json](../../config/providers.json)） · 本目录每天自动更新 · 本页由 [scripts/build.mjs](../../scripts/build.mjs) 生成，请勿手动编辑。

- 原始地址前缀：`https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/`
- 国内镜像（jsDelivr）：`https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@main/rules/QuantumultX/`
- 规则数：**1186** · 总行数：**1002948**

## 常用规则（可直接复制）

> 下面的示例可直接粘贴到客户端配置里；策略名（`REJECT`/`Reject`、`DIRECT`/`Direct`、`PROXY`/`Proxy`）按客户端写法替换成你自己的策略组。

```ini
[filter_remote]
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Advertising.list, tag=Advertising, force-policy=reject, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AdvertisingLite.list, tag=AdvertisingLite, force-policy=reject, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Privacy.list, tag=Privacy, force-policy=reject, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Direct.list, tag=Direct, force-policy=direct, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/China.list, tag=China, force-policy=direct, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Global.list, tag=Global, force-policy=direct, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lan.list, tag=Lan, force-policy=direct, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YouTube.list, tag=YouTube, force-policy=proxy, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Netflix.list, tag=Netflix, force-policy=proxy, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Telegram.list, tag=Telegram, force-policy=proxy, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenAI.list, tag=OpenAI, force-policy=proxy, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Spotify.list, tag=Spotify, force-policy=proxy, update-interval=86400
https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Steam.list, tag=Steam, force-policy=proxy, update-interval=86400
```

## 全部规则（1186）

<details>
<summary>展开全部 1186 条</summary>

| 规则 | 说明 | 条数 | 更新时间 | 原始链接 |
| --- | --- | ---: | --- | --- |
| 115 | 115网盘 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/115.list) |
| 12306 | 铁路12306 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/12306.list) |
| 17173 | 17173 | 57 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/17173.list) |
| 178 | 178游戏网 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/178.list) |
| 17zuoye | 一起作业 | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/17zuoye.list) |
| 1Password | 1Password密码管理 | 15 | 2026-11-27T09:33:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/1Password.list) |
| 2KGames | 2K Games游戏 | 6 | 2026-11-27T09:28:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/2KGames.list) |
| 360 | 奇虎360 | 259 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/360.list) |
| 360Cloud | 360云计算 | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/360Cloud.list) |
| 36kr | 36氪 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/36kr.list) |
| 4399 | 4399小游戏 | 63 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/4399.list) |
| 51Job | 前程无忧 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/51Job.list) |
| 56 | 56网 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/56.list) |
| 58TongCheng | 58同城 | 75 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/58TongCheng.list) |
| 6JianFang | 六间房 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/6JianFang.list) |
| 800Best | 800best电商 | 29 | 2026-11-27T09:34:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/800Best.list) |
| 8btc | 8btc | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/8btc.list) |
| 9News | 9News | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/9News.list) |
| 9to5 | 9to5Mac | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/9to5.list) |
| AAMGame | AAMGame游戏平台 | 5 | 2026-11-27T09:29:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AAMGame.list) |
| ABC | 农业银行 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ABC.list) |
| ACG | 动漫游戏 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ACG.list) |
| AFP | 法新社 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AFP.list) |
| AMD | AMD | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AMD.list) |
| AMP | Google AMP | 6 | 2026-11-27T09:29:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AMP.list) |
| AOL | AOL | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AOL.list) |
| AP | 美联社 | 2 | 2026-11-27T09:24:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AP.list) |
| ASUS | 华硕 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ASUS.list) |
| ATT | AT&T | 135 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ATT.list) |
| ATTWatchTV | AT&T WatchTV | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ATTWatchTV.list) |
| AWS | Amazon Web Services | 77 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AWS.list) |
| AbemaTV | AbemaTV | 24 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AbemaTV.list) |
| AcFun | AcFun弹幕视频网 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AcFun.list) |
| AccuWeather | AccuWeather天气 | 2 | 2026-11-27T09:27:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AccuWeather.list) |
| Acer | 宏碁 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Acer.list) |
| Actalis | Actalis证书 | 2 | 2026-11-27T09:25:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Actalis.list) |
| AdGuard | AdGuard 广告拦截与隐私保护 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AdGuard.list) |
| AdGuardSDNSFilter | AdGuard DNS Filter | 195514 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AdGuardSDNSFilter.list) |
| AdGuardSDNSFilterDirect | AdGuardS DNS Filter Direct | 195514 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AdGuardSDNSFilterDirect.list) |
| Adidas | 阿迪达斯 | 90 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Adidas.list) |
| Adobe | Adobe | 277 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Adobe.list) |
| AdobeActivation | Adobe激活验证 | 134 | 2026-11-27T09:35:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AdobeActivation.list) |
| Advertising | 去广告 | 228483 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Advertising.list) |
| AdvertisingLite | 去广告精简版 | 196081 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AdvertisingLite.list) |
| AdvertisingMiTV | 小米电视广告 | 1775 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AdvertisingMiTV.list) |
| Aerogard | Aerogard驱蚊 | 3 | 2026-11-27T09:33:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Aerogard.list) |
| Agora | 声网 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Agora.list) |
| AiQiCha | 爱企查 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AiQiCha.list) |
| AiXcoder | AiXcoder AI 编程助手 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AiXcoder.list) |
| AirChina | 中国国际航空 | 40 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AirChina.list) |
| AirWick | Air Wick空气清新剂 | 40 | 2026-11-27T09:31:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AirWick.list) |
| Airbnb | Airbnb | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Airbnb.list) |
| Akamai | Akamai | 81 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Akamai.list) |
| AkamaiCloud | Akamai云计算 | 357 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AkamaiCloud.list) |
| Akiko | Akiko服装 | 3 | 2026-11-27T09:34:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Akiko.list) |
| AlJazeera | 半岛电视台 | 7 | 2026-11-27T09:33:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AlJazeera.list) |
| AliGames | 阿里游戏 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AliGames.list) |
| AliPay | 支付宝 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AliPay.list) |
| Alibaba | 阿里巴巴 | 1627 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Alibaba.list) |
| Aliyun | 阿里云 | 89 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Aliyun.list) |
| AliyunDrive | 阿里云盘 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AliyunDrive.list) |
| All4 | All 4 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/All4.list) |
| Alphabet | Alphabet 集团 | 1134 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Alphabet.list) |
| Amazon | Amazon | 295 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Amazon.list) |
| AmazonCloud | Amazon云计算 | 5157 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AmazonCloud.list) |
| AmazonPrimeVideo | Amazon Prime Video | 27 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AmazonPrimeVideo.list) |
| AnTianKeJi | 安天科技 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AnTianKeJi.list) |
| Anaconda | Anaconda Python 数据科学平台 | 4 | 2026-11-27T09:35:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Anaconda.list) |
| AnandTech | AnandTech科技 | 1 | 2026-11-27T09:27:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AnandTech.list) |
| Android | Android | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Android.list) |
| AndroidDownload | Android 应用下载 | 11 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AndroidDownload.list) |
| Anexia | Anexia云 | 33 | 2026-11-27T09:36:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Anexia.list) |
| Anime | 动漫媒体 | 21 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Anime.list) |
| Anjuke | 安居客 | 8 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Anjuke.list) |
| Anker | Anker | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Anker.list) |
| AnnasArchive | Anna's Archive电子书检索 | 8 | 2026-11-27T09:28:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AnnasArchive.list) |
| Anthropic | Anthropic | 50 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Anthropic.list) |
| Antivirus | 杀毒与安全软件 | 166 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Antivirus.list) |
| ApiFox | Apifox | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ApiFox.list) |
| ApiPost | ApiPost | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ApiPost.list) |
| Apkpure | APKPure | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Apkpure.list) |
| AppStore | App Store | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppStore.list) |
| Apple | Apple | 1923 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Apple.list) |
| Apple APNs | Apple APNs | 12 | 2026-11-27T09:55:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Apple APNs.list) |
| AppleCDN | Apple CDN | 36 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleCDN.list) |
| AppleDev | Apple开发者 | 55 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleDev.list) |
| AppleDirect | Apple 直连 | 36 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleDirect.list) |
| AppleFirmware | Apple固件 | 177 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleFirmware.list) |
| AppleHardware | Apple硬件 | 226 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleHardware.list) |
| AppleIntelligence | Apple 智能服务 | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleIntelligence.list) |
| AppleMedia | Apple媒体服务 | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleMedia.list) |
| AppleMusic | Apple Music | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleMusic.list) |
| AppleNews | Apple News | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleNews.list) |
| ApplePKI | Apple证书 | 8 | 2026-11-27T09:26:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ApplePKI.list) |
| ApplePodcasts | Apple 播客 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ApplePodcasts.list) |
| AppleProxy | Apple代理 | 60 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleProxy.list) |
| AppleTV | Apple TV | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleTV.list) |
| AppleUpdate | Apple 更新服务 | 97 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AppleUpdate.list) |
| ArchLinux | Arch Linux | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ArchLinux.list) |
| ArchiveOfOurOwn | AO3同人作品存档 | 4 | 2026-11-27T09:32:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ArchiveOfOurOwn.list) |
| ArchiveToday | Archive.today网页快照 | 7 | 2026-11-27T09:25:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ArchiveToday.list) |
| Arphic | 文鼎科技 | 4 | 2026-11-27T09:30:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Arphic.list) |
| ArtStation | ArtStation | 2 | 2026-11-27T09:36:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ArtStation.list) |
| Asahi | 朝日新闻 | 7 | 2026-11-27T09:34:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Asahi.list) |
| AsianMedia | 亚洲媒体 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/AsianMedia.list) |
| Asobo | Asobo游戏工作室 | 3 | 2026-11-27T09:32:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Asobo.list) |
| Assassin'sCreed-Odyssey | 刺客教条 奥德赛 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Assassin'sCreed-Odyssey.list) |
| Assassin'sCreed-Origins | 刺客教条 起源 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Assassin'sCreed-Origins.list) |
| Atlassian | Atlassian | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Atlassian.list) |
| Autodesk | Autodesk 欧特克 | 558 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Autodesk.list) |
| Aviasales | Aviasales机票 | 3 | 2026-11-27T09:30:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Aviasales.list) |
| Azure | Microsoft Azure | 154 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Azure.list) |
| BBC | BBC | 41 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BBC.list) |
| BJYouth | 北京青年报 | 4 | 2026-11-27T09:27:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BJYouth.list) |
| BMW | 宝马 | 730 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BMW.list) |
| BOC | 中国银行 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BOC.list) |
| BOCOM | 交通银行 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BOCOM.list) |
| Bahamut | 巴哈姆特 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bahamut.list) |
| BaiFenDian | 百分点 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BaiFenDian.list) |
| BaiShanYunKeJi | 白山耘科技 | 59 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BaiShanYunKeJi.list) |
| Baidu | 百度 | 337 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Baidu.list) |
| BaiduCloud | 百度云计算 | 141 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BaiduCloud.list) |
| Bandcamp | Bandcamp音乐 | 2 | 2026-11-27T09:26:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bandcamp.list) |
| Bangumi | Bangumi番组 | 3 | 2026-11-27T09:30:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bangumi.list) |
| BaoFengYingYin | 暴风影音 | 16 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BaoFengYingYin.list) |
| Barrons | 巴伦周刊 | 4 | 2026-11-27T09:27:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Barrons.list) |
| BeStore | 良品铺子 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BeStore.list) |
| Beats | Beats | 717 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Beats.list) |
| Beget | Beget托管 | 14 | 2026-11-27T09:30:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Beget.list) |
| Beisen | 北森 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Beisen.list) |
| BestTV | 百视通 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BestTV.list) |
| Bestbuy | 百思买 | 82 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bestbuy.list) |
| Bethesda | Bethesda游戏 | 6 | 2026-11-27T09:33:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bethesda.list) |
| BetterExplained | BetterExplained数学编程 | 1 | 2026-11-27T09:36:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BetterExplained.list) |
| BianFeng | 边锋网络 | 100 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BianFeng.list) |
| BiliBili | 哔哩哔哩 | 125 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BiliBili.list) |
| BiliBiliGame | B站游戏平台 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BiliBiliGame.list) |
| Binance | 币安交易所 | 48 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Binance.list) |
| Bing | 必应 | 41 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bing.list) |
| BitAuto | 易车 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BitAuto.list) |
| BitSquare | Bisq交易所 | 3 | 2026-11-27T09:27:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BitSquare.list) |
| Bitwarden | Bitwarden 密码管理 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bitwarden.list) |
| Blender | Blender三维 | 3 | 2026-11-27T09:26:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Blender.list) |
| Blizzard | 暴雪娱乐 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Blizzard.list) |
| Blogspot | Blogger / Blogspot | 76 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Blogspot.list) |
| Bloomberg | 彭博 | 61 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bloomberg.list) |
| BlueArchive | 蔚蓝档案 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BlueArchive.list) |
| Blued | Blued | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Blued.list) |
| BluepochGames | 深蓝互动游戏 | 1 | 2026-11-27T09:24:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BluepochGames.list) |
| Blurams | Blurams 智能安防 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Blurams.list) |
| BoXun | 博讯 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BoXun.list) |
| Bohemia | Bohemia游戏 | 9 | 2026-11-27T09:29:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bohemia.list) |
| Booking | Booking预订 | 3 | 2026-11-27T09:28:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Booking.list) |
| Books | 博客来 | 2 | 2026-11-27T09:35:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Books.list) |
| Bootcss | BootCDN | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bootcss.list) |
| Brave | Brave 浏览器 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Brave.list) |
| Bridgestone | 普利司通轮胎 | 98 | 2026-11-27T09:35:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bridgestone.list) |
| BrightCove | BrightCove | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BrightCove.list) |
| Brilliant | Brilliant 在线学习 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Brilliant.list) |
| BuBeiDanCi | 不背单词 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BuBeiDanCi.list) |
| Bushiroad | Bushiroad娱乐 | 32 | 2026-11-27T09:34:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bushiroad.list) |
| BuyMeACoffee | Buy Me a Coffee | 2 | 2026-11-27T09:33:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/BuyMeACoffee.list) |
| Buypass | Buypass | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Buypass.list) |
| Bybit | Bybit交易所 | 16 | 2026-11-27T09:29:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Bybit.list) |
| ByteDance | 字节跳动 | 979 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ByteDance.list) |
| ByteDanceAI | 字节跳动国际 AI | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ByteDanceAI.list) |
| CAS | CA证书机构 | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CAS.list) |
| CBS | CBS | 40 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CBS.list) |
| CCB | 建设银行 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CCB.list) |
| CCTV | 央视 | 54 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CCTV.list) |
| CDEK | CDEK快递 | 3 | 2026-11-27T09:37:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CDEK.list) |
| CDN77 | CDN77 | 2 | 2026-11-27T09:25:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CDN77.list) |
| CEB | 光大银行 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CEB.list) |
| CGB | 广发银行 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CGB.list) |
| CHT | 中华电信 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CHT.list) |
| CIBN | CIBN互联网电视 | 71 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CIBN.list) |
| CITIC | 中信银行 | 30 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CITIC.list) |
| CKJR | 创客匠人 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CKJR.list) |
| CMB | 招商银行 | 39 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CMB.list) |
| CNB | CNB代码托管 | 2 | 2026-11-27T09:29:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CNB.list) |
| CNET | CNET科技 | 5 | 2026-11-27T09:37:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CNET.list) |
| CNKI | 中国知网 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CNKI.list) |
| CNN | CNN | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CNN.list) |
| CNNIC | 中国互联网络信息中心 | 50 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CNNIC.list) |
| CSDN | CSDN | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CSDN.list) |
| CSPAN | C-SPAN国会 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CSPAN.list) |
| CTYun | 天翼云 | 67 | 2026-11-27T09:24:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CTYun.list) |
| CUHK | 香港中文大学 | 8 | 2026-11-27T09:25:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CUHK.list) |
| CWSeed | CW Seed | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CWSeed.list) |
| CableTV | Cable TV | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CableTV.list) |
| CaiNiao | 菜鸟裹裹 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CaiNiao.list) |
| CaiXinChuanMei | 财新传媒 | 24 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CaiXinChuanMei.list) |
| CalgonCarbon | Calgon Carbon | 19 | 2026-11-27T09:30:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CalgonCarbon.list) |
| Camera360 | Camera360 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Camera360.list) |
| Canon | 佳能 | 71 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Canon.list) |
| Canva | Canva 在线设计 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Canva.list) |
| CapitalOnline | 资本在线 | 2 | 2026-11-27T09:37:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CapitalOnline.list) |
| CasImages | Casimages图片托管 | 1 | 2026-11-27T09:29:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CasImages.list) |
| Certinomis | Certinomis证书 | 2 | 2026-11-27T09:30:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Certinomis.list) |
| Certum | Certum证书 | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Certum.list) |
| ChangYou | 畅游 | 9 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChangYou.list) |
| Chegg | Chegg学习平台 | 2 | 2026-11-27T09:36:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Chegg.list) |
| ChengTongWangPan | 城通网盘 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChengTongWangPan.list) |
| China | 中国 | 12755 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/China.list) |
| ChinaASN | 中国ASN | 5076 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaASN.list) |
| ChinaBroadnet | 中国广电 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaBroadnet.list) |
| ChinaGame | 中国游戏 | 314 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaGame.list) |
| ChinaIPTV | IPTV中国大陆地区 | 2297 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaIPTV.list) |
| ChinaIPs | 中国IP | 18116 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaIPs.list) |
| ChinaMedia | 中国媒体 | 239 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaMedia.list) |
| ChinaMobile | 中国移动 | 56 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaMobile.list) |
| ChinaNews | 中国新闻网 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaNews.list) |
| ChinaPost | 中国邮政 | 19 | 2026-11-27T09:31:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaPost.list) |
| ChinaSo | 中国搜索 | 2 | 2026-11-27T09:36:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaSo.list) |
| ChinaTelecom | 中国电信 | 92 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaTelecom.list) |
| ChinaUnicom | 中国联通 | 48 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChinaUnicom.list) |
| Chinaz | 站长之家 | 2 | 2026-11-27T09:34:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Chinaz.list) |
| ChineseAcademyOfSciences | 中国科学院文献情报中心 | 43 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChineseAcademyOfSciences.list) |
| ChuangKeTie | 创客贴 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChuangKeTie.list) |
| ChunYou | 纯游 | 40 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ChunYou.list) |
| Cisco | 思科 | 123 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Cisco.list) |
| CityUHK | 香港城市大学 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CityUHK.list) |
| Clarivate | 科睿唯安 | 5 | 2026-11-27T09:37:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Clarivate.list) |
| Clearasil | Clearasil护肤 | 3 | 2026-11-27T09:29:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Clearasil.list) |
| CloudCone | CloudCone VPS | 4 | 2026-11-27T09:30:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CloudCone.list) |
| CloudConvert | 格式转换 | 1 | 2026-11-27T09:35:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CloudConvert.list) |
| CloudNS | ClouDNS | 2 | 2026-11-27T09:35:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CloudNS.list) |
| Cloudflare | Cloudflare | 99 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Cloudflare.list) |
| CloudflareIPFS | Cloudflare IPFS | 2 | 2026-11-27T09:26:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CloudflareIPFS.list) |
| Cloudinary | Cloudinary图片管理 | 2 | 2026-11-27T09:36:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Cloudinary.list) |
| Clubhouse | Clubhouse | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Clubhouse.list) |
| ClubhouseIP | Clubhouse IP | 104 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ClubhouseIP.list) |
| CnBlogs | 博客园 | 8 | 2026-11-27T09:29:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CnBlogs.list) |
| Code | Code.org编程教育 | 1 | 2026-11-27T09:34:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Code.list) |
| Codeberg | Codeberg 代码托管 | 2 | 2026-11-27T09:33:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Codeberg.list) |
| Codecademy | Codecademy编程学习 | 1 | 2026-11-27T09:37:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Codecademy.list) |
| Codeforces | Codeforces 编程竞赛 | 1 | 2026-11-27T09:28:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Codeforces.list) |
| Coding | Coding.net代码托管 | 2 | 2026-11-27T09:35:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Coding.list) |
| Coinone | Coinone交易所 | 3 | 2026-11-27T09:35:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Coinone.list) |
| Collabora | Collabora办公 | 4 | 2026-11-27T09:29:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Collabora.list) |
| ColorfulClouds | 彩云天气 | 6 | 2026-11-27T09:24:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ColorfulClouds.list) |
| Communication | 通信服务 | 160 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Communication.list) |
| Comodo | Comodo | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Comodo.list) |
| ComssOne | Comss资讯 | 9 | 2026-11-27T09:30:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ComssOne.list) |
| ConnectivityCheck | 网络连通检测 | 28 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ConnectivityCheck.list) |
| Container | 容器与云原生 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Container.list) |
| Contentful | Contentful CMS | 2 | 2026-11-27T09:26:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Contentful.list) |
| CoolAPK | 酷安 | 3 | 2026-11-27T09:32:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CoolAPK.list) |
| Copilot | Microsoft Copilot | 394 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Copilot.list) |
| CopyManga | 拷贝漫画 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CopyManga.list) |
| Corel | Corel软件 | 5 | 2026-11-27T09:34:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Corel.list) |
| Costco | 好市多/开市客 | 3 | 2026-11-27T09:26:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Costco.list) |
| Coupang | Coupang电商 | 2 | 2026-11-27T09:28:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Coupang.list) |
| Coursera | Coursera 在线课程 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Coursera.list) |
| CowLevel | CowLevel游戏社区 | 2 | 2026-11-27T09:35:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CowLevel.list) |
| CowTransfer | 奶牛快传 | 3 | 2026-11-27T09:26:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CowTransfer.list) |
| Cryptocurrency | 加密货币 | 241 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Cryptocurrency.list) |
| CurseForge | CurseForge游戏模组 | 2 | 2026-11-27T09:36:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CurseForge.list) |
| Cursor | Cursor AI 编程工具 | 5 | 2026-11-27T09:34:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Cursor.list) |
| CyberTrust | CyberTrust证书认证 | 2 | 2026-11-27T09:24:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/CyberTrust.list) |
| Cygames | Cygames游戏 | 6 | 2026-11-27T09:30:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Cygames.list) |
| DAZN | DAZN | 27 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DAZN.list) |
| DDNS | 动态域名解析 | 111 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DDNS.list) |
| DJI | 大疆 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DJI.list) |
| DMIT | DMIT云服务器 | 2 | 2026-11-27T09:26:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DMIT.list) |
| DMM | DMM | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DMM.list) |
| DNS | DNS | 121 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DNS.list) |
| DNSPod | DNSPod | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DNSPod.list) |
| DaMai | 红马传媒(大麦网) | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DaMai.list) |
| Dailymail | 每日邮报 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dailymail.list) |
| Dailymotion | Dailymotion | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dailymotion.list) |
| DanDanZan | 蛋蛋赞 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DanDanZan.list) |
| Dandanplay | 弹弹Play | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dandanplay.list) |
| DangDang | 当当 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DangDang.list) |
| Dart | Dart编程语言 | 3 | 2026-11-27T09:36:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dart.list) |
| Debian | Debian | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Debian.list) |
| Dedao | 得到 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dedao.list) |
| DeepSeek | DeepSeek AI | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DeepSeek.list) |
| Deepin | 深度科技 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Deepin.list) |
| Deezer | Deezer | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Deezer.list) |
| Dell | 戴尔 | 314 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dell.list) |
| Deppon | 德邦快递 | 3 | 2026-11-27T09:33:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Deppon.list) |
| Deribit | Deribit期权 | 2 | 2026-11-27T09:27:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Deribit.list) |
| Dettol | 滴露 | 35 | 2026-11-27T09:30:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dettol.list) |
| Developer | 开发者 | 718 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Developer.list) |
| DeviantArt | DeviantArt | 3 | 2026-11-27T09:31:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DeviantArt.list) |
| Dewu | 得物 | 45 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dewu.list) |
| DiDi | 滴滴出行 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DiDi.list) |
| DiLianWangLuo | 帝联网络 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DiLianWangLuo.list) |
| DiSiFanShi | 第四范式 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DiSiFanShi.list) |
| DianCeWangKe | 点测网科 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DianCeWangKe.list) |
| DigiCert | DigiCert | 75 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DigiCert.list) |
| DigitalOcean | DigitalOcean | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DigitalOcean.list) |
| DingDaTech | 丁丁地图 | 5 | 2026-11-27T09:31:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DingDaTech.list) |
| DingDong | 叮咚买菜 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DingDong.list) |
| DingTalk | 钉钉 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DingTalk.list) |
| DingXiangYuan | 丁香园 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DingXiangYuan.list) |
| Direct | 直连 | 269 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Direct.list) |
| Discord | Discord | 31 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Discord.list) |
| Discourse | Discourse论坛平台 | 3 | 2026-11-27T09:35:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Discourse.list) |
| DiscoveryPlus | Discovery+ | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DiscoveryPlus.list) |
| Discuz | Discuz论坛 | 3 | 2026-11-27T09:25:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Discuz.list) |
| Disney | Disney | 248 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Disney.list) |
| Disqus | Disqus | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Disqus.list) |
| DoH | 加密 DNS | 127 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DoH.list) |
| Docker | Docker | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Docker.list) |
| Domob | 多盟 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Domob.list) |
| DongCheDi | 懂车帝 | 8 | 2026-11-27T09:28:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DongCheDi.list) |
| Dood | Dood | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dood.list) |
| DouBan | 豆瓣 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DouBan.list) |
| DouYin | 抖音 | 90 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DouYin.list) |
| Douyu | 斗鱼 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Douyu.list) |
| DowJones | 道琼斯 | 4 | 2026-11-27T09:32:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DowJones.list) |
| Download | 下载 | 7 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Download.list) |
| Dribbble | Dribbble设计 | 2 | 2026-11-27T09:29:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dribbble.list) |
| Dropbox | Dropbox | 27 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dropbox.list) |
| DtDNS | DtDNS | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DtDNS.list) |
| Dubox | 百度网盘国际版 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dubox.list) |
| Duckduckgo | DuckDuckGo | 44 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Duckduckgo.list) |
| DuiTang | 堆糖图片 | 2 | 2026-11-27T09:33:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DuiTang.list) |
| DuoWan | 多玩 | 27 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DuoWan.list) |
| Duolingo | 多邻国 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Duolingo.list) |
| Durex | 杜蕾斯 | 62 | 2026-11-27T09:37:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Durex.list) |
| DuyaoSS | 虎牙斗鱼CDN | 2 | 2026-11-27T09:36:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DuyaoSS.list) |
| Dwion | Dwion CDN | 14 | 2026-11-27T09:29:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dwion.list) |
| DynDNS | DynDNS | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/DynDNS.list) |
| Dynu | Dynu | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Dynu.list) |
| EA | EA | 173 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/EA.list) |
| ECommerce | 电子商务 | 1331 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ECommerce.list) |
| ESET | ESET杀毒 | 9 | 2026-11-27T09:28:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ESET.list) |
| EastMoney | 东方财富 | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/EastMoney.list) |
| Ebuyer | Ebuyer电子 | 1 | 2026-11-27T09:36:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ebuyer.list) |
| Economist | 经济学人 | 4 | 2026-11-27T09:37:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Economist.list) |
| EduHK | 香港教育大学 | 3 | 2026-11-27T09:28:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/EduHK.list) |
| Egghead | Egghead编程教程 | 1 | 2026-11-27T09:33:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Egghead.list) |
| Electron | Electron跨平台框架 | 1 | 2026-11-27T09:37:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Electron.list) |
| Eleme | 饿了么 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Eleme.list) |
| Elsevier | Elsevier学术 | 14 | 2026-11-27T09:25:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Elsevier.list) |
| Embark | Embark游戏工作室 | 4 | 2026-11-27T09:33:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Embark.list) |
| Embl | EMBL | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Embl.list) |
| Emby | Emby | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Emby.list) |
| Emojipedia | Emojipedia | 4 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Emojipedia.list) |
| EncoreTVB | Encore TVB | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/EncoreTVB.list) |
| Eneba | Eneba游戏交易 | 2 | 2026-11-27T09:28:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Eneba.list) |
| Enfa | 美赞臣 | 31 | 2026-11-27T09:37:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Enfa.list) |
| Entrust | Entrust证书认证 | 10 | 2026-11-27T09:36:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Entrust.list) |
| Envato | Envato创意 | 4 | 2026-11-27T09:34:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Envato.list) |
| Epic | Epic Games | 17 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Epic.list) |
| EpicBrowser | Epic隐私浏览器 | 1 | 2026-11-27T09:31:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/EpicBrowser.list) |
| EscapeFromTarkov | 逃离塔科夫 | 3 | 2026-11-27T09:31:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/EscapeFromTarkov.list) |
| Espn | ESPN | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Espn.list) |
| Everbright | 光大集团 | 15 | 2026-11-27T09:24:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Everbright.list) |
| Evernote | 印象笔记 | 1 | 2026-11-27T09:34:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Evernote.list) |
| FACEIT | FACEIT电竞平台 | 3 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FACEIT.list) |
| FCBox | 菜鸟丰巢 | 2 | 2026-11-27T09:35:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FCBox.list) |
| FIBank | FIBank银行 | 3 | 2026-11-27T09:26:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FIBank.list) |
| FOXNOW | FOX NOW | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FOXNOW.list) |
| FT | 金融时报 | 22 | 2026-11-27T09:30:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FT.list) |
| FZDM | 泛宅 | 2 | 2026-11-27T09:26:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FZDM.list) |
| Facebook | Facebook | 592 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Facebook.list) |
| FamilyMart | 全家便利店 | 7 | 2026-11-27T09:27:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FamilyMart.list) |
| FanFou | 饭否科技 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FanFou.list) |
| Fandom | Fandom百科 | 12 | 2026-11-27T09:36:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Fandom.list) |
| FangZhengDianZi | 方正电子 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FangZhengDianZi.list) |
| Farfetch | Farfetch奢侈品 | 8 | 2026-11-27T09:26:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Farfetch.list) |
| Faronics | Faronics | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Faronics.list) |
| FastStone | FastStone看图 | 1 | 2026-11-27T09:36:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FastStone.list) |
| Fastlane | Fastlane自动化发布 | 2 | 2026-11-27T09:26:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Fastlane.list) |
| Fastly | Fastly CDN | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Fastly.list) |
| Fedora | Fedora Linux | 6 | 2026-11-27T09:35:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Fedora.list) |
| Feedly | Feedly阅读器 | 1 | 2026-11-27T09:37:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Feedly.list) |
| FeiZhu | 飞猪 | 20 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FeiZhu.list) |
| Feishu | 飞书 字节跳动企业协作办公平台 | 43 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Feishu.list) |
| FengXiaWangLuo | 凤侠网络 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FengXiaWangLuo.list) |
| FengXing | 风行视频 | 7 | 2026-11-27T09:36:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FengXing.list) |
| Figma | Figma 设计协作 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Figma.list) |
| Fiio | 飞傲 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Fiio.list) |
| Finish | Finish亮碟 | 41 | 2026-11-27T09:34:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Finish.list) |
| Flickr | Flickr相册 | 5 | 2026-11-27T09:35:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Flickr.list) |
| FlipBoard | Flipboard | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FlipBoard.list) |
| FlowUs | FlowUs协作 | 2 | 2026-11-27T09:26:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FlowUs.list) |
| Flowwow | Flowwow鲜花 | 2 | 2026-11-27T09:28:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Flowwow.list) |
| Flutter | Flutter跨平台框架 | 3 | 2026-11-27T09:27:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Flutter.list) |
| FontAwesome | FontAwesome图标 | 2 | 2026-11-27T09:32:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FontAwesome.list) |
| FontExplorer | FontExplorer字体 | 1 | 2026-11-27T09:36:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FontExplorer.list) |
| FontShop | FontShop字体 | 4 | 2026-11-27T09:29:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FontShop.list) |
| Fonts | Fonts.com字体 | 2 | 2026-11-27T09:28:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Fonts.list) |
| FontsInUse | FontsInUse | 1 | 2026-11-27T09:35:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FontsInUse.list) |
| Forbes | 福布斯 | 2 | 2026-11-27T09:25:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Forbes.list) |
| Forza | Forza赛车游戏 | 5 | 2026-11-27T09:31:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Forza.list) |
| Fox | Fox | 262 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Fox.list) |
| Framer | Framer设计 | 5 | 2026-11-27T09:28:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Framer.list) |
| FreeCodeCamp | FreeCodeCamp编程学习 | 1 | 2026-11-27T09:34:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FreeCodeCamp.list) |
| Freenode | Freenode IRC网络 | 1 | 2026-11-27T09:36:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Freenode.list) |
| FuboTV | FuboTV | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FuboTV.list) |
| FunPay | FunPay游戏交易 | 3 | 2026-11-27T09:25:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/FunPay.list) |
| Funshion | 风行网 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Funshion.list) |
| GGSel | GGsel游戏账号 | 2 | 2026-11-27T09:24:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GGSel.list) |
| GMOInternet | GMO互联网 | 157 | 2026-11-27T09:35:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GMOInternet.list) |
| Gaijin | Gaijin游戏 | 13 | 2026-11-27T09:27:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gaijin.list) |
| Game | 游戏 | 1207 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Game.list) |
| GameDownload | 游戏下载 | 20 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GameDownload.list) |
| GamerSky | 游民星空 | 6 | 2026-11-27T09:25:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GamerSky.list) |
| Gamesplanet | Gamesplanet游戏销售 | 3 | 2026-11-27T09:26:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gamesplanet.list) |
| Gandi | Gandi域名 | 1 | 2026-11-27T09:34:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gandi.list) |
| Gannett | Gannett传媒 | 5 | 2026-11-27T09:30:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gannett.list) |
| GaoDe | 高德 | 9 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GaoDe.list) |
| Garena | Garena | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Garena.list) |
| GateIO | Gate.io交易所 | 8 | 2026-11-27T09:34:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GateIO.list) |
| GeeTest | 极验验证 | 2 | 2026-11-27T09:34:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GeeTest.list) |
| Geely | 吉利 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Geely.list) |
| Gemini | Gemini | 50 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gemini.list) |
| Gettyimages | Getty Images | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gettyimages.list) |
| Getui | 个推 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Getui.list) |
| Gigabyte | 技嘉 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gigabyte.list) |
| Gismeteo | Gismeteo天气 | 7 | 2026-11-27T09:34:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gismeteo.list) |
| GitBook | GitBook | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GitBook.list) |
| GitHub | GitHub | 72 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GitHub.list) |
| GitLab | GitLab | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GitLab.list) |
| Gitee | Gitee 码云 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gitee.list) |
| Global | 全球 | 32480 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Global.list) |
| GlobalAI | 全球AI | 415 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalAI.list) |
| GlobalCDN | 全球CDN服务 | 197 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalCDN.list) |
| GlobalCloud | 全球云计算 | 7654 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalCloud.list) |
| GlobalGame | 全球游戏 | 886 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalGame.list) |
| GlobalIPTV | IPTV全球 | 2814 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalIPTV.list) |
| GlobalMedia | 全球媒体 | 1682 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalMedia.list) |
| GlobalNetDisk | 全球网盘服务 | 59 | 2026-11-27T09:26:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalNetDisk.list) |
| GlobalScholar | 全球学术 | 320 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalScholar.list) |
| GlobalSign | Globalsign | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GlobalSign.list) |
| Globo | Globo传媒 | 40 | 2026-11-27T09:27:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Globo.list) |
| Glyphs | Glyphs字体 | 1 | 2026-11-27T09:26:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Glyphs.list) |
| GoDaddy | GoDaddy域名 | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GoDaddy.list) |
| Gog | GOG | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gog.list) |
| Golang | Go编程语言 | 8 | 2026-11-27T09:31:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Golang.list) |
| Goodreads | Goodreads | 2 | 2026-11-27T09:26:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Goodreads.list) |
| Google | Google | 1382 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Google.list) |
| GoogleDeepMind | Google DeepMind | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GoogleDeepMind.list) |
| GoogleEarth | Google Earth | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GoogleEarth.list) |
| GoogleFCM | 谷歌推送 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GoogleFCM.list) |
| GooglePlay | Google Play 商店 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GooglePlay.list) |
| GoogleRegistry | Google 域名注册服务 | 13 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GoogleRegistry.list) |
| GoogleVoice | Google Voice | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GoogleVoice.list) |
| GovCN | GovernmentCN | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GovCN.list) |
| Gracg | Gracg插画 | 2 | 2026-11-27T09:32:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gracg.list) |
| GrapheneOS | GrapheneOS | 16 | 2026-11-27T09:36:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GrapheneOS.list) |
| Grok | Grok AI | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Grok.list) |
| Groq | Groq AI | 1 | 2026-11-27T09:24:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Groq.list) |
| Gucci | 古驰 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Gucci.list) |
| GuiGuDongLi | 硅谷动力 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/GuiGuDongLi.list) |
| Guokr | 果壳 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Guokr.list) |
| HBO | HBO | 94 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HBO.list) |
| HBOHK | HBO(香港) | 51 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HBOHK.list) |
| HBOUSA | HBO(美国) | 52 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HBOUSA.list) |
| HCaptcha | hCaptcha验证 | 3 | 2026-11-27T09:37:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HCaptcha.list) |
| HKBN | 香港宽频 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HKBN.list) |
| HKBU | 香港浸会大学 | 3 | 2026-11-27T09:34:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HKBU.list) |
| HKETGroup | 香港经济日报 | 13 | 2026-11-27T09:29:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HKETGroup.list) |
| HKOpenTV | 香港开电视 | 2 | 2026-11-27T09:27:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HKOpenTV.list) |
| HKU | 香港大学 | 4 | 2026-11-27T09:26:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HKU.list) |
| HKUST | 香港科技大学 | 4 | 2026-11-27T09:26:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HKUST.list) |
| HKedcity | 香港教育城 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HKedcity.list) |
| HM | H&M | 2 | 2026-11-27T09:27:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HM.list) |
| HP | 惠普 | 159 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HP.list) |
| HSBC | 汇丰银行 | 48 | 2026-11-27T09:37:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HSBC.list) |
| HWTV | HWTV | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HWTV.list) |
| Haier | 海尔 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Haier.list) |
| HainanAirlines | 海南航空 | 4 | 2026-11-27T09:27:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HainanAirlines.list) |
| HamiVideo | Hami Video | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HamiVideo.list) |
| HanYi | 汉仪 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HanYi.list) |
| HashiCorp | HashiCorp | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HashiCorp.list) |
| Haskell | Haskell编程语言 | 3 | 2026-11-27T09:30:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Haskell.list) |
| HeMa | 盒马 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HeMa.list) |
| HeroGame | 英雄互娱 | 5 | 2026-11-27T09:32:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HeroGame.list) |
| Heroku | Heroku | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Heroku.list) |
| Hetzner | Hetzner云 | 15 | 2026-11-27T09:37:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Hetzner.list) |
| HiNet | HiNet | 597 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HiNet.list) |
| HibyMusic | 海贝音乐 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HibyMusic.list) |
| Hijacking | 反劫持 | 221 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Hijacking.list) |
| Hikvision | 海康威视 | 8 | 2026-11-27T09:37:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Hikvision.list) |
| HoYoverse | 米哈游HoYoverse | 12 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HoYoverse.list) |
| HomeDepot | Home Depot | 2 | 2026-11-27T09:31:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HomeDepot.list) |
| Homebrew | Homebrew包管理器 | 2 | 2026-11-27T09:31:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Homebrew.list) |
| HongKongPost | 香港邮政证书 | 2 | 2026-11-27T09:29:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HongKongPost.list) |
| Hpplay | 乐播投屏 | 6 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Hpplay.list) |
| HuJiang | 沪江教育 | 5 | 2026-11-27T09:31:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuJiang.list) |
| HuPun | 湖畔直播 | 5 | 2026-11-27T09:25:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuPun.list) |
| HuYa | 虎牙 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuYa.list) |
| HuaShuTV | 华数TV | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuaShuTV.list) |
| Huawei | 华为 | 402 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Huawei.list) |
| HuaweiCloud | 华为云计算 | 393 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuaweiCloud.list) |
| Huffpost | 赫芬顿邮报 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Huffpost.list) |
| HuggingFace | Hugging Face | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuggingFace.list) |
| Hulu | Hulu | 58 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Hulu.list) |
| HuluJP | Hulu(日本) | 57 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuluJP.list) |
| HuluUSA | Hulu(美国) | 57 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HuluUSA.list) |
| HumbleBundle | Humble Bundle | 2 | 2026-11-27T09:34:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HumbleBundle.list) |
| HunanTV | 湖南TV | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HunanTV.list) |
| Hupu | 虎扑 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Hupu.list) |
| HurricaneElectric | Hurricane Electric | 1 | 2026-11-27T09:33:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/HurricaneElectric.list) |
| IBKR | 盈透证券 | 21 | 2026-11-27T09:28:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IBKR.list) |
| IBM | IBM | 21 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IBM.list) |
| ICBC | 中国工商银行 | 58 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ICBC.list) |
| ICable | 香港有线电视 | 6 | 2026-11-27T09:29:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ICable.list) |
| IDG | IDG集团 | 8 | 2026-11-27T09:28:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IDG.list) |
| IEEE | IEEE | 54 | 2026-11-27T09:35:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IEEE.list) |
| IFast | iFAST金融 | 14 | 2026-11-27T09:28:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IFast.list) |
| IHuman | 洪恩教育 | 2 | 2026-11-27T09:30:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IHuman.list) |
| IINA | IINA播放器 | 1 | 2026-11-27T09:35:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IINA.list) |
| IKEA | 宜家 | 95 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IKEA.list) |
| IMDB | IMDb | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IMDB.list) |
| IPFS | IPFS 分布式存储 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IPFS.list) |
| IShuMei | 数美安全 | 10 | 2026-11-27T09:27:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IShuMei.list) |
| ITV | ITV | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ITV.list) |
| IXsystems | TrueNAS存储 | 2 | 2026-11-27T09:35:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IXsystems.list) |
| Identrust | Identrust | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Identrust.list) |
| ImageBam | ImageBam图片 | 1 | 2026-11-27T09:25:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ImageBam.list) |
| ImageCurl | ImageCurl图片 | 3 | 2026-11-27T09:30:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ImageCurl.list) |
| ImageShack | ImageShack图片 | 2 | 2026-11-27T09:31:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ImageShack.list) |
| ImageTwist | ImageTwist图片 | 1 | 2026-11-27T09:25:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ImageTwist.list) |
| ImgBB | ImgBB图片 | 3 | 2026-11-27T09:34:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ImgBB.list) |
| Imgix | Imgix图片CDN | 2 | 2026-11-27T09:36:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Imgix.list) |
| Imgur | Imgur | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Imgur.list) |
| ImperialCollege | 帝国理工 | 4 | 2026-11-27T09:24:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ImperialCollege.list) |
| InShot | InShot编辑 | 3 | 2026-11-27T09:25:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/InShot.list) |
| InoReader | Inoreader阅读器 | 1 | 2026-11-27T09:29:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/InoReader.list) |
| Insider | Insider商业 | 16 | 2026-11-27T09:33:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Insider.list) |
| Instagram | Instagram | 76 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Instagram.list) |
| IntSig | 合合信息 | 5 | 2026-11-27T09:33:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/IntSig.list) |
| Intel | 英特尔 | 299 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Intel.list) |
| Intercom | Intercom | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Intercom.list) |
| Intuit | Intuit财务 | 35 | 2026-11-27T09:33:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Intuit.list) |
| ItchIo | itch.io独立游戏 | 2 | 2026-11-27T09:34:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ItchIo.list) |
| JLC | 嘉立创 | 43 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JLC.list) |
| JOOX | JOOX | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JOOX.list) |
| JTExpress | 极兔速递 | 22 | 2026-11-27T09:33:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JTExpress.list) |
| Japonx | Japonx | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Japonx.list) |
| JetBrainsAI | JetBrains AI | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JetBrainsAI.list) |
| Jetbrains | JetBrains | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Jetbrains.list) |
| Jfrog | JFrog | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Jfrog.list) |
| JiBenCaoZuo | 基本操作 | 3 | 2026-11-27T09:27:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JiBenCaoZuo.list) |
| JiGuang | 极光推送 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JiGuang.list) |
| JianGuoYun | 坚果云 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JianGuoYun.list) |
| JianShu | 简书 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JianShu.list) |
| JieMian | 界面新闻 | 8 | 2026-11-27T09:25:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JieMian.list) |
| JinJiangWenXue | 晋江文学 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JinJiangWenXue.list) |
| JingDong | 京东 | 249 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JingDong.list) |
| JingDongCloud | 京东云计算 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JingDongCloud.list) |
| JiyuKobo | 积蓄工房 | 1 | 2026-11-27T09:33:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JiyuKobo.list) |
| Johren | Johren游戏平台 | 2 | 2026-11-27T09:34:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Johren.list) |
| Jquery | jQuery | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Jquery.list) |
| Jsdelivr | jsDelivr | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Jsdelivr.list) |
| JuShuiTan | 聚水潭ERP | 24 | 2026-11-27T09:27:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JuShuiTan.list) |
| JueJin | 掘金 | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/JueJin.list) |
| Jwplayer | JW Player | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Jwplayer.list) |
| KKBOX | KKBOX | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KKBOX.list) |
| KKTV | KKTV | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KKTV.list) |
| Kaggle | Kaggle 数据科学 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Kaggle.list) |
| KakaoTalk | KakaoTalk | 15 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KakaoTalk.list) |
| Kantv | Kan TV | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Kantv.list) |
| KeChuang | 科创 | 2 | 2026-11-27T09:31:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KeChuang.list) |
| Keep | Keep | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Keep.list) |
| Keybase | Keybase加密 | 2 | 2026-11-27T09:28:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Keybase.list) |
| KhanAcademy | 可汗学院 | 2 | 2026-11-27T09:30:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KhanAcademy.list) |
| Kick | Kick直播 | 1 | 2026-11-27T09:32:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Kick.list) |
| Kindle | Amazon Kindle | 20 | 2026-11-27T09:31:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Kindle.list) |
| KingSmith | 金史密斯 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KingSmith.list) |
| Kingsoft | 金山软件 | 264 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Kingsoft.list) |
| KingsoftCloud | 金山云计算 | 53 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KingsoftCloud.list) |
| Konami | Konami科乐美 | 19 | 2026-11-27T09:31:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Konami.list) |
| KooLearn | 新东方在线 | 3 | 2026-11-27T09:34:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KooLearn.list) |
| KouDaiShiShang | 口袋时尚 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KouDaiShiShang.list) |
| Kraken | Kraken交易所 | 2 | 2026-11-27T09:24:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Kraken.list) |
| Ku6 | 酷6 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ku6.list) |
| KuCoin | KuCoin交易所 | 2 | 2026-11-27T09:25:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KuCoin.list) |
| KuKeMusic | 库客音乐 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KuKeMusic.list) |
| KuaiDi100 | 快递100 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KuaiDi100.list) |
| KuaiShou | 快手 | 694 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KuaiShou.list) |
| KuangShi | 旷视 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KuangShi.list) |
| Kubernetes | Kubernetes | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Kubernetes.list) |
| KugouKuwo | 酷狗/酷我 | 110 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KugouKuwo.list) |
| KuroGames | 库洛游戏 | 13 | 2026-11-27T09:36:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KuroGames.list) |
| KyodoNews | 共同通讯社 | 9 | 2026-11-27T09:26:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/KyodoNews.list) |
| LG | LG | 98 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LG.list) |
| Lan | 本地局域网地址 | 191 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lan.list) |
| LanZou | 蓝奏云 | 28 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LanZou.list) |
| Laracasts | Laracasts教程 | 1 | 2026-11-27T09:33:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Laracasts.list) |
| LastFM | Last.fm | 34 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LastFM.list) |
| LastPass | LastPass | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LastPass.list) |
| Launchpad | Launchpad代码托管 | 5 | 2026-11-27T09:25:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Launchpad.list) |
| LeJu | 乐居 | 23 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LeJu.list) |
| LeTV | 乐视 | 14 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LeTV.list) |
| Lenovo | 联想 | 63 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lenovo.list) |
| LetsEncrypt | Let's Encrypt SSL证书 | 3 | 2026-11-27T09:35:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LetsEncrypt.list) |
| LiTV | LiTV | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LiTV.list) |
| LiZhi | 荔枝FM | 6 | 2026-11-27T09:30:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LiZhi.list) |
| Lianjia | 链家 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lianjia.list) |
| LibGen | Library Genesis | 8 | 2026-11-27T09:30:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LibGen.list) |
| Liberapay | Liberapay赞助 | 2 | 2026-11-27T09:28:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Liberapay.list) |
| LiePin | 猎聘 | 3 | 2026-11-27T09:37:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LiePin.list) |
| Lighter | Lighter DeFi | 3 | 2026-11-27T09:37:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lighter.list) |
| Likee | Likee短视频 | 35 | 2026-11-27T09:35:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Likee.list) |
| Limelight | Limelight | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Limelight.list) |
| LinakeSi | 乐言科技 | 4 | 2026-11-27T09:35:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LinakeSi.list) |
| Line | Line | 41 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Line.list) |
| LineTV | Line TV | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LineTV.list) |
| Linguee | Linguee翻译 | 2 | 2026-11-27T09:29:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Linguee.list) |
| LinkedIn | 领英 | 12 | 2026-11-27T09:25:20+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LinkedIn.list) |
| Linotype | Linotype字体 | 1 | 2026-11-27T09:28:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Linotype.list) |
| Linux | Linux操作系统 | 1 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Linux.list) |
| LinuxDo | Linux技术社区 | 2 | 2026-11-27T09:37:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LinuxDo.list) |
| LivePerson | LivePerson | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LivePerson.list) |
| LocalBitcoins | LocalBitcoins | 2 | 2026-11-27T09:28:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LocalBitcoins.list) |
| Logitech | 罗技 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Logitech.list) |
| LondonReal | London Real | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LondonReal.list) |
| LongBridge | 长桥证券 | 12 | 2026-11-27T09:26:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LongBridge.list) |
| LouisVuitton | 路易威登 | 3 | 2026-11-27T09:32:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LouisVuitton.list) |
| Lowiro | Lowiro Arcaea | 1 | 2026-11-27T09:29:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lowiro.list) |
| LuDaShi | 鲁大师 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LuDaShi.list) |
| LuckinCoffee | 瑞幸咖啡 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LuckinCoffee.list) |
| Lumion | Lumion渲染 | 6 | 2026-11-27T09:35:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lumion.list) |
| LvMiLianChuang | 绿米联创 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/LvMiLianChuang.list) |
| Lysol | 来苏尔 | 9 | 2026-11-27T09:27:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Lysol.list) |
| MDN | MDN Web文档 | 9 | 2026-11-27T09:28:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MDN.list) |
| MEGA | MEGA | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MEGA.list) |
| MIT | 麻省理工 | 4 | 2026-11-27T09:26:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MIT.list) |
| MOMOShop | MOMO購物網 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MOMOShop.list) |
| MOOV | MOOV | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MOOV.list) |
| MUJI | 无印良品 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MUJI.list) |
| MVideo | M.Video电子 | 3 | 2026-11-27T09:34:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MVideo.list) |
| MXRoute | MXRoute邮件 | 5 | 2026-11-27T09:35:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MXRoute.list) |
| MZed | MZed影视教育 | 1 | 2026-11-27T09:27:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MZed.list) |
| MaFengWo | 马蜂窝 | 3 | 2026-11-27T09:32:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MaFengWo.list) |
| Madshi | Madshi渲染 | 4 | 2026-11-27T09:25:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Madshi.list) |
| Magnit | Magnit零售 | 4 | 2026-11-27T09:24:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Magnit.list) |
| MailCom | mail.com邮件 | 4 | 2026-11-27T09:31:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MailCom.list) |
| Mailru | Mail.ru | 300 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mailru.list) |
| Mainichi | 每日新闻 | 10 | 2026-11-27T09:26:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mainichi.list) |
| Manorama | Manorama | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Manorama.list) |
| MaoCloud | 猫云 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MaoCloud.list) |
| Mapbox | Mapbox地图 | 2 | 2026-11-27T09:33:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mapbox.list) |
| Marketing | 思杰马克丁软件 | 56 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Marketing.list) |
| Marvel | 漫威 | 10 | 2026-11-27T09:29:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Marvel.list) |
| MasterClass | MasterClass | 1 | 2026-11-27T09:36:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MasterClass.list) |
| Mastercard | 万事达卡 | 184 | 2026-11-27T09:30:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mastercard.list) |
| Matrix | Matrix 即时通信 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Matrix.list) |
| McDonalds | 麦当劳 | 47 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/McDonalds.list) |
| MeWatch | MeWatch | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MeWatch.list) |
| MeadJohnson | 美赞臣营养 | 6 | 2026-11-27T09:28:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MeadJohnson.list) |
| Medium | Medium写作平台 | 2 | 2026-11-27T09:36:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Medium.list) |
| MeiTu | 美图 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MeiTu.list) |
| MeiTuan | 美团 | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MeiTuan.list) |
| MeiZu | 魅族 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MeiZu.list) |
| MetaBrainz | MetaBrainz数据 | 8 | 2026-11-27T09:27:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MetaBrainz.list) |
| Metacritic | Metacritic | 1 | 2026-11-27T09:30:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Metacritic.list) |
| MiWu | 米物 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MiWu.list) |
| Microsoft | Microsoft | 962 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Microsoft.list) |
| MicrosoftDev | Microsoft 开发服务 | 80 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MicrosoftDev.list) |
| MicrosoftEdge | Microsoft Edge | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MicrosoftEdge.list) |
| MicrosoftPKI | 微软证书 | 6 | 2026-11-27T09:32:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MicrosoftPKI.list) |
| MicrosoftProxy | Microsoft 代理 | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MicrosoftProxy.list) |
| Midea | 美的 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Midea.list) |
| Migu | 咪咕 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Migu.list) |
| MikroTik | MikroTik路由 | 4 | 2026-11-27T09:37:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MikroTik.list) |
| MingLueZhaoHui | 明略昭辉 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MingLueZhaoHui.list) |
| Mini | MINI汽车 | 215 | 2026-11-27T09:34:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mini.list) |
| Miniso | 名创优品 | 36 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Miniso.list) |
| Misskey | Misskey社交 | 34 | 2026-11-27T09:25:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Misskey.list) |
| Mocha | Mocha.js测试框架 | 1 | 2026-11-27T09:30:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mocha.list) |
| Modrinth | Modrinth模组 | 1 | 2026-11-27T09:32:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Modrinth.list) |
| Mogujie | 蘑菇街 | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mogujie.list) |
| Mojang | Mojang游戏 | 6 | 2026-11-27T09:24:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mojang.list) |
| Moji | 墨迹天气 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Moji.list) |
| MongoDB | MongoDB | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MongoDB.list) |
| Monotype | Monotype字体 | 14 | 2026-11-27T09:33:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Monotype.list) |
| Moonvy | Moonvy视频 | 2 | 2026-11-27T09:31:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Moonvy.list) |
| Morisawa | 森泽字体 | 2 | 2026-11-27T09:32:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Morisawa.list) |
| Mortein | Mortein杀虫 | 11 | 2026-11-27T09:25:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mortein.list) |
| Motorola | 摩托罗拉 | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Motorola.list) |
| MoveFree | MoveFree维骨力 | 7 | 2026-11-27T09:25:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MoveFree.list) |
| Mozilla | Mozilla | 88 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mozilla.list) |
| Mucinex | Mucinex感冒药 | 8 | 2026-11-27T09:26:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Mucinex.list) |
| Musixmatch | Musixmatch歌词 | 2 | 2026-11-27T09:24:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Musixmatch.list) |
| My5 | My5 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/My5.list) |
| MyFonts | MyFonts字体 | 2 | 2026-11-27T09:31:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MyFonts.list) |
| MyRadio | MyRadio电台 | 2 | 2026-11-27T09:25:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/MyRadio.list) |
| N26 | N26银行 | 3 | 2026-11-27T09:27:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/N26.list) |
| NBC | NBC | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NBC.list) |
| NBCUniversal | NBC环球 | 33 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NBCUniversal.list) |
| NGA | NGA | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NGA.list) |
| NGAA | 新流云 | 29 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NGAA.list) |
| NHK | 日本放送协会 | 4 | 2026-11-27T09:37:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NHK.list) |
| NICru | RU域名注册 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NICru.list) |
| NPM | NPM 包管理 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NPM.list) |
| NTPService | NTP服务 | 86 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NTPService.list) |
| NYPost | 纽约邮报 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NYPost.list) |
| NYTimes | 纽约时报 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NYTimes.list) |
| Narwal | 云鲸扫地机 | 2 | 2026-11-27T09:36:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Narwal.list) |
| Naver | Naver | 249 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Naver.list) |
| NaverTV | Naver TV | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NaverTV.list) |
| Neowin | Neowin科技 | 2 | 2026-11-27T09:34:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Neowin.list) |
| NetCup | NetCup托管 | 24 | 2026-11-27T09:37:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NetCup.list) |
| NetEase | 网易 | 190 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NetEase.list) |
| NetEaseMusic | 网易云音乐 | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NetEaseMusic.list) |
| NeteaseCloud | 网易云计算 | 106 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NeteaseCloud.list) |
| Netflix | Netflix | 1620 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Netflix.list) |
| Netlify | Netlify网站托管 | 10 | 2026-11-27T09:31:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Netlify.list) |
| Newegg | 新蛋 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Newegg.list) |
| NewsCorp | 新闻集团 | 152 | 2026-11-27T09:29:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NewsCorp.list) |
| Nexo | Nexo借贷 | 2 | 2026-11-27T09:37:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nexo.list) |
| Nexon | Nexon网游 | 6 | 2026-11-27T09:27:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nexon.list) |
| Nginx | Nginx | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nginx.list) |
| Niconico | Niconico | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Niconico.list) |
| Nike | 耐克 | 196 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nike.list) |
| Nikkei | 日经 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nikkei.list) |
| Nintendo | 任天堂 | 130 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nintendo.list) |
| NoIP | No-IP 动态 DNS | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NoIP.list) |
| NodeSeek | NodeSeek VPS社区 | 7 | 2026-11-27T09:33:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NodeSeek.list) |
| Nordstrom | Nordstrom | 2 | 2026-11-27T09:36:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nordstrom.list) |
| Notion | Notion | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Notion.list) |
| Novel | 网络小说 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Novel.list) |
| NowCoder | 牛客网 | 4 | 2026-11-27T09:27:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NowCoder.list) |
| NowTV | Now TV | 6 | 2026-11-27T09:26:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/NowTV.list) |
| Nurofen | Nurofen布洛芬 | 28 | 2026-11-27T09:30:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nurofen.list) |
| Nvidia | 英伟达 | 68 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Nvidia.list) |
| OKAApps | OKA Apps | 1 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OKAApps.list) |
| OKX | OKX交易所 | 10 | 2026-11-27T09:28:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OKX.list) |
| OP | OnePiece | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OP.list) |
| OPPO | OPPO | 73 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OPPO.list) |
| OSChina | 开源中国 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OSChina.list) |
| OTPBank | OTP银行 | 12 | 2026-11-27T09:25:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OTPBank.list) |
| OUP | 牛津大学出版 | 29 | 2026-11-27T09:24:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OUP.list) |
| Oculus | Oculus VR | 17 | 2026-11-27T09:27:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Oculus.list) |
| OkJike | 即刻 | 5 | 2026-11-27T09:35:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OkJike.list) |
| OneDrive | OneDrive | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OneDrive.list) |
| OneKey | OneKey钱包 | 4 | 2026-11-27T09:25:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OneKey.list) |
| OnePlus | 一加 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OnePlus.list) |
| OpenAI | OpenAI | 53 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenAI.list) |
| OpenCollective | Open Collective | 1 | 2026-11-27T09:33:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenCollective.list) |
| OpenJSFoundation | OpenJS基金会 | 13 | 2026-11-27T09:30:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenJSFoundation.list) |
| OpenSourceInsights | 开源分析 | 4 | 2026-11-27T09:27:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenSourceInsights.list) |
| OpenSpeedTest | OpenSpeedTest | 4 | 2026-11-27T09:36:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenSpeedTest.list) |
| OpenStreetMap | OpenStreetMap | 9 | 2026-11-27T09:36:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenStreetMap.list) |
| OpenWeather | OpenWeather | 2 | 2026-11-27T09:25:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenWeather.list) |
| OpenWrt | OpenWrt | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OpenWrt.list) |
| Opera | Opera浏览器 | 34 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Opera.list) |
| Oreilly | O'Reilly | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Oreilly.list) |
| OrganicMaps | Organic Maps | 2 | 2026-11-27T09:27:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OrganicMaps.list) |
| Origin | Origin | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Origin.list) |
| Osu | osu!音游 | 9 | 2026-11-27T09:32:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Osu.list) |
| OuPeng | 欧朋浏览器 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/OuPeng.list) |
| Ozon | Ozon电商 | 63 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ozon.list) |
| PBS | PBS | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PBS.list) |
| PCCW | 电讯盈科 | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PCCW.list) |
| PChomeTW | PChome Online 網路家庭 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PChomeTW.list) |
| PPTV | PPTV | 19 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PPTV.list) |
| PSBC | 中国邮政储蓄银行 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PSBC.list) |
| PStorage | PStorage云存储 | 1 | 2026-11-27T09:31:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PStorage.list) |
| PUBG | PUBG绝地求生 | 4 | 2026-11-27T09:29:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PUBG.list) |
| PageCDN | PageCDN | 2 | 2026-11-27T09:32:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PageCDN.list) |
| Pandora | Pandora | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pandora.list) |
| PandoraTV | Pandora TV | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PandoraTV.list) |
| PasswordManager | 密码管理 | 17 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PasswordManager.list) |
| Pastebin | Pastebin文本分享 | 1 | 2026-11-27T09:36:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pastebin.list) |
| Patreon | Patreon创作者赞助 | 4 | 2026-11-27T09:27:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Patreon.list) |
| Pawchive | Pawchive图片 | 2 | 2026-11-27T09:31:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pawchive.list) |
| PayPal | PayPal | 249 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PayPal.list) |
| Pearson | 培生教育 | 93 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pearson.list) |
| Peppy | peppy音游 | 10 | 2026-11-27T09:31:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Peppy.list) |
| Perl | Perl编程语言 | 5 | 2026-11-27T09:28:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Perl.list) |
| Perplexity | Perplexity AI | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Perplexity.list) |
| Pgyer | 蒲公英内测 | 3 | 2026-11-27T09:28:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pgyer.list) |
| Phoenix | 凤凰网 | 6 | 2026-11-27T09:28:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Phoenix.list) |
| Picsee | PicSee | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Picsee.list) |
| PikPak | PikPak | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PikPak.list) |
| Pinduoduo | 拼多多 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pinduoduo.list) |
| PingAn | 平安 | 38 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PingAn.list) |
| Pinterest | Pinterest | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pinterest.list) |
| PixHost | PixHost图片 | 1 | 2026-11-27T09:34:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PixHost.list) |
| Pixiv | Pixiv | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pixiv.list) |
| Pixnet | 痞客邦 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pixnet.list) |
| PlayCover | PlayCover游戏运行 | 2 | 2026-11-27T09:29:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PlayCover.list) |
| PlayStation | PlayStation | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PlayStation.list) |
| Plex | Plex媒体服务器 | 4 | 2026-11-27T09:34:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Plex.list) |
| PlutoTV | Pluto TV | 2 | 2026-11-27T09:28:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PlutoTV.list) |
| PocketCasts | Pocket Casts | 2 | 2026-11-27T09:32:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PocketCasts.list) |
| Poe | Poe AI | 2 | 2026-11-27T09:32:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Poe.list) |
| PoloCloud | PoloCloud | 2 | 2026-11-27T09:27:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PoloCloud.list) |
| PolyU | 香港理工 | 5 | 2026-11-27T09:25:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PolyU.list) |
| Polymer | Google Polymer | 2 | 2026-11-27T09:31:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Polymer.list) |
| Polyv | Polyv视频云 | 2 | 2026-11-27T09:33:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Polyv.list) |
| PostImages | PostImages图片 | 2 | 2026-11-27T09:30:33+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PostImages.list) |
| PotatoChat | Potato Chat | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PotatoChat.list) |
| PrimeVideo | Prime Video | 24 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PrimeVideo.list) |
| Privacy | 隐私保护 | 40421 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Privacy.list) |
| PrivateTracker | PT下载 | 122 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/PrivateTracker.list) |
| ProQuest | ProQuest学术 | 2 | 2026-11-27T09:37:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ProQuest.list) |
| Progress | Progress软件 | 6 | 2026-11-27T09:28:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Progress.list) |
| ProjectSekai | 世界计划音游 | 2 | 2026-11-27T09:27:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ProjectSekai.list) |
| Protonmail | ProtonMail | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Protonmail.list) |
| Pugpig | Pugpig出版 | 3 | 2026-11-27T09:29:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Pugpig.list) |
| Purikonejp | 公主连结 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Purikonejp.list) |
| Python | Python | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Python.list) |
| QCC | 企查查 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QCC.list) |
| QNAP | 威联通QNAP | 8 | 2026-11-27T09:34:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QNAP.list) |
| QWeather | 和风天气 | 5 | 2026-11-27T09:28:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QWeather.list) |
| QiAnXin | 奇安信 | 7 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QiAnXin.list) |
| QiMao | 七猫小说 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QiMao.list) |
| QiNiuYun | 七牛云 | 53 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QiNiuYun.list) |
| QiXin | 企查宝 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QiXin.list) |
| QingCloud | 青云QingCloud | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QingCloud.list) |
| QingTingFM | 蜻蜓 FM | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QingTingFM.list) |
| Qobuz | Qobuz | 33 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Qobuz.list) |
| Qt | Qt跨平台框架 | 2 | 2026-11-27T09:26:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Qt.list) |
| Qualcomm | 高通 | 50 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Qualcomm.list) |
| Quantil | Quantil CDN | 1 | 2026-11-27T09:27:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Quantil.list) |
| QuickConnect | QuickConnect | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/QuickConnect.list) |
| Quora | Quora | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Quora.list) |
| Qwant | Qwant搜索 | 4 | 2026-11-27T09:33:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Qwant.list) |
| RB | 利洁时 | 457 | 2026-11-27T09:27:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RB.list) |
| REAGroup | REA房产 | 32 | 2026-11-27T09:32:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/REAGroup.list) |
| REGru | REG.RU域名 | 3 | 2026-11-27T09:37:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/REGru.list) |
| RSSHub | RSSHub聚合工具 | 1 | 2026-11-27T09:24:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RSSHub.list) |
| RTHK | 香港电台 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RTHK.list) |
| Radiko | Radiko日本电台 | 3 | 2026-11-27T09:36:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Radiko.list) |
| RaiffeisenBank | Raiffeisen银行 | 16 | 2026-11-27T09:26:55+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RaiffeisenBank.list) |
| Rakuten | 乐天 | 37 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Rakuten.list) |
| Rarbg | RARBG | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Rarbg.list) |
| Razer | 雷蛇 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Razer.list) |
| ReadTheDocs | Read the Docs 文档服务 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ReadTheDocs.list) |
| RealType | RealType字体 | 2 | 2026-11-27T09:25:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RealType.list) |
| Reddit | Reddit | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Reddit.list) |
| Redis | Redis | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Redis.list) |
| RedotPay | RedotPay支付 | 5 | 2026-11-27T09:34:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RedotPay.list) |
| RemoteControl | 远程控制 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RemoteControl.list) |
| RemoteDesktop | 远程桌面 | 0 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RemoteDesktop.list) |
| Renren | 人人网 | 2 | 2026-11-27T09:29:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Renren.list) |
| Reuters | 路透社 | 4 | 2026-11-27T09:29:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Reuters.list) |
| Riot | Riot Games | 55 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Riot.list) |
| Roblox | Roblox | 51 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Roblox.list) |
| Rockstar | Rockstar Games | 10 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Rockstar.list) |
| Roku | Roku流媒体 | 6 | 2026-11-27T09:36:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Roku.list) |
| RuanMei | 软媒 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RuanMei.list) |
| Ruby | Ruby编程语言 | 2 | 2026-11-27T09:36:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ruby.list) |
| RubyChina | Ruby China社区 | 2 | 2026-11-27T09:28:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/RubyChina.list) |
| Rumble | Rumble视频 | 2 | 2026-11-27T09:32:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Rumble.list) |
| Rust | Rust 语言生态 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Rust.list) |
| Ruten | 露天拍卖 | 2 | 2026-11-27T09:29:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ruten.list) |
| SB | SB DNS服务 | 8 | 2026-11-27T09:33:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SB.list) |
| SCI | Web of Science | 2 | 2026-11-27T09:34:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SCI.list) |
| SCMP | 南华早报 | 2 | 2026-11-27T09:24:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SCMP.list) |
| SFExpress | 顺丰速运 | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SFExpress.list) |
| SMTiaoJiaoShi | 教师平台 | 2 | 2026-11-27T09:29:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SMTiaoJiaoShi.list) |
| SMZDM | 什么值得买 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SMZDM.list) |
| SNK | SNK游戏 | 3 | 2026-11-27T09:30:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SNK.list) |
| SNodeHome | SNode智能家居 | 3 | 2026-11-27T09:34:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SNodeHome.list) |
| SSLCom | SSL.com证书 | 2 | 2026-11-27T09:32:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SSLCom.list) |
| STOExpress | 申通快递 | 6 | 2026-11-27T09:33:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/STOExpress.list) |
| STUN | STUN / WebRTC 服务 | 359 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/STUN.list) |
| SVP | SVP视频增强 | 1 | 2026-11-27T09:34:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SVP.list) |
| SafePal | SafePal钱包 | 2 | 2026-11-27T09:29:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SafePal.list) |
| Salesforce | Salesforce | 49 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Salesforce.list) |
| Samsung | 三星 | 28 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Samsung.list) |
| Sankei | 产经新闻 | 30 | 2026-11-27T09:37:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sankei.list) |
| Scala | Scala编程语言 | 2 | 2026-11-27T09:29:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Scala.list) |
| Scaleflex | Scaleflex | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Scaleflex.list) |
| Scholar | 学术 | 245 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Scholar.list) |
| Schoopia | 同学派 | 2 | 2026-11-27T09:36:11+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Schoopia.list) |
| Schwab | 嘉信理财 | 9 | 2026-11-27T09:31:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Schwab.list) |
| SciHub | Sci-Hub学术 | 6 | 2026-11-27T09:27:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SciHub.list) |
| ScienceDirect | ScienceDirect 科学文献 | 2 | 2026-11-27T09:33:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ScienceDirect.list) |
| Seasun | 西山居 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Seasun.list) |
| Sectigo | Sectigo | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sectigo.list) |
| SegmentFault | 思否开发者社区 | 2 | 2026-11-27T09:25:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SegmentFault.list) |
| Selectel | Selectel云 | 24 | 2026-11-27T09:33:29+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Selectel.list) |
| Sentry | Sentry 错误监控 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sentry.list) |
| ServicePipe | ServicePipe | 2 | 2026-11-27T09:30:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ServicePipe.list) |
| Shanbay | 扇贝 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Shanbay.list) |
| ShangHaiJuXiao | 上海聚效 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ShangHaiJuXiao.list) |
| Shanling | 山灵音响 | 5 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Shanling.list) |
| ShareThis | ShareThis分享 | 1 | 2026-11-27T09:34:05+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ShareThis.list) |
| ShenMa | 神马 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ShenMa.list) |
| ShiJiChaoXing | 世纪超星 | 33 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ShiJiChaoXing.list) |
| ShiNongZhiKe | 识农智能科技 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ShiNongZhiKe.list) |
| Shopee | Shopee | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Shopee.list) |
| Shopify | Shopify | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Shopify.list) |
| Showtime | Showtime流媒体 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Showtime.list) |
| Signal | Signal | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Signal.list) |
| Sina | 新浪 | 141 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sina.list) |
| SingTaoNews | 星岛日报 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SingTaoNews.list) |
| Siri | Siri | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Siri.list) |
| SitePoint | SitePoint | 1 | 2026-11-27T09:24:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SitePoint.list) |
| Skillshare | Skillshare | 1 | 2026-11-27T09:25:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Skillshare.list) |
| Sky | Sky | 13 | 2026-11-27T09:29:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sky.list) |
| SkyGO | Sky GO | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SkyGO.list) |
| Slack | Slack | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Slack.list) |
| Sling | Sling TV | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sling.list) |
| SmarTone | 数码通 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SmarTone.list) |
| Snap | Snapchat | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Snap.list) |
| SocialMediaGlobal | 全球社交媒体 | 627 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SocialMediaGlobal.list) |
| SoftBank | 软银 | 20 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SoftBank.list) |
| Sogou | 搜狗 | 40 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sogou.list) |
| Sohu | 搜狐 | 83 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sohu.list) |
| Sony | 索尼 | 130 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Sony.list) |
| SouFang | 搜房 | 11 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SouFang.list) |
| SoundCloud | SoundCloud | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SoundCloud.list) |
| SourceForge | SourceForge | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SourceForge.list) |
| SourceHut | SourceHut代码托管 | 2 | 2026-11-27T09:28:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SourceHut.list) |
| SpaceMail | SpaceMail邮件 | 1 | 2026-11-27T09:33:38+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SpaceMail.list) |
| SpaceX | SpaceX | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SpaceX.list) |
| Spaceship | Spaceship域名 | 2 | 2026-11-27T09:28:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Spaceship.list) |
| Spark | Spark | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Spark.list) |
| Speedtest | Speedtest | 3536 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Speedtest.list) |
| Spiceworks | Spiceworks社区 | 2 | 2026-11-27T09:34:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Spiceworks.list) |
| Spotify | Spotify | 39 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Spotify.list) |
| Springer | Springer学术 | 5 | 2026-11-27T09:37:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Springer.list) |
| SquareUp | Square支付 | 12 | 2026-11-27T09:26:46+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SquareUp.list) |
| StackPath | StackPath CDN | 2 | 2026-11-27T09:32:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/StackPath.list) |
| Stackexchange | Stack Exchange | 25 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Stackexchange.list) |
| Stage1st | Stage1st论坛 | 2 | 2026-11-27T09:30:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Stage1st.list) |
| StandardChartered | 渣打银行 | 4 | 2026-11-27T09:25:01+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/StandardChartered.list) |
| StarPlus | Star+流媒体 | 6 | 2026-11-27T09:37:32+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/StarPlus.list) |
| StarWorld | StarWorld游戏平台 | 25 | 2026-11-27T09:30:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/StarWorld.list) |
| Starbucks | 星巴克 | 67 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Starbucks.list) |
| StarfieldTech | Starfield SSL | 1 | 2026-11-27T09:29:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/StarfieldTech.list) |
| Startpage | Startpage搜索 | 2 | 2026-11-27T09:35:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Startpage.list) |
| StaticFile | Staticfile前端CDN | 2 | 2026-11-27T09:34:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/StaticFile.list) |
| Steam | Steam | 98 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Steam.list) |
| SteamCN | Steam中国 | 17 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SteamCN.list) |
| SteamUnlocked | SteamUnlocked游戏资源 | 1 | 2026-11-27T09:28:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SteamUnlocked.list) |
| Steemit | Steemit | 1 | 2026-11-27T09:31:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Steemit.list) |
| StraitsX | StraitsX支付 | 3 | 2026-11-27T09:24:54+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/StraitsX.list) |
| Streamable | Streamable视频 | 2 | 2026-11-27T09:27:51+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Streamable.list) |
| Strepsils | Strepsils润喉 | 33 | 2026-11-27T09:34:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Strepsils.list) |
| Stripe | Stripe 支付服务 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Stripe.list) |
| SuNing | 苏宁 | 31 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SuNing.list) |
| SublimeText | Sublime Text | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SublimeText.list) |
| SuiShiChuanMei | 随视传媒 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SuiShiChuanMei.list) |
| SumKoo | 数木科技 | 10 | 2026-11-27T09:36:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SumKoo.list) |
| Supercell | Supercell | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Supercell.list) |
| SurugaYa | 駿河屋 | 2 | 2026-11-27T09:29:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SurugaYa.list) |
| Swift | Swift | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Swift.list) |
| SwissSign | SwissSign证书 | 31 | 2026-11-27T09:28:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SwissSign.list) |
| SymantecPKI | 赛门铁克证书 | 5 | 2026-11-27T09:34:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/SymantecPKI.list) |
| Synology | 群晖 | 20 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Synology.list) |
| TCL | TCL | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TCL.list) |
| TGBus | 电玩巴士 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TGBus.list) |
| TIDAL | TIDAL | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TIDAL.list) |
| TMDB | TMDB 影视数据库 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TMDB.list) |
| TMTPost | 钛媒体 | 8 | 2026-11-27T09:37:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TMTPost.list) |
| TVB | TVB | 22 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TVB.list) |
| TVDB | TVDB 影视数据库 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TVDB.list) |
| TVer | TVer | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TVer.list) |
| TWCA | TWCA证书 | 1 | 2026-11-27T09:30:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TWCA.list) |
| TaiKang | 泰康 | 59 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TaiKang.list) |
| TaiWanGood | 台湾好 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TaiWanGood.list) |
| TaiheMusic | 太合音乐 | 9 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TaiheMusic.list) |
| Tailscale | Tailscale 组网 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tailscale.list) |
| TakeTwo | Take-Two Interactive | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TakeTwo.list) |
| Taomee | 淘米 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Taomee.list) |
| TapTap | TapTap | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TapTap.list) |
| Target | Target零售 | 3 | 2026-11-27T09:33:58+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Target.list) |
| TaylorFrancis | Taylor&Francis | 4 | 2026-11-27T09:32:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TaylorFrancis.list) |
| TeX | TeX排版 | 4 | 2026-11-27T09:33:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TeX.list) |
| TeamSpeak | TeamSpeak语音通讯 | 3 | 2026-11-27T09:25:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TeamSpeak.list) |
| TeamViewer | TeamViewer | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TeamViewer.list) |
| Teambition | Teambition | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Teambition.list) |
| TechTimes | TechTimes | 1 | 2026-11-27T09:27:52+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TechTimes.list) |
| Technogym | Technogym健身 | 8 | 2026-11-27T09:30:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Technogym.list) |
| Telegram | Telegram | 62 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Telegram.list) |
| TempMail | 临时邮箱 | 1 | 2026-11-27T09:35:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TempMail.list) |
| Tencent | 腾讯 | 2707 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tencent.list) |
| TencentCloud | 腾讯云计算 | 2358 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TencentCloud.list) |
| TencentDev | 腾讯开发服务 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TencentDev.list) |
| TencentLoLMobile | 腾讯英雄联盟手游 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TencentLoLMobile.list) |
| TencentTME | 腾讯音乐娱乐 | 45 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TencentTME.list) |
| TencentVideo | 腾讯视频 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TencentVideo.list) |
| TendCloud | 腾云数据 | 5 | 2026-11-27T09:32:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TendCloud.list) |
| TeraBox | TeraBox | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TeraBox.list) |
| Termux | Termux终端 | 3 | 2026-11-27T09:28:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Termux.list) |
| Tesla | 特斯拉 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tesla.list) |
| TestFlight | TestFlight | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TestFlight.list) |
| TheGuardian | 卫报 | 9 | 2026-11-27T09:32:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TheGuardian.list) |
| TheLinuxFoundation | Linux基金会 | 17 | 2026-11-27T09:31:48+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TheLinuxFoundation.list) |
| TheSun | 太阳报 | 7 | 2026-11-27T09:36:53+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TheSun.list) |
| TheTimes | 泰晤士报 | 9 | 2026-11-27T09:36:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TheTimes.list) |
| TheType | TheType字体 | 3 | 2026-11-27T09:25:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TheType.list) |
| ThomsonReuters | 汤森路透 | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ThomsonReuters.list) |
| Threads | Threads社交 | 2 | 2026-11-27T09:36:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Threads.list) |
| TianCity | 天畅网络 | 2 | 2026-11-27T09:32:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TianCity.list) |
| TianTianKanKan | 天天看看 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TianTianKanKan.list) |
| TianWeiChengXin | 天威诚信 | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TianWeiChengXin.list) |
| TianYaForum | 天涯社区 | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TianYaForum.list) |
| Tidelift | Tidelift赞助 | 1 | 2026-11-27T09:26:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tidelift.list) |
| TigerFintech | 老虎证券 | 19 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TigerFintech.list) |
| TikTok | TikTok | 66 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TikTok.list) |
| Timeweb | Timeweb托管 | 5 | 2026-11-27T09:31:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Timeweb.list) |
| TokyoSports | 东京体育 | 2 | 2026-11-27T09:36:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TokyoSports.list) |
| Tonec | IDM下载器 | 3 | 2026-11-27T09:30:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tonec.list) |
| TongCheng | 同程 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TongCheng.list) |
| TrackerNetwork | Tracker游戏统计 | 3 | 2026-11-27T09:33:43+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TrackerNetwork.list) |
| Trae | Trae AI 编程 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Trae.list) |
| TranslateWiki | Translatewiki | 2 | 2026-11-27T09:37:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TranslateWiki.list) |
| Trello | Trello 项目管理 | 2 | 2026-11-27T09:29:07+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Trello.list) |
| TrustAsia | 天威诚信证书 | 11 | 2026-11-27T09:30:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TrustAsia.list) |
| Trustwave | Trustwave安全 | 1 | 2026-11-27T09:25:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Trustwave.list) |
| Tubi | Tubi流媒体 | 4 | 2026-11-27T09:32:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tubi.list) |
| Tumblr | Tumblr | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tumblr.list) |
| Tutanota | Tuta 加密邮件 | 6 | 2026-11-27T09:24:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Tutanota.list) |
| Twilio | Twilio通信 | 3 | 2026-11-27T09:31:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Twilio.list) |
| Twitch | Twitch | 58 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Twitch.list) |
| Twitter | Twitter | 36 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Twitter.list) |
| TypeNetwork | TypeNetwork字体 | 1 | 2026-11-27T09:32:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/TypeNetwork.list) |
| Typekit | Adobe Fonts | 2 | 2026-11-27T09:31:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Typekit.list) |
| Typography | Typography字体 | 1 | 2026-11-27T09:29:44+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Typography.list) |
| U17 | 有妖气 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/U17.list) |
| UBI | 育碧 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UBI.list) |
| UC | UC浏览器 | 42 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UC.list) |
| UCloud | 优刻得 | 59 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UCloud.list) |
| UOLiv | 利物浦大学 | 4 | 2026-11-27T09:30:00+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UOLiv.list) |
| UPYun | 又拍云 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UPYun.list) |
| URLShortener | URL 短链接 | 1 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/URLShortener.list) |
| UUChat | UU游戏语音 | 22 | 2026-11-27T09:35:36+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UUChat.list) |
| Uber | Uber | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Uber.list) |
| Ubisoft | 育碧游戏 | 31 | 2026-11-27T09:33:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ubisoft.list) |
| Ubuntu | Ubuntu | 54 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ubuntu.list) |
| UbuntuKylin | 优麒麟 | 2 | 2026-11-27T09:25:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UbuntuKylin.list) |
| Udacity | Udacity教育 | 1 | 2026-11-27T09:31:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Udacity.list) |
| Udemy | Udemy 在线课程 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Udemy.list) |
| Umeng | 友盟+ | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Umeng.list) |
| UnionPay | 中国银联 | 53 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UnionPay.list) |
| Unity | Unity | 18 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Unity.list) |
| UsersDrive | UsersDrive文件托管 | 2 | 2026-11-27T09:32:31+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/UsersDrive.list) |
| V8 | V8 JavaScript引擎 | 2 | 2026-11-27T09:32:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/V8.list) |
| VGTime | VGTime游戏资讯 | 1 | 2026-11-27T09:31:40+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VGTime.list) |
| VISA | VISA | 160 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VISA.list) |
| VK | VK | 52 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VK.list) |
| VMware | VMware虚拟化 | 104 | 2026-11-27T09:32:21+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VMware.list) |
| VRCDN | VRCDN直播 | 3 | 2026-11-27T09:31:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VRCDN.list) |
| VRChat | VRChat社交 | 3 | 2026-11-27T09:34:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VRChat.list) |
| Vancl | 凡客 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Vancl.list) |
| Vanish | Vanish衣物护理 | 47 | 2026-11-27T09:31:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Vanish.list) |
| Vaptcha | Vaptcha验证 | 2 | 2026-11-27T09:29:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Vaptcha.list) |
| Veet | Veet脱毛 | 45 | 2026-11-27T09:31:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Veet.list) |
| Vercel | Vercel | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Vercel.list) |
| Verisign | Verisign | 33 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Verisign.list) |
| Verizon | Verizon | 183 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Verizon.list) |
| VidolTV | Vidol TV | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VidolTV.list) |
| VikACG | VikACG | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VikACG.list) |
| Viki | Viki | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Viki.list) |
| Vimeo | Vimeo | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Vimeo.list) |
| VipShop | 唯品会 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VipShop.list) |
| VisualArts | Visual Arts游戏 | 14 | 2026-11-27T09:35:39+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VisualArts.list) |
| Viu | Viu视频 | 6 | 2026-11-27T09:24:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Viu.list) |
| ViuTV | ViuTV | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ViuTV.list) |
| Vivo | vivo | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Vivo.list) |
| VoIP | VoIP 通信 | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/VoIP.list) |
| Volcengine | 火山引擎 | 279 | 2026-11-27T09:33:26+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Volcengine.list) |
| Voxmedia | Vox Media | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Voxmedia.list) |
| Vultr | Vultr云服务器 | 1 | 2026-11-27T09:33:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Vultr.list) |
| WBGames | WB Games | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WBGames.list) |
| WISeKey | WISeKey安全 | 4 | 2026-11-27T09:26:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WISeKey.list) |
| WIX | WIX | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WIX.list) |
| WPS | WPS Office | 13 | 2026-11-27T09:36:19+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WPS.list) |
| WSJ | 华尔街日报 | 13 | 2026-11-27T09:37:47+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WSJ.list) |
| Wallhaven | Wallhaven壁纸 | 2 | 2026-11-27T09:26:25+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wallhaven.list) |
| Walmart | Walmart | 10 | 2026-11-27T09:28:10+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Walmart.list) |
| WanFang | 万方数据 | 2 | 2026-11-27T09:30:56+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WanFang.list) |
| WanKaHuanJu | 玩咖欢聚 | 29 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WanKaHuanJu.list) |
| WanMeiShiJie | 完美世界 | 11 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WanMeiShiJie.list) |
| WangSuKeJi | 网宿科技 | 189 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WangSuKeJi.list) |
| WangXinKeJi | 网心科技 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WangXinKeJi.list) |
| WarGaming | Wargaming游戏 | 12 | 2026-11-27T09:27:30+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WarGaming.list) |
| Wasu | 华数传媒 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wasu.list) |
| WeChat | 微信 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WeChat.list) |
| WeTV | WeTV | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WeTV.list) |
| WeatherCN | 华风天气 | 5 | 2026-11-27T09:35:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WeatherCN.list) |
| WebArchive | 网络存档 | 18 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WebArchive.list) |
| WebEx | WebEx会议 | 16 | 2026-11-27T09:26:09+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WebEx.list) |
| WebType | WebType字体 | 1 | 2026-11-27T09:35:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WebType.list) |
| WeiPhone | 威锋网 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WeiPhone.list) |
| WeiZhiYunDong | 微至云动 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WeiZhiYunDong.list) |
| Weibo | 微博 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Weibo.list) |
| WenJuanXing | 问卷星 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WenJuanXing.list) |
| WenShuShu | 文叔叔传输 | 12 | 2026-11-27T09:33:14+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WenShuShu.list) |
| Westerndigital | 西部数据 | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Westerndigital.list) |
| Whatsapp | WhatsApp | 30 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Whatsapp.list) |
| WholeFoods | Whole Foods | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WholeFoods.list) |
| Whoosh | Whoosh出行 | 2 | 2026-11-27T09:26:41+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Whoosh.list) |
| WiFiMaster | WiFi万能钥匙 | 62 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WiFiMaster.list) |
| WikiCN | 中文百科 | 15 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WikiCN.list) |
| WikiDot | Wikidot | 2 | 2026-11-27T09:32:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WikiDot.list) |
| WikiHow | WikiHow百科 | 1 | 2026-11-27T09:27:16+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WikiHow.list) |
| Wikimedia | 维基媒体 | 20 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wikimedia.list) |
| Wikipedia | 维基 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wikipedia.list) |
| WildRift | 英雄联盟手游 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WildRift.list) |
| Wildberries | Wildberries | 114 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wildberries.list) |
| Windsurf | Windsurf AI 编程 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Windsurf.list) |
| Windy | Windy 天气预报与可视化平台 | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Windy.list) |
| Wise | Wise汇款 | 2 | 2026-11-27T09:27:13+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wise.list) |
| Wish | Wish电商 | 1 | 2026-11-27T09:29:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wish.list) |
| Wistia | Wistia视频 | 3 | 2026-11-27T09:26:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wistia.list) |
| WoLai | 我来 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/WoLai.list) |
| Woolite | Woolite洗涤 | 7 | 2026-11-27T09:35:24+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Woolite.list) |
| Wordpress | WordPress | 10 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Wordpress.list) |
| X5 | X5零售 | 35 | 2026-11-27T09:31:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/X5.list) |
| XD | XD设计社区 | 12 | 2026-11-27T09:28:06+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XD.list) |
| XDA | XDA开发者社区 | 4 | 2026-11-27T09:30:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XDA.list) |
| XEdge | XEdge加速 | 4 | 2026-11-27T09:29:08+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XEdge.list) |
| XTom | xTom服务器 | 12 | 2026-11-27T09:33:15+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XTom.list) |
| Xbox | Xbox | 45 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Xbox.list) |
| XiMaLaYa | 喜马拉雅 | 19 | 2026-11-27T09:31:45+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiMaLaYa.list) |
| XiamiMusic | 虾米音乐 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiamiMusic.list) |
| XianYu | 闲鱼 | 16 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XianYu.list) |
| XiaoGouKeJi | 小狗科技 | 23 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiaoGouKeJi.list) |
| XiaoHeihe | 小黑盒 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiaoHeihe.list) |
| XiaoHongShu | 小红书 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiaoHongShu.list) |
| XiaoMi | 小米 | 195 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiaoMi.list) |
| XiaoYuZhou | 小宇宙播客 | 5 | 2026-11-27T09:35:23+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiaoYuZhou.list) |
| XiaoYuanKeJi | 小源科技 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiaoYuanKeJi.list) |
| XiaomiAI | 小米 AI | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XiaomiAI.list) |
| XieCheng | 携程 | 29 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XieCheng.list) |
| XueErSi | 学而思 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XueErSi.list) |
| XueQiu | 雪球 | 11 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/XueQiu.list) |
| Xunlei | 迅雷 | 35 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Xunlei.list) |
| YCombinator | Y Combinator | 2 | 2026-11-27T09:28:03+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YCombinator.list) |
| YNet | Ynet传媒 | 3 | 2026-11-27T09:27:28+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YNet.list) |
| YTOExpress | 圆通速递 | 43 | 2026-11-27T09:32:50+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YTOExpress.list) |
| YY | YY 直播 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YY.list) |
| YYeTs | 人人影视 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YYeTs.list) |
| Yahoo | Yahoo | 178 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Yahoo.list) |
| Yandex | Yandex | 215 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Yandex.list) |
| YiXiaKeJi | 一下科技 | 14 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YiXiaKeJi.list) |
| YiZhiBo | 易直播 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YiZhiBo.list) |
| YnoProject | Yno同人游戏 | 1 | 2026-11-27T09:36:34+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YnoProject.list) |
| YoStar | Yostar游戏 | 9 | 2026-11-27T09:29:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YoStar.list) |
| Yokaverse | 姚记乐元素 | 7 | 2026-11-27T09:32:57+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Yokaverse.list) |
| Yomiuri | 读卖新闻 | 13 | 2026-11-27T09:26:02+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Yomiuri.list) |
| YouMengChuangXiang | 游梦创想 | 21 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YouMengChuangXiang.list) |
| YouMind | YouMind | 3 | 2026-11-27T09:28:17+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YouMind.list) |
| YouTube | YouTube | 193 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YouTube.list) |
| YouTubeMusic | YouTube Music | 1 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YouTubeMusic.list) |
| YouZan | 有赞 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YouZan.list) |
| Youku | 优酷 | 62 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Youku.list) |
| YuKeTang | 雨课堂 | 2 | 2026-11-27T09:31:35+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YuKeTang.list) |
| YuanBei | 圆贝信息 | 5 | 2026-11-27T09:33:59+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YuanBei.list) |
| YuanFuDao | 猿辅导 | 92 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YuanFuDao.list) |
| YunFanJiaSu | 云帆加速 | 32 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YunFanJiaSu.list) |
| YundaExpress | 韵达快递 | 9 | 2026-11-27T09:25:18+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/YundaExpress.list) |
| ZB | 直播吧 | 4 | 2026-11-27T09:36:04+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZB.list) |
| ZDNS | 国家工程研究中心 | 12 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZDNS.list) |
| ZTE | 中兴通讯 | 7 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZTE.list) |
| ZTOExpress | 中通快递 | 13 | 2026-11-27T09:25:12+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZTOExpress.list) |
| Zaobao | 联合早报 | 3 | 2026-11-27T09:30:27+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zaobao.list) |
| Zee | Zee | 23 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zee.list) |
| ZeeTV | Zee TV | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZeeTV.list) |
| Zendesk | Zendesk | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zendesk.list) |
| Zeplin | Zeplin设计交付 | 2 | 2026-11-27T09:37:22+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zeplin.list) |
| ZhangYue | 掌阅 | 26 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhangYue.list) |
| ZhiYinManKe | 知音漫客 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhiYinManKe.list) |
| ZhiYunZhong | 智云众 | 8 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhiYunZhong.list) |
| Zhihu | 知乎 | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zhihu.list) |
| ZhongGuoShiHua | 中国石化 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhongGuoShiHua.list) |
| ZhongWeiShiJi | 中维世纪 | 17 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhongWeiShiJi.list) |
| ZhongYuanYiShang | 中元易尚 | 10 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhongYuanYiShang.list) |
| ZhuBaJie | 猪八戒 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhuBaJie.list) |
| ZhuanZhuan | 转转 | 4 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZhuanZhuan.list) |
| Ziroom | 自如 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Ziroom.list) |
| Zoho | Zoho | 13 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zoho.list) |
| Zoom | Zoom 视频会议 | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zoom.list) |
| Zotero | Zotero 文献管理 | 1 | 2026-11-27T09:32:49+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zotero.list) |
| Zscaler | Zscaler安全 | 17 | 2026-11-27T09:36:42+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zscaler.list) |
| ZuoYeBang | 作业帮 | 5 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ZuoYeBang.list) |
| Zynga | Zynga社交游戏 | 3 | 2026-11-27T09:26:37+08:00 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/Zynga.list) |
| eBay | eBay | 370 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/eBay.list) |
| edX | edX 在线课程 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/edX.list) |
| friDay | friDay影音 | 2 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/friDay.list) |
| iCloud | iCloud | 56 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/iCloud.list) |
| iCloudPrivateRelay | iCloud Private Relay | 9 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/iCloudPrivateRelay.list) |
| iFlytek | 科大讯飞 | 152 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/iFlytek.list) |
| iQIYI | 爱奇艺 | 81 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/iQIYI.list) |
| iQIYIIntl | 爱奇艺国际版 | 20 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/iQIYIIntl.list) |
| iTalkBB | iTalkBB | 3 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/iTalkBB.list) |
| iTunes | Apple iTunes | 101 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/iTunes.list) |
| ifanr | 爱范儿 | 36 | 2026-11-28 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/ifanr.list) |
| myTVSUPER | myTV SUPER | 6 |  | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/rules/QuantumultX/myTVSUPER.list) |

</details>
