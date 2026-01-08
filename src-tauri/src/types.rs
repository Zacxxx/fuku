use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct FileInfo {
    pub path: String,
    pub name: String,
    pub size: u64,
    pub is_dir: bool,
    pub modified: Option<u64>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct SearchQuery {
    pub query: String,
    pub path: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CrushProvider {
    pub id: String,
    pub name: String,
    pub provider_type: String, // "openai-compat", "anthropic", etc.
    pub base_url: String,
    pub api_key: Option<String>,
    pub model_id: String,
    pub model_name: String,
    pub context_window: Option<u32>,
    pub max_tokens: Option<u32>,
}
