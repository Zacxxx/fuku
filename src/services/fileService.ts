import { invoke } from '@tauri-apps/api/core';
import { FileInfo, SearchQuery, CrushProvider } from './types';

export const fileService = {
  scanFiles: (path: string): Promise<FileInfo[]> => 
    invoke('scan_files', { path }),

  getFolderSize: (path: string): Promise<number> => 
    invoke('get_folder_size', { path }),

  configureCrushProvider: (provider: CrushProvider): Promise<void> => 
    invoke('configure_crush_provider', { provider }),

  aiSearchFiles: (query: SearchQuery): Promise<string[]> => 
    invoke('ai_search_files', { query }),

  aiAnalyzeFile: (filePath: string): Promise<string> => 
    invoke('ai_analyze_file', { filePath }),

  setupShortcut: (shortcut: string): Promise<void> => 
    invoke('setup_shortcut', { shortcut }),

  toggleAutostart: (enabled: boolean): Promise<void> => 
    invoke('toggle_autostart', { enabled }),
};
