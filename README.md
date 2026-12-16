# 方寸之间

> 于方寸之间，寻数字之序。

一款以舒尔特方格为核心的专注力与反应训练小游戏。支持经典竞速、闯关挑战、娱乐模式、每日挑战和无尽模式，包含生存规则、成就、训练趋势与本地存档。无需账号，训练数据保存在当前浏览器。

## 在线游玩

**网页版：** https://huaxiangren.github.io/fangcun/

使用手机浏览器打开后可“添加到主屏幕”，桌面浏览器可安装为应用；首次打开后支持离线使用。

## 下载安装

| 版本 | 下载 | 说明 |
| --- | --- | --- |
| 网页版 | [打开游戏](https://huaxiangren.github.io/fangcun/) | 打开即玩，适合手机与桌面浏览器 |
| Windows | [下载 v1.1.0 安装包](https://github.com/HuaXiangRen/fangcun/releases/download/v1.1.0/fangcun-windows-setup-1.1.0.exe) | 离线可玩；未签名，首次运行可能出现 SmartScreen 提示 |
| Android | [下载 v1.1.0 APK](https://github.com/HuaXiangRen/fangcun/releases/download/v1.1.0/fangcun-android-v1.1.0.apk) | 支持 Android 7.0 及以上；需允许安装未知来源应用 |

更多版本和更新说明见 [GitHub Releases](https://github.com/HuaXiangRen/fangcun/releases/latest)。

### 安装提示

- **Windows**：如果系统提示“Windows 已保护你的电脑”，点击“更多信息”，再选择“仍要运行”。安装包没有代码签名，请仅从上面的官方 Release 页面下载。
- **Android**：下载 APK 后按系统提示允许安装未知来源应用。1.1.0 使用新的 WebView 存储，若从旧版本升级，请先在旧应用或网页版导出存档，安装新版本后再导入。
- **存档迁移**：网页版、Android 版、Windows 版的数据互不相通，可在“设置 → 导出存档 / 导入存档”之间迁移。

## 主要功能

- **经典竞速**：选择 3×3 至 8×8 规格，按顺序点击数字，挑战个人最佳成绩。
- **闯关挑战**：从 3×3 到 8×8，每个规格四档关卡。
- **娱乐模式**：错位交换、记忆翻转、心算指令、收束与逆行等多种玩法。
- **每日挑战**：每天生成固定棋盘，连续完成可累积天数。
- **无尽模式**：从 3×3 开始，每完成两盘升一档，三条命用完结束。
- **其他**：生存规则、成就、训练趋势、夜间模式、屏幕常亮、格子大小与字号调节、横屏布局、离线缓存。

## 项目文件

- `index.html`：游戏本体（单文件实现）
- `manifest.webmanifest`：PWA 应用清单
- `sw.js`：离线缓存脚本
- `icon-192.png`、`icon-512.png`、`icon-512-maskable.png`、`apple-touch-icon.png`：应用图标

网页版通过 GitHub Pages 发布。更新版本时，如果新增或删除文件，请同步修改 `sw.js` 的缓存列表并更新缓存版本号；发布桌面版或安卓版后，同时更新本页的下载链接。

![首页截图](./screenshot-phone-home.jpg)
