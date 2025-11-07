import React, { useEffect, useState } from "react";
import { getHouseholds, createHousehold, deleteHousehold } from "../api/householdsApi";
import HouseholdForm from "../components/HouseholdForm";
import { Button, Typography, Table, TableHead, TableRow, TableCell, TableBody, Container, IconButton, Box } from "@mui/material";
import { Delete } from "@mui/icons-material";
import { getCurrentUser } from "../api/authApi";

const HouseholdsPage = () => {
  const [households, setHouseholds] = useState([]);
  const [adding, setAdding] = useState(false);

  const currentUser = getCurrentUser();
  const isAdmin = currentUser?.role === 'admin';

  const loadData = async () => {
    const res = await getHouseholds();
    setHouseholds(res.data);
  };

  const handleAdd = async (data) => {
    await createHousehold(data);
    setAdding(false);
    loadData();
  };

  const handleDelete = async (id) => {
    await deleteHousehold(id);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ my: 2 }}>
        <Typography variant="h4">Household & Demographic Profiling</Typography>
      </Box>

      {adding ? (
        <HouseholdForm onSubmit={handleAdd} />
      ) : (
        isAdmin && <Button variant="contained" onClick={() => setAdding(true)}>Add Household</Button>
      )}

      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Household No</TableCell>
            <TableCell>Head of Family</TableCell>
            <TableCell>Socio-Economic Class</TableCell>
            <TableCell>Senior</TableCell>
            <TableCell>PWDs</TableCell>
            <TableCell>Solo Parents</TableCell>
            <TableCell>Indigents</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {households.map((h) => (
            <TableRow key={h.id}>
              <TableCell>{h.household_no}</TableCell>
              <TableCell>{h.head_of_family}</TableCell>
              <TableCell>{h.socio_economic_classification}</TableCell>
              <TableCell>{h.senior_citizens}</TableCell>
              <TableCell>{h.pwds}</TableCell>
              <TableCell>{h.solo_parents}</TableCell>
              <TableCell>{h.indigents}</TableCell>
              <TableCell>
                {isAdmin ? (
                  <IconButton 
                    color="error" 
                    size="small"
                    onClick={() => handleDelete(h.id)}
                    title="Delete household"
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

export default HouseholdsPage;
