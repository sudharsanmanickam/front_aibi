import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="transparent" elevation={1}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          AI BI Dashboard
        </Typography>

        <Button color="primary" onClick={() => navigate("/")}>
          Chat
        </Button>

        <Button color="primary" onClick={() => navigate("/upload")}>
          Upload
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;