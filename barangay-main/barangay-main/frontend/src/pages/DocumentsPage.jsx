import React, { useEffect, useState } from "react";
import { getDocuments, deleteDocument } from "../api/documentsApi";
import DocumentForm from "../components/DocumentForm";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Container,
  Dialog,
  IconButton,
  Box
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import { getCurrentUser } from "../api/authApi";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [open, setOpen] = useState(false);

  const currentUser = getCurrentUser();
  const isAdmin = currentUser?.role === 'admin';

  const loadDocs = async () => {
    const res = await getDocuments();
    setDocuments(res.data);
  };

  useEffect(() => {
    loadDocs();
  }, []);

  const handleDelete = async (id) => {
    await deleteDocument(id);
    loadDocs();
  };

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" my={2}>
        <Typography variant="h4">Document and Certification Management</Typography>
      </Box>

      {isAdmin && (
        <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
          Add Document
        </Button>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DocumentForm onClose={() => setOpen(false)} reload={loadDocs} />
      </Dialog>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Type</TableCell>
            <TableCell>Resident</TableCell>
            <TableCell>Purpose</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {documents.map((d) => (
            <TableRow key={d.id}>
              <TableCell>{d.doc_type}</TableCell>
              <TableCell>{d.resident_name}</TableCell>
              <TableCell>{d.purpose}</TableCell>
              <TableCell>{d.status}</TableCell>
              <TableCell>
                {isAdmin ? (
                  <IconButton 
                    color="error" 
                    size="small"
                    onClick={() => handleDelete(d.id)}
                    title="Delete document"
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
}
