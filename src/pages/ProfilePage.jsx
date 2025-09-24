import React, { useEffect, useState } from 'react';
import { Container, Card, CardContent, Typography, Avatar, CircularProgress, Box } from '@mui/material';
import api from '../api/api';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/api/profile/');
        setProfile(res.data);
      } catch (err) {
        console.error('Failed to fetch profile', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!profile) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6">Failed to load profile.</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Card>
        <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ width: 80, height: 80, mr: 2 }}>
            {profile.username ? profile.username.charAt(0).toUpperCase() : 'U'}
          </Avatar>
          <Box>
            <Typography variant="h5">{profile.username}</Typography>
            <Typography variant="body1">{profile.email}</Typography>
            {/* Add more profile fields if available */}
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
