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

const LoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth(); // Step 2: Get the login function from our context

  // NEW: handleSubmit now uses the login function from AuthContext
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const success = await login(form.username, form.password);
      if (success) {
        navigate("/home"); // Redirect to the home page on successful login
      }
    } catch (err) {
      // The login function in AuthContext throws an error on failure
      setError("Invalid username or password. Please try again.");
      console.error("Login failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // The entire JSX return statement below is perfect and does not need to change.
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
          Login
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
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isLoading}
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
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Typography variant="body2" sx={{ color: "white" }}>
              Don't have an account?{" "}
              <Link
                to="/signup"
                style={{ color: "#fff", textDecoration: "underline" }}>
                Sign up
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeWrapper>
  );
};

export default LoginPage;
