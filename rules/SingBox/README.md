# SingBox 规则目录

> 上游：各原始规则源（v2fly / LM-Firefly / ACL4SSR / Sukka 等，见 [config/providers.json](../../config/providers.json)） · 本目录每天自动更新 · 本页由 [scripts/build.mjs](../../scripts/build.mjs) 生成，请勿手动编辑。

- 原始地址前缀：`https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/`
- 国内镜像（jsDelivr）：`https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@release/rules/SingBox/`
- 规则数：**1184** · 总行数：**743129**

## 常用规则（可直接复制）

> 下面的示例可直接粘贴到客户端配置里；策略名（`REJECT`/`Reject`、`DIRECT`/`Direct`、`PROXY`/`Proxy`）按客户端写法替换成你自己的策略组。

```json
{
  "rule_set": [
  {
    "type": "remote",
    "tag": "advertising",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Advertising.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "advertisinglite",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AdvertisingLite.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "privacy",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Privacy.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "direct",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Direct.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "china",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/China.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "global",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Global.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "lan",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lan.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "youtube",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YouTube.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "netflix",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Netflix.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "telegram",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Telegram.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "openai",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenAI.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "spotify",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Spotify.json",
    "download_detour": "direct"
  },
  {
    "type": "remote",
    "tag": "steam",
    "format": "source",
    "url": "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Steam.json",
    "download_detour": "direct"
  }
  ]
}
```

## 全部规则（1184）

<details>
<summary>展开全部 1184 条</summary>

