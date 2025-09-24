import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Link as MuiLink } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MainLayout({ children }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            SilentSOS
          </Typography>
          <MuiLink component={Link} to="/" color="inherit" underline="none" sx={{ mx: 1 }}>
            Home
          </MuiLink>
          <MuiLink component={Link} to="/contacts" color="inherit" underline="none" sx={{ mx: 1 }}>
            Contacts
          </MuiLink>
          <MuiLink component={Link} to="/profile" color="inherit" underline="none" sx={{ mx: 1 }}>
            Profile
          </MuiLink>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ p: 3 }}>
        {children}
      </Box>
    </>
  );
}
