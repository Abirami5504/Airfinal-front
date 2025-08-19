import React, { useContext, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { AuthContext } from "../auth/AuthContext";

const Navbar = () => {
  const { logout, userInfo } = useContext(AuthContext);
  const navigate = useNavigate();
  const [userAnchorEl, setUserAnchorEl] = useState(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const openUserMenu = (e) => setUserAnchorEl(e.currentTarget);
  const closeUserMenu = () => setUserAnchorEl(null);

  // Helper: get initials from user name or email
  const getInitials = (nameOrEmail) => {
    if (!nameOrEmail) return "";
    const words = nameOrEmail.trim().split(" ");
    if (words.length === 1) return words[0].charAt(0).toUpperCase();
    return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
  };

  return (
    <AppBar
      position="sticky"
      color="primary"
      sx={{ background: "linear-gradient(90deg,#1976d2,#00bcd4)" }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          {/* Left: AeroFly Brand */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FlightTakeoffIcon sx={{ mr: 1 }} />
            <Typography
              variant="h6"
              noWrap
              component={RouterLink}
              to="/dashboard"
              sx={{
                fontWeight: 700,
                color: "inherit",
                textDecoration: "none",
              }}
            >
              ✈️ AeroFly
            </Typography>
          </Box>

          {/* Right: My Bookings + Profile */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            {userInfo && (
              <Button
                component={RouterLink}
                to="/my-bookings"
                color="inherit"
                sx={{ mr: 2 }}
              >
                My Bookings
              </Button>
            )}

            {userInfo && (
              <>
                <Tooltip title={userInfo.name || userInfo.email || "User"}>
                  <IconButton
                    onClick={openUserMenu}
                    sx={{ p: 0 }}
                    size="small"
                    aria-controls={userAnchorEl ? "profile-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={userAnchorEl ? "true" : undefined}
                  >
                    <Avatar>
                      {getInitials(userInfo.name || userInfo.email)}
                    </Avatar>
                  </IconButton>
                </Tooltip>
                <Menu
                  anchorEl={userAnchorEl}
                  open={Boolean(userAnchorEl)}
                  onClose={closeUserMenu}
                  id="profile-menu"
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  PaperProps={{
                    elevation: 3,
                    sx: { mt: 1.5, minWidth: 180 },
                  }}
                >
                  <MenuItem disabled sx={{ fontWeight: "bold" }}>
                    {userInfo.name || userInfo.email}
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      closeUserMenu();
                      navigate("/profile");
                    }}
                  >
                    Profile
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      closeUserMenu();
                      handleLogout();
                    }}
                  >
                    Logout
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
