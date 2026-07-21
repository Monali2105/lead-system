import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Box, Typography, Card, Button, TextField, MenuItem, Select, FormControl,
  InputLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Chip, IconButton, Checkbox, Tooltip, Menu, MenuItem as MuiMenuItem,
  InputAdornment, Skeleton, Avatar, Stack, Dialog, DialogTitle, DialogContent,
  DialogActions, Grid, Autocomplete, Snackbar, Alert, CircularProgress,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SyncIcon from '@mui/icons-material/Sync';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useForm, Controller } from 'react-hook-form';
import api from '../../services/api';

const STATUS_COLORS = {
  new: '#3b82f6', contacted: '#8b5cf6', qualified: '#10b981',
  proposal: '#f59e0b', negotiation: '#f97316', won: '#16a34a', lost: '#dc2626',
};
const PRIORITY_COLORS = { low: '#94a3b8', medium: '#f59e0b', high: '#ef4444' };

const STATUSES = ['new','contacted','qualified','proposal','negotiation','won','lost'];
const PRIORITIES = ['low','medium','high'];
const SOURCES = ['Website','Referral','Cold Call','LinkedIn','Email Campaign','Trade Show','Social Media'];

function LeadFormDialog({ open, onClose, lead, users, onSaved }) {
  const { register, handleSubmit, control, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (open) {
      if (lead) {
        const formattedLead = { ...lead };
        if (formattedLead.follow_up_date) {
          formattedLead.follow_up_date = formattedLead.follow_up_date.replace(' ', 'T').substring(0, 16);
        }
        reset(formattedLead);
      } else {
        reset({ status: 'new', priority: 'medium', follow_up_date: '' });
      }
    }
  }, [open, lead]);

  const onSubmit = async (data) => {
    try {
      if (lead?.id) {
        await api.put(`/leads/${lead.id}`, data);
      } else {
        await api.post('/leads', data);
      }
      onSaved();
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle fontWeight={700}>{lead?.id ? 'Edit Lead' : 'Create New Lead'}</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}><TextField {...register('name', { required: true })} label="Full Name *" fullWidth error={!!errors.name} /></Grid>
            <Grid item xs={12} md={6}><TextField {...register('company')} label="Company" fullWidth /></Grid>
            <Grid item xs={12} md={6}><TextField {...register('email')} label="Email" type="email" fullWidth /></Grid>
            <Grid item xs={12} md={6}><TextField {...register('phone')} label="Phone" fullWidth /></Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Controller name="status" control={control} defaultValue="new"
                  render={({ field }) => (
                    <Select {...field} label="Status">
                      {STATUSES.map(s => <MenuItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</MenuItem>)}
                    </Select>
                  )} />
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Controller name="priority" control={control} defaultValue="medium"
                  render={({ field }) => (
                    <Select {...field} label="Priority">
                      {PRIORITIES.map(p => <MenuItem key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</MenuItem>)}
                    </Select>
                  )} />
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Lead Source</InputLabel>
                <Controller name="lead_source" control={control}
                  render={({ field }) => (
                    <Select {...field} label="Lead Source">
                      {SOURCES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                    </Select>
                  )} />
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Assign To</InputLabel>
                <Controller name="assigned_user_id" control={control}
                  render={({ field }) => (
                    <Select {...field} label="Assign To" value={field.value || ''}>
                      {users.length === 0 ? (
                        <MenuItem disabled value="">Loading users...</MenuItem>
                      ) : (
                        users.map(u => <MenuItem key={u.id} value={u.id}>{u.name}</MenuItem>)
                      )}
                    </Select>
                  )} />
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}><TextField {...register('budget')} label="Budget" type="number" fullWidth /></Grid>
            <Grid item xs={12} md={6}><TextField {...register('interested_product')} label="Interested Product" fullWidth /></Grid>
            <Grid item xs={12} md={6}><TextField {...register('follow_up_date')} label="Follow-up Date" type="datetime-local" fullWidth slotProps={{ inputLabel: { shrink: true } }} /></Grid>
            <Grid item xs={12}><TextField {...register('address')} label="Address" fullWidth multiline rows={2} /></Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">{lead?.id ? 'Update Lead' : 'Create Lead'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default function Leads() {
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const permissions = user?.role?.permissions || [];

  const [leads, setLeads] = useState([]);
  const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [selected, setSelected] = useState([]);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [menuLead, setMenuLead] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editLead, setEditLead] = useState(null);
  const [users, setUsers] = useState([]);
  const [bulkStatusDialog, setBulkStatusDialog] = useState(false);
  const [bulkStatus, setBulkStatus] = useState('');

  const canCreate = permissions.includes('leads.create');
  const canEdit = permissions.includes('leads.edit');
  const canDelete = permissions.includes('leads.delete');
  const canExport = permissions.includes('leads.export');

  const isAdmin = user?.role?.slug === 'admin' || user?.role?.slug === 'super-admin';
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const handleSyncSheet = async () => {
    setSyncing(true);
    try {
      const res = await api.post('/google-sheet/sync');
      if (res.data.success) {
        setToast({ open: true, message: res.data.message, severity: 'success' });
        fetchLeads();
      } else {
        setToast({ open: true, message: res.data.message || 'Sync failed.', severity: 'error' });
      }
    } catch (err) {
      setToast({ open: true, message: err.response?.data?.message || 'Sync request failed.', severity: 'error' });
    } finally {
      setSyncing(false);
    }
  };

  const [csvImporting, setCsvImporting] = useState(false);
  const [importAnchor, setImportAnchor] = useState(null);
  const handleImportMenuOpen = (e) => setImportAnchor(e.currentTarget);
  const handleImportMenuClose = () => setImportAnchor(null);

  const handleImportCsv = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    setCsvImporting(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/leads/import-csv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setToast({ open: true, message: res.data.message, severity: 'success' });
        fetchLeads();
      } else {
        setToast({ open: true, message: res.data.message || 'Import failed.', severity: 'error' });
      }
    } catch (err) {
      setToast({ open: true, message: err.response?.data?.message || 'Import failed.', severity: 'error' });
    } finally {
      setCsvImporting(false);
    }
  };

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: page + 1, per_page: rowsPerPage, search, ...filters };
      const res = await api.get('/leads', { params });
      setLeads(res.data.data);
      setMeta(res.data.meta);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, search, filters]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);
  useEffect(() => { api.get('/users').then(r => setUsers(r.data.data || [])); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return;
    await api.delete(`/leads/${id}`);
    fetchLeads();
    setMenuAnchor(null);
  };

  const handleBulkDelete = async () => {
    if (!window.confirm(`Delete ${selected.length} leads?`)) return;
    await api.post('/leads/bulk-delete', { ids: selected });
    setSelected([]);
    fetchLeads();
  };

  const handleBulkStatus = async () => {
    await api.post('/leads/bulk-status', { ids: selected, status: bulkStatus });
    setSelected([]);
    setBulkStatusDialog(false);
    fetchLeads();
  };

  const handleExport = async () => {
    const res = await api.get('/leads/export/csv', { responseType: 'blob' });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement('a');
    a.href = url; a.download = 'leads.csv'; a.click();
  };

  const toggleSelect = (id) => setSelected(p => p.includes(id) ? p.filter(i => i !== id) : [...p, id]);
  const toggleAll = () => setSelected(selected.length === leads.length ? [] : leads.map(l => l.id));

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Leads</Typography>
          <Typography variant="body2" color="text.secondary">Manage your lead pipeline</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          {canExport && <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={handleExport}>Export CSV</Button>}
          {canCreate && (
            <>
              <Button
                variant="outlined"
                onClick={handleImportMenuOpen}
                endIcon={<KeyboardArrowDownIcon />}
                startIcon={(syncing || csvImporting) ? <CircularProgress size={20} /> : <UploadFileIcon />}
                disabled={syncing || csvImporting}
              >
                {(syncing || csvImporting) ? 'Processing...' : 'Import Leads'}
              </Button>
              <Menu
                anchorEl={importAnchor}
                open={Boolean(importAnchor)}
                onClose={handleImportMenuClose}
                slotProps={{
                  paper: {
                    elevation: 2,
                    sx: { minWidth: 180, mt: 0.5 }
                  }
                }}
              >
                <MenuItem component="label" sx={{ cursor: 'pointer' }}>
                  <UploadFileIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  Upload CSV File
                  <input type="file" accept=".csv" hidden onChange={(e) => { handleImportCsv(e); handleImportMenuClose(); }} />
                </MenuItem>
                {isAdmin && (
                  <MenuItem onClick={() => { handleSyncSheet(); handleImportMenuClose(); }}>
                    <SyncIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    Sync Google Sheet
                  </MenuItem>
                )}
              </Menu>
            </>
          )}
          {canCreate && <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditLead(null); setFormOpen(true); }}>Add Lead</Button>}
        </Stack>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 2 }}>
        <Box sx={{ p: 2, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField
            size="small" placeholder="Search leads..."
            value={search} onChange={e => { setSearch(e.target.value); setPage(0); }}
            slotProps={{
              input: {
                startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#94a3b8', fontSize: 18 }} /></InputAdornment>
              }
            }}
            sx={{ minWidth: 240 }}
          />
          <FormControl size="small" sx={{ minWidth: 130 }}>
            <InputLabel>Status</InputLabel>
            <Select value={filters.status || ''} label="Status" onChange={e => setFilters(p => ({ ...p, status: e.target.value }))}>
              <MenuItem value="">All</MenuItem>
              {STATUSES.map(s => <MenuItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Priority</InputLabel>
            <Select value={filters.priority || ''} label="Priority" onChange={e => setFilters(p => ({ ...p, priority: e.target.value }))}>
              <MenuItem value="">All</MenuItem>
              {PRIORITIES.map(p => <MenuItem key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</MenuItem>)}
            </Select>
          </FormControl>
          {selected.length > 0 && (
            <Stack direction="row" spacing={1} sx={{ ml: 'auto' }}>
              <Button size="small" variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={handleBulkDelete}>Delete ({selected.length})</Button>
              <Button size="small" variant="outlined" onClick={() => setBulkStatusDialog(true)}>Update Status ({selected.length})</Button>
            </Stack>
          )}
        </Box>
      </Card>

      {/* Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox"><Checkbox indeterminate={selected.length > 0 && selected.length < leads.length} checked={leads.length > 0 && selected.length === leads.length} onChange={toggleAll} /></TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Score</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Assigned To</TableCell>
                <TableCell>Created</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? Array.from({ length: 8 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 10 }).map((_, j) => <TableCell key={j}><Skeleton /></TableCell>)}
                </TableRow>
              )) : leads.map((lead) => (
                <TableRow key={lead.id} hover selected={selected.includes(lead.id)}
                  sx={{ '&:last-child td': { border: 0 }, cursor: 'pointer' }}
                  onClick={() => navigate(`/leads/${lead.id}`)}
                >
                  <TableCell padding="checkbox" onClick={e => { e.stopPropagation(); toggleSelect(lead.id); }}>
                    <Checkbox checked={selected.includes(lead.id)} />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: '#eff6ff', color: '#2563eb', fontSize: '0.8rem', fontWeight: 700 }}>{lead.name?.[0]}</Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{lead.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{lead.email}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell><Typography variant="body2">{lead.company || '—'}</Typography></TableCell>
                  <TableCell>
                    <Chip label={lead.status} size="small"
                      sx={{ bgcolor: `${STATUS_COLORS[lead.status]}15`, color: STATUS_COLORS[lead.status], fontWeight: 600, fontSize: '0.7rem' }} />
                  </TableCell>
                  <TableCell>
                    <Chip label={lead.priority} size="small"
                      sx={{ bgcolor: `${PRIORITY_COLORS[lead.priority]}15`, color: PRIORITY_COLORS[lead.priority], fontWeight: 600, fontSize: '0.7rem' }} />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={`${lead.lead_score}%`} 
                      size="small"
                      sx={{ 
                        bgcolor: lead.lead_score >= 70 ? '#e8f5e9' : lead.lead_score >= 40 ? '#fffde7' : '#ffebee', 
                        color: lead.lead_score >= 70 ? '#2e7d32' : lead.lead_score >= 40 ? '#fbc02d' : '#c62828', 
                        fontWeight: 700, 
                        fontSize: '0.7rem' 
                      }} 
                    />
                  </TableCell>
                  <TableCell><Typography variant="body2">{lead.lead_source || '—'}</Typography></TableCell>
                  <TableCell><Typography variant="body2">{lead.assigned_user?.name || '—'}</Typography></TableCell>
                  <TableCell><Typography variant="body2">{new Date(lead.created_at).toLocaleDateString()}</Typography></TableCell>
                  <TableCell align="right" onClick={e => e.stopPropagation()}>
                    <IconButton size="small" onClick={(e) => { setMenuAnchor(e.currentTarget); setMenuLead(lead); }}>
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={meta.total || 0}
          page={page}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={e => { setRowsPerPage(+e.target.value); setPage(0); }}
          rowsPerPageOptions={[10, 15, 25, 50]}
        />
      </Card>

      {/* Row menu */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
        <MuiMenuItem onClick={() => { navigate(`/leads/${menuLead?.id}`); setMenuAnchor(null); }}>
          <VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View Details
        </MuiMenuItem>
        {canEdit && <MuiMenuItem onClick={() => { setEditLead(menuLead); setFormOpen(true); setMenuAnchor(null); }}>
          <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit
        </MuiMenuItem>}
        {canDelete && <MuiMenuItem sx={{ color: '#ef4444' }} onClick={() => handleDelete(menuLead?.id)}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
        </MuiMenuItem>}
      </Menu>

      {/* Bulk status dialog */}
      <Dialog open={bulkStatusDialog} onClose={() => setBulkStatusDialog(false)}>
        <DialogTitle>Update Status for {selected.length} leads</DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mt: 1 }}>
            <InputLabel>New Status</InputLabel>
            <Select value={bulkStatus} label="New Status" onChange={e => setBulkStatus(e.target.value)}>
              {STATUSES.map(s => <MenuItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</MenuItem>)}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBulkStatusDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleBulkStatus} disabled={!bulkStatus}>Apply</Button>
        </DialogActions>
      </Dialog>

      {/* Lead Form */}
      <LeadFormDialog open={formOpen} onClose={() => setFormOpen(false)} lead={editLead} users={users} onSaved={fetchLeads} />

      {/* Snackbar Toasts */}
      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={() => setToast(p => ({ ...p, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setToast(p => ({ ...p, open: false }))} 
          severity={toast.severity} 
          variant="filled"
          sx={{ width: '100%' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
