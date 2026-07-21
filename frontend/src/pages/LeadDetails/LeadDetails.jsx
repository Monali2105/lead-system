import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Typography, Grid, Card, CardContent, Chip, Avatar, Button,
  Tabs, Tab, Divider, TextField, IconButton, List, ListItem,
  ListItemAvatar, ListItemText, Skeleton, Paper, Stack,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BusinessIcon from '@mui/icons-material/Business';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SendIcon from '@mui/icons-material/Send';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DescriptionIcon from '@mui/icons-material/Description';
import api from '../../services/api';

const STATUS_COLORS = {
  new: '#3b82f6', contacted: '#8b5cf6', qualified: '#10b981',
  proposal: '#f59e0b', negotiation: '#f97316', won: '#16a34a', lost: '#dc2626',
};

function InfoRow({ label, value, icon }) {
  return value ? (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
      {icon && <Box sx={{ color: '#94a3b8', display: 'flex' }}>{icon}</Box>}
      <Box>
        <Typography variant="caption" color="text.secondary">{label}</Typography>
        <Typography variant="body2" fontWeight={500}>{value}</Typography>
      </Box>
    </Box>
  ) : null;
}

export default function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);
  const [newNote, setNewNote] = useState('');

  const fetchLead = async () => {
    try {
      const res = await api.get(`/leads/${id}`);
      setLead(res.data.lead);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchLead(); }, [id]);

  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    await api.post(`/leads/${id}/notes`, { note: newNote });
    setNewNote('');
    fetchLead();
  };

  const handleUploadDoc = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('document', file);
    await api.post(`/leads/${id}/documents`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    fetchLead();
  };

  if (loading) return <Box sx={{ p: 3 }}><Skeleton variant="rectangular" height={300} /></Box>;
  if (!lead) return <Box sx={{ p: 3 }}><Typography>Lead not found.</Typography></Box>;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton onClick={() => navigate('/leads')}><ArrowBackIcon /></IconButton>
        <Avatar sx={{ bgcolor: '#eff6ff', color: '#2563eb', width: 48, height: 48, fontSize: '1.2rem', fontWeight: 700 }}>{lead.name?.[0]}</Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" fontWeight={700}>{lead.name}</Typography>
          <Typography variant="body2" color="text.secondary">{lead.company}</Typography>
        </Box>
        <Chip label={lead.status} sx={{ bgcolor: `${STATUS_COLORS[lead.status]}15`, color: STATUS_COLORS[lead.status], fontWeight: 700 }} />
      </Box>

      <Grid container spacing={2}>
        {/* Left: Details */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" fontWeight={700} mb={2} color="text.secondary">LEAD INFORMATION</Typography>
              <InfoRow label="Email" value={lead.email} icon={<EmailIcon fontSize="small" />} />
              <InfoRow label="Phone" value={lead.phone} icon={<PhoneIcon fontSize="small" />} />
              <InfoRow label="Company" value={lead.company} icon={<BusinessIcon fontSize="small" />} />
              <InfoRow label="Budget" value={lead.budget ? `$${Number(lead.budget).toLocaleString()}` : null} icon={<AttachMoneyIcon fontSize="small" />} />
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" fontWeight={700} color="text.secondary" mb={1}>LEAD SCORE</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="h5" fontWeight={800} color={lead.lead_score >= 70 ? 'success.main' : lead.lead_score >= 40 ? 'warning.main' : 'error.main'}>
                    {lead.lead_score}%
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ height: 8, width: '100%', bgcolor: '#f1f5f9', borderRadius: 4, overflow: 'hidden', mb: 0.5 }}>
                      <Box sx={{
                        height: '100%',
                        width: `${lead.lead_score}%`,
                        bgcolor: lead.lead_score >= 70 ? 'success.main' : lead.lead_score >= 40 ? 'warning.main' : 'error.main',
                        borderRadius: 4
                      }} />
                    </Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                      {lead.lead_score >= 70 ? '🔥 Hot Lead (Highly Engaged)' : lead.lead_score >= 40 ? '⚡ Warm Lead (Interested)' : '❄️ Cold Lead'}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Divider sx={{ my: 1.5 }} />
              <InfoRow label="Lead Source" value={lead.lead_source} />
              <InfoRow label="Industry" value={lead.industry} />
              <InfoRow label="Campaign" value={lead.campaign} />
              <InfoRow label="Interested Product" value={lead.interested_product} />
              <InfoRow label="Priority" value={lead.priority} />
              <InfoRow label="Assigned To" value={lead.assigned_user?.name} />
              <InfoRow label="Follow-up Date" value={lead.follow_up_date ? new Date(lead.follow_up_date).toLocaleString() : null} />
              <InfoRow label="Address" value={lead.address} />
              {lead.tags?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">Tags</Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 0.5 }}>
                    {lead.tags.map(t => <Chip key={t} label={t} size="small" />)}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Right: Tabs */}
        <Grid item xs={12} md={8}>
          <Card>
            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ borderBottom: '1px solid #e2e8f0', px: 2 }}>
              <Tab label="Activity" />
              <Tab label={`Notes (${lead.notes?.length || 0})`} />
              <Tab label={`Documents (${lead.documents?.length || 0})`} />
              <Tab label={`Follow Ups (${lead.followups?.length || 0})`} />
            </Tabs>

            {/* Activity Log */}
            {tab === 0 && (
              <CardContent>
                <List disablePadding>
                  {lead.activity_logs?.map((log, i) => (
                    <React.Fragment key={log.id}>
                      {i > 0 && <Divider />}
                      <ListItem disablePadding sx={{ py: 1.5 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#eff6ff', color: '#2563eb', fontSize: '0.75rem' }}>
                            {log.user?.name?.[0] || '?'}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={<Typography variant="body2">{log.description}</Typography>}
                          secondary={`${log.user?.name} · ${new Date(log.created_at).toLocaleString()}`}
                        />
                        <Chip label={log.action} size="small" sx={{ fontSize: '0.65rem', bgcolor: '#f1f5f9' }} />
                      </ListItem>
                    </React.Fragment>
                  ))}
                  {!lead.activity_logs?.length && <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>No activity yet.</Typography>}
                </List>
              </CardContent>
            )}

            {/* Notes */}
            {tab === 1 && (
              <CardContent>
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <TextField
                    fullWidth size="small" placeholder="Add a note..." multiline maxRows={4}
                    value={newNote} onChange={e => setNewNote(e.target.value)}
                  />
                  <IconButton color="primary" onClick={handleAddNote} disabled={!newNote.trim()}>
                    <SendIcon />
                  </IconButton>
                </Box>
                <List disablePadding>
                  {lead.notes?.map((note, i) => (
                    <React.Fragment key={note.id}>
                      {i > 0 && <Divider />}
                      <ListItem disablePadding sx={{ py: 1.5 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#f0fdf4', color: '#16a34a', fontSize: '0.75rem' }}>
                            {note.user?.name?.[0]}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={<Typography variant="body2">{note.note}</Typography>}
                          secondary={`${note.user?.name} · ${new Date(note.created_at).toLocaleString()}`}
                        />
                      </ListItem>
                    </React.Fragment>
                  ))}
                  {!lead.notes?.length && <Typography variant="body2" color="text.secondary">No notes yet.</Typography>}
                </List>
              </CardContent>
            )}

            {/* Documents */}
            {tab === 2 && (
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  <Button component="label" variant="outlined" startIcon={<UploadFileIcon />}>
                    Upload Document
                    <input type="file" hidden onChange={handleUploadDoc} />
                  </Button>
                </Box>
                <Grid container spacing={1.5}>
                  {lead.documents?.map(doc => (
                    <Grid item xs={12} sm={6} key={doc.id}>
                      <Paper variant="outlined" sx={{ p: 1.5, display: 'flex', gap: 1.5, alignItems: 'center', borderRadius: 2 }}>
                        <DescriptionIcon sx={{ color: '#2563eb' }} />
                        <Box sx={{ flex: 1, overflow: 'hidden' }}>
                          <Typography variant="body2" fontWeight={600} noWrap>{doc.file_name}</Typography>
                          <Typography variant="caption" color="text.secondary">{doc.file_type} · {Math.round(doc.file_size / 1024)} KB</Typography>
                        </Box>
                        <Button size="small" href={doc.file_url} target="_blank">View</Button>
                      </Paper>
                    </Grid>
                  ))}
                  {!lead.documents?.length && <Grid item xs={12}><Typography variant="body2" color="text.secondary">No documents uploaded.</Typography></Grid>}
                </Grid>
              </CardContent>
            )}

            {/* Follow Ups */}
            {tab === 3 && (
              <CardContent>
                <List disablePadding>
                  {lead.followups?.map((fu, i) => (
                    <React.Fragment key={fu.id}>
                      {i > 0 && <Divider />}
                      <ListItem disablePadding sx={{ py: 1.5 }}>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                              <Typography variant="body2" fontWeight={600}>{fu.type?.toUpperCase()}</Typography>
                              <Chip label={fu.status} size="small" color={fu.status === 'completed' ? 'success' : 'default'} />
                            </Box>
                          }
                          secondary={
                            <>
                              <Typography variant="caption" display="block">{new Date(fu.scheduled_at).toLocaleString()}</Typography>
                              {fu.outcome && <Typography variant="caption" color="text.secondary">Outcome: {fu.outcome}</Typography>}
                            </>
                          }
                        />
                      </ListItem>
                    </React.Fragment>
                  ))}
                  {!lead.followups?.length && <Typography variant="body2" color="text.secondary">No follow-ups scheduled.</Typography>}
                </List>
              </CardContent>
            )}
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
