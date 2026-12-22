# 方寸之间 桌面版（Tauri 2）

本目录是方寸之间的 Windows 桌面版工程。网页版游戏文件仍保存在仓库根目录；构建前，`tools/sync-game.mjs` 会把它们复制到本目录的 `game/` 下，并注入桌面端桥接脚本。

## 目录说明

- `tools/sync-game.mjs`：把根目录的网页游戏文件同步到 `game/`。默认自动查找上两级包含 `index.html` 的目录；也可用环境变量 `FANGCUN_GAME_DIR` 指定。
- `tools/tauri-bridge.js`：桌面端桥接脚本，负责在系统浏览器打开链接以及处理下载。
- `src-tauri/`：Tauri 2 的 Rust 代码、配置与图标。

## 本地构建

需要：

- Windows 10/11
- Node.js 22 或更高版本
- Rust stable 工具链
- Visual Studio Build Tools（含 C++ 桌面开发组件）
- WebView2 Runtime（Windows 11 通常已自带；安装包也会在缺失时下载引导程序）

在仓库根目录执行：

```powershell
cd desktop
npm ci
npm run tauri -- build --bundles nsis
```

生成结果位于 `desktop/src-tauri/target/release/bundle/nsis/`。

如果单独复制本目录到别处构建，可先指定网页文件目录：

```powershell
$env:FANGCUN_GAME_DIR = "E:\small_game\方寸之间_T"
npm run sync-game
```

## 发布流程

正式 Windows 安装包通过仓库的 `.github/workflows/release-windows.yml` 自动构建：

1. 同时更新 `desktop/package.json`、`desktop/src-tauri/tauri.conf.json`、`desktop/src-tauri/Cargo.toml` 的版本号。
2. 在仓库根目录更新 `index.html` 与 `README.md` 中的下载链接和版本说明。
3. 提交并推送 tag（例如 `v1.2.1`），发布对应的 GitHub Release。
4. workflow 会校验版本一致性、构建 NSIS 安装包，并把 `fangcun-windows-setup-<version>.exe` 上传到该 Release。

工作流不需要额外的 Secrets 或 Variables。当前 Windows 安装包未签名，首次运行时可能出现 SmartScreen 提示；请只从官方 Release 页面下载。

不要提交 `node_modules/`、`game/`、`src-tauri/target/`、`.cargo/`、日志文件或安装包。
