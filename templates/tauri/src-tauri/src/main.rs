// No console window on Windows in release builds
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

// @m3ui-vue/tauri works in the page through Tauri's window API; this plugin tells it the system's button layout, and
// opens the bootsplash
fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_m3ui::init())
        .setup(|app| {
            // A Material launch window while the app loads, in your theme from the second launch on; it shows the
            // "main" window (hidden in tauri.conf.json) once that has loaded its page. Presets, a set duration, the
            // bar from Rust or the page: https://m3ui.dev/integrations/tauri/bootsplash
            tauri_plugin_m3ui::Splash::new()
                .footer(format!("v{}", app.package_info().version))
                .show(app.handle())?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running the app");
}
