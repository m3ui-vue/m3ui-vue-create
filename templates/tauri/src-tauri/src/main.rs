// No console window on Windows in release builds
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

// @m3ui-vue/tauri works in the page through Tauri's window API; this plugin tells it the system's button layout
fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_m3ui::init())
        .run(tauri::generate_context!())
        .expect("error while running the app");
}
