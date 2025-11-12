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
  Grid,
  Paper,
} from "@mui/material";
import {
  Home,
  Dashboard,
  Info,
  Contacts,
  Gesture,
  Mic,
  NotificationsActive,
  ArrowBack,
  Menu as MenuIcon,
} from "@mui/icons-material";
import {
  BrowserRouter,
  Link as RouterLink,
  useNavigate,
} from "react-router-dom";

// The ThemeWrapper provided by the user, adapted to provide a background and base styles.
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
        boxSizing: "border-box", // Ensures padding is included in the element's total width and height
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
];

const AboutPage = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const features = [
    {
      icon: (
        <Gesture
          sx={{ fontSize: { xs: 40, sm: 50, md: 60 }, color: "white" }}
        />
      ),
      title: "Gesture Recognition",
      description:
        "Send alerts using simple hand gestures without drawing attention.",
    },
    {
      icon: (
        <Mic sx={{ fontSize: { xs: 40, sm: 50, md: 60 }, color: "white" }} />
      ),
      title: "Voice Command",
      description:
        "Trigger alerts with specific voice commands quickly and discreetly.",
    },
    {
      icon: (
        <NotificationsActive
          sx={{ fontSize: { xs: 40, sm: 50, md: 60 }, color: "white" }}
        />
      ),
      title: "Instant Alert",
      description:
        "Notify your emergency contacts immediately in any situation.",
    },
  ];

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
              component={RouterLink}
              to={item.link}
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

  return (
    <ThemeWrapper>
      {/* Header */}
      <Box
        component="header"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
        }}>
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
                component={RouterLink}
                to={item.link}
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
        }}>
               {" "}
        <Typography
          variant="h3"
          fontWeight="bold"
          mb={3}
          sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" } }}>
                    About Aegis        {" "}
        </Typography>
               {" "}
        <Typography
          variant="body1"
          mb={4}
          sx={{
            maxWidth: 700,
            margin: "0 auto",
            fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
          }}>
                    Aegis is a silent safety app designed to help you discreetly
          send emergency alerts using gestures or voice commands. When
          you can’t shout, your system can do it for you.        {" "}
        </Typography>
               {" "}
        <Typography
          variant="h5"
          fontWeight="bold"
          mb={3}
          sx={{ fontSize: { xs: "1.2rem", sm: "1.4rem", md: "1.6rem" } }}>
                    Key Features        {" "}
        </Typography>
               {" "}
        <Grid container spacing={3} justifyContent="center" mb={6}>
                   {" "}
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
                           {" "}
              <Paper
                elevation={3}
                sx={{
                  p: { xs: 0.5, sm: 2 },
                  borderRadius: 3,
                  background: "rgba(255, 255, 255, 0.15)",
                  color: "white",
                  textAlign: "center",
                  height: "100%",
                }}>
                                {feature.icon}               {" "}
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  mt={2}
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.1rem", md: "1.25rem" },
                  }}>
                                    {feature.title}               {" "}
                </Typography>
                               {" "}
                <Typography
                  variant="body2"
                  mt={1}
                  sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" } }}>
                                    {feature.description}               {" "}
                </Typography>
                             {" "}
              </Paper>
                         {" "}
            </Grid>
          ))}
                 {" "}
        </Grid>
               {" "}
        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
          sx={{ fontSize: { xs: "1.2rem", sm: "1.4rem", md: "1.6rem" } }}>
                    Why it Matters        {" "}
        </Typography>
               {" "}
        <Typography
          variant="body1"
          mb={4}
          sx={{
            maxWidth: 700,
            margin: "0 auto",
            fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
          }}>
                    Personal safety is critical. Aegis ensures that you can send
          help quickly without drawing attention to yourself. It's
          ideal for everyday safety, travel, or emergency situations.
                 {" "}
        </Typography>
               {" "}
        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
          sx={{ fontSize: { xs: "1.2rem", sm: "1.4rem", md: "1.6rem" } }}>
                    Our Team        {" "}
        </Typography>
               {" "}
        <Typography
          variant="body1"
          mb={4}
          sx={{ fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" } }}>
                    Aryan, Ashmit, Badal        {" "}
        </Typography>
               {" "}
        <Typography
          variant="body2"
          sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" } }}>
                    Made with ♥ using React & MUI        {" "}
        </Typography>
             {" "}
      </Box>
    </ThemeWrapper>
  );
};

export default AboutPage;
