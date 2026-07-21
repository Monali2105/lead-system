import React, { useEffect, useState, useCallback } from 'react';
import {
  Box, Typography, Card, CardContent, Button, Grid, Chip, List, ListItem,
  ListItemText, ListItemAvatar, Avatar, Divider, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, FormControl, InputLabel, Select,
  MenuItem, Tabs, Tab, Skeleton, IconButton, Stack, Snackbar, Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import VideocamIcon from '@mui/icons-material/Videocam';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useForm, Controller } from 'react-hook-form';
import api from '../../services/api';

const TYPE_ICONS = {
  call: <PhoneIcon fontSize="small" />,
  email: <EmailIcon fontSize="small" />,
  meeting: <VideocamIcon fontSize="small" />,
  visit: <DirectionsWalkIcon fontSize="small" />,
  whatsapp: <WhatsAppIcon fontSize="small" />,
};
const TYPE_COLORS = {
  call: '#3b82f6', email: '#8b5cf6', meeting: '#10b981', visit: '#f59e0b', whatsapp: '#25d366',
};

export default function Followups() {
  const [followups, setFollowups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [completeDialog, setCompleteDialog] = useState(null);
  const [outcome, setOutcome] = useState('');
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });
  const { register, handleSubmit, control, reset } = useForm();

  const fetchFollowups = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = tab === 0 ? { status: 'pending' } : { status: 'completed' };
      const res = await api.get('/followups', { params });
      setFollowups(res.data.data || []);
    } catch (e) {
      console.error(e);
      setError('Failed to fetch follow-up list from server. Please ensure the backend is online.');
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => { fetchFollowups(); }, [fetchFollowups]);
  
  useEffect(() => {
    api.get('/leads', { params: { per_page: 100 } })
      .then(r => setLeads(r.data.data || []))
      .catch(e => {
        console.error('Failed to load leads for selection:', e);
        setToast({ open: true, message: 'Could not fetch leads list for follow-up scheduling.', severity: 'error' });
      });
  }, []);

  const onSubmit = async (data) => {
    try {
      await api.post('/followups', data);
      setToast({ open: true, message: 'Follow-up scheduled successfully!', severity: 'success' });
      reset();
      setFormOpen(false);
      fetchFollowups();
    } catch (e) {
      console.error(e);
      const msg = e.response?.data?.message || 'Failed to schedule follow-up. Please check fields.';
      setToast({ open: true, message: msg, severity: 'error' });
    }
  };

  const handleComplete = async () => {
    try {
      await api.put(`/followups/${completeDialog.id}`, { status: 'completed', outcome });
      setToast({ open: true, message: 'Follow-up marked as completed.', severity: 'success' });
      setCompleteDialog(null);
      setOutcome('');
      fetchFollowups();
    } catch (e) {
      console.error(e);
      setToast({ open: true, message: 'Failed to complete follow-up.', severity: 'error' });
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Follow Ups</Typography>
          <Typography variant="body2" color="text.secondary">Track all scheduled interactions</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormOpen(true)}>Schedule Follow Up</Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2, bgcolor: '#fff', borderRadius: 2, p: 0.5 }}>
        <Tab label="Upcoming" />
        <Tab label="Completed" />
      </Tabs>

      <Grid container spacing={2}>
        {loading ? Array.from({ length: 6 }).map((_, i) => (
          <Grid item xs={12} md={6} lg={4} key={i}><Skeleton variant="rectangular" height={120} sx={{ borderRadius: 2 }} /></Grid>
        )) : followups.map(fu => (
          <Grid item xs={12} md={6} lg={4} key={fu.id}>
            <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden',
              '&::before': { content: '""', position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, bgcolor: TYPE_COLORS[fu.type] },
            }}>
              <CardContent sx={{ pl: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Box sx={{ color: TYPE_COLORS[fu.type] }}>{TYPE_ICONS[fu.type]}</Box>
                  <Chip label={fu.type} size="small" sx={{ bgcolor: `${TYPE_COLORS[fu.type]}15`, color: TYPE_COLORS[fu.type], fontWeight: 600, fontSize: '0.7rem' }} />
                  <Box sx={{ ml: 'auto' }}>
                    <Chip label={fu.status} size="small" color={fu.status === 'completed' ? 'success' : 'default'} />
                  </Box>
                </Box>
                <Typography variant="body1" fontWeight={600}>{fu.lead?.name}</Typography>
                <Typography variant="caption" color="text.secondary" display="block">{fu.lead?.company}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  📅 {new Date(fu.scheduled_at).toLocaleString()}
                </Typography>
                {fu.notes && <Typography variant="caption" color="text.secondary">{fu.notes}</Typography>}
                {fu.outcome && <Typography variant="caption" color="success.main" display="block">✓ {fu.outcome}</Typography>}
                {fu.status === 'pending' && (
                  <Button
                    size="small" variant="outlined" color="success" startIcon={<CheckCircleIcon />}
                    sx={{ mt: 1.5 }}
                    onClick={() => { setCompleteDialog(fu); setOutcome(''); }}
                  >
                    Mark Complete
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
        {!loading && followups.length === 0 && (
          <Grid item xs={12}>
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <Typography color="text.secondary">No {tab === 0 ? 'upcoming' : 'completed'} follow-ups found.</Typography>
            </Box>
          </Grid>
        )}
      </Grid>

      {/* Create Dialog */}
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={700}>Schedule Follow Up</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers>
            <Stack spacing={2.5} sx={{ my: 1 }}>
              <FormControl fullWidth>
                <InputLabel>Lead *</InputLabel>
                <Controller name="lead_id" control={control} rules={{ required: true }}
                  render={({ field }) => (
                    <Select {...field} label="Lead *" value={field.value || ''}>
                      {leads.length === 0 ? (
                        <MenuItem disabled value="">Loading leads...</MenuItem>
                      ) : (
                        leads.map(l => <MenuItem key={l.id} value={l.id}>{l.name} — {l.company}</MenuItem>)
                      )}
                    </Select>
                  )} />
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Type *</InputLabel>
                <Controller name="type" control={control} rules={{ required: true }}
                  render={({ field }) => (
                    <Select {...field} label="Type *" value={field.value || ''}>
                      {['call','meeting','visit','email','whatsapp'].map(t => (
                        <MenuItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</MenuItem>
                      ))}
                    </Select>
                  )} />
              </FormControl>

              <TextField 
                {...register('scheduled_at', { required: true })} 
                label="Scheduled Date & Time *" 
                type="datetime-local" 
                fullWidth 
                slotProps={{ inputLabel: { shrink: true } }} 
              />

              <TextField 
                {...register('notes')} 
                label="Notes" 
                fullWidth 
                multiline 
                rows={3} 
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Schedule</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Complete Dialog */}
      <Dialog open={Boolean(completeDialog)} onClose={() => setCompleteDialog(null)}>
        <DialogTitle>Mark as Completed</DialogTitle>
        <DialogContent>
          <TextField autoFocus label="Outcome / Notes" fullWidth multiline rows={3} value={outcome} onChange={e => setOutcome(e.target.value)} sx={{ mt: 1 }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCompleteDialog(null)}>Cancel</Button>
          <Button variant="contained" color="success" onClick={handleComplete}>Mark Complete</Button>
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
