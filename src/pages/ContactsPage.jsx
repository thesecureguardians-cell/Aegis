import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  Snackbar,
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";
import api from "../api/api";

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [snack, setSnack] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/contacts/");
      setContacts(res.data);
    } catch (err) {
      console.error("Failed to fetch contacts", err);
      setSnack({ open: true, message: "Failed to load contacts", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingContact) {
        await api.put(`/api/contacts/${editingContact.id}/`, form);
        setSnack({ open: true, message: "Contact updated", severity: "success" });
      } else {
        await api.post("/api/contacts/", form);
        setSnack({ open: true, message: "Contact added", severity: "success" });
      }
      fetchContacts();
      setDialogOpen(false);
      setForm({ name: "", phone: "", email: "" });
      setEditingContact(null);
    } catch (err) {
      console.error("Failed to save contact", err);
      setSnack({ open: true, message: "Failed to save contact", severity: "error" });
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/contacts/${id}/`);
      setSnack({ open: true, message: "Contact deleted", severity: "success" });
      fetchContacts();
    } catch (err) {
      console.error("Failed to delete contact", err);
      setSnack({ open: true, message: "Failed to delete contact", severity: "error" });
    }
  };

  const openDialog = (contact = null) => {
    if (contact) {
      setEditingContact(contact);
      setForm({ name: contact.name, phone: contact.phone, email: contact.email });
    } else {
      setEditingContact(null);
      setForm({ name: "", phone: "", email: "" });
    }
    setDialogOpen(true);
  };

  if (loading) return <CircularProgress />;

  return (
    <Container>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Emergency Contacts
        </Typography>
        <List>
          {contacts.map((contact) => (
            <ListItem key={contact.id}>
              <ListItemText
                primary={contact.name}
                secondary={`${contact.phone} | ${contact.email}`}
              />
              <ListItemSecondaryAction>
                <IconButton onClick={() => openDialog(contact)}>
                  <Edit />
                </IconButton>
                <IconButton onClick={() => handleDelete(contact.id)}>
                  <Delete />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
        <Fab
          color="primary"
          aria-label="add"
          onClick={() => openDialog()}
          sx={{ position: "fixed", bottom: 16, right: 16 }}
        >
          <Add />
        </Fab>
      </Box>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>{editingContact ? "Edit Contact" : "Add Contact"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Name"
            fullWidth
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Phone"
            fullWidth
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Email"
            fullWidth
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        message={snack.message}
      />
    </Container>
  );
}
