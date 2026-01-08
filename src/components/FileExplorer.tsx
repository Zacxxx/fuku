import React, { useState } from 'react';
import { Search, Settings, Folder, File } from 'lucide-react';
import { FileInfo } from '../types';
import { fileService } from '../services/fileService';

interface FileExplorerProps {
  currentPath: string;
  onPathChange: (path: string) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({ currentPath, onPathChange }) => {
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const loadFiles = async (path: string) => {
    setLoading(true);
    try {
      const result = await fileService.scanFiles(path);
      setFiles(result);
    } catch (error) {
      console.error('Failed to load files:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAISearch = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    try {
      const results = await fileService.aiSearchFiles({
        query: searchQuery,
        path: currentPath,
      });
      console.log('AI search results:', results);
    } catch (error) {
      console.error('AI search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    loadFiles(currentPath);
  }, [currentPath]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ask AI to find files..."
            className="flex-1 px-3 py-2 border rounded-lg"
            onKeyPress={(e) => e.key === 'Enter' && handleAISearch()}
          />
          <button
            onClick={handleAISearch}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            <Search size={16} />
          </button>
        </div>
        <div className="text-sm text-gray-600">{currentPath}</div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="space-y-1">
            {files.map((file) => (
              <div
                key={file.path}
                className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer"
                onClick={() => file.is_dir && onPathChange(file.path)}
              >
                {file.is_dir ? <Folder size={16} /> : <File size={16} />}
                <span className="flex-1">{file.name}</span>
                <span className="text-sm text-gray-500">
                  {file.is_dir ? '' : `${(file.size / 1024).toFixed(1)} KB`}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
