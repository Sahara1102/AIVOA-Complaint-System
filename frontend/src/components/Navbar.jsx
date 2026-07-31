import { AppBar, Toolbar, Typography } from "@mui/material";

function Navbar() {
  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        backgroundColor: "#1976d2",
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: "1.4rem",
          }}
        >
          AIVOA Complaint Management System
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;