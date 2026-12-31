#[tauri::command]
fn greet(name: &str) -> Result<String, String> {
    let trimmed = name.trim();
    if trimmed.is_empty() {
        return Err("name cannot be empty".to_string());
    }
    Ok(format!("Hello from Rust, {trimmed}!"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn greet_rejects_empty_and_greets_valid_name() {
        assert!(greet("   ").is_err());
        assert_eq!(greet("Tauri").as_deref(), Ok("Hello from Rust, Tauri!"));
    }
}
