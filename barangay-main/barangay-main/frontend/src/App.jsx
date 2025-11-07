import React, { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container, Box } from "@mui/material";
import { Logout } from "@mui/icons-material";

// ✅ Import Pages
import ResidentsPage from "./pages/ResidentsPage";
import HouseholdsPage from "./pages/HouseholdsPage";
import IncidentsPage from "./pages/IncidentsPage";
import DocumentsPage from "./pages/DocumentsPage";
import CertificatePage from "./pages/CertificatePage";
import LoginPage from "./pages/LoginPage";
import UsersPage from "./pages/UsersPage";
import { getCurrentUser, logout, verifyToken } from "./api/authApi";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in on app load
    const checkAuth = async () => {
      const currentUser = getCurrentUser();
      if (currentUser) {
        // Verify token is still valid
        const verifiedUser = await verifyToken();
        if (verifiedUser) {
          setUser(currentUser);
        } else {
          setUser(null);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/login');
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  // If not logged in, show only login page
  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage setUser={setUser} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  // User is logged in
  return (
    <>
      {/* Navbar */}
      <AppBar position="static" color="primary">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Barangay Information System</Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ mr: 2 }}>
              {user.full_name} ({user.role})
            </Typography>
            
            <Button color="inherit" component={Link} to="/residents">
              Residents
            </Button>
            <Button color="inherit" component={Link} to="/households">
              Households
            </Button>
            <Button color="inherit" component={Link} to="/incidents">
              Incidents
            </Button>
            <Button color="inherit" component={Link} to="/documents">
              Documents
            </Button>
            <Button color="inherit" component={Link} to="/certificate">
              Certificate
            </Button>
            <Button color="inherit" component={Link} to="/users">
              Users
            </Button>

            <Button 
              color="inherit" 
              onClick={handleLogout}
              startIcon={<Logout />}
              sx={{ ml: 2, borderLeft: '1px solid rgba(255,255,255,0.3)', pl: 2 }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container sx={{ marginTop: 4 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/residents" replace />} />
          <Route path="/residents" element={<ResidentsPage />} />
          <Route path="/households" element={<HouseholdsPage />} />
          <Route path="/incidents" element={<IncidentsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/certificate" element={<CertificatePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="*" element={<Navigate to="/residents" replace />} />
        </Routes>
      </Container>
    </>
  );
}
