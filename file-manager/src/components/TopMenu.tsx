import React from "react";

interface TopMenuProps {
  currentPath: string;
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
  onUp: () => void;
}

const TopMenu: React.FC<TopMenuProps> = ({
  currentPath,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  onUp,
}) => {
  const buttonStyle = (enabled: boolean) => ({
    padding: "8px 16px",
    margin: "0 5px",
    backgroundColor: enabled ? "#2196F3" : "#cccccc",
    color: enabled ? "white" : "#666666",
    border: "none",
    borderRadius: "4px",
    cursor: enabled ? "pointer" : "not-allowed",
    fontSize: "14px",
    fontWeight: "bold",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "15vh",
        width: "100%",
        backgroundColor: "#f5f5f5",
        borderBottom: "2px solid #ddd",
        padding: "0 20px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          onClick={onBack}
          disabled={!canGoBack}
          style={buttonStyle(canGoBack)}
          title="Go back"
        >
          ◀ Back
        </button>
        <button
          onClick={onForward}
          disabled={!canGoForward}
          style={buttonStyle(canGoForward)}
          title="Go forward"
        >
          Forward ▶
        </button>
        <button
          onClick={onUp}
          disabled={!currentPath}
          style={buttonStyle(!!currentPath)}
          title="Go up one level"
        >
          ⬆ Up
        </button>
      </div>

      <div
        style={{
          flex: 1,
          margin: "0 20px",
          padding: "10px 15px",
          backgroundColor: "white",
          border: "1px solid #ccc",
          borderRadius: "4px",
          fontSize: "14px",
          fontFamily: "monospace",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
        title={currentPath}
      >
        {currentPath || "Loading..."}
      </div>

      <div style={{ fontSize: "20px", fontWeight: "bold", color: "#2196F3" }}>
        FileManager
      </div>
    </div>
  );
};

export default TopMenu;
