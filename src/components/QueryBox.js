import { useState } from "react";

function QueryBox({ onQuery }) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (!query.trim()) return;
    onQuery(query);
    setQuery("");
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "280px",
        right: "20px",
        display: "flex",
        gap: "10px",
        background: "#0f172a",
        padding: "10px",
        borderRadius: "12px",
        border: "1px solid #1e293b",
      }}
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask your data (e.g., revenue by region)"
        style={{
          flex: 1,
          padding: "12px",
          borderRadius: "8px",
          border: "none",
          outline: "none",
          background: "#020617",
          color: "white",
          right:"280"
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          background: "#1976d2",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          color: "white",
          cursor: "pointer",
        }}
      >
        Ask
      </button>
    </div>
  );
}

export default QueryBox;