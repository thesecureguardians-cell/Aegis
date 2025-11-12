import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Tooltip,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemButton,
  ListItemText,
  Snackbar, // Added for feedback
  Alert, // Added for feedback
} from "@mui/material";
import {
  Home,
  Dashboard,
  Info,
  Contacts,
  PanTool,
  Mic,
  NotificationsActive,
  ArrowBack,
  Menu as MenuIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Step 1: Import useAuth
import api from "../api/api"; // Step 2: Import api client

// This ThemeWrapper can remain the same
const ThemeWrapper = ({ children }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        px: { xs: 2, sm: 3 },
        py: { xs: 2, sm: 3 },
        margin: 0,
        background:
          "linear-gradient(to bottom, #d16ba5, #c777b9, #ba83ca, #aa8fd8, #9a9ae1)",
        color: "white",
        boxSizing: "border-box",
      }}>
      {children}
    </Box>
  );
};

const navItems = [
  { title: "Home", icon: <Home />, link: "/home" },
  { title: "Dashboard", icon: <Dashboard />, link: "/dashboard" },
  { title: "About", icon: <Info />, link: "/about" },
  { title: "Contacts", icon: <Contacts />, link: "/contacts" },
  { title: "Logout", icon: <LogoutIcon />, action: "logout" },
];

const HomePage = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  // NEW: State for showing snackbar feedback
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const navigate = useNavigate();
  const { logout } = useAuth(); // Step 3: Get the logout function from context

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  // NEW: Logout function now uses the context
  const handleLogout = () => {
    logout();
    navigate("/"); // Redirect to login/home page after logout
  };

  // NEW: SOS button now sends an API request
  const handleSOSPress = async () => {
    try {
      // Confirm this endpoint with your friend
      await api.post("/api/sos/trigger/");
      setSnackbar({
        open: true,
        message: "SOS alert sent successfully!",
        severity: "success",
      });
    } catch (error) {
      console.error("Failed to send SOS alert:", error);
      setSnackbar({
        open: true,
        message: "Failed to send SOS alert. Please try again.",
        severity: "error",
      });
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar({ ...snackbar, open: false });
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: "center",
        bgcolor: "#aa8fd8",
        height: "100%",
        color: "white",
      }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        Aegis
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.title} disablePadding>
            <ListItemButton
              component={item.link ? RouterLink : "button"}
              to={item.link}
              onClick={item.action === "logout" ? handleLogout : null}
              sx={{ justifyContent: "center" }}>
              <ListItemIcon sx={{ minWidth: "auto", mr: 1, color: "white" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  // The rest of the JSX is the same, with the addition of the Snackbar component
  return (
    <ThemeWrapper>
      {/* Header */}
      <Box
        component="header"
        sx={{
          display: "flex",
          flexDirection: { xs: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
        }}>
        {/* Back Button + Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}>
          <IconButton onClick={() => navigate(-1)} sx={{ color: "white" }}>
            <ArrowBack />
          </IconButton>

          <Box
            sx={{
              width: { xs: 35, sm: 40 },
              height: { xs: 35, sm: 40 },
              bgcolor: "white",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: { xs: 16, sm: 20 },
              color: "#333",
            }}>
            🛡️
          </Box>

          <Typography
            variant="h5"
            fontWeight="bold"
            fontSize={{ xs: 18, sm: 24 }}>
            Aegis
          </Typography>
        </Box>

        {/* Desktop Navbar */}
        <Box
          sx={{ display: { xs: "none", md: "flex" }, gap: { xs: 1, sm: 2 } }}>
          {navItems.map((item) => (
            <Tooltip key={item.title} title={item.title}>
              <IconButton
                component={item.link ? RouterLink : "button"}
                to={item.link}
                onClick={item.action === "logout" ? handleLogout : null}
                sx={{ color: "white" }}>
                {item.icon}
              </IconButton>
            </Tooltip>
          ))}
        </Box>
        {/* Mobile Nav Toggle */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="end"
          onClick={handleDrawerToggle}
          sx={{ display: { md: "none" }, color: "white" }}>
          <MenuIcon />
        </IconButton>
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        anchor="right"
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
        }}>
        {drawer}
      </Drawer>

      {/* Main Content */}
      <Box
        sx={{
          textAlign: "center",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          mb={2}
          fontSize={{ xs: 28, sm: 36, md: 40 }}>
          Aegis – Silent Safety
        </Typography>

        <Typography variant="subtitle1" mb={6} fontSize={{ xs: 14, sm: 16 }}>
          Trigger discreet emergency alerts using gestures or voice commands
        </Typography>

        {/* SOS Button */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <Button
            onClick={handleSOSPress}
            sx={{
              width: { xs: 140, sm: 160 },
              height: { xs: 140, sm: 160 },
              borderRadius: "50%",
              background: "linear-gradient(135deg, #f21e30ff, #f76d94ff)",
              color: "white",
              fontSize: { xs: 28, sm: 36 },
              fontWeight: "bold",
              boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
              "&:hover": {
                background: "linear-gradient(135deg, #ff0000, #f21e30ff)",
                transform: "scale(1.05)",
                transition: "transform 0.2s",
              },
            }}>
            SOS
          </Button>
        </Box>

        {/* Gesture & Voice Activation */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 6,
            gap: { xs: 0.5, sm: 1 },
            flexWrap: "wrap",
          }}>
          <PanTool sx={{ color: "white", fontSize: { xs: 20, sm: 24 } }} />
          <Mic sx={{ color: "white", fontSize: { xs: 20, sm: 24 } }} />
          <Typography fontSize={{ xs: 12, sm: 16 }}>
            Gesture & Voice Activation
          </Typography>
        </Box>

        {/* How It Works */}
        <Box sx={{ mb: 6, px: { xs: 0, sm: 2 } }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            mb={3}
            fontSize={{ xs: 20, sm: 24 }}>
            How It Works
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "center", sm: "space-between" },
              gap: 2.5,
              flexWrap: "wrap",
            }}>
            {[
              {
                title: "Gesture Recognition",
                icon: <PanTool sx={{ fontSize: { xs: 30, sm: 40 }, mb: 1 }} />,
                desc: "Recognition among facial gestures",
              },
              {
                title: "Voice Command",
                icon: <Mic sx={{ fontSize: { xs: 30, sm: 40 }, mb: 1 }} />,
                desc: "Recognize voice commands discreetly",
              },
              {
                title: "Instant Alert",
                icon: (
                  <NotificationsActive
                    sx={{ fontSize: { xs: 30, sm: 40 }, mb: 1 }}
                  />
                ),
                desc: "Discreetly notify authorities instantly",
              },
            ].map((feature, i) => (
              <Box
                key={i}
                sx={{
                  flex: 1,
                  minWidth: 180,
                  maxWidth: 220,
                  bgcolor: "rgba(255,255,255,0.15)",
                  borderRadius: 3,
                  p: { xs: 2, sm: 3 },
                  textAlign: "center",
                }}>
                {feature.icon}
                <Typography
                  fontWeight="bold"
                  mb={1}
                  fontSize={{ xs: 14, sm: 16 }}>
                  {feature.title}
                </Typography>
                <Typography fontSize={{ xs: 10, sm: 12 }}>
                  {feature.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Status */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <Box
            sx={{
              width: { xs: 14, sm: 20 },
              height: { xs: 14, sm: 20 },
              bgcolor: "#10b981",
              borderRadius: "50%",
              mr: 1,
            }}
          />
          <Typography fontSize={{ xs: 12, sm: 14 }}>
            Listening for SOS triggers...
          </Typography>
        </Box>
      </Box>
      {/* NEW: Snackbar for user feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </ThemeWrapper>
  );
};

export default HomePage;
