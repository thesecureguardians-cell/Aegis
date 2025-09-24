import React, { useState } from 'react';
import { Container, Fab, Snackbar, Alert } from '@mui/material';
import api from '../api/api';

export default function HomePage() {
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  const handleSOS = async () => {
    try {
      await api.post('/api/sos/trigger/');
      setSnack({ open: true, message: 'SOS triggered successfully!', severity: 'success' });
    } catch (err) {
      console.error('Failed to trigger SOS', err);
      setSnack({ open: true, message: 'Failed to trigger SOS. Please try again.', severity: 'error' });
    }
  };

  return (
    <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' }}>
      <Fab
        color="error"
        size="large"
        onClick={handleSOS}
        sx={{
          width: 200,
          height: 200,
          fontSize: '2rem',
          fontWeight: 'bold',
        }}
      >
        SOS
      </Fab>
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
      >
        <Alert onClose={() => setSnack((s) => ({ ...s, open: false }))} severity={snack.severity} sx={{ width: '100%' }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
