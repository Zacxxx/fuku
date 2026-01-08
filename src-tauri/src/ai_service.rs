use std::process::Command;
use std::fs;
use serde_json::{json, Value};
use crate::types::{SearchQuery, CrushProvider};

pub struct CrushService {
    config_path: String,
}

impl CrushService {
    pub fn new() -> Self {
        let home = std::env::var("HOME").unwrap_or_else(|_| ".".to_string());
        Self {
            config_path: format!("{}/.config/crush/crush.json", home),
        }
    }

    pub async fn configure_provider(&self, provider: &CrushProvider) -> Result<(), String> {
        let config = json!({
            "providers": {
                &provider.id: {
                    "type": &provider.provider_type,
                    "base_url": &provider.base_url,
                    "api_key": provider.api_key.as_ref().unwrap_or(&"".to_string()),
                    "models": [{
                        "id": &provider.model_id,
                        "name": &provider.model_name,
                        "context_window": provider.context_window.unwrap_or(4096),
                        "default_max_tokens": provider.max_tokens.unwrap_or(1000)
                    }]
                }
            }
        });

        if let Some(parent) = std::path::Path::new(&self.config_path).parent() {
            fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }

        fs::write(&self.config_path, config.to_string())
            .map_err(|e| format!("Failed to write config: {}", e))?;

        Ok(())
    }

    pub async fn search_files(&self, query: &SearchQuery) -> Result<Vec<String>, String> {
        let search_path = query.path.as_deref().unwrap_or(".");
        let prompt = format!("Find files in '{}' that match: {}", search_path, query.query);
        
        let output = Command::new("crush")
            .arg("--non-interactive")
            .arg(&prompt)
            .current_dir(search_path)
            .output()
            .map_err(|e| format!("Failed to execute crush: {}", e))?;

        if !output.status.success() {
            return Err(format!("Crush command failed: {}", String::from_utf8_lossy(&output.stderr)));
        }

        let response = String::from_utf8_lossy(&output.stdout);
        let files: Vec<String> = response
            .lines()
            .filter(|line| line.contains('/') || line.ends_with(".rs") || line.ends_with(".js") || line.ends_with(".ts"))
            .map(|s| s.trim().to_string())
            .collect();

        Ok(files)
    }

    pub async fn analyze_file_safety(&self, file_path: &str) -> Result<String, String> {
        let prompt = format!("Analyze if it's safe to remove this file: '{}'. What are the consequences?", file_path);
        
        let output = Command::new("crush")
            .arg("--non-interactive")
            .arg(&prompt)
            .current_dir(".")
            .output()
            .map_err(|e| format!("Failed to execute crush: {}", e))?;

        if !output.status.success() {
            return Err(format!("Crush command failed: {}", String::from_utf8_lossy(&output.stderr)));
        }

        Ok(String::from_utf8_lossy(&output.stdout).to_string())
    }
}
