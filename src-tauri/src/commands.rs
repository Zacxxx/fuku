use tauri::{command, State};
use std::sync::Mutex;
use crate::{
    types::{FileInfo, SearchQuery, CrushProvider},
    file_ops::{scan_directory, get_disk_usage},
    ai_service::CrushService,
};

type CrushServiceState = State<'_, Mutex<CrushService>>;

#[command]
pub async fn scan_files(path: String) -> Result<Vec<FileInfo>, String> {
    scan_directory(&path)
}

#[command]
pub async fn get_folder_size(path: String) -> Result<u64, String> {
    get_disk_usage(&path)
}

#[command]
pub async fn configure_crush_provider(
    provider: CrushProvider,
    crush_service: CrushServiceState<'_>
) -> Result<(), String> {
    let service = crush_service.lock().unwrap();
    service.configure_provider(&provider).await
}

#[command]
pub async fn ai_search_files(
    query: SearchQuery,
    crush_service: CrushServiceState<'_>
) -> Result<Vec<String>, String> {
    let service = crush_service.lock().unwrap();
    service.search_files(&query).await
}

#[command]
pub async fn ai_analyze_file(
    file_path: String,
    crush_service: CrushServiceState<'_>
) -> Result<String, String> {
    let service = crush_service.lock().unwrap();
    service.analyze_file_safety(&file_path).await
}

#[command]
pub async fn setup_shortcut(shortcut: String) -> Result<(), String> {
    Ok(())
}

#[command]
pub async fn toggle_autostart(enabled: bool) -> Result<(), String> {
    Ok(())
}
