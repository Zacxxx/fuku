use std::path::Path;
use walkdir::WalkDir;
use crate::types::FileInfo;

pub fn scan_directory(path: &str) -> Result<Vec<FileInfo>, String> {
    let mut files = Vec::new();
    
    for entry in WalkDir::new(path).max_depth(1) {
        let entry = entry.map_err(|e| e.to_string())?;
        let metadata = entry.metadata().map_err(|e| e.to_string())?;
        
        files.push(FileInfo {
            path: entry.path().to_string_lossy().to_string(),
            name: entry.file_name().to_string_lossy().to_string(),
            size: metadata.len(),
            is_dir: metadata.is_dir(),
            modified: metadata.modified().ok()
                .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
                .map(|d| d.as_secs()),
        });
    }
    
    Ok(files)
}

pub fn get_disk_usage(path: &str) -> Result<u64, String> {
    let mut total_size = 0;
    
    for entry in WalkDir::new(path) {
        if let Ok(entry) = entry {
            if let Ok(metadata) = entry.metadata() {
                if metadata.is_file() {
                    total_size += metadata.len();
                }
            }
        }
    }
    
    Ok(total_size)
}
