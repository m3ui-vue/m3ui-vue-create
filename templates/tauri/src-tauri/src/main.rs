// No console window on Windows in release builds
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::{thread, time::Duration};

// @m3ui-vue/tauri works in the page through Tauri's window API; this plugin tells it the system's button layout, and
// opens the bootsplash
fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_m3ui::init())
        .setup(|app| {
            // A Material launch window while the app starts, in your theme from the second launch on; it shows the
            // "main" window (hidden in tauri.conf.json) on handoff. Presets, a set duration, the bar from Rust or the
            // page: https://m3ui.dev/integrations/tauri/bootsplash
            let splash = tauri_plugin_m3ui::Splash::new()
                .title("__APP_TITLE__")
                .status("Starting…")
                .footer(format!("v{}", app.package_info().version))
                .wait_for_renderer(true)
                .show(app.handle())?;
            // A pretend start, to see the bar move: put your real startup work here (settings, a database, a login
            // check), then hand over to the app's window
            thread::spawn(move || {
                for (value, status) in [(0.15, "Reading settings…"), (0.4, "Loading your workspace…"), (0.75, "Syncing projects…"), (1.0, "Ready")] {
                    thread::sleep(Duration::from_millis(450));
                    splash.progress(Some(value), Some(status));
                }
                splash.handoff();
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running the app");
}
