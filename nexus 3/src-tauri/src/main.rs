// Hides the extra console window on Windows release builds. Has no effect on macOS.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    // NEXUS v0.1 is a pure UI shell: no custom Rust commands and no Tauri plugins yet.
    // Native capabilities (Keychain, sidecar backend, file access) will be added here in later phases,
    // each with an explicit permission in src-tauri/capabilities/.
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running NEXUS");
}
