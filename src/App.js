import { Routes, Route, Navigate } from "react-router-dom";
import ChatPage from "./pages/ChatPage";
import UploadPage from "./pages/UploadPage";
import Sidebar from "./components/Sidebar";


function App() {
  return (
    <div style={{ display: "flex", background: "#020617" }}>
      
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "20px" }}>
       <Routes>
  <Route path="/" element={<Navigate to="/chat" />} />
  <Route path="/chat" element={<ChatPage />} />
  <Route path="/upload" element={<UploadPage />} />
  
</Routes>
      </div>

    </div>
  );
}

export default App;