import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Alert,
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Step 1: Import useAuth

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

const SignupPage = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false); // NEW: Loading state
  const navigate = useNavigate();
  const { register } = useAuth(); // Step 2: Get the register function

  // NEW: handleSubmit now uses the register function from AuthContext
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Client-side validation remains the same
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setIsLoading(true);

    try {
      const success = await register(form.username, form.email, form.password);
      if (success) {
        // On successful registration, redirect to the login page
        navigate("/login");
      }
    } catch (err) {
      // The register function throws an error on failure
      setError("An account with this username or email may already exist.");
      console.error("Signup failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // The entire JSX return statement is perfect and only needs one small change to the button.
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
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
          }}>
          Sign Up
        </Typography>
        <Box
          sx={{
            width: "100%",
            maxWidth: { xs: "320px", sm: "400px", md: "450px" },
            background: "rgba(255,255,255,0.15)",
            borderRadius: 3,
            p: { xs: 3, sm: 4 },
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            backdropFilter: "blur(6px)",
          }}>
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 2,
                borderRadius: 2,
                bgcolor: "rgba(255,0,0,0.2)",
                color: "white",
              }}>
              {error}
            </Alert>
          )}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Username"
              fullWidth
              margin="normal"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              InputLabelProps={{ style: { color: "#fff" } }}
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "#eee" },
                },
              }}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              InputLabelProps={{ style: { color: "#fff" } }}
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "#eee" },
                },
              }}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              InputLabelProps={{ style: { color: "#fff" } }}
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "#eee" },
                },
              }}
            />
            <TextField
              label="Confirm Password"
              type="password"
              fullWidth
              margin="normal"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              required
              InputLabelProps={{ style: { color: "#fff" } }}
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "#eee" },
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isLoading} // NEW: Disable button while loading
              sx={{
                borderRadius: "30px",
                bgcolor: "white",
                color: "black",
                py: 1.5,
                mt: 2,
                fontWeight: "bold",
                fontSize: { xs: "0.95rem", sm: "1rem", md: "1.1rem" },
                "&:hover": { bgcolor: "#f0f0f0" },
              }}>
              {isLoading ? "Signing Up..." : "Sign Up"}{" "}
              {/* NEW: Change button text */}
            </Button>
          </form>
          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Typography variant="body2" sx={{ color: "white" }}>
              Already have an account?{" "}
              <Link
                to="/login"
                style={{ color: "#fff", textDecoration: "underline" }}>
                Log In
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeWrapper>
  );
};

export default SignupPage;
