import { Link, useLocation } from "react-router-dom";
import ChatIcon from "@mui/icons-material/Chat";
import UploadFileIcon from "@mui/icons-material/UploadFile";


function Sidebar() {
  const location = useLocation();

  // Helper function to render each menu item
  const menuItem = (path, label, Icon) => {
    const active = location.pathname === path;

    return (
      <Link to={path} style={{ textDecoration: "none" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            background: active ? "#1976d2" : "transparent",
            color: active ? "white" : "#aaa",
            cursor: "pointer",
            transition: "0.2s",
          }}
        >
          <Icon />
          {label}
        </div>
      </Link>
    );
  };

  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "#0f172a",
        padding: "20px",
        color: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>AI BI</h2>

      {menuItem("/", "Chat", ChatIcon)}
      {menuItem("/upload", "Upload", UploadFileIcon)}
     
    </div>
  );
}

export default Sidebar;