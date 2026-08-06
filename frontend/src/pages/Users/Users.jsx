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

export default function Users() {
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

  
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ur, rr] = await Promise.all([api.get('/users'), api.get('/roles')]);
      setUsers(ur.data.data || []);
      setRoles(rr.data.roles || []);
    } catch (e) {
      // console.error('Failed to load users or roles:', e);
      setError('Failed to fetch data from the server. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const onSubmit = async (data) => {
    try {
      if (editUser) {
        await api.put(`/users/${editUser.id}`, data);
        setToast({ open: true, message: 'User updated successfully!', severity: 'success' });
      } else {
        await api.post('/users', data);
        setToast({ open: true, message: 'User created successfully!', severity: 'success' });
      }
      setFormOpen(false);
      fetchUsers();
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
        "Failed to save user.";

      setToast({
        open: true,
        message: msg,
        severity: "error",
      });
    }
  };


  const handleDeleteClick = (row) => {
      // console.log("Delete Data", row)
      setDeleteId(row);
      setDeleteOpen(true);
  };
  
  const handleDelete = async () => {
      try {
          await api.delete(`/users/${deleteId.id}`);
          setToast({
            open: true,
            message: 'User deleted successfully!',
            severity: 'success',
          });
    
          setDeleteOpen(false);
          setDeleteId(null);

          fetchUsers();
        } catch (e) {
          // console.error(e);
    
          setToast({
            open: true,
            message: 'Failed to delete user.',
            severity: 'error',
          });
    
          setDeleteOpen(false);
        }
  };


  
  const handleResetPasswordClick = (row) => {
      // console.log("Password Data", row)
      setDeleteId(row);
      setResetPasswordOpen(true);
  };
  
  const handleResetPassowrd = async () => {
    try {
      const data = {
        password: getValues("password"),
      };

      await api.put(`/users/${deleteId.id}/reset-password`, data);

      setToast({
        open: true,
        message: "User password updated successfully!",
        severity: "success",
      });

      reset({ password: "" }); // clear password field
      setResetPasswordOpen(false);
      setDeleteId(null);

      fetchUsers();
    } catch (e) {
      if (e.response?.status === 422) {
        const validationErrors = e.response.data.errors;

        Object.keys(validationErrors).forEach((field) => {
          setError(field, {
            type: "server",
            message: validationErrors[field][0],
          });
        });

        return;
      }

      setToast({
        open: true,
        message: "Failed to reset password.",
        severity: "error",
      });
    }
  };

  const openEdit = (user) => {
    setEditUser(user);
    reset({ name: user.name, email: user.email, role_id: user.role_id, phone: user.phone, status: user.status, gender: user.gender });
    setFormOpen(true);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>User Management</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditUser(null); reset({}); setFormOpen(true); }}>Add User</Button>
      </Box>

      {/* {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>} */}

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Mobile No.</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Joined</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>{Array.from({ length: 6 }).map((_, j) => <TableCell key={j}><Skeleton /></TableCell>)}</TableRow>
              )) : users.map(user => (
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
                  </TableCell>
                  <TableCell><Chip label={user.role?.name || '—'} size="small" sx={{ bgcolor: '#eff6ff', color: '#2563eb', fontWeight: 600 }} /></TableCell>
                  <TableCell><Typography variant="body2">{user.phone || '—'}</Typography></TableCell>
                  <TableCell><Chip label={user.status} size="small" color={user.status === 'active' ? 'success' : 'default'} /></TableCell>
                  <TableCell><Typography variant="body2">{new Date(user.created_at).toLocaleDateString()}</Typography></TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => openEdit(user)}><EditIcon fontSize="small" /></IconButton>
                    <IconButton size="small" onClick={() => handleDeleteClick(user)} sx={{ color: '#ef4444' }}><DeleteIcon fontSize="small" /></IconButton>
                    <IconButton size="small" onClick={() => handleResetPasswordClick(user)} sx={{ color: '#2563eb' }}><LockResetIcon fontSize="small" /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={700}>{editUser ? 'Edit User' : 'Add New User'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  {...register("name", { required: "Name is mandatory" })}
                  label="Full Name *"
                  fullWidth
                  error={!!errors.name}
                  helperText={errors.name?.message}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  {...register("email", { required: "Email is mandatory" })}
                  label="Email *"
                  fullWidth
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              </Grid>
             
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  {...register("phone", {
                    required: "Mobile No is mandatory",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Enter a valid 10-digit mobile number",
                    },
                  })}
                  label="Mobile No *"
                  fullWidth
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                  value={watch("phone") || ""}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setValue("phone", value, { shouldValidate: true });
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  {...register("password")}
                  label={editUser ? "New Password (leave blank to keep)" : "Password"}
                  type="password"
                  fullWidth
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />
              </Grid>
             
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth error={!!errors.gender}>
                  <InputLabel>Gender *</InputLabel>

                  <Controller
                    name="gender"
                    control={control}
                    rules={{ required: "Gender is mandatory" }}
                    render={({ field }) => (
                      <Select {...field} label="Gender *">
                        <MenuItem value="Male">Male</MenuItem>
                        <MenuItem value="Female">Female</MenuItem>
                        <MenuItem value="Female">Other</MenuItem>
                      </Select>
                    )}
                  />

                  {errors.gender && (
                    <FormHelperText>{errors.gender.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth error={!!errors.role_id}>
                  <InputLabel>Role *</InputLabel>

                  <Controller
                    name="role_id"
                    control={control}
                    rules={{ required: "Role is mandatory" }}
                    render={({ field }) => (
                      <Select {...field} label="Role *" value={field.value || ""}>
                        {roles.length === 0 ? (
                          <MenuItem disabled value="">
                            Loading roles...
                          </MenuItem>
                        ) : (
                          roles.map((r) => (
                            <MenuItem key={r.id} value={r.id}>
                              {r.name}
                            </MenuItem>
                          ))
                        )}
                      </Select>
                    )}
                  />

                  {errors.role_id && (
                    <FormHelperText>{errors.role_id.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Status</InputLabel>
                  <Controller name="status" control={control} defaultValue="active"
                    render={({ field }) => (
                      <Select {...field} label="Status">
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                      </Select>
                    )} />
                </FormControl>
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
                     Delete User
             </DialogTitle>
           
             <DialogContent dividers>
                     <Typography>
                       Are you sure you want to delete <strong>{deleteId?.name}</strong>?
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




      {/* Reset Password Modal */}
      <Dialog
              open={resetPasswordOpen}
              onClose={() => setResetPasswordOpen(false)}
              maxWidth="xs"
              fullWidth
            >
              <DialogTitle fontWeight={700}>
                  Reset Password
              </DialogTitle>
            
              <DialogContent dividers>
                 <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        {...register("password", {
                          required: "Password is mandatory",
                          minLength: {
                            value: 8,
                            message: "Password must be at least 8 characters",
                          },
                        })}
                        label="New Password"
                        type="password"
                        fullWidth
                        error={!!errors.password}
                        helperText={errors.password?.message}
                      />
                    </Grid>
                  </Grid>
              </DialogContent>
            
              <DialogActions sx={{ p: 2 }}>
                <Button
                  onClick={() => {
                    setResetPasswordOpen(false);
                    setDeleteId(null);
                  }}
                >
                 Cancel
                </Button>
            
                <Button
                   color="error"
                   variant="contained"
                   onClick={handleResetPassowrd}
                >
                  Reset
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
