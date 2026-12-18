# Code signing policy / 代码签名策略

**Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).**

This policy covers the Windows x64 desktop installer of **Fangcun (方寸之间)**.

## Signed artifact

- Artifact: the Windows x64 NSIS installer `fangcun-windows-setup-<version>.exe`.
- Project: [HuaXiangRen/fangcun](https://github.com/HuaXiangRen/fangcun).
- Only installers built by the GitHub Actions workflow [`release-windows.yml`](.github/workflows/release-windows.yml) from this public repository are submitted for signing.
- The workflow builds the game from the released source tag, packages the Tauri 2 application on a GitHub-hosted Windows runner, and submits the resulting installer to SignPath.io.
- Each signing request requires manual approval by a project approver. The signed installer is then attached to the corresponding GitHub Release.
- Locally built binaries are not signed through this policy.

## Team roles

This is a single-maintainer project. All roles are currently held by **HuaXiangRen** ([GitHub profile](https://github.com/HuaXiangRen)):

- **Authors / committers:** HuaXiangRen
- **Reviewers:** HuaXiangRen
- **Approvers:** HuaXiangRen

All team members use multi-factor authentication for their GitHub and SignPath accounts.

## Build and release process

1. The version is updated in `desktop/package.json`, `desktop/src-tauri/tauri.conf.json`, and `desktop/src-tauri/Cargo.toml`, then committed and tagged as `vX.Y.Z`.
2. A GitHub Release is published for that tag. The release notes include the code signing policy statement and a link to this document.
3. The GitHub Actions workflow checks the version, builds the NSIS installer on `windows-latest`, and uploads the unsigned installer as a workflow artifact.
4. The workspace submits that artifact to SignPath.io. An approver reviews and approves the request.
5. The workflow verifies the returned Authenticode signature and uploads the signed installer to the GitHub Release.

## Privacy policy

This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

- The game runs locally. It has no account system, advertising, analytics, telemetry, or automatic upload of scores or training data.
- Game data (saves, settings, achievements, history) is stored locally on the user's device.
- Links to external websites open in the user's default browser only when the user clicks them.
- The Windows installer may download and install the Microsoft Edge WebView2 Runtime from Microsoft when that runtime is not already available; that download is initiated by the installer and is subject to Microsoft's terms and privacy statement.
- The release workflow builds and signs the installer on GitHub and SignPath.io infrastructure; it does not collect user gameplay data.

## Uninstall

The Windows installer is an NSIS package that registers a standard uninstaller. The application can be removed through Windows Settings (Apps) or the Start menu uninstall entry.
