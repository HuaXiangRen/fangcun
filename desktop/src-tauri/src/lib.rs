use base64::{engine::general_purpose::STANDARD, Engine as _};
use std::path::{Path, PathBuf};
use std::process::Command;

fn sanitize_filename(raw: &str) -> String {
    let name = Path::new(raw)
        .file_name()
        .and_then(|value| value.to_str())
        .unwrap_or("download");
    let filtered: String = name
        .chars()
        .map(|ch| {
            if ch.is_control() || matches!(ch, '<' | '>' | ':' | '"' | '/' | '\\' | '|' | '?' | '*') {
                '_'
            } else {
                ch
            }
        })
        .collect();
    let trimmed = filtered.trim_matches(|ch| ch == ' ' || ch == '.');
    if trimmed.is_empty() {
        "download".to_string()
    } else {
        trimmed.to_string()
    }
}

#[cfg(target_os = "windows")]
fn ensure_webview_data_dir() {
    // Tauri 在创建主窗口时会将 WebView2 数据目录设为
    // %LOCALAPPDATA%/<identifier>，并在目录不存在时尝试创建。
    // 某些 Windows 环境下这一步会短暂失败，提前创建可避免首次启动崩溃。
    if let Some(local_app_data) = std::env::var_os("LOCALAPPDATA") {
        let data_dir = PathBuf::from(local_app_data).join("io.github.huaxiangren.fangcun");
        if let Err(error) = std::fs::create_dir_all(&data_dir) {
            eprintln!(
                "failed to prepare webview data directory {}: {error}",
                data_dir.display()
            );
        }
    }
}

#[tauri::command]
fn open_external(url: String) -> Result<(), String> {
    let trimmed = url.trim();
    if !(trimmed.starts_with("https://")
        || trimmed.starts_with("http://")
        || trimmed.starts_with("mailto:"))
    {
        return Err("仅支持打开 http、https 或 mailto 链接".to_string());
    }
    #[cfg(target_os = "windows")]
    {
        Command::new("rundll32.exe")
            .args(["url.dll,FileProtocolHandler", trimmed])
            .spawn()
            .map(|_| ())
            .map_err(|error| format!("打开链接失败：{error}"))
    }
    #[cfg(not(target_os = "windows"))]
    {
        let _ = trimmed;
        Err("当前平台未实现外部链接打开".to_string())
    }
}

#[tauri::command]
async fn save_blob(filename: String, _mime: String, base64_data: String) -> Result<bool, String> {
    if base64_data.is_empty() {
        return Err("文件内容为空".to_string());
    }
    let bytes = STANDARD
        .decode(base64_data.as_bytes())
        .map_err(|_| "无法解码文件内容".to_string())?;
    if bytes.is_empty() {
        return Err("文件内容为空".to_string());
    }
    let filename = sanitize_filename(&filename);
    let chosen = tauri::async_runtime::spawn_blocking(move || {
        let mut dialog = rfd::FileDialog::new()
            .set_title("保存文件")
            .set_file_name(&filename);
        if let Some(home) = std::env::var_os("USERPROFILE") {
            let downloads: PathBuf = PathBuf::from(home).join("Downloads");
            if downloads.is_dir() {
                dialog = dialog.set_directory(downloads);
            }
        }
        dialog.save_file()
    })
    .await
    .map_err(|error| format!("打开保存对话框失败：{error}"))?;
    let Some(path) = chosen else {
        return Ok(false);
    };
    std::fs::write(&path, bytes).map_err(|error| format!("写入文件失败：{error}"))?;
    Ok(true)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    #[cfg(target_os = "windows")]
    ensure_webview_data_dir();

    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![open_external, save_blob])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
