import { useState } from "react";

function UploadPage() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
  };

  return (
    <div
      style={{
        padding: "20px",
        color: "white",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Upload Data</h2>

      {/* UPLOAD CARD */}
      <div
        style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "12px",
          textAlign: "center",
          boxShadow: "0 0 15px rgba(0,0,0,0.4)",
        }}
      >
        {/* DRAG BOX */}
        <label
          style={{
            display: "block",
            padding: "40px",
            border: "2px dashed #38bdf8",
            borderRadius: "10px",
            cursor: "pointer",
            color: "#aaa",
          }}
        >
          📂 Drag & Drop CSV / PDF here <br />
          <span style={{ fontSize: "12px" }}>or click to browse</span>

          <input
            type="file"
            accept=".csv,.pdf"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </label>

        {/* FILE INFO */}
        {file && (
          <div
            style={{
              marginTop: "20px",
              padding: "10px",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "8px",
            }}
          >
            ✅ Selected File: <b>{file.name}</b>
          </div>
        )}

        {/* UPLOAD BUTTON */}
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#38bdf8",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          onClick={() => {
            if (!file) {
              alert("Please select a file first");
              return;
            }

            alert("File ready to upload (backend pending)");
          }}
        >
          Upload
        </button>
      </div>
    </div>
  );
}

export default UploadPage;