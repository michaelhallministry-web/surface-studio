use std::{fs, path::Path};
use chrono::Local;

#[tauri::command]
fn read_script(path: String) -> Result<String, String> {
    fs::read_to_string(&path).map_err(|error| format!("Unable to read script: {error}"))
}

#[tauri::command]
fn save_script(path: String, content: String) -> Result<String, String> {
    let original = Path::new(&path);
    if !original.exists() {
        return Err("The original script no longer exists.".into());
    }

    let timestamp = Local::now().format("%Y%m%d-%H%M%S");
    let file_stem = original.file_stem().and_then(|value| value.to_str()).unwrap_or("x-touch-script");
    let extension = original.extension().and_then(|value| value.to_str()).unwrap_or("js");
    let backup_name = format!("{file_stem}.backup-{timestamp}.{extension}");
    let backup_path = original.with_file_name(backup_name);

    fs::copy(original, &backup_path)
        .map_err(|error| format!("Unable to create backup: {error}"))?;
    fs::write(original, content)
        .map_err(|error| format!("Unable to save script: {error}"))?;

    Ok(backup_path.to_string_lossy().to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![read_script, save_script])
        .run(tauri::generate_context!())
        .expect("error while running X-Touch Script Studio");
}
