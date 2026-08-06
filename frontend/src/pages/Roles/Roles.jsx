import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, Checkbox, FormControlLabel,
  FormGroup, Button, Divider, Chip, Skeleton, Accordion, AccordionSummary,
  AccordionDetails, Alert, Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton, Avatar, FormControl, InputLabel, Select,
  MenuItem, Snackbar,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import api from '../../services/api';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from "@mui/icons-material/Edit";
import Switch from "@mui/material/Switch";
import Tooltip from "@mui/material/Tooltip";
import { useForm, Controller } from 'react-hook-form';



export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [allPermissions, setAllPermissions] = useState({});
  const [saving, setSaving] = useState(null);
  const [saved, setSaved] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [editRole, setEditRole] = useState(null); 
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });
  const { register, handleSubmit, control, reset, formState: { errors } } = useForm();


  const fetchRoles = async () => {
  try {
    setLoading(true);

    const [rr, pr] = await Promise.all([
      api.get("/roles"),
      api.get("/permissions"),
    ]);

    setRoles(rr.data.roles);
    setAllPermissions(pr.data.permissions);
  } catch (e) {
    console.error(e);
  } finally {
    setLoading(false);
  }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const togglePermission = (roleId, permId) => {
    setRoles(prev => prev.map(r => {
      if (r.id !== roleId) return r;
      const hasIt = r.permissions.some(p => p.id === permId);
      return {
        ...r,
        permissions: hasIt
          ? r.permissions.filter(p => p.id !== permId)
          : [...r.permissions, { id: permId }],
      };
    }));
  };

  const saveRole = async (role) => {
    setSaving(role.id);
    await api.put(`/roles/${role.id}/permissions`, { permissions: role.permissions.map(p => p.id) });
    setSaving(null);
    setSaved(role.id);
    setTimeout(() => setSaved(null), 2000);
  };

  const onSubmit = async (data) => {
      try {
        if (editRole) {
          await api.put(`/roles/${editRole.id}`, data);
          setToast({ open: true, message: 'Role updated successfully!', severity: 'success' });
        } else {
          await api.post('/create-role', data);
          setToast({ open: true, message: 'Role created successfully!', severity: 'success' });
        }
        setFormOpen(false);
        fetchRoles();
      } catch (e) {
        console.error(e);
        const msg = e.response?.data?.message || 'Failed to save role. Please check validation requirements.';
        setToast({ open: true, message: msg, severity: 'error' });
      }
  };

  const updateRoleStatus = async (role) => {
  try {
    await api.patch(`/roles/${role.id}/status`, {
      status: role.status === "Y" ? "N" : "Y",
    });

    fetchRoles();

    setToast({
      open: true,
      message: "Role status updated successfully.",
      severity: "success",
    });
  } catch (e) {
    console.error(e);

    setToast({
      open: true,
      message: "Failed to update role status.",
      severity: "error",
    });
  }
  };

  const openEdit = (user) => {
    setEditRole(user);
    reset({ name: user.name, id: user.id, description: user.description });
    setFormOpen(true);
  };

  if (loading) return <Box sx={{ p: 3 }}><Skeleton variant="rectangular" height={400} /></Box>;

  return (
    <Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h5" fontWeight={700}>Role Management</Typography>
            <Typography variant="body2" color="text.secondary">Configure access permissions for each role</Typography>
          </Box>
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditRole(null); reset({}); setFormOpen(true); }}>Add Role</Button>
      </Box>
   

      {roles.map(role => (
        <Accordion key={role.id} sx={{ mb: 2, borderRadius: '12px !important', overflow: 'hidden', '&:before': { display: 'none' } }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ bgcolor: '#f8fafc' }}>
          <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography variant="subtitle1" fontWeight={700}>
                  {role.name}
                </Typography>

                <Chip
                  label={`${role.permissions.length} Permissions`}
                  size="small"
                  sx={{ bgcolor: "#eff6ff", color: "#2563eb" }}
                />

               <Chip
                  label={role.status === "Y" ? "Active" : "Inactive"}
                  size="small"
                  sx={{
                    backgroundColor: role.status === "Y" ? "#DCFCE7" : "#FEE2E2",
                    color: role.status === "Y" ? "#166534" : "#991B1B",
                    fontWeight: 600,
                    borderRadius: "6px",
                    minWidth: 70,
                  }}
                />

                {saved === role.id && (
                  <Chip label="Saved!" color="success" size="small" />
                )}
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Tooltip title="Edit Role">
                  
                    <IconButton size="small" color="primary" onClick={() => openEdit(role)}><EditIcon fontSize="small" /></IconButton>
                </Tooltip>

                <Tooltip title={role.status === "Y" ? "Deactivate" : "Activate"}>
                  <Switch
                    checked={role.status === "Y"}
                    onChange={() => updateRoleStatus(role)}
                  />
                </Tooltip>
              </Box>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            {Object.entries(allPermissions).map(([group, perms]) => (
              <Box key={group} sx={{ mb: 2 }}>
                <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>{group}</Typography>
                <Divider sx={{ mb: 1, mt: 0.5 }} />
                <FormGroup row>
                  {perms.map(perm => (
                    <FormControlLabel
                      key={perm.id}
                      control={
                        <Checkbox
                          checked={role.permissions.some(p => p.id === perm.id)}
                          onChange={() => togglePermission(role.id, perm.id)}
                          size="small"
                        />
                      }
                      label={<Typography variant="body2">{perm.name}</Typography>}
                      sx={{ mr: 3 }}
                    />
                  ))}
                </FormGroup>
              </Box>
            ))}
            <Box sx={{ mt: 2 }}>
              <Button variant="contained" onClick={() => saveRole(role)} disabled={saving === role.id}>
                {saving === role.id ? 'Saving...' : 'Save Permissions'}
              </Button>
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
              <DialogTitle fontWeight={700}>{editRole ? 'Edit Role' : 'Add New Role'}</DialogTitle>
              <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent dividers>
                  <Grid container spacing={2}>
                    <Grid item xs={12}><TextField {...register('name', { required: true })} label="Role Name *" fullWidth error={!!errors.name} /></Grid>
                    <Grid item xs={12}><TextField {...register('description')} label="Description" fullWidth /></Grid>
                    
                    
                  </Grid>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                  <Button onClick={() => setFormOpen(false)}>Cancel</Button>
                  <Button type="submit" variant="contained">{editRole ? 'Update' : 'Create'}</Button>
                </DialogActions>
              </form>
      </Dialog>
    </Box>
  );
}
