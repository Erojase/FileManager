import React, { useState, useEffect } from "react";
import TopMenu from './components/TopMenu';
import LateralBar from "./components/LateralBar";
import MainView from "./components/MainView";
import { FileItem } from "./types";

const App = () => {
  const [currentPath, setCurrentPath] = useState<string>("");
  const [files, setFiles] = useState<FileItem[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // Initialize with home directory
  useEffect(() => {
    const initApp = async () => {
      const result = await window.electronAPI.getCommonFolders();
      if (result.success && result.data) {
        navigateTo(result.data.home);
      }
    };
    initApp();
  }, []);

  const navigateTo = async (path: string) => {
    setLoading(true);
    setError("");

    const result = await window.electronAPI.readDir(path);

    if (result.success && result.data) {
      setFiles(result.data);
      setCurrentPath(path);

      // Update history
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(path);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    } else {
      setError(result.error || "Failed to read directory");
    }

    setLoading(false);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      loadDirectory(history[newIndex]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      loadDirectory(history[newIndex]);
    }
  };

  const goUp = () => {
    const parentPath = currentPath.substring(0, currentPath.lastIndexOf(currentPath.includes('\\') ? '\\' : '/'));
    if (parentPath) {
      navigateTo(parentPath);
    }
  };

  const loadDirectory = async (path: string) => {
    setLoading(true);
    setError("");
    setCurrentPath(path);

    const result = await window.electronAPI.readDir(path);

    if (result.success && result.data) {
      setFiles(result.data);
    } else {
      setError(result.error || "Failed to read directory");
    }

    setLoading(false);
  };

  return (
    <>
      <TopMenu
        currentPath={currentPath}
        canGoBack={historyIndex > 0}
        canGoForward={historyIndex < history.length - 1}
        onBack={goBack}
        onForward={goForward}
        onUp={goUp}
      />
      <div style={{ display: "flex", height: "85vh" }}>
        <LateralBar onNavigate={navigateTo} />
        <MainView
          files={files}
          currentPath={currentPath}
          loading={loading}
          error={error}
          onNavigate={navigateTo}
        />
      </div>
    </>
  );
};

export default App;
