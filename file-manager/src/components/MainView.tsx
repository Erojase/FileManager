import React from "react";
import { FileItem } from "../types";

interface MainViewProps {
  files: FileItem[];
  currentPath: string;
  loading: boolean;
  error: string;
  onNavigate: (path: string) => void;
}

const MainView: React.FC<MainViewProps> = ({ files, currentPath, loading, error, onNavigate }) => {
  const formatSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDate = (date: Date): string => {
    const d = new Date(date);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
  };

  const handleItemClick = async (item: FileItem) => {
    if (item.isDirectory) {
      onNavigate(item.path);
    } else {
      await window.electronAPI.openFile(item.path);
    }
  };

  const sortedFiles = [...files].sort((a, b) => {
    // Directories first
    if (a.isDirectory && !b.isDirectory) return -1;
    if (!a.isDirectory && b.isDirectory) return 1;
    // Then alphabetically
    return a.name.localeCompare(b.name);
  });

  return (
    <div style={{
      width: "75%",
      height: "85vh",
      display: "flex",
      flexDirection: "column",
      backgroundColor: "#ffffff",
      overflow: "hidden"
    }}>
      {loading && (
        <div style={{ padding: "20px", textAlign: "center" }}>
          Loading...
        </div>
      )}

      {error && (
        <div style={{ padding: "20px", color: "red", backgroundColor: "#ffe0e0" }}>
          Error: {error}
        </div>
      )}

      {!loading && !error && files.length === 0 && (
        <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>
          This folder is empty
        </div>
      )}

      {!loading && !error && files.length > 0 && (
        <div style={{ flex: 1, overflow: "auto" }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px"
          }}>
            <thead>
              <tr style={{ backgroundColor: "#f0f0f0", borderBottom: "2px solid #ddd" }}>
                <th style={{ padding: "10px", textAlign: "left", width: "50%" }}>Name</th>
                <th style={{ padding: "10px", textAlign: "left", width: "15%" }}>Size</th>
                <th style={{ padding: "10px", textAlign: "left", width: "20%" }}>Modified</th>
                <th style={{ padding: "10px", textAlign: "left", width: "15%" }}>Type</th>
              </tr>
            </thead>
            <tbody>
              {sortedFiles.map((item, index) => (
                <tr
                  key={index}
                  onClick={() => handleItemClick(item)}
                  style={{
                    cursor: "pointer",
                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9f9f9",
                    borderBottom: "1px solid #eee"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e3f2fd"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#ffffff" : "#f9f9f9"}
                >
                  <td style={{ padding: "10px", display: "flex", alignItems: "center" }}>
                    <span style={{ marginRight: "8px", fontSize: "18px" }}>
                      {item.isDirectory ? "📁" : "📄"}
                    </span>
                    {item.name}
                  </td>
                  <td style={{ padding: "10px" }}>
                    {item.isDirectory ? "-" : formatSize(item.size)}
                  </td>
                  <td style={{ padding: "10px" }}>
                    {formatDate(item.modified)}
                  </td>
                  <td style={{ padding: "10px" }}>
                    {item.isDirectory ? "Folder" : (item.extension || "File")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MainView;
