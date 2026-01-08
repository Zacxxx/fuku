#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod types;
mod file_ops;
mod ai_service;
mod commands;

use std::sync::Mutex;
use ai_service::CrushService;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            Some(vec!["--flag1", "--flag2"]),
        ))
        .manage(Mutex::new(CrushService::new()))
        .invoke_handler(tauri::generate_handler![
            commands::scan_files,
            commands::get_folder_size,
            commands::configure_crush_provider,
            commands::ai_search_files,
            commands::ai_analyze_file,
            commands::setup_shortcut,
            commands::toggle_autostart,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
