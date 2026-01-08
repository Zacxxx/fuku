import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CrushProvider } from '../types';
import { fileService } from '../services/fileService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [provider, setProvider] = useState<CrushProvider>({
    id: 'local',
    name: 'Local AI',
    provider_type: 'openai-compat',
    base_url: 'http://localhost:11434/v1',
    model_id: 'llama3.2',
    model_name: 'Llama 3.2',
    context_window: 4096,
    max_tokens: 1000,
  });
  const [shortcut, setShortcut] = useState('');
  const [autostart, setAutostart] = useState(false);

  const providerPresets = {
    local_ollama: {
      id: 'ollama',
      name: 'Ollama',
      provider_type: 'openai-compat',
      base_url: 'http://localhost:11434/v1',
      model_id: 'llama3.2',
      model_name: 'Llama 3.2',
    },
    local_lmstudio: {
      id: 'lmstudio',
      name: 'LM Studio',
      provider_type: 'openai-compat',
      base_url: 'http://localhost:1234/v1',
      model_id: 'local-model',
      model_name: 'Local Model',
    },
    openai: {
      id: 'openai',
      name: 'OpenAI',
      provider_type: 'openai',
      base_url: 'https://api.openai.com/v1',
      model_id: 'gpt-4',
      model_name: 'GPT-4',
    },
  };

  const handlePresetChange = (preset: string) => {
    if (preset in providerPresets) {
      setProvider({ ...provider, ...providerPresets[preset as keyof typeof providerPresets] });
    }
  };

  const handleSave = async () => {
    try {
      await fileService.configureCrushProvider(provider);
      if (shortcut) await fileService.setupShortcut(shortcut);
      await fileService.toggleAutostart(autostart);
      onClose();
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 max-w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Settings</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">AI Provider Preset</label>
            <select
              onChange={(e) => handlePresetChange(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="">Custom</option>
              <option value="local_ollama">Ollama (Local)</option>
              <option value="local_lmstudio">LM Studio (Local)</option>
              <option value="openai">OpenAI</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Provider Name</label>
            <input
              type="text"
              value={provider.name}
              onChange={(e) => setProvider({ ...provider, name: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Base URL</label>
            <input
              type="text"
              value={provider.base_url}
              onChange={(e) => setProvider({ ...provider, base_url: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="http://localhost:11434/v1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">API Key (optional for local)</label>
            <input
              type="password"
              value={provider.api_key || ''}
              onChange={(e) => setProvider({ ...provider, api_key: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="Leave empty for local models"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Model ID</label>
            <input
              type="text"
              value={provider.model_id}
              onChange={(e) => setProvider({ ...provider, model_id: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="llama3.2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Keyboard Shortcut</label>
            <input
              type="text"
              value={shortcut}
              onChange={(e) => setShortcut(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="e.g., Ctrl+Shift+F"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="autostart"
              checked={autostart}
              onChange={(e) => setAutostart(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="autostart" className="text-sm">Start with system</label>
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Save
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