| 说明 | 原始链接 |
| --- | --- |
| 115网盘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/115.json) |
| 铁路12306 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/12306.json) |
| 17173 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/17173.json) |
| 178游戏网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/178.json) |
| 一起作业 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/17zuoye.json) |
| 1Password密码管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/1Password.json) |
| 2K Games游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/2KGames.json) |
| 奇虎360 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/360.json) |
| 360云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/360Cloud.json) |
| 36氪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/36kr.json) |
| 4399小游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/4399.json) |
| 前程无忧 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/51Job.json) |
| 56网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/56.json) |
| 58同城 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/58TongCheng.json) |
| 六间房 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/6JianFang.json) |
| 800best电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/800Best.json) |
| 8btc | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/8btc.json) |
| 9News | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/9News.json) |
| 9to5Mac | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/9to5.json) |
| AAMGame游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AAMGame.json) |
| 农业银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ABC.json) |
| 动漫游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ACG.json) |
| 法新社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AFP.json) |
| AMD | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AMD.json) |
| Google AMP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AMP.json) |
| AOL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AOL.json) |
| 美联社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AP.json) |
| 华硕 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ASUS.json) |
| AT&T | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ATT.json) |
| AT&T WatchTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ATTWatchTV.json) |
| Amazon Web Services | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AWS.json) |
| AbemaTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AbemaTV.json) |
| AcFun弹幕视频网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AcFun.json) |
| AccuWeather天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AccuWeather.json) |
| 宏碁 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Acer.json) |
| Actalis证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Actalis.json) |
| AdGuard 广告拦截与隐私保护 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AdGuard.json) |
| AdGuard DNS Filter | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AdGuardSDNSFilter.json) |
| AdGuardS DNS Filter Direct | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AdGuardSDNSFilterDirect.json) |
| 阿迪达斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Adidas.json) |
| Adobe | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Adobe.json) |
| Adobe激活验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AdobeActivation.json) |
| 去广告 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Advertising.json) |
| 去广告精简版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AdvertisingLite.json) |
| 小米电视广告 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AdvertisingMiTV.json) |
| Aerogard驱蚊 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Aerogard.json) |
| 声网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Agora.json) |
| 爱企查 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AiQiCha.json) |
| AiXcoder AI 编程助手 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AiXcoder.json) |
| 中国国际航空 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AirChina.json) |
| Air Wick空气清新剂 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AirWick.json) |
| Airbnb | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Airbnb.json) |
| Akamai | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Akamai.json) |
| Akamai云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AkamaiCloud.json) |
| Akiko服装 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Akiko.json) |
| 半岛电视台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AlJazeera.json) |
| 阿里游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AliGames.json) |
| 支付宝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AliPay.json) |
| 阿里巴巴 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Alibaba.json) |
| 阿里云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Aliyun.json) |
| 阿里云盘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AliyunDrive.json) |
| All 4 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/All4.json) |
| Alphabet 集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Alphabet.json) |
| Amazon | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Amazon.json) |
| Amazon云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AmazonCloud.json) |
| Amazon Prime Video | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AmazonPrimeVideo.json) |
| 安天科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AnTianKeJi.json) |
| Anaconda Python 数据科学平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Anaconda.json) |
| AnandTech科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AnandTech.json) |
| Android | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Android.json) |
| Android 应用下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AndroidDownload.json) |
| Anexia云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Anexia.json) |
| 动漫媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Anime.json) |
| 安居客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Anjuke.json) |
| Anker | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Anker.json) |
| Anna's Archive电子书检索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AnnasArchive.json) |
| Anthropic | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Anthropic.json) |
| 杀毒与安全软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Antivirus.json) |
| Apifox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ApiFox.json) |
| ApiPost | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ApiPost.json) |
| APKPure | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Apkpure.json) |
| App Store | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppStore.json) |
| Apple | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Apple.json) |
| Apple APNs | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleAPNs.json) |
| Apple CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleCDN.json) |
| Apple开发者 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleDev.json) |
| Apple 直连 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleDirect.json) |
| Apple固件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleFirmware.json) |
| Apple硬件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleHardware.json) |
| Apple 智能服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleIntelligence.json) |
| Apple媒体服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleMedia.json) |
| Apple Music | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleMusic.json) |
| Apple News | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleNews.json) |
| Apple证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ApplePKI.json) |
| Apple 播客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ApplePodcasts.json) |
| Apple代理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleProxy.json) |
| Apple TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleTV.json) |
| Apple 更新服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AppleUpdate.json) |
| Arch Linux | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ArchLinux.json) |
| AO3同人作品存档 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ArchiveOfOurOwn.json) |
| Archive.today网页快照 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ArchiveToday.json) |
| 文鼎科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Arphic.json) |
| ArtStation | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ArtStation.json) |
| 朝日新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Asahi.json) |
| 亚洲媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AsianMedia.json) |
| Asobo游戏工作室 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Asobo.json) |
| 刺客教条 奥德赛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AssassinsCreed-Odyssey.json) |
| 刺客教条 起源 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/AssassinsCreed-Origins.json) |
| Atlassian | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Atlassian.json) |
| Autodesk 欧特克 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Autodesk.json) |
| Aviasales机票 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Aviasales.json) |
| Microsoft Azure | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Azure.json) |
| BBC | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BBC.json) |
| 北京青年报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BJYouth.json) |
| 宝马 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BMW.json) |
| 中国银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BOC.json) |
| 交通银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BOCOM.json) |
| 巴哈姆特 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bahamut.json) |
| 百分点 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BaiFenDian.json) |
| 白山耘科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BaiShanYunKeJi.json) |
| 百度 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Baidu.json) |
| 百度云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BaiduCloud.json) |
| Bandcamp音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bandcamp.json) |
| Bangumi番组 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bangumi.json) |
| 暴风影音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BaoFengYingYin.json) |
| 巴伦周刊 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Barrons.json) |
| 良品铺子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BeStore.json) |
| Beats | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Beats.json) |
| Beget托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Beget.json) |
| 北森 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Beisen.json) |
| 百视通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BestTV.json) |
| 百思买 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bestbuy.json) |
| Bethesda游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bethesda.json) |
| BetterExplained数学编程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BetterExplained.json) |
| 边锋网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BianFeng.json) |
| 哔哩哔哩 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BiliBili.json) |
| B站游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BiliBiliGame.json) |
| 币安交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Binance.json) |
| 必应 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bing.json) |
| 易车 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BitAuto.json) |
| Bisq交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BitSquare.json) |
| Bitwarden 密码管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bitwarden.json) |
| Blender三维 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Blender.json) |
| 暴雪娱乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Blizzard.json) |
| Blogger / Blogspot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Blogspot.json) |
| 彭博 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bloomberg.json) |
| 蔚蓝档案 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BlueArchive.json) |
| Blued | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Blued.json) |
| 深蓝互动游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BluepochGames.json) |
| Blurams 智能安防 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Blurams.json) |
| 博讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BoXun.json) |
| Bohemia游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bohemia.json) |
| Booking预订 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Booking.json) |
| 博客来 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Books.json) |
| BootCDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bootcss.json) |
| Brave 浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Brave.json) |
| 普利司通轮胎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bridgestone.json) |
| BrightCove | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BrightCove.json) |
| Brilliant 在线学习 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Brilliant.json) |
| 不背单词 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BuBeiDanCi.json) |
| Bushiroad娱乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bushiroad.json) |
| Buy Me a Coffee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/BuyMeACoffee.json) |
| Buypass | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Buypass.json) |
| Bybit交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Bybit.json) |
| 字节跳动 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ByteDance.json) |
| 字节跳动国际 AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ByteDanceAI.json) |
| CA证书机构 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CAS.json) |
| CBS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CBS.json) |
| 建设银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CCB.json) |
| 央视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CCTV.json) |
| CDEK快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CDEK.json) |
| CDN77 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CDN77.json) |
| 光大银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CEB.json) |
| 广发银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CGB.json) |
| 中华电信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CHT.json) |
| CIBN互联网电视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CIBN.json) |
| 中信银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CITIC.json) |
| 创客匠人 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CKJR.json) |
| 招商银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CMB.json) |
| CNB代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CNB.json) |
| CNET科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CNET.json) |
| 中国知网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CNKI.json) |
| CNN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CNN.json) |
| 中国互联网络信息中心 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CNNIC.json) |
| CSDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CSDN.json) |
| C-SPAN国会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CSPAN.json) |
| 天翼云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CTYun.json) |
| 香港中文大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CUHK.json) |
| CW Seed | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CWSeed.json) |
| Cable TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CableTV.json) |
| 菜鸟裹裹 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CaiNiao.json) |
| 财新传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CaiXinChuanMei.json) |
| Calgon Carbon | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CalgonCarbon.json) |
| Camera360 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Camera360.json) |
| 佳能 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Canon.json) |
| Canva 在线设计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Canva.json) |
| 资本在线 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CapitalOnline.json) |
| Casimages图片托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CasImages.json) |
| Certinomis证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Certinomis.json) |
| Certum证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Certum.json) |
| 畅游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChangYou.json) |
| Chegg学习平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Chegg.json) |
| 城通网盘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChengTongWangPan.json) |
| 中国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/China.json) |
| 中国ASN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaASN.json) |
| 中国广电 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaBroadnet.json) |
| 中国游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaGame.json) |
| IPTV中国大陆地区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaIPTV.json) |
| 中国IP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaIPs.json) |
| 中国媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaMedia.json) |
| 中国移动 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaMobile.json) |
| 中国新闻网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaNews.json) |
| 中国邮政 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaPost.json) |
| 中国搜索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaSo.json) |
| 中国电信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaTelecom.json) |
| 中国联通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChinaUnicom.json) |
| 站长之家 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Chinaz.json) |
| 中国科学院文献情报中心 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChineseAcademyOfSciences.json) |
| 创客贴 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChuangKeTie.json) |
| 纯游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ChunYou.json) |
| 思科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Cisco.json) |
| 香港城市大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CityUHK.json) |
| 科睿唯安 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Clarivate.json) |
| Clearasil护肤 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Clearasil.json) |
| CloudCone VPS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CloudCone.json) |
| 格式转换 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CloudConvert.json) |
| ClouDNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CloudNS.json) |
| Cloudflare | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Cloudflare.json) |
| Cloudflare IPFS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CloudflareIPFS.json) |
| Cloudinary图片管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Cloudinary.json) |
| Clubhouse | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Clubhouse.json) |
| Clubhouse IP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ClubhouseIP.json) |
| 博客园 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CnBlogs.json) |
| Code.org编程教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Code.json) |
| Codeberg 代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Codeberg.json) |
| Codecademy编程学习 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Codecademy.json) |
| Codeforces 编程竞赛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Codeforces.json) |
| Coding.net代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Coding.json) |
| Coinone交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Coinone.json) |
| Collabora办公 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Collabora.json) |
| 彩云天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ColorfulClouds.json) |
| 通信服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Communication.json) |
| Comodo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Comodo.json) |
| Comss资讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ComssOne.json) |
| 网络连通检测 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ConnectivityCheck.json) |
| 容器与云原生 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Container.json) |
| Contentful CMS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Contentful.json) |
| 酷安 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CoolAPK.json) |
| Microsoft Copilot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Copilot.json) |
| 拷贝漫画 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CopyManga.json) |
| Corel软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Corel.json) |
| 好市多/开市客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Costco.json) |
| Coupang电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Coupang.json) |
| Coursera 在线课程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Coursera.json) |
| CowLevel游戏社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CowLevel.json) |
| 奶牛快传 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CowTransfer.json) |
| 加密货币 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Cryptocurrency.json) |
| CurseForge游戏模组 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CurseForge.json) |
| Cursor AI 编程工具 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Cursor.json) |
| CyberTrust证书认证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/CyberTrust.json) |
| Cygames游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Cygames.json) |
| DAZN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DAZN.json) |
| 动态域名解析 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DDNS.json) |
| 大疆 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DJI.json) |
| DMIT云服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DMIT.json) |
| DMM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DMM.json) |
| DNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DNS.json) |
| DNSPod | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DNSPod.json) |
| 红马传媒(大麦网) | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DaMai.json) |
| 每日邮报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dailymail.json) |
| Dailymotion | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dailymotion.json) |
| 蛋蛋赞 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DanDanZan.json) |
| 弹弹Play | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dandanplay.json) |
| 当当 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DangDang.json) |
| Dart编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dart.json) |
| Debian | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Debian.json) |
| 得到 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dedao.json) |
| DeepSeek AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DeepSeek.json) |
| 深度科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Deepin.json) |
| Deezer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Deezer.json) |
| 戴尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dell.json) |
| 德邦快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Deppon.json) |
| Deribit期权 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Deribit.json) |
| 滴露 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dettol.json) |
| 开发者 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Developer.json) |
| DeviantArt | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DeviantArt.json) |
| 得物 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dewu.json) |
| 滴滴出行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DiDi.json) |
| 帝联网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DiLianWangLuo.json) |
| 第四范式 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DiSiFanShi.json) |
| 点测网科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DianCeWangKe.json) |
| DigiCert | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DigiCert.json) |
| DigitalOcean | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DigitalOcean.json) |
| 丁丁地图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DingDaTech.json) |
| 叮咚买菜 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DingDong.json) |
| 钉钉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DingTalk.json) |
| 丁香园 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DingXiangYuan.json) |
| 直连 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Direct.json) |
| Discord | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Discord.json) |
| Discourse论坛平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Discourse.json) |
| Discovery+ | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DiscoveryPlus.json) |
| Discuz论坛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Discuz.json) |
| Disney | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Disney.json) |
| Disqus | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Disqus.json) |
| 加密 DNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DoH.json) |
| Docker | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Docker.json) |
| 多盟 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Domob.json) |
| 懂车帝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DongCheDi.json) |
| Dood | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dood.json) |
| 豆瓣 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DouBan.json) |
| 抖音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DouYin.json) |
| 斗鱼 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Douyu.json) |
| 道琼斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DowJones.json) |
| 下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Download.json) |
| Dribbble设计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dribbble.json) |
| Dropbox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dropbox.json) |
| DtDNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DtDNS.json) |
| 百度网盘国际版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dubox.json) |
| DuckDuckGo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Duckduckgo.json) |
| 堆糖图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DuiTang.json) |
| 多玩 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DuoWan.json) |
| 多邻国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Duolingo.json) |
| 杜蕾斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Durex.json) |
| 虎牙斗鱼CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DuyaoSS.json) |
| Dwion CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dwion.json) |
| DynDNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/DynDNS.json) |
| Dynu | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Dynu.json) |
| EA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/EA.json) |
| 电子商务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ECommerce.json) |
| ESET杀毒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ESET.json) |
| 东方财富 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/EastMoney.json) |
| Ebuyer电子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ebuyer.json) |
| 经济学人 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Economist.json) |
| 香港教育大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/EduHK.json) |
| Egghead编程教程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Egghead.json) |
| Electron跨平台框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Electron.json) |
| 饿了么 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Eleme.json) |
| Elsevier学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Elsevier.json) |
| Embark游戏工作室 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Embark.json) |
| EMBL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Embl.json) |
| Emby | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Emby.json) |
| Emojipedia | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Emojipedia.json) |
| Encore TVB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/EncoreTVB.json) |
| Eneba游戏交易 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Eneba.json) |
| 美赞臣 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Enfa.json) |
| Entrust证书认证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Entrust.json) |
| Envato创意 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Envato.json) |
| Epic Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Epic.json) |
| Epic隐私浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/EpicBrowser.json) |
| 逃离塔科夫 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/EscapeFromTarkov.json) |
| ESPN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Espn.json) |
| 光大集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Everbright.json) |
| 印象笔记 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Evernote.json) |
| FACEIT电竞平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FACEIT.json) |
| 菜鸟丰巢 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FCBox.json) |
| FIBank银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FIBank.json) |
| FOX NOW | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FOXNOW.json) |
| 金融时报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FT.json) |
| 泛宅 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FZDM.json) |
| Facebook | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Facebook.json) |
| 全家便利店 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FamilyMart.json) |
| 饭否科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FanFou.json) |
| Fandom百科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Fandom.json) |
| 方正电子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FangZhengDianZi.json) |
| Farfetch奢侈品 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Farfetch.json) |
| Faronics | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Faronics.json) |
| FastStone看图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FastStone.json) |
| Fastlane自动化发布 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Fastlane.json) |
| Fastly CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Fastly.json) |
| Fedora Linux | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Fedora.json) |
| Feedly阅读器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Feedly.json) |
| 飞猪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FeiZhu.json) |
| 飞书 字节跳动企业协作办公平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Feishu.json) |
| 凤侠网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FengXiaWangLuo.json) |
| 风行视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FengXing.json) |
| Figma 设计协作 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Figma.json) |
| 飞傲 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Fiio.json) |
| Finish亮碟 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Finish.json) |
| Flickr相册 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Flickr.json) |
| Flipboard | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FlipBoard.json) |
| FlowUs协作 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FlowUs.json) |
| Flowwow鲜花 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Flowwow.json) |
| Flutter跨平台框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Flutter.json) |
| FontAwesome图标 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FontAwesome.json) |
| FontExplorer字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FontExplorer.json) |
| FontShop字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FontShop.json) |
| Fonts.com字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Fonts.json) |
| FontsInUse | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FontsInUse.json) |
| 福布斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Forbes.json) |
| Forza赛车游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Forza.json) |
| Fox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Fox.json) |
| Framer设计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Framer.json) |
| FreeCodeCamp编程学习 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FreeCodeCamp.json) |
| Freenode IRC网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Freenode.json) |
| FuboTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FuboTV.json) |
| FunPay游戏交易 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/FunPay.json) |
| 风行网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Funshion.json) |
| GGsel游戏账号 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GGSel.json) |
| GMO互联网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GMOInternet.json) |
| Gaijin游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gaijin.json) |
| 游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Game.json) |
| 游戏下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GameDownload.json) |
| 游民星空 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GamerSky.json) |
| Gamesplanet游戏销售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gamesplanet.json) |
| Gandi域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gandi.json) |
| Gannett传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gannett.json) |
| 高德 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GaoDe.json) |
| Garena | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Garena.json) |
| Gate.io交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GateIO.json) |
| 极验验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GeeTest.json) |
| 吉利 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Geely.json) |
| Gemini | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gemini.json) |
| Getty Images | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gettyimages.json) |
| 个推 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Getui.json) |
| 技嘉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gigabyte.json) |
| Gismeteo天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gismeteo.json) |
| GitBook | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GitBook.json) |
| GitHub | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GitHub.json) |
| GitLab | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GitLab.json) |
| Gitee 码云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gitee.json) |
| 全球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Global.json) |
| 全球AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalAI.json) |
| 全球CDN服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalCDN.json) |
| 全球云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalCloud.json) |
| 全球游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalGame.json) |
| IPTV全球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalIPTV.json) |
| 全球媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalMedia.json) |
| 全球网盘服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalNetDisk.json) |
| 全球学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalScholar.json) |
| Globalsign | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GlobalSign.json) |
| Globo传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Globo.json) |
| Glyphs字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Glyphs.json) |
| GoDaddy域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GoDaddy.json) |
| GOG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gog.json) |
| Go编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Golang.json) |
| Goodreads | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Goodreads.json) |
| Google | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Google.json) |
| Google DeepMind | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GoogleDeepMind.json) |
| Google Earth | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GoogleEarth.json) |
| 谷歌推送 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GoogleFCM.json) |
| Google Play 商店 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GooglePlay.json) |
| Google 域名注册服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GoogleRegistry.json) |
| Google Voice | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GoogleVoice.json) |
| GovernmentCN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GovCN.json) |
| Gracg插画 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gracg.json) |
| GrapheneOS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GrapheneOS.json) |
| Grok AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Grok.json) |
| Groq AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Groq.json) |
| 古驰 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Gucci.json) |
| 硅谷动力 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/GuiGuDongLi.json) |
| 果壳 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Guokr.json) |
| HBO | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HBO.json) |
| HBO(美国) | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HBOUSA.json) |
| hCaptcha验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HCaptcha.json) |
| 香港宽频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HKBN.json) |
| 香港浸会大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HKBU.json) |
| 香港经济日报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HKETGroup.json) |
| 香港开电视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HKOpenTV.json) |
| 香港大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HKU.json) |
| 香港科技大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HKUST.json) |
| 香港教育城 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HKedcity.json) |
| H&M | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HM.json) |
| 惠普 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HP.json) |
| 汇丰银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HSBC.json) |
| HWTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HWTV.json) |
| 海尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Haier.json) |
| 海南航空 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HainanAirlines.json) |
| Hami Video | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HamiVideo.json) |
| 汉仪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HanYi.json) |
| HashiCorp | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HashiCorp.json) |
| Haskell编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Haskell.json) |
| 盒马 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HeMa.json) |
| 英雄互娱 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HeroGame.json) |
| Heroku | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Heroku.json) |
| Hetzner云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Hetzner.json) |
| HiNet | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HiNet.json) |
| 海贝音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HibyMusic.json) |
| 反劫持 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Hijacking.json) |
| 海康威视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Hikvision.json) |
| 米哈游HoYoverse | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HoYoverse.json) |
| Home Depot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HomeDepot.json) |
| Homebrew包管理器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Homebrew.json) |
| 香港邮政证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HongKongPost.json) |
| 乐播投屏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Hpplay.json) |
| 沪江教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HuJiang.json) |
| 湖畔直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HuPun.json) |
| 虎牙 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HuYa.json) |
| 华数TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HuaShuTV.json) |
| 华为 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Huawei.json) |
| 华为云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HuaweiCloud.json) |
| 赫芬顿邮报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Huffpost.json) |
| Hugging Face | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HuggingFace.json) |
| Hulu | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Hulu.json) |
| Hulu(日本) | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HuluJP.json) |
| Humble Bundle | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HumbleBundle.json) |
| 湖南TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HunanTV.json) |
| 虎扑 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Hupu.json) |
| Hurricane Electric | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/HurricaneElectric.json) |
| 盈透证券 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IBKR.json) |
| IBM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IBM.json) |
| 中国工商银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ICBC.json) |
| 香港有线电视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ICable.json) |
| IDG集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IDG.json) |
| IEEE | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IEEE.json) |
| iFAST金融 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IFast.json) |
| 洪恩教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IHuman.json) |
| IINA播放器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IINA.json) |
| 宜家 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IKEA.json) |
| IMDb | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IMDB.json) |
| IPFS 分布式存储 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IPFS.json) |
| 数美安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IShuMei.json) |
| ITV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ITV.json) |
| TrueNAS存储 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IXsystems.json) |
| Identrust | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Identrust.json) |
| ImageBam图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ImageBam.json) |
| ImageCurl图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ImageCurl.json) |
| ImageShack图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ImageShack.json) |
| ImageTwist图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ImageTwist.json) |
| ImgBB图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ImgBB.json) |
| Imgix图片CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Imgix.json) |
| Imgur | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Imgur.json) |
| 帝国理工 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ImperialCollege.json) |
| InShot编辑 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/InShot.json) |
| Inoreader阅读器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/InoReader.json) |
| Insider商业 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Insider.json) |
| Instagram | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Instagram.json) |
| 合合信息 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/IntSig.json) |
| 英特尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Intel.json) |
| Intercom | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Intercom.json) |
| Intuit财务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Intuit.json) |
| itch.io独立游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ItchIo.json) |
| 嘉立创 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JLC.json) |
| JOOX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JOOX.json) |
| 极兔速递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JTExpress.json) |
| Japonx | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Japonx.json) |
| JetBrains AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JetBrainsAI.json) |
| JetBrains | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Jetbrains.json) |
| JFrog | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Jfrog.json) |
| 基本操作 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JiBenCaoZuo.json) |
| 极光推送 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JiGuang.json) |
| 坚果云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JianGuoYun.json) |
| 简书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JianShu.json) |
| 界面新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JieMian.json) |
| 晋江文学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JinJiangWenXue.json) |
| 京东 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JingDong.json) |
| 京东云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JingDongCloud.json) |
| 积蓄工房 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JiyuKobo.json) |
| Johren游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Johren.json) |
| jQuery | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Jquery.json) |
| jsDelivr | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Jsdelivr.json) |
| 聚水潭ERP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JuShuiTan.json) |
| 掘金 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/JueJin.json) |
| JW Player | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Jwplayer.json) |
| KKBOX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KKBOX.json) |
| KKTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KKTV.json) |
| Kaggle 数据科学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Kaggle.json) |
| KakaoTalk | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KakaoTalk.json) |
| Kan TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Kantv.json) |
| 科创 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KeChuang.json) |
| Keep | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Keep.json) |
| Keybase加密 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Keybase.json) |
| 可汗学院 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KhanAcademy.json) |
| Kick直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Kick.json) |
| Amazon Kindle | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Kindle.json) |
| 金史密斯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KingSmith.json) |
| 金山软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Kingsoft.json) |
| 金山云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KingsoftCloud.json) |
| Konami科乐美 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Konami.json) |
| 新东方在线 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KooLearn.json) |
| 口袋时尚 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KouDaiShiShang.json) |
| Kraken交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Kraken.json) |
| 酷6 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ku6.json) |
| KuCoin交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KuCoin.json) |
| 库客音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KuKeMusic.json) |
| 快递100 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KuaiDi100.json) |
| 快手 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KuaiShou.json) |
| 旷视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KuangShi.json) |
| Kubernetes | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Kubernetes.json) |
| 酷狗/酷我 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KugouKuwo.json) |
| 库洛游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KuroGames.json) |
| 共同通讯社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/KyodoNews.json) |
| LG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LG.json) |
| 本地局域网地址 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lan.json) |
| 蓝奏云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LanZou.json) |
| Laracasts教程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Laracasts.json) |
| Last.fm | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LastFM.json) |
| LastPass | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LastPass.json) |
| Launchpad代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Launchpad.json) |
| 乐居 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LeJu.json) |
| 乐视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LeTV.json) |
| 联想 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lenovo.json) |
| Let's Encrypt SSL证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LetsEncrypt.json) |
| LiTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LiTV.json) |
| 荔枝FM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LiZhi.json) |
| 链家 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lianjia.json) |
| Library Genesis | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LibGen.json) |
| Liberapay赞助 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Liberapay.json) |
| 猎聘 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LiePin.json) |
| Lighter DeFi | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lighter.json) |
| Likee短视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Likee.json) |
| Limelight | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Limelight.json) |
| 乐言科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LinakeSi.json) |
| Line | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Line.json) |
| Line TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LineTV.json) |
| Linguee翻译 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Linguee.json) |
| 领英 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LinkedIn.json) |
| Linotype字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Linotype.json) |
| Linux操作系统 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Linux.json) |
| Linux技术社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LinuxDo.json) |
| LivePerson | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LivePerson.json) |
| LocalBitcoins | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LocalBitcoins.json) |
| 罗技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Logitech.json) |
| London Real | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LondonReal.json) |
| 长桥证券 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LongBridge.json) |
| 路易威登 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LouisVuitton.json) |
| Lowiro Arcaea | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lowiro.json) |
| 鲁大师 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LuDaShi.json) |
| 瑞幸咖啡 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LuckinCoffee.json) |
| Lumion渲染 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lumion.json) |
| 绿米联创 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/LvMiLianChuang.json) |
| 来苏尔 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Lysol.json) |
| MDN Web文档 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MDN.json) |
| MEGA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MEGA.json) |
| 麻省理工 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MIT.json) |
| MOMO購物網 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MOMOShop.json) |
| MOOV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MOOV.json) |
| 无印良品 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MUJI.json) |
| M.Video电子 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MVideo.json) |
| MXRoute邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MXRoute.json) |
| MZed影视教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MZed.json) |
| 马蜂窝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MaFengWo.json) |
| Madshi渲染 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Madshi.json) |
| Magnit零售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Magnit.json) |
| mail.com邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MailCom.json) |
| Mail.ru | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mailru.json) |
| 每日新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mainichi.json) |
| Manorama | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Manorama.json) |
| 猫云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MaoCloud.json) |
| Mapbox地图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mapbox.json) |
| 思杰马克丁软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Marketing.json) |
| 漫威 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Marvel.json) |
| MasterClass | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MasterClass.json) |
| 万事达卡 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mastercard.json) |
| Matrix 即时通信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Matrix.json) |
| 麦当劳 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/McDonalds.json) |
| MeWatch | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MeWatch.json) |
| 美赞臣营养 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MeadJohnson.json) |
| Medium写作平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Medium.json) |
| 美图 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MeiTu.json) |
| 美团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MeiTuan.json) |
| 魅族 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MeiZu.json) |
| MetaBrainz数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MetaBrainz.json) |
| Metacritic | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Metacritic.json) |
| 米物 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MiWu.json) |
| Microsoft | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Microsoft.json) |
| Microsoft 开发服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MicrosoftDev.json) |
| Microsoft Edge | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MicrosoftEdge.json) |
| 微软证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MicrosoftPKI.json) |
| Microsoft 代理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MicrosoftProxy.json) |
| 美的 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Midea.json) |
| 咪咕 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Migu.json) |
| MikroTik路由 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MikroTik.json) |
| 明略昭辉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MingLueZhaoHui.json) |
| MINI汽车 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mini.json) |
| 名创优品 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Miniso.json) |
| Misskey社交 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Misskey.json) |
| Mocha.js测试框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mocha.json) |
| Modrinth模组 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Modrinth.json) |
| 蘑菇街 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mogujie.json) |
| Mojang游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mojang.json) |
| 墨迹天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Moji.json) |
| MongoDB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MongoDB.json) |
| Monotype字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Monotype.json) |
| Moonvy视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Moonvy.json) |
| 森泽字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Morisawa.json) |
| Mortein杀虫 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mortein.json) |
| 摩托罗拉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Motorola.json) |
| MoveFree维骨力 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MoveFree.json) |
| Mozilla | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mozilla.json) |
| Mucinex感冒药 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Mucinex.json) |
| Musixmatch歌词 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Musixmatch.json) |
| My5 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/My5.json) |
| MyFonts字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MyFonts.json) |
| MyRadio电台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/MyRadio.json) |
| N26银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/N26.json) |
| NBC | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NBC.json) |
| NBC环球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NBCUniversal.json) |
| NGA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NGA.json) |
| 新流云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NGAA.json) |
| 日本放送协会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NHK.json) |
| RU域名注册 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NICru.json) |
| NPM 包管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NPM.json) |
| NTP服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NTPService.json) |
| 纽约邮报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NYPost.json) |
| 纽约时报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NYTimes.json) |
| 云鲸扫地机 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Narwal.json) |
| Naver | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Naver.json) |
| Naver TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NaverTV.json) |
| Neowin科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Neowin.json) |
| NetCup托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NetCup.json) |
| 网易 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NetEase.json) |
| 网易云音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NetEaseMusic.json) |
| 网易云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NeteaseCloud.json) |
| Netflix | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Netflix.json) |
| Netlify网站托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Netlify.json) |
| 新蛋 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Newegg.json) |
| 新闻集团 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NewsCorp.json) |
| Nexo借贷 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nexo.json) |
| Nexon网游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nexon.json) |
| Nginx | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nginx.json) |
| Niconico | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Niconico.json) |
| 耐克 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nike.json) |
| 日经 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nikkei.json) |
| 任天堂 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nintendo.json) |
| No-IP 动态 DNS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NoIP.json) |
| NodeSeek VPS社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NodeSeek.json) |
| Nordstrom | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nordstrom.json) |
| Notion | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Notion.json) |
| 网络小说 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Novel.json) |
| 牛客网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NowCoder.json) |
| Now TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/NowTV.json) |
| Nurofen布洛芬 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nurofen.json) |
| 英伟达 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Nvidia.json) |
| OKA Apps | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OKAApps.json) |
| OKX交易所 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OKX.json) |
| OnePiece | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OP.json) |
| OPPO | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OPPO.json) |
| 开源中国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OSChina.json) |
| OTP银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OTPBank.json) |
| 牛津大学出版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OUP.json) |
| Oculus VR | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Oculus.json) |
| 即刻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OkJike.json) |
| OneDrive | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OneDrive.json) |
| OneKey钱包 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OneKey.json) |
| 一加 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OnePlus.json) |
| OpenAI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenAI.json) |
| Open Collective | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenCollective.json) |
| OpenJS基金会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenJSFoundation.json) |
| 开源分析 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenSourceInsights.json) |
| OpenSpeedTest | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenSpeedTest.json) |
| OpenStreetMap | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenStreetMap.json) |
| OpenWeather | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenWeather.json) |
| OpenWrt | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OpenWrt.json) |
| Opera浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Opera.json) |
| O'Reilly | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Oreilly.json) |
| Organic Maps | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OrganicMaps.json) |
| Origin | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Origin.json) |
| osu!音游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Osu.json) |
| 欧朋浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/OuPeng.json) |
| Ozon电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ozon.json) |
| PBS | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PBS.json) |
| 电讯盈科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PCCW.json) |
| PChome Online 網路家庭 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PChomeTW.json) |
| PPTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PPTV.json) |
| 中国邮政储蓄银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PSBC.json) |
| PStorage云存储 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PStorage.json) |
| PUBG绝地求生 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PUBG.json) |
| PageCDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PageCDN.json) |
| Pandora | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pandora.json) |
| Pandora TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PandoraTV.json) |
| 密码管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PasswordManager.json) |
| Pastebin文本分享 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pastebin.json) |
| Patreon创作者赞助 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Patreon.json) |
| Pawchive图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pawchive.json) |
| PayPal | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PayPal.json) |
| 培生教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pearson.json) |
| peppy音游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Peppy.json) |
| Perl编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Perl.json) |
| Perplexity AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Perplexity.json) |
| 蒲公英内测 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pgyer.json) |
| 凤凰网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Phoenix.json) |
| PicSee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Picsee.json) |
| PikPak | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PikPak.json) |
| 拼多多 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pinduoduo.json) |
| 平安 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PingAn.json) |
| Pinterest | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pinterest.json) |
| PixHost图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PixHost.json) |
| Pixiv | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pixiv.json) |
| 痞客邦 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pixnet.json) |
| PlayCover游戏运行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PlayCover.json) |
| PlayStation | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PlayStation.json) |
| Plex媒体服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Plex.json) |
| Pluto TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PlutoTV.json) |
| Pocket Casts | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PocketCasts.json) |
| Poe AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Poe.json) |
| PoloCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PoloCloud.json) |
| 香港理工 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PolyU.json) |
| Google Polymer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Polymer.json) |
| Polyv视频云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Polyv.json) |
| PostImages图片 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PostImages.json) |
| Potato Chat | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PotatoChat.json) |
| Prime Video | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PrimeVideo.json) |
| 隐私保护 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Privacy.json) |
| PT下载 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/PrivateTracker.json) |
| ProQuest学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ProQuest.json) |
| Progress软件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Progress.json) |
| 世界计划音游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ProjectSekai.json) |
| ProtonMail | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Protonmail.json) |
| Pugpig出版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Pugpig.json) |
| 公主连结 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Purikonejp.json) |
| Python | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Python.json) |
| 企查查 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QCC.json) |
| 威联通QNAP | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QNAP.json) |
| 和风天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QWeather.json) |
| 奇安信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QiAnXin.json) |
| 七猫小说 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QiMao.json) |
| 七牛云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QiNiuYun.json) |
| 企查宝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QiXin.json) |
| 青云QingCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QingCloud.json) |
| 蜻蜓 FM | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QingTingFM.json) |
| Qobuz | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Qobuz.json) |
| Qt跨平台框架 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Qt.json) |
| 高通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Qualcomm.json) |
| Quantil CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Quantil.json) |
| QuickConnect | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/QuickConnect.json) |
| Quora | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Quora.json) |
| Qwant搜索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Qwant.json) |
| 利洁时 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RB.json) |
| REA房产 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/REAGroup.json) |
| REG.RU域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/REGru.json) |
| RSSHub聚合工具 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RSSHub.json) |
| 香港电台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RTHK.json) |
| Radiko日本电台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Radiko.json) |
| Raiffeisen银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RaiffeisenBank.json) |
| 乐天 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Rakuten.json) |
| RARBG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Rarbg.json) |
| 雷蛇 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Razer.json) |
| Read the Docs 文档服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ReadTheDocs.json) |
| RealType字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RealType.json) |
| Reddit | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Reddit.json) |
| Redis | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Redis.json) |
| RedotPay支付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RedotPay.json) |
| 远程控制 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RemoteControl.json) |
| 远程桌面 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RemoteDesktop.json) |
| 人人网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Renren.json) |
| 路透社 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Reuters.json) |
| Riot Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Riot.json) |
| Roblox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Roblox.json) |
| Rockstar Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Rockstar.json) |
| Roku流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Roku.json) |
| 软媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RuanMei.json) |
| Ruby编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ruby.json) |
| Ruby China社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/RubyChina.json) |
| Rumble视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Rumble.json) |
| Rust 语言生态 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Rust.json) |
| 露天拍卖 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ruten.json) |
| SB DNS服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SB.json) |
| Web of Science | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SCI.json) |
| 南华早报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SCMP.json) |
| 顺丰速运 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SFExpress.json) |
| 教师平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SMTiaoJiaoShi.json) |
| 什么值得买 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SMZDM.json) |
| SNK游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SNK.json) |
| SNode智能家居 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SNodeHome.json) |
| SSL.com证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SSLCom.json) |
| 申通快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/STOExpress.json) |
| STUN / WebRTC 服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/STUN.json) |
| SVP视频增强 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SVP.json) |
| SafePal钱包 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SafePal.json) |
| Salesforce | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Salesforce.json) |
| 三星 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Samsung.json) |
| 产经新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sankei.json) |
| Scala编程语言 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Scala.json) |
| Scaleflex | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Scaleflex.json) |
| 学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Scholar.json) |
| 同学派 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Schoopia.json) |
| 嘉信理财 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Schwab.json) |
| Sci-Hub学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SciHub.json) |
| ScienceDirect 科学文献 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ScienceDirect.json) |
| 西山居 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Seasun.json) |
| Sectigo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sectigo.json) |
| 思否开发者社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SegmentFault.json) |
| Selectel云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Selectel.json) |
| Sentry 错误监控 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sentry.json) |
| ServicePipe | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ServicePipe.json) |
| 扇贝 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Shanbay.json) |
| 上海聚效 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ShangHaiJuXiao.json) |
| 山灵音响 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Shanling.json) |
| ShareThis分享 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ShareThis.json) |
| 神马 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ShenMa.json) |
| 世纪超星 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ShiJiChaoXing.json) |
| 识农智能科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ShiNongZhiKe.json) |
| Shopee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Shopee.json) |
| Shopify | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Shopify.json) |
| Showtime流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Showtime.json) |
| Signal | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Signal.json) |
| 新浪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sina.json) |
| 星岛日报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SingTaoNews.json) |
| Siri | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Siri.json) |
| SitePoint | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SitePoint.json) |
| Skillshare | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Skillshare.json) |
| Sky | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sky.json) |
| Sky GO | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SkyGO.json) |
| Slack | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Slack.json) |
| Sling TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sling.json) |
| 数码通 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SmarTone.json) |
| Snapchat | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Snap.json) |
| 全球社交媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SocialMediaGlobal.json) |
| 软银 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SoftBank.json) |
| 搜狗 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sogou.json) |
| 搜狐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sohu.json) |
| 索尼 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Sony.json) |
| 搜房 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SouFang.json) |
| SoundCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SoundCloud.json) |
| SourceForge | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SourceForge.json) |
| SourceHut代码托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SourceHut.json) |
| SpaceMail邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SpaceMail.json) |
| SpaceX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SpaceX.json) |
| Spaceship域名 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Spaceship.json) |
| Spark | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Spark.json) |
| Speedtest | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Speedtest.json) |
| Spiceworks社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Spiceworks.json) |
| Spotify | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Spotify.json) |
| Springer学术 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Springer.json) |
| Square支付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SquareUp.json) |
| StackPath CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/StackPath.json) |
| Stack Exchange | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Stackexchange.json) |
| Stage1st论坛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Stage1st.json) |
| 渣打银行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/StandardChartered.json) |
| Star+流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/StarPlus.json) |
| StarWorld游戏平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/StarWorld.json) |
| 星巴克 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Starbucks.json) |
| Starfield SSL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/StarfieldTech.json) |
| Startpage搜索 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Startpage.json) |
| Staticfile前端CDN | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/StaticFile.json) |
| Steam | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Steam.json) |
| Steam中国 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SteamCN.json) |
| SteamUnlocked游戏资源 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SteamUnlocked.json) |
| Steemit | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Steemit.json) |
| StraitsX支付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/StraitsX.json) |
| Streamable视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Streamable.json) |
| Strepsils润喉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Strepsils.json) |
| Stripe 支付服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Stripe.json) |
| 苏宁 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SuNing.json) |
| Sublime Text | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SublimeText.json) |
| 随视传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SuiShiChuanMei.json) |
| 数木科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SumKoo.json) |
| Supercell | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Supercell.json) |
| 駿河屋 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SurugaYa.json) |
| Swift | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Swift.json) |
| SwissSign证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SwissSign.json) |
| 赛门铁克证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/SymantecPKI.json) |
| 群晖 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Synology.json) |
| TCL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TCL.json) |
| 电玩巴士 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TGBus.json) |
| TIDAL | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TIDAL.json) |
| TMDB 影视数据库 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TMDB.json) |
| 钛媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TMTPost.json) |
| TVB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TVB.json) |
| TVDB 影视数据库 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TVDB.json) |
| TVer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TVer.json) |
| TWCA证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TWCA.json) |
| 泰康 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TaiKang.json) |
| 台湾好 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TaiWanGood.json) |
| 太合音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TaiheMusic.json) |
| Tailscale 组网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tailscale.json) |
| Take-Two Interactive | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TakeTwo.json) |
| 淘米 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Taomee.json) |
| TapTap | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TapTap.json) |
| Target零售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Target.json) |
| Taylor&Francis | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TaylorFrancis.json) |
| TeX排版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TeX.json) |
| TeamSpeak语音通讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TeamSpeak.json) |
| TeamViewer | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TeamViewer.json) |
| Teambition | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Teambition.json) |
| TechTimes | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TechTimes.json) |
| Technogym健身 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Technogym.json) |
| Telegram | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Telegram.json) |
| 临时邮箱 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TempMail.json) |
| 腾讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tencent.json) |
| 腾讯云计算 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TencentCloud.json) |
| 腾讯开发服务 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TencentDev.json) |
| 腾讯英雄联盟手游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TencentLoLMobile.json) |
| 腾讯音乐娱乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TencentTME.json) |
| 腾讯视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TencentVideo.json) |
| 腾云数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TendCloud.json) |
| TeraBox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TeraBox.json) |
| Termux终端 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Termux.json) |
| 特斯拉 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tesla.json) |
| TestFlight | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TestFlight.json) |
| 卫报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TheGuardian.json) |
| Linux基金会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TheLinuxFoundation.json) |
| 太阳报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TheSun.json) |
| 泰晤士报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TheTimes.json) |
| TheType字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TheType.json) |
| 汤森路透 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ThomsonReuters.json) |
| Threads社交 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Threads.json) |
| 天畅网络 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TianCity.json) |
| 天天看看 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TianTianKanKan.json) |
| 天威诚信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TianWeiChengXin.json) |
| 天涯社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TianYaForum.json) |
| Tidelift赞助 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tidelift.json) |
| 老虎证券 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TigerFintech.json) |
| TikTok | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TikTok.json) |
| Timeweb托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Timeweb.json) |
| 东京体育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TokyoSports.json) |
| IDM下载器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tonec.json) |
| 同程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TongCheng.json) |
| Tracker游戏统计 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TrackerNetwork.json) |
| Trae AI 编程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Trae.json) |
| Translatewiki | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TranslateWiki.json) |
| Trello 项目管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Trello.json) |
| 天威诚信证书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TrustAsia.json) |
| Trustwave安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Trustwave.json) |
| Tubi流媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tubi.json) |
| Tumblr | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tumblr.json) |
| Tuta 加密邮件 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Tutanota.json) |
| Twilio通信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Twilio.json) |
| Twitch | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Twitch.json) |
| Twitter | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Twitter.json) |
| TypeNetwork字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/TypeNetwork.json) |
| Adobe Fonts | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Typekit.json) |
| Typography字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Typography.json) |
| 有妖气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/U17.json) |
| 育碧 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UBI.json) |
| UC浏览器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UC.json) |
| 优刻得 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UCloud.json) |
| 利物浦大学 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UOLiv.json) |
| 又拍云 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UPYun.json) |
| URL 短链接 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/URLShortener.json) |
| UU游戏语音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UUChat.json) |
| Uber | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Uber.json) |
| 育碧游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ubisoft.json) |
| Ubuntu | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ubuntu.json) |
| 优麒麟 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UbuntuKylin.json) |
| Udacity教育 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Udacity.json) |
| Udemy 在线课程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Udemy.json) |
| 友盟+ | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Umeng.json) |
| 中国银联 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UnionPay.json) |
| Unity | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Unity.json) |
| UsersDrive文件托管 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/UsersDrive.json) |
| V8 JavaScript引擎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/V8.json) |
| VGTime游戏资讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VGTime.json) |
| VISA | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VISA.json) |
| VK | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VK.json) |
| VMware虚拟化 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VMware.json) |
| VRCDN直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VRCDN.json) |
| VRChat社交 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VRChat.json) |
| 凡客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Vancl.json) |
| Vanish衣物护理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Vanish.json) |
| Vaptcha验证 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Vaptcha.json) |
| Veet脱毛 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Veet.json) |
| Vercel | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Vercel.json) |
| Verisign | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Verisign.json) |
| Verizon | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Verizon.json) |
| Vidol TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VidolTV.json) |
| VikACG | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VikACG.json) |
| Viki | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Viki.json) |
| Vimeo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Vimeo.json) |
| 唯品会 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VipShop.json) |
| Visual Arts游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VisualArts.json) |
| Viu视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Viu.json) |
| ViuTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ViuTV.json) |
| vivo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Vivo.json) |
| VoIP 通信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/VoIP.json) |
| 火山引擎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Volcengine.json) |
| Vox Media | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Voxmedia.json) |
| Vultr云服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Vultr.json) |
| WB Games | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WBGames.json) |
| WISeKey安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WISeKey.json) |
| WIX | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WIX.json) |
| WPS Office | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WPS.json) |
| 华尔街日报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WSJ.json) |
| Wallhaven壁纸 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wallhaven.json) |
| Walmart | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Walmart.json) |
| 万方数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WanFang.json) |
| 玩咖欢聚 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WanKaHuanJu.json) |
| 完美世界 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WanMeiShiJie.json) |
| 网宿科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WangSuKeJi.json) |
| 网心科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WangXinKeJi.json) |
| Wargaming游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WarGaming.json) |
| 华数传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wasu.json) |
| 微信 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WeChat.json) |
| WeTV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WeTV.json) |
| 华风天气 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WeatherCN.json) |
| 网络存档 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WebArchive.json) |
| WebEx会议 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WebEx.json) |
| WebType字体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WebType.json) |
| 威锋网 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WeiPhone.json) |
| 微至云动 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WeiZhiYunDong.json) |
| 微博 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Weibo.json) |
| 问卷星 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WenJuanXing.json) |
| 文叔叔传输 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WenShuShu.json) |
| 西部数据 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Westerndigital.json) |
| WhatsApp | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Whatsapp.json) |
| Whole Foods | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WholeFoods.json) |
| Whoosh出行 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Whoosh.json) |
| WiFi万能钥匙 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WiFiMaster.json) |
| 中文百科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WikiCN.json) |
| Wikidot | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WikiDot.json) |
| WikiHow百科 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WikiHow.json) |
| 维基媒体 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wikimedia.json) |
| 维基 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wikipedia.json) |
| 英雄联盟手游 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WildRift.json) |
| Wildberries | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wildberries.json) |
| Windsurf AI 编程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Windsurf.json) |
| Windy 天气预报与可视化平台 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Windy.json) |
| Wise汇款 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wise.json) |
| Wish电商 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wish.json) |
| Wistia视频 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wistia.json) |
| 我来 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/WoLai.json) |
| Woolite洗涤 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Woolite.json) |
| WordPress | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Wordpress.json) |
| X5零售 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/X5.json) |
| XD设计社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XD.json) |
| XDA开发者社区 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XDA.json) |
| XEdge加速 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XEdge.json) |
| xTom服务器 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XTom.json) |
| Xbox | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Xbox.json) |
| 喜马拉雅 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiMaLaYa.json) |
| 虾米音乐 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiamiMusic.json) |
| 闲鱼 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XianYu.json) |
| 小狗科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiaoGouKeJi.json) |
| 小黑盒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiaoHeihe.json) |
| 小红书 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiaoHongShu.json) |
| 小米 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiaoMi.json) |
| 小宇宙播客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiaoYuZhou.json) |
| 小源科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiaoYuanKeJi.json) |
| 小米 AI | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XiaomiAI.json) |
| 携程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XieCheng.json) |
| 学而思 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XueErSi.json) |
| 雪球 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/XueQiu.json) |
| 迅雷 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Xunlei.json) |
| Y Combinator | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YCombinator.json) |
| Ynet传媒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YNet.json) |
| 圆通速递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YTOExpress.json) |
| YY 直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YY.json) |
| 人人影视 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YYeTs.json) |
| Yahoo | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Yahoo.json) |
| Yandex | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Yandex.json) |
| 一下科技 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YiXiaKeJi.json) |
| 易直播 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YiZhiBo.json) |
| Yno同人游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YnoProject.json) |
| Yostar游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YoStar.json) |
| 姚记乐元素 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Yokaverse.json) |
| 读卖新闻 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Yomiuri.json) |
| 游梦创想 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YouMengChuangXiang.json) |
| YouMind | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YouMind.json) |
| YouTube | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YouTube.json) |
| YouTube Music | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YouTubeMusic.json) |
| 有赞 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YouZan.json) |
| 优酷 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Youku.json) |
| 雨课堂 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YuKeTang.json) |
| 圆贝信息 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YuanBei.json) |
| 猿辅导 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YuanFuDao.json) |
| 云帆加速 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YunFanJiaSu.json) |
| 韵达快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/YundaExpress.json) |
| 直播吧 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZB.json) |
| 国家工程研究中心 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZDNS.json) |
| 中兴通讯 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZTE.json) |
| 中通快递 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZTOExpress.json) |
| 联合早报 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zaobao.json) |
| Zee | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zee.json) |
| Zee TV | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZeeTV.json) |
| Zendesk | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zendesk.json) |
| Zeplin设计交付 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zeplin.json) |
| 掌阅 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhangYue.json) |
| 知音漫客 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhiYinManKe.json) |
| 智云众 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhiYunZhong.json) |
| 知乎 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zhihu.json) |
| 中国石化 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhongGuoShiHua.json) |
| 中维世纪 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhongWeiShiJi.json) |
| 中元易尚 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhongYuanYiShang.json) |
| 猪八戒 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhuBaJie.json) |
| 转转 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZhuanZhuan.json) |
| 自如 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Ziroom.json) |
| Zoho | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zoho.json) |
| Zoom 视频会议 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zoom.json) |
| Zotero 文献管理 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zotero.json) |
| Zscaler安全 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zscaler.json) |
| 作业帮 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ZuoYeBang.json) |
| Zynga社交游戏 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/Zynga.json) |
| eBay | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/eBay.json) |
| edX 在线课程 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/edX.json) |
| friDay影音 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/friDay.json) |
| iCloud | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/iCloud.json) |
| iCloud Private Relay | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/iCloudPrivateRelay.json) |
| 科大讯飞 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/iFlytek.json) |
| 爱奇艺 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/iQIYI.json) |
| 爱奇艺国际版 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/iQIYIIntl.json) |
| iTalkBB | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/iTalkBB.json) |
| Apple iTunes | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/iTunes.json) |
| 爱范儿 | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/ifanr.json) |
| myTV SUPER | [raw](https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/rules/SingBox/myTVSUPER.json) |

</details>
