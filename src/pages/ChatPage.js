import { useState } from "react";
import QueryBox from "../components/QueryBox";
import ChartView from "../components/ChartView";
import InsightBox from "../components/InsightBox";
import { sendQuery } from "../services/api";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleQuery = async (query) => {
    if (!query) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { type: "user", text: query }
    ]);

    setLoading(true);

    try {
      const res = await sendQuery(query);

      // Add AI response
      setMessages((prev) => [
        ...prev,
        { type: "ai", data: res.data }
      ]);

    } catch (error) {
      console.error("API Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          data: {
            insight: "⚠️ Something went wrong while fetching data."
          }
        }
      ]);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>

      {/* HEADER */}
      <div
        style={{
          textAlign: "center",
          marginTop: "40px",
          marginBottom: "30px"
        }}
      >
        <h1 style={{ marginBottom: "10px" }}>Ask Your Data</h1>
        <p style={{ color: "#94a3b8", fontSize: "14px" }}>
          Ask questions like:
        </p>
        <p style={{ color: "#38bdf8", fontStyle: "italic" }}>
          "Total revenue by region"
        </p>
      </div>

      {/* CHAT AREA */}
      <div style={{ marginTop: "20px", paddingBottom: "120px" }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: "20px" }}>

            {/* USER MESSAGE */}
            {msg.type === "user" && (
              <div
                style={{
                  background: "#1976d2",
                  padding: "10px",
                  borderRadius: "10px",
                  width: "fit-content",
                  marginLeft: "auto"
                }}
              >
                {msg.text}
              </div>
            )}

            {/* AI MESSAGE */}
            {msg.type === "ai" && (
              <div
                style={{
                  background: "#1e293b",
                  padding: "15px",
                  borderRadius: "10px"
                }}
              >
                {msg.data?.data && (
  <ChartView
    chartType={msg.data.chartType}
    data={msg.data.data}
    xAxis={msg.data.xAxis}
    yAxis={msg.data.yAxis}
  />
)}

                {msg.data?.insight && (
                  <InsightBox insight={msg.data.insight} />
                )}
              </div>
            )}

          </div>
        ))}

        {loading && (
          <div style={{ color: "#aaa" }}>
            AI is generating chart...
          </div>
        )}
      </div>

      {/* INPUT BOX */}
      <QueryBox onQuery={handleQuery} />

    </div>
  );
}

export default ChatPage;