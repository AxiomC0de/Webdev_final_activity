import React, { useEffect, useState } from "react";
import { getIncidents, createIncident, deleteIncident } from "../api/incidentsApi";
import IncidentForm from "../components/IncidentForm";
import { Button, Typography, Table, TableHead, TableRow, TableCell, TableBody, Container, IconButton, Box } from "@mui/material";
import { Delete } from "@mui/icons-material";
import { getCurrentUser } from "../api/authApi";

const IncidentsPage = () => {
  const [incidents, setIncidents] = useState([]);
  const [adding, setAdding] = useState(false);

  const currentUser = getCurrentUser();
  const isAdmin = currentUser?.role === 'admin';

  const loadIncidents = async () => {
    const res = await getIncidents();
    setIncidents(res.data);
  };

  const handleAdd = async (formData) => {
    await createIncident(formData);
    setAdding(false);
    loadIncidents();
  };

  const handleDelete = async (id) => {
    await deleteIncident(id);
    loadIncidents();
  };

  useEffect(() => {
    loadIncidents();
  }, []);

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ my: 2 }}>
        <Typography variant="h4">Incident & Blotter Records</Typography>
      </Box>

      {adding ? (
        <IncidentForm onSubmit={handleAdd} />
      ) : (
        isAdmin && <Button variant="contained" onClick={() => setAdding(true)}>Add Incident</Button>
      )}

      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Persons Involved</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Outcome</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {incidents.map((i) => (
            <TableRow key={i.id}>
              <TableCell>{i.date}</TableCell>
              <TableCell>{i.type}</TableCell>
              <TableCell>{i.persons_involved}</TableCell>
              <TableCell>{i.resolution_status}</TableCell>
              <TableCell>{i.outcome}</TableCell>
              <TableCell>
                {isAdmin ? (
                  <IconButton 
                    color="error" 
                    size="small"
                    onClick={() => handleDelete(i.id)}
                    title="Delete incident"
                  >
                    <Delete />
                  </IconButton>
                ) : (
                  <Typography variant="body2" color="text.secondary">-</Typography>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
};

export default IncidentsPage;
