import React, { useState } from 'react';
import { Settings } from 'lucide-react';
import { FileExplorer } from './components/FileExplorer';
import { SettingsModal } from './components/SettingsModal';
import './index.css';

function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-semibold">Fuku</h1>
        <button
          onClick={() => setShowSettings(true)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <Settings size={20} />
        </button>
      </header>

      <main className="flex-1">
        <FileExplorer
          currentPath={currentPath}
          onPathChange={setCurrentPath}
        />
      </main>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}

export default App;
