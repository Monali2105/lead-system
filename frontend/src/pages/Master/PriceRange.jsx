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
import LockResetIcon from '@mui/icons-material/LockReset';
import { useForm, Controller } from 'react-hook-form';
import api from '../../services/api';
import FormHelperText from "@mui/material/FormHelperText";

export default function PriceRange() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  // const [error, setError] = useState(null);

  const [deleteId, setDeleteId] = useState();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [password, setPassword] = useState("");
  const [resetPasswordOpen, setResetPasswordOpen] = useState(false);


  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });
  const { register, handleSubmit, control, reset, setError, watch, setValue, getValues, formState: { errors } } = useForm();

  
const fetchData = useCallback(async () => {
  setLoading(true);
  setError(null);

  try {
    const res = await api.get('/price-ranges');

    setUsers(res.data.data.data || []);

    console.log(res.data.data.data);
  } catch (e) {
    setError('Failed to fetch data from the server.');
  } finally {
    setLoading(false);
  }
}, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const onSubmit = async (data) => {
    try {
      if (editUser) {
        await api.put(`/price-ranges/${editUser.range_id}`, data);
        setToast({ open: true, message: 'Price range updated successfully!', severity: 'success' });
      } else {
        await api.post('/price-ranges', data);
        setToast({ open: true, message: 'Price range created successfully!', severity: 'success' });
      }
      setFormOpen(false);
      fetchData();
    } 
    catch (e) {
      if (e.response?.status === 422) {
        const validationErrors = e.response.data.errors;
        // console.log(validationErrors);

        Object.keys(validationErrors).forEach((field) => {
          setError(field, {
            type: "server",
            message: validationErrors[field][0],
          });
        });

        return;
      }

      const msg =
        e.response?.data?.message ||
        "Failed to save price range.";

      setToast({
        open: true,
        message: msg,
        severity: "error",
      });
    }
  };


  const handleDeleteClick = (row) => {
      console.log("Delete Data", row)
      setDeleteId(row);
      setDeleteOpen(true);
  };
  
  const handleDelete = async () => {
    try {
          await api.delete(`/price-ranges/${deleteId.range_id}`);
          setToast({
            open: true,
            message: 'Price range deleted successfully!',
            severity: 'success',
          });
    
          setDeleteOpen(false);
          setDeleteId(null);

          fetchData();
    } catch (e) {
    
          setToast({
            open: true,
            message: 'Failed to delete price range.',
            severity: 'error',
          });
    
        setDeleteOpen(false);
    }
  };


  const openEdit = (user) => {
    setEditUser(user);
    reset({ from_price: user.from_price, to_price: user.to_price });
    setFormOpen(true);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Price Range Master</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditUser(null); reset({}); setFormOpen(true); }}>Add </Button>
      </Box>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sr No.</TableCell>
                <TableCell>From Price</TableCell>
                <TableCell>To Price</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
                {loading ? (
                    Array.from({ length: 6 }).map((_, i) => (
                    <TableRow key={i}>
                        {Array.from({ length: 3 }).map((_, j) => (
                        <TableCell key={j}>
                            <Skeleton />
                        </TableCell>
                        ))}
                    </TableRow>
                    ))
                ) : (
                    users.map((amenity, index) => (
                    <TableRow key={amenity.id} hover>
                        <TableCell>{index + 1}</TableCell>

                        <TableCell>{amenity.from_price}</TableCell>
                        <TableCell>{amenity.to_price}</TableCell>

                        <TableCell align="right">
                        <IconButton
                            size="small"
                            onClick={() => openEdit(amenity)}
                        >
                            <EditIcon fontSize="small" />
                        </IconButton>

                        <IconButton
                            size="small"
                            onClick={() => handleDeleteClick(amenity)}
                            sx={{ color: '#ef4444' }}
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                        </TableCell>
                    </TableRow>
                    ))
                )}
                </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={500}>{editUser ? 'Edit Price Range' : 'Add New Price Range'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  {...register("from_price", { required: "From price is mandatory" })}
                  label="From Price *"
                  fullWidth
                  error={!!errors.from_price}
                  helperText={errors.from_price?.message}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  {...register("to_price", { required: "To price is mandatory" })}
                  label="To Price *"
                  fullWidth
                  error={!!errors.to_price}
                  helperText={errors.to_price?.message}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">{editUser ? 'Update' : 'Create'}</Button>
          </DialogActions>
        </form>
      </Dialog>


       {/* Delete Modal */}
           <Dialog
             open={deleteOpen}
             onClose={() => setDeleteOpen(false)}
             maxWidth="xs"
             fullWidth
           >
             <DialogTitle fontWeight={700}>
                Delete Price Range
             </DialogTitle>
           
             <DialogContent dividers>
                  <Typography>
                       Are you sure you want to delete price range <strong>{deleteId?.from_price} - {deleteId?.to_price} </strong>?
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

     

      <Snackbar open={toast.open} autoHideDuration={4000} onClose={() => setToast(p => ({ ...p, open: false }))}
         anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Alert severity={toast.severity} variant="filled" sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
