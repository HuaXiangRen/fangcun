# 方寸之间

> 于方寸之间，寻数字之序。

一款以舒尔特方格为核心的专注力与反应训练小游戏。打开即玩，无需账号；支持经典竞速、闯关挑战、每日挑战、12 种娱乐玩法、无尽模式和好友同题挑战，包含成就、外观收藏、训练趋势与本地存档。

**在线游玩：** [https://huaxiangren.github.io/fangcun/](https://huaxiangren.github.io/fangcun/)  
**下载安装包：** [GitHub Releases](https://github.com/HuaXiangRen/fangcun/releases/latest)  
**问题反馈：** [GitHub Issues](https://github.com/HuaXiangRen/fangcun/issues)  
**代码签名策略：** [CODE_SIGNING.md](./CODE_SIGNING.md)（Free code signing provided by SignPath.io, certificate by SignPath Foundation.）

## 预览

<table>
  <tr>
    <td align="center"><img src="./screenshot-phone-start.jpg" width="200" alt="开始界面"><br>开始界面</td>
    <td align="center"><img src="./screenshot-phone-home.jpg" width="200" alt="首页"><br>首页</td>
  </tr>
  <tr>
    <td align="center"><img src="./screenshot-phone-fun.jpg" width="200" alt="娱乐模式"><br>娱乐模式</td>
    <td align="center"><img src="./screenshot-phone-achievements.jpg" width="200" alt="成就与清赏阁"><br>成就与清赏阁</td>
  </tr>
</table>

## 玩法

### 经典竞速

选择 3×3 至 8×8 规格，按从小到大的顺序点击全部数字。每局记录用时、错误次数与评级，并向个人最佳成绩发起挑战。

### 闯关挑战

共 24 关，3×3 至 8×8 每种规格 4 档。

- 每关按“用时 + 错误次数 × 2 秒”计算评星成绩，设有一星、二星、三星目标。
- 普通难度获得三星后，解锁对应关卡的困难模式。
- 困难模式沿用同一棋盘，但限时与分数线更紧；普通与困难星级分别记录。
- 关卡成绩可用于评级、最佳纪录和成就。

### 每日挑战

每天生成固定棋盘，可从当天的三个词缀中选择一个开始。支持：

- 连续完成天数与补签卡
- 每日最佳成绩
- 连续三星天数统计
- 每日挑战专属成就

### 娱乐模式

在基础玩法上加入不同规则，共 12 种：

| 玩法 | 规则 |
| --- | --- |
| 错位交换 | 从 1 开始依序点击，点错的数字会随机交换位置 |
| 记忆翻转 | 点击“翻转”短暂观察，显示或隐藏时都可按顺序点击 |
| 收束 | 从 1 开始，按“1、最大、2、次大……”交替点击，两端向中心收束 |
| 逆行 | 从最大的数字开始，按从大到小的顺序点击所有数字 |
| 陷阱 | 按顺序点击实心数字；空心数字是诱饵，点中记一次错误 |
| 时间银行 | 按顺序点击，每点对一格回补余额，点错扣除 3 秒，余额归零结束 |
| 红黑双序 | 红色从 1 开始递增，黑色从最大开始递减，红黑交替点击 |
| 色彩干扰 | 忽略颜色，从 1 开始依序点击；每点对一格，全盘颜色重新洗牌 |
| 动态重排 | 从 1 开始依序点击；每点对一格，剩余数字重新排列位置 |
| 节拍 | 每格有独立倒计时，点对后重置到下一格；任何一格超时即结束 |
| 双靶 | 每轮同时给出两个目标，全部点中才进入下一轮，先后顺序不限 |
| 心算指令 | 按上方算式算出结果，点出棋盘上等于它的数字；每个数字只用一次 |

部分玩法还可叠加限时、遮挡、陷阱、换色、混洗、错位、节拍、双靶、心算、逆行、收束等词缀，系统会自动筛选可搭配的组合。

### 无尽模式

从 3×3 开始，每通关 2 盘升一档，最高 8×8；每通关 3 盘会触发一次试炼三选一。提供两种规则：

- **生命无尽**：3 条命，点错扣 1 条命，命用完结束。
- **计时无尽**：初始 60 秒，每通关一盘 +10 秒，每次点错 −3 秒，时间归零结束。
- 暂停、切后台、切换下一盘及结算确认期间，计时暂停。
- 两种规则的最佳纪录和每周无尽纪录分别统计。

### 好友同题挑战

- 经典竞速和娱乐模式在结算分享时，可以生成同题挑战码或链接。
- 挑战码会固定模式、规格、种子，以及娱乐玩法使用的玩法、词缀等配置，好友打开后进入同一初始棋盘。
- 挑战局支持“重玩本题”和“换一题”。
- 同题挑战成绩单独保留在历史记录中，不覆盖本地最佳纪录、每周统计和累计统计，也不解锁成就。
- 挑战模式按固定种子生成后续棋盘；挑战邀请页会显示挑战来源与规则。

### 成就与清赏阁

- 游戏包含 60 余项成就，覆盖经典竞速、闯关、娱乐、每日、无尽、试炼和评级等。
- 达成条件后，外观奖励会进入首页的“清赏阁”等待领取。
- 外观分为主题、棋盘配色、称号和徽章四类。
- 流程为：达成条件解锁 → 在清赏阁手动领取 → 手动选择应用。
- 默认主题、默认棋盘、无称号和默认徽章始终可用，不需要领取。
- 旧存档中已解锁成就对应的外观会自动补为“可领取”，不会自动领取或应用。

## 其他功能

- **评级与纪录**：多模式评级、个人最佳、每周总结和连续记录。
- **训练数据**：训练趋势、每日推荐、历史记录与统计。
- **外观与主题**：日间/夜间模式、主题皮肤、棋盘配色、称号和徽章。
- **移动端体验**：屏幕常亮、格子大小与数字字号调节、横屏双栏布局、减少动态效果、触屏操作。
- **键盘操作**：支持键盘选择格子、暂停与确认等快捷操作。
- **数据管理**：支持导出/导入存档、导出历史记录（含 CSV）和清除本地存档。
- **离线与安装**：支持 PWA 安装和离线缓存；离线缓存脚本采用网络优先策略。
- **隐私友好**：游戏逻辑在本地运行，不需要账号，不主动上传成绩或训练数据。

## 下载与安装

| 版本 | 下载 | 说明 |
| --- | --- | --- |
| 网页版 | [打开游戏](https://huaxiangren.github.io/fangcun/) | 打开即玩，适合手机与桌面浏览器 |
| Windows | [下载 v1.1.0 安装包](https://github.com/HuaXiangRen/fangcun/releases/download/v1.1.0/fangcun-windows-setup-1.1.0.exe) | 离线可玩；未签名，首次运行可能出现 SmartScreen 提示 |
| Android | [下载 v1.1.0 APK](https://github.com/HuaXiangRen/fangcun/releases/download/v1.1.0/fangcun-android-v1.1.0.apk) | 支持 Android 7.0 及以上；需允许安装未知来源应用 |

更多版本和更新说明见 [GitHub Releases](https://github.com/HuaXiangRen/fangcun/releases/latest)。

> 说明：v1.1.0 是启用 SignPath 签名流程之前发布的版本，仍为未签名安装包。后续通过本仓库 GitHub Actions 签名流程发布的 Windows 版本将带有 SignPath Foundation 签名，并仍从同一个 Release 页面下载。

### 安装提示

- **Windows**：当前 v1.1.0 安装包尚未签名；如果系统提示“Windows 已保护你的电脑”，点击“更多信息”，再选择“仍要运行”。后续通过签名流程发布的版本将带有 SignPath Foundation 签名。请仅从官方 Release 页面下载。
- **Android**：下载 APK 后按系统提示允许安装未知来源应用。1.1.0 使用新的 WebView 存储，若从旧版本升级，请先在旧应用或网页版导出存档，安装新版本后再导入。
- **网页版安装**：手机浏览器可“添加到主屏幕”，桌面 Chrome/Edge 可在地址栏或菜单中选择安装应用；首次打开后支持离线使用。
- **存档迁移**：网页版、Android 版、Windows 版的数据互不相通，可在“设置 → 导出存档 / 导入存档”之间迁移。

## 数据与隐私

- 成绩、成就、外观、设置和历史记录保存在当前浏览器或应用的本地存储中。
- 游戏不需要注册或登录账号，不上传个人训练数据。
- 清除浏览器站点数据或卸载应用前，请先在设置中导出存档备份。
- 更换浏览器、设备或版本时，请使用“导出存档 / 导入存档”迁移数据。

## 本地运行

项目是单页静态网页，无需构建步骤。直接用浏览器打开 `index.html` 即可运行主要游戏功能；如果需要测试 PWA 安装、离线缓存或“屏幕常亮”等需要安全上下文的特性，请通过 HTTPS 或本地静态服务器访问，例如：

```bash
python -m http.server 8000
```

然后打开 `http://localhost:8000/`。

## 项目文件

- `index.html`：游戏本体（HTML、CSS、JavaScript 单文件实现）
- `manifest.webmanifest`：PWA 应用清单
- `sw.js`：离线缓存脚本
- `icon-192.png`、`icon-512.png`、`icon-512-maskable.png`、`apple-touch-icon.png`：应用图标
- `screenshot-phone-*.jpg`：README 使用截图
- `.nojekyll`、`.well-known/assetlinks.json`：GitHub Pages 与 Android 应用关联配置
- `desktop/`：Windows 桌面版 Tauri 2 源码与构建说明，见 [desktop/README.md](./desktop/README.md)
- `LICENSE`：MIT 许可证
- `CODE_SIGNING.md`、`.signpath/artifact-configuration.xml`：代码签名策略与 SignPath 签名配置
- `.github/workflows/release-windows.yml`：Windows 安装包的构建与签名流程

## 部署与维护

网页版通过 GitHub Pages 发布，仓库根目录即发布目录。

- 更新玩法或页面后，需要同步上传 `index.html`；如果修改了缓存逻辑或静态资源清单，还需上传 `sw.js`。
- 如果新增或删除了需要离线缓存的静态文件，请同步修改 `sw.js` 的缓存资源列表并更新缓存版本号。
- 发布桌面版或 Android 版后，请同时更新本页的下载链接和版本说明。
- 发布 Windows 桌面版时，需要更新 `desktop/` 中的版本号并发布对应 tag 的 GitHub Release；`.github/workflows/release-windows.yml` 会自动构建并提交 SignPath 签名，人工批准后将签名安装包附加到该 Release。详细步骤见 [desktop/README.md](./desktop/README.md)。
- 请不要把签名证书、`keystore`、签名信息、`.aab` 文件或安装包目录提交到 GitHub Pages 发布仓库；桌面版和 Android 版安装包应通过 GitHub Releases 发布。

## 反馈

发现 bug、规则问题或有改进建议，欢迎在 [Issues](https://github.com/HuaXiangRen/fangcun/issues) 中反馈；也欢迎通过在线网页版体验并分享成绩。
