import React, { useState } from "react";

function InsightBox({ insight }) {
  const [collapsed, setCollapsed] = useState(true);

  if (!insight || typeof insight !== "string") return null;

  const displayText = collapsed
    ? insight.slice(0, 200) + (insight.length > 200 ? "..." : "")
    : insight;

  return (
    <div
      style={{
        marginTop: "15px",
        background: "#0f172a",
        padding: "15px",
        borderRadius: "8px",
        color: "#fff",
        maxWidth: "600px"
      }}
    >
      <strong>Insight:</strong>
      <p style={{ whiteSpace: "pre-line" }}>{displayText}</p>

      {insight.length > 200 && (
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            marginTop: "8px",
            background: "#1e293b",
            color: "#fff",
            border: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          {collapsed ? "Show more" : "Show less"}
        </button>
      )}
    </div>
  );
}

export default InsightBox;