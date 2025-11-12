import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Switch,
  AppBar,
  Toolbar,
  styled,
  ThemeProvider,
  createTheme,
  Snackbar,
  Alert,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  CircularProgress, // Added for loading state
} from "@mui/material";
import { Mic, Menu as MenuIcon } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import api from "../api/api"; // Step 1: Import our API client

// This ThemeWrapper can remain the same
const ThemeWrapper = ({ children }) => {
  const theme = createTheme({
    palette: {
      text: {
        primary: "#3C3B3D",
        secondary: "#5E5B60",
      },
      background: {
        default: "#FCEFF5",
      },
    },
  });
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

// This CustomSwitch can remain the same
const CustomSwitch = styled(Switch)(({ theme }) => ({
  padding: 8,
  width: 64,
  height: 48,
  "& .MuiSwitch-track": {
    borderRadius: 22 / 2,
    backgroundColor: "rgba(0,0,0,0.2)",
    opacity: 1,
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "none",
    width: 24,
    height: 24,
    margin: "6px",
  },
  "& .Mui-checked + .MuiSwitch-track": {
    backgroundColor: "#a855f7",
    opacity: 1,
  },
  "& .Mui-checked .MuiSwitch-thumb": {
    transform: "translateX(16px)",
  },
}));

// NEW: PermissionCard now accepts checked and onChange to be controlled
const PermissionCard = ({ permissionName, checked, onChange }) => (
  <Box
    sx={{
      background: "#E1D5F4",
      borderRadius: "16px",
      boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.1)",
      p: 3,
      textAlign: "center",
      transition: "transform 0.3s ease",
      "&:hover": {
        transform: "scale(1.05)",
      },
    }}>
    <Typography variant="h6" fontWeight="600" color="text.secondary" mb={2}>
      ‘Aegis‘ requires access to {permissionName}
    </Typography>
    <CustomSwitch checked={checked} onChange={onChange} />
  </Box>
);

const navItems = [
  { text: "HOME", path: "/home" },
  { text: "DASHBOARD", path: "/dashboard" },
  { text: "ABOUT", path: "/about" },
  { text: "CONTACT", path: "/contacts" },
];

