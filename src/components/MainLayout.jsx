import React from "react";
import { Box } from "@mui/material";

export default function MainLayout({ children }) {

  return (
    <Box
      sx={{ minHeight: "100vh", backgroundColor: "#121212", color: "white" }}>
      {/* Main content */}
      <Box
        component="main"
        sx={{
          minHeight: "100vh", // fill screen
          backgroundColor: "#121212", // or any page bg
        }}>
        {children}
      </Box>
    </Box>
  );
}
