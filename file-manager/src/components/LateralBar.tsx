import React, { useEffect, useState } from "react";
import { CommonFolders } from "../types";

interface LateralBarProps {
  onNavigate: (path: string) => void;
}

const LateralBar: React.FC<LateralBarProps> = ({ onNavigate }) => {
  const [drives, setDrives] = useState<string[]>([]);
  const [folders, setFolders] = useState<CommonFolders | null>(null);

  useEffect(() => {
    const loadData = async () => {
      // Load drives
      const drivesResult = await window.electronAPI.getDrives();
      if (drivesResult.success && drivesResult.data) {
        setDrives(drivesResult.data);
      }

      // Load common folders
      const foldersResult = await window.electronAPI.getCommonFolders();
      if (foldersResult.success && foldersResult.data) {
        setFolders(foldersResult.data);
      }
    };

    loadData();
  }, []);

  const itemStyle: React.CSSProperties = {
    padding: "10px 15px",
    margin: "5px 0",
    cursor: "pointer",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
  };

  const sectionStyle: React.CSSProperties = {
    marginBottom: "20px",
  };

  const headingStyle: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: "bold",
    color: "#666",
    textTransform: "uppercase",
    padding: "10px 15px",
    marginBottom: "5px",
  };

  return (
    <div
      style={{
        width: "25%",
        height: "85vh",
        backgroundColor: "#fafafa",
        borderRight: "1px solid #ddd",
        overflow: "auto",
        padding: "10px",
      }}
    >
      {/* Quick Access Section */}
      <div style={sectionStyle}>
        <div style={headingStyle}>Quick Access</div>
        {folders && (
          <>
            <div
              style={itemStyle}
              onClick={() => onNavigate(folders.home)}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span>🏠</span>
              <span>Home</span>
            </div>
            <div
              style={itemStyle}
              onClick={() => onNavigate(folders.desktop)}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span>🖥️</span>
              <span>Desktop</span>
            </div>
            <div
              style={itemStyle}
              onClick={() => onNavigate(folders.documents)}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span>📄</span>
              <span>Documents</span>
            </div>
            <div
              style={itemStyle}
              onClick={() => onNavigate(folders.downloads)}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span>⬇️</span>
              <span>Downloads</span>
            </div>
            <div
              style={itemStyle}
              onClick={() => onNavigate(folders.pictures)}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span>🖼️</span>
              <span>Pictures</span>
            </div>
            <div
              style={itemStyle}
              onClick={() => onNavigate(folders.music)}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span>🎵</span>
              <span>Music</span>
            </div>
            <div
              style={itemStyle}
              onClick={() => onNavigate(folders.videos)}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span>🎬</span>
              <span>Videos</span>
            </div>
          </>
        )}
      </div>

      {/* Drives Section */}
      <div style={sectionStyle}>
        <div style={headingStyle}>Drives</div>
        {drives.map((drive, index) => (
          <div
            key={index}
            style={itemStyle}
            onClick={() => onNavigate(drive)}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            <span>💾</span>
            <span>{drive}</span>
          </div>
        ))}
        {drives.length === 0 && (
          <div style={{ padding: "10px 15px", fontSize: "12px", color: "#999" }}>
            Loading drives...
          </div>
        )}
      </div>
    </div>
  );
};

export default LateralBar;
