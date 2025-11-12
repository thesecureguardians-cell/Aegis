import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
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
  CircularProgress,
  Tooltip,
  Drawer,
  ListItemButton,
  ListItemIcon,
} from "@mui/material";
import {
  Add,
  Edit,
  Delete,
  Home,
  Dashboard,
  Info,
  Contacts,
  ArrowBack,
  Menu as MenuIcon,
} from "@mui/icons-material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import api from "../api/api"; // Step 1: Import our configured API client

// This ThemeWrapper and navItems can remain the same.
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

const navItems = [
  { title: "Home", icon: <Home />, link: "/home" },
  { title: "Dashboard", icon: <Dashboard />, link: "/dashboard" },
  { title: "About", icon: <Info />, link: "/about" },
  { title: "Contacts", icon: <Contacts />, link: "/contacts" },
];

const ContactsPage = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  // NEW: Fetch contacts from the backend on mount
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        // Confirm this endpoint with your friend
        const response = await api.get("/api/contacts/");
        setContacts(response.data);
      } catch (error) {
        console.error("Failed to fetch contacts:", error);
        setSnack({
          open: true,
          message: "Could not load contacts.",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  // REMOVED: saveToLocalStorage function is no longer needed.

  // NEW: handleSave now talks to the backend
  const handleSave = async () => {
    if (form.name.trim() === "" || form.phone.trim() === "") {
      setSnack({
        open: true,
        message: "Name and phone are required",
        severity: "error",
      });
      return;
    }

    try {
      if (editingContact) {
        // UPDATE an existing contact
        const response = await api.put(
          `/api/contacts/${editingContact.id}/`,
          form
        );
        setContacts(
          contacts.map((c) => (c.id === editingContact.id ? response.data : c))
        );
        setSnack({
          open: true,
          message: "Contact updated",
          severity: "success",
        });
      } else {
        // CREATE a new contact
        const response = await api.post("/api/contacts/", form);
        setContacts([...contacts, response.data]);
        setSnack({ open: true, message: "Contact added", severity: "success" });
      }

      setDialogOpen(false);
      setForm({ name: "", phone: "", email: "" });
      setEditingContact(null);
    } catch (error) {
      console.error("Failed to save contact:", error);
      setSnack({
        open: true,
        message: "Failed to save contact.",
        severity: "error",
      });
    }
  };

  // NEW: handleDelete now talks to the backend
  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/contacts/${id}/`);
      setContacts(contacts.filter((c) => c.id !== id));
      setSnack({ open: true, message: "Contact deleted", severity: "success" });
    } catch (error) {
      console.error("Failed to delete contact:", error);
      setSnack({
        open: true,
        message: "Failed to delete contact.",
        severity: "error",
      });
    }
  };

  const openDialog = (contact = null) => {
    if (contact) {
      setEditingContact(contact);
      setForm({
        name: contact.name,
        phone: contact.phone,
        email: contact.email,
      });
    } else {
      setEditingContact(null);
      setForm({ name: "", phone: "", email: "" });
    }
    setDialogOpen(true);
  };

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

  // The rest of the JSX return statement is identical and does not need to change.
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
      <Box sx={{ width: "100%", maxWidth: 600, mx: "auto", flex: 1 }}>
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", textAlign: "center" }}>
          Emergency Contacts
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CircularProgress color="inherit" />
          </Box>
        ) : contacts.length === 0 ? (
          <Typography sx={{ textAlign: "center", mt: 2 }}>
            No contacts added yet.
          </Typography>
        ) : (
          <List>
            {contacts.map((contact) => (
              <ListItem
                key={contact.id}
                sx={{
                  bgcolor: "rgba(255,255,255,0.1)",
                  mb: 1,
                  borderRadius: 2,
                }}>
                <ListItemText
                  primary={contact.name}
                  secondary={`${contact.phone}${
                    contact.email ? ` | ${contact.email}` : ""
                  }`}
                  primaryTypographyProps={{ style: { color: "white" } }}
                  secondaryTypographyProps={{
                    style: { color: "rgba(255,255,255,0.8)" },
                  }}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    onClick={() => openDialog(contact)}
                    sx={{ color: "white" }}>
                    <Edit />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDelete(contact.id)}
                    sx={{ color: "white" }}>
                    <Delete />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        )}

        <Fab
          color="primary"
          aria-label="add"
          onClick={() => openDialog()}
          sx={{
            position: "fixed",
            bottom: 32,
            right: 32,
            background: "#9a9ae1",
            "&:hover": { background: "#aa8fd8" },
          }}>
          <Add />
        </Fab>

        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          PaperProps={{
            sx: {
              background:
                "linear-gradient(to bottom, #d16ba5, #c777b9, #ba83ca, #aa8fd8, #9a9ae1)",
              color: "white",
              borderRadius: 3,
              backdropFilter: "blur(6px)",
              minWidth: { xs: "90%", sm: "400px" },
            },
          }}>
          <DialogTitle sx={{ color: "white" }}>
            {editingContact ? "Edit Contact" : "Add Contact"}
          </DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Name"
              fullWidth
              InputLabelProps={{ style: { color: "white" } }}
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "#eee" },
                },
                mb: 2,
              }}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <TextField
              margin="dense"
              label="Phone"
              fullWidth
              InputLabelProps={{ style: { color: "white" } }}
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "#eee" },
                },
                mb: 2,
              }}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <TextField
              margin="dense"
              label="Email"
              fullWidth
              InputLabelProps={{ style: { color: "white" } }}
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "#eee" },
                },
              }}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setDialogOpen(false)}
              sx={{ color: "white" }}>
              Cancel
            </Button>
            <Button onClick={handleSave} sx={{ color: "white" }}>
              Save
            </Button>
          </DialogActions>
        </Dialog>

        <Snackbar
          open={snack.open}
          autoHideDuration={3000}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          message={snack.message}
        />
      </Box>
    </ThemeWrapper>
  );
};

export default ContactsPage;
