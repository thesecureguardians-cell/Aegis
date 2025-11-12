import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import image from "../assets/imgg.png";

export default function LandingPage() {
  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: { xs: 2, sm: 4, md: 6 },
        py: { xs: 4, sm: 6, md: 8 },
        margin: 0,
        background:
          "linear-gradient(to bottom, #d16ba5, #c777b9, #ba83ca, #aa8fd8, #9a9ae1)",
        color: "white",
      }}>
      {/* App name */}
      <Typography
        variant="h3"
        sx={{
          fontWeight: "bold",
          mb: 2,
          fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
        }}>
        Aegis
      </Typography>

      {/* Welcome message */}
      <Typography
        variant="h1"
        sx={{
          fontWeight: "bold",
          fontSize: { xs: "2rem", sm: "4rem", md: "6rem" }, // <-- increase as needed
          lineHeight: 1.1,
          mb: 2,
        }}>
        Welcome to Aegis!
      </Typography>

      {/* Subtitle */}
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: "bold",
          fontSize: { xs: "1rem", sm: "1.25rem", md: "1.5rem" },
          mb: 4,
        }}>
        AI-Powered Silent Alerts. When you can’t shout, your system does.
      </Typography>

      {/* Illustration */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          mb: 6,
          width: "100%",
          maxWidth: { xs: "180px", sm: "220px", md: "250px" },
        }}>
        <img
          src={image}
          alt="Illustration"
          style={{ width: "100%", height: "auto" }}
        />
      </Box>

      {/* Buttons */}
      <Button
        variant="contained"
        component={RouterLink}
        to="/signup"
        sx={{
          bgcolor: "white",
          color: "black",
          borderRadius: "30px",
          px: { xs: 3, sm: 4, md: 5 },
          py: { xs: 1, sm: 1.5, md: 2 },
          mb: 2,
          fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
          "&:hover": { bgcolor: "#f0f0f0" },
        }}>
        Create Account
      </Button>

      <Button
        variant="outlined"
        component={RouterLink}
        to="/login"
        sx={{
          color: "white",
          borderColor: "white",
          borderRadius: "30px",
          px: { xs: 6, sm: 10, md: 11 },
          py: { xs: 1, sm: 1.5, md: 1.5 },
          fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
        }}>
        Log In
      </Button>
    </Box>
  );
}