const DashboardPage = () => {
  // NEW: State for loading, secret phrase, and permissions
  const [loading, setLoading] = useState(true);
  const [secretPhrase, setSecretPhrase] = useState("");
  const [permissions, setPermissions] = useState({
    microphone: false,
    camera: false,
    location: false,
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  // NEW: Fetch user settings when the page loads
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        // Confirm this endpoint with your friend
        const response = await api.get("/api/settings/");
        setSecretPhrase(response.data.secret_phrase || "");
        setPermissions(
          response.data.permissions || {
            microphone: false,
            camera: false,
            location: false,
          }
        );
      } catch (error) {
        console.error("Failed to fetch settings:", error);
        setSnackbar({
          open: true,
          message: "Could not load settings.",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  // NEW: Update phrase logic now talks to the backend
  const handleUpdatePhrase = async () => {
    try {
      await api.patch("/api/settings/", { secret_phrase: secretPhrase });
      setSnackbar({
        open: true,
        message: "Phrase updated successfully!",
        severity: "success",
      });
    } catch (error) {
      console.error("Failed to update phrase:", error);
      setSnackbar({
        open: true,
        message: "Failed to update phrase.",
        severity: "error",
      });
    }
  };

  // NEW: Handle permission changes and save to backend
  const handlePermissionChange = async (permissionName) => {
    const newPermissions = {
      ...permissions,
      [permissionName]: !permissions[permissionName],
    };
    setPermissions(newPermissions); // Update UI immediately for responsiveness

    try {
      await api.patch("/api/settings/", { permissions: newPermissions });
      setSnackbar({
        open: true,
        message: `${permissionName} permission updated.`,
        severity: "success",
      });
    } catch (error) {
      console.error("Failed to update permissions:", error);
      setSnackbar({
        open: true,
        message: "Failed to save permission change.",
        severity: "error",
      });
      // Revert UI change on failure
      setPermissions(permissions);
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar({ ...snackbar, open: false });
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{ textAlign: "center", bgcolor: "#FCEFF5", height: "100%" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        Aegis
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={item.path}
              sx={{ textAlign: "center" }}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeWrapper>
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          background:
            "linear-gradient(to bottom, #d16ba5, #c777b9, #ba83ca, #aa8fd8, #9a9ae1)",
          fontFamily: "sans-serif",
        }}>
        {/* Header remains the same */}
        <AppBar
          position="static"
          elevation={2}
          sx={{
            background: "linear-gradient(to right, #8b5cf6, #d946ef, #ec4899)",
          }}>
          <Toolbar
            sx={{ justifyContent: "space-between", px: { xs: 2, sm: 4 } }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="h5" fontWeight="bold">
                🛡️ Aegis
              </Typography>
            </Box>
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4 }}>
              <Button component={RouterLink} to="/home" color="inherit">
                HOME
              </Button>
              <Button
                component={RouterLink}
                to="/dashboard"
                color="inherit"
                sx={{
                  borderBottom: 2,
                  borderRadius: 0,
                  pb: 0.5,
                  fontWeight: "bold",
                }}>
                DASHBOARD
              </Button>
              <Button component={RouterLink} to="/about" color="inherit">
                ABOUT
              </Button>
              <Button component={RouterLink} to="/contacts" color="inherit">
                CONTACT
              </Button>
            </Box>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: "none" } }}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        <nav>
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: "block", md: "none" },
              "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
            }}>
            {drawer}
          </Drawer>
        </nav>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: { xs: 4, sm: 6 },
            px: 2,
          }}>
          {loading ? ( // NEW: Show loader while fetching data
            <CircularProgress sx={{ color: "white", mt: 4 }} />
          ) : (
            <>
              <Box
                sx={{
                  background: "#E1D5F4",
                  borderRadius: "16px",
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.1)",
                  p: { xs: 3, sm: 4 },
                  width: "84%",
                  maxWidth: "512px",
                  mb: 5,
                }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 2,
                  }}>
                  <Mic sx={{ color: "text.secondary" }} />
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    color="text.primary">
                    Secret Voice Phrase
                  </Typography>
                </Box>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Enter your secret phrase..."
                  value={secretPhrase} // NEW: Controlled component
                  onChange={(e) => setSecretPhrase(e.target.value)} // NEW: Controlled component
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      backgroundColor: "white",
                      "& fieldset": { borderColor: "rgba(128, 90, 213, 0.5)" },
                      "&:hover fieldset": { borderColor: "#805ad5" },
                      "&.Mui-focused fieldset": {
                        borderColor: "#805ad5",
                        borderWidth: "2px",
                      },
                    },
                  }}
                />
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleUpdatePhrase}
                  sx={{
                    mt: 2.5,
                    fontWeight: "bold",
                    py: 1.5,
                    borderRadius: "24px",
                    color: "#333",
                    backgroundColor: "white",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      backgroundColor: "#f0f0f0",
                      transform: "scale(1.02)",
                      boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
                    },
                  }}>
                  UPDATE PHRASE
                </Button>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                    md: "1fr 1fr 1fr",
                  },
                  gap: 4,
                  width: "100%",
                  maxWidth: "1024px",
                }}>
                {/* NEW: Permissions are now rendered from state */}
                <PermissionCard
                  permissionName="Microphone"
                  checked={permissions.microphone}
                  onChange={() => handlePermissionChange("microphone")}
                />
                <PermissionCard
                  permissionName="Camera"
                  checked={permissions.camera}
                  onChange={() => handlePermissionChange("camera")}
                />
                <PermissionCard
                  permissionName="Location"
                  checked={permissions.location}
                  onChange={() => handlePermissionChange("location")}
                />
              </Box>
            </>
          )}
        </Box>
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
      </Box>
    </ThemeWrapper>
  );
};

export default DashboardPage;
