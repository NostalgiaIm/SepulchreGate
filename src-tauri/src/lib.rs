/**
 * Application entry point for the SepulchreGate native shell.
 *
 * Responsibilities:
 * - Create the transparent stage window from Tauri configuration.
 * - Expose a typed system status command to the Vue frontend.
 *
 * The command layer is intentionally small in P0. Win32 integration belongs
 * in platform/windows after the frontend and persistence contracts stabilize.
 */

use serde::Serialize;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct SystemStatus {
    platform: String,
    native_shell: bool,
}

#[tauri::command]
fn get_system_status() -> SystemStatus {
    SystemStatus {
        platform: std::env::consts::OS.to_string(),
        native_shell: cfg!(target_os = "windows"),
    }
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_system_status])
        .run(tauri::generate_context!())
        .expect("SepulchreGate could not start");
}
