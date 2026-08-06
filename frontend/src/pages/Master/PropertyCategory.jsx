import React, { useEffect, useState, useCallback } from 'react';
import {
  Box, Typography, Card, Button, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, IconButton, Avatar, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, FormControl, InputLabel, Select,
  MenuItem, Grid, Skeleton, Snackbar, Alert, Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useForm, Controller } from 'react-hook-form';
import api from '../../services/api';

export default function PropertyCategory() {
  const [propertyCategory, setPropertyCategory] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });
  const { register, handleSubmit, control, reset, formState: { errors } } = useForm();
  const [loadingPropertyType, setLoadingPropertyType] = useState(false);
  const [propertyType, setPropertyType] = useState([]);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  
  const fetchCategory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ur, rr] = await Promise.all([api.get('/property-category')]);
      setPropertyCategory(ur.data.property || []);
    } catch (e) {
      console.error('Failed to load category or roles:', e);
      setError('Failed to fetch data from the server. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCategory(); }, [fetchCategory]);

  const fetchPropertyType = useCallback(async () => {
    setLoadingPropertyType(true);
    setError(null);
    try {
      const [ur, rr] = await Promise.all([api.get('/property-type')]);
      setPropertyType(ur.data.property || []);
    } catch (e) {
      console.error('Failed to load type:', e);
      setError('Failed to fetch data from the server. Please ensure the backend server is running.');
    } finally {
      setLoadingPropertyType(false);
    }
  }, []);

  useEffect(() => {
    fetchPropertyType()
  },[]);

  const onSubmit = async (data) => {
    try {
      if (editId) {
        await api.put(`/property-category/${editId.id}`, data);
        setToast({ open: true, message: 'Property category updated successfully!', severity: 'success' });
      } else {
        await api.post('/property-category', data);
        setToast({ open: true, message: 'Property category created successfully!', severity: 'success' });
      }
      setFormOpen(false);
      fetchCategory();
    } catch (e) {
      console.error(e);
      const msg = e.response?.data?.message || 'Failed to save user. Please check validation requirements.';
      setToast({ open: true, message: msg, severity: 'error' });
    }
  };


  const handleDeleteClick = (row) => {
    console.log("Delete Data", row)
    setDeleteId(row);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/property-category/${deleteId.id}`);

      setToast({
        open: true,
        message: 'Property Category deleted successfully!',
        severity: 'success',
      });

      setDeleteOpen(false);
      setDeleteId(null);
      fetchCategory();
    } catch (e) {
      console.error(e);

      setToast({
        open: true,
        message: 'Failed to delete Property Category.',
        severity: 'error',
      });

      setDeleteOpen(false);
    }
  };

  // const handleDelete = async (id) => {
  //   if (!window.confirm('Delete this user?')) return;
  //   try {
  //     await api.delete(`/property-category/${id}`);
  //     setToast({ open: true, message: 'User deleted successfully!', severity: 'success' });
  //     fetchCategory();
  //   } catch (e) {
  //     console.error(e);
  //     setToast({ open: true, message: 'Failed to delete user.', severity: 'error' });
  //   }
  // };

  const openEdit = (user) => {
    setEditId(user);
    reset({ name: user.name, property_type_id: user.property_type_id, status: user.status });
    setFormOpen(true);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Property Type Master</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditId(null); reset({}); setFormOpen(true); }}>Add Property Category</Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Property Category Name</TableCell>
                <TableCell>Propery Type Name </TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>{Array.from({ length: 6 }).map((_, j) => <TableCell key={j}><Skeleton /></TableCell>)}</TableRow>
              )) : propertyCategory.map(user => (
                <TableRow key={user.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar 
                        src={user.role?.slug ? `/avatars/${user.role.slug}.png` : undefined}
                        sx={{ width: 36, height: 36, bgcolor: '#eff6ff', color: '#2563eb', fontWeight: 700, fontSize: '0.85rem' }}
                      >
                        {user.name?.[0]?.toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{user.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                      </Box>
                    </Box>
                  </TableCell> <TableCell><Typography variant="body2">{user.property_type?.name || '—'}</Typography></TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => openEdit(user)}><EditIcon fontSize="small" /></IconButton>
                    <IconButton size="small" onClick={() => handleDeleteClick(user)} sx={{ color: '#ef4444' }}><DeleteIcon fontSize="small" /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={700}>{editId ? 'Edit Property Category' : 'Add Property Category'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}><TextField {...register('name', { required: true })} label="Category Name *" fullWidth error={!!errors.name} /></Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth >
                  <InputLabel>Property Type *</InputLabel>
                  <Controller name="property_type_id" control={control} rules={{ required: true }}
                    render={({ field }) => (
                      <Select {...field} label="Property Type *" value={field.value || ''}>
                        {propertyType.length === 0 ? (
                          <MenuItem disabled value="">Loading types...</MenuItem>
                        ) : (
                          propertyType.map(r => <MenuItem key={r.id} value={r.id}>{r.name}</MenuItem>)
                        )}
                      </Select>
                    )} />
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">{editId ? 'Update' : 'Create'}</Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle fontWeight={700}>
          Delete Property Category
        </DialogTitle>

        <DialogContent dividers>
          <Typography>
            Are you sure you want to delete <strong>{deleteId?.name}</strong> Property Category?
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => {
              setDeleteOpen(false);
              setDeleteId(null);
            }}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={toast.open} autoHideDuration={4000} onClose={() => setToast(p => ({ ...p, open: false }))}>
        <Alert severity={toast.severity} variant="filled" sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
