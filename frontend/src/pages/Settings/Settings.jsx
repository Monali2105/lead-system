import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Typography, Grid, Card, CardContent, TextField, Button,
  Divider, Avatar, Alert, CircularProgress, Tabs, Tab, Switch,
  FormControlLabel, Paper, Chip, Snackbar, Stack, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import SyncIcon from '@mui/icons-material/Sync';
import SaveIcon from '@mui/icons-material/Save';
import api from '../../services/api';
import { setUser } from '../../redux/slices/authSlice';

export default function Settings() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const [activeTab, setActiveTab] = useState(0);

  // Profile States
  const [profileMsg, setProfileMsg] = useState('');
  const [pwdMsg, setPwdMsg] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [pwdLoading, setPwdLoading] = useState(false);

  // Google Sheets Integration States
  const [sheetSettings, setSheetSettings] = useState({
    spreadsheet_id: '',
    worksheet_name: 'Sheet1',
    google_service_account_json: '',
    sync_enabled: false,
    last_sync_time: '',
    total_imported: 0,
    failed_imports: 0,
    sync_status: 'never',
  });
  const [sheetLoading, setSheetLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const profileForm = useForm({ defaultValues: { name: user?.name, phone: user?.phone } });
  const pwdForm = useForm();

  const isAdmin = user?.role?.slug === 'admin' || user?.role?.slug === 'super-admin';

  // Fetch Sheet settings if Admin
  const fetchSheetSettings = async () => {
    if (!isAdmin) return;
    setSheetLoading(true);
    try {
      const res = await api.get('/google-sheet/settings');
      setSheetSettings(res.data);
    } catch (err) {
      console.error('Failed to load Google Sheet settings:', err);
    } finally {
      setSheetLoading(false);
    }
  };

  useEffect(() => {
    fetchSheetSettings();
  }, [isAdmin]);

  const onProfileSave = async (data) => {
    setProfileLoading(true);
    try {
      const res = await api.put('/profile', data);
      dispatch(setUser(res.data.user));
      setProfileMsg('Profile updated successfully!');
    } catch (e) { setProfileMsg('Error updating profile.'); }
    finally { setProfileLoading(false); setTimeout(() => setProfileMsg(''), 3000); }
  };

  const onPasswordChange = async (data) => {
    if (data.password !== data.password_confirmation) { setPwdMsg('Passwords do not match.'); return; }
    setPwdLoading(true);
    try {
      await api.put('/profile/password', data);
      pwdForm.reset();
      setPwdMsg('Password changed successfully!');
    } catch (e) { setPwdMsg(e.response?.data?.message || 'Error changing password.'); }
    finally { setPwdLoading(false); setTimeout(() => setPwdMsg(''), 3000); }
  };

  const handleSaveSheetSettings = async (e) => {
    e.preventDefault();
    setSheetLoading(true);
    try {
      await api.post('/google-sheet/settings', {
        spreadsheet_id: sheetSettings.spreadsheet_id,
        worksheet_name: sheetSettings.worksheet_name,
        sync_enabled: sheetSettings.sync_enabled,
        google_service_account_json: sheetSettings.google_service_account_json,
      });
      setToast({ open: true, message: 'Google Sheets integration settings saved successfully!', severity: 'success' });
      fetchSheetSettings();
    } catch (err) {
      setToast({ open: true, message: err.response?.data?.message || 'Failed to save settings.', severity: 'error' });
    } finally {
      setSheetLoading(false);
    }
  };

  const handleManualSync = async () => {
    setSyncing(true);
    try {
      const res = await api.post('/google-sheet/sync');
      if (res.data.success) {
        setToast({
          open: true,
          message: res.data.message,
          severity: 'success'
        });
      } else {
        setToast({ open: true, message: res.data.message || 'Synchronization failed.', severity: 'error' });
      }
      fetchSheetSettings();
    } catch (err) {
      setToast({ open: true, message: err.response?.data?.message || 'Synchronization request failed.', severity: 'error' });
    } finally {
      setSyncing(false);
    }
  };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  const getStatusColor = (status) => {
    if (status === 'success') return 'success';
    if (status === 'failed') return 'error';
    return 'default';
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>Settings</Typography>
        <Typography variant="body2" color="text.secondary">Manage your account preferences and integrations</Typography>
      </Box>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onChange={(_, val) => setActiveTab(val)}
        sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}
      >
        <Tab label="Profile & Security" id="settings-tab-0" />
        {isAdmin && <Tab label="Google Sheets Integration" id="settings-tab-1" />}
      </Tabs>

      {/* Tab Panel 0: Profile & Security */}
      {activeTab === 0 && (
        <Grid container spacing={3}>
          {/* Profile */}
          <Grid item xs={12} md={8}>
            <Card className="hover-card-raise">
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={3}>Profile Information</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Avatar 
                    src={user?.role?.slug ? `/avatars/${user.role.slug}.png` : undefined}
                    sx={{ width: 72, height: 72, bgcolor: '#2563eb', fontSize: '1.5rem', fontWeight: 700 }}
                  >
                    {initials}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>{user?.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{user?.role?.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
                  </Box>
                </Box>
                {profileMsg && <Alert severity={profileMsg.includes('Error') ? 'error' : 'success'} sx={{ mb: 2 }}>{profileMsg}</Alert>}
                <form onSubmit={profileForm.handleSubmit(onProfileSave)}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField {...profileForm.register('name', { required: true })} label="Full Name" fullWidth />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField value={user?.email} label="Email" fullWidth disabled />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField {...profileForm.register('phone')} label="Phone" fullWidth />
                    </Grid>
                  </Grid>
                  <Button type="submit" variant="contained" sx={{ mt: 2 }} disabled={profileLoading}>
                    {profileLoading ? <CircularProgress size={20} color="inherit" /> : 'Save Profile'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Grid>

          {/* Password */}
          <Grid item xs={12} md={4}>
            <Card className="hover-card-raise">
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={3}>Change Password</Typography>
                {pwdMsg && <Alert severity={pwdMsg.includes('Error') || pwdMsg.includes('incorrect') ? 'error' : 'success'} sx={{ mb: 2 }}>{pwdMsg}</Alert>}
                <form onSubmit={pwdForm.handleSubmit(onPasswordChange)}>
                  <TextField {...pwdForm.register('current_password', { required: true })} label="Current Password" type="password" fullWidth margin="normal" />
                  <TextField {...pwdForm.register('password', { required: true, minLength: 8 })} label="New Password" type="password" fullWidth margin="normal" />
                  <TextField {...pwdForm.register('password_confirmation', { required: true })} label="Confirm New Password" type="password" fullWidth margin="normal" />
                  <Button type="submit" variant="outlined" fullWidth sx={{ mt: 1 }} disabled={pwdLoading}>
                    {pwdLoading ? <CircularProgress size={20} color="inherit" /> : 'Change Password'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Tab Panel 1: Google Sheets Integration */}
      {activeTab === 1 && isAdmin && (
        <Grid container spacing={3}>
          {/* Settings Configuration */}
          <Grid item xs={12} md={7}>
            <Card className="hover-card-raise">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <CloudQueueIcon color="primary" />
                  <Typography variant="h6" fontWeight={700}>Google Sheets Configuration</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Connect an external Google Sheet to automatically import leads into the CRM. Ensure the columns in the sheet map exactly to the lead details (e.g. Name, Company, Email, Phone, Budget, Notes).
                </Typography>
                
                {sheetLoading ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress /></Box>
                ) : (
                  <form onSubmit={handleSaveSheetSettings}>
                    <TextField
                      label="Spreadsheet ID"
                      value={sheetSettings.spreadsheet_id || ''}
                      onChange={(e) => setSheetSettings(p => ({ ...p, spreadsheet_id: e.target.value }))}
                      fullWidth
                      margin="normal"
                      helperText="The unique ID from the sheet URL (e.g., https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit)"
                      required
                    />
                    <TextField
                      label="Worksheet Name"
                      value={sheetSettings.worksheet_name || ''}
                      onChange={(e) => setSheetSettings(p => ({ ...p, worksheet_name: e.target.value }))}
                      fullWidth
                      margin="normal"
                      helperText="The specific sheet/tab name inside the spreadsheet (default is Sheet1)"
                      required
                    />
                    <TextField
                      label="Service Account JSON Credentials"
                      value={sheetSettings.google_service_account_json || ''}
                      onChange={(e) => setSheetSettings(p => ({ ...p, google_service_account_json: e.target.value }))}
                      fullWidth
                      multiline
                      rows={5}
                      margin="normal"
                      placeholder='{"type": "service_account", ...}'
                      helperText="Paste the entire contents of the downloaded JSON credentials file here. Enforces secure, database-backed authentication."
                    />
                    <Box sx={{ my: 2 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={sheetSettings.sync_enabled}
                            onChange={(e) => setSheetSettings(p => ({ ...p, sync_enabled: e.target.checked }))}
                          />
                        }
                        label="Enable Automatic 5-Minute Synchronization"
                      />
                    </Box>
                    <Divider sx={{ my: 3 }} />
                    <Button type="submit" variant="contained" startIcon={<SaveIcon />}>
                      Save Configuration
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Integration Status & Actions */}
          <Grid item xs={12} md={5}>
            <Card className="hover-card-raise" sx={{ height: '100%' }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Typography variant="h6" fontWeight={700} mb={2}>Integration Status</Typography>
                
                <Paper variant="outlined" sx={{ p: 2.5, mb: 3, bgcolor: '#f8fafc', borderRadius: 2 }}>
                  <Stack spacing={2}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" fontWeight={600} color="text.secondary">Connection Status</Typography>
                      <Chip 
                        label={sheetSettings.sync_status?.toUpperCase()} 
                        color={getStatusColor(sheetSettings.sync_status)}
                        size="small" 
                        sx={{ fontWeight: 700 }}
                      />
                    </Box>
                    <Divider />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" fontWeight={600} color="text.secondary">Last Synchronized</Typography>
                      <Typography variant="body2" fontWeight={500}>
                        {sheetSettings.last_sync_time ? new Date(sheetSettings.last_sync_time).toLocaleString() : 'Never'}
                      </Typography>
                    </Box>
                    <Divider />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" fontWeight={600} color="text.secondary">Total Leads Imported</Typography>
                      <Typography variant="body2" fontWeight={700} color="primary">{sheetSettings.total_imported}</Typography>
                    </Box>
                    <Divider />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" fontWeight={600} color="text.secondary">Failed Imports Count</Typography>
                      <Typography variant="body2" fontWeight={700} color="error">{sheetSettings.failed_imports}</Typography>
                    </Box>
                  </Stack>
                </Paper>

                <Box sx={{ mt: 'auto', pt: 2 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    size="large"
                    onClick={handleManualSync}
                    disabled={syncing || !sheetSettings.spreadsheet_id}
                    startIcon={<SyncIcon className={syncing ? 'spin-infinite' : ''} />}
                    sx={{ py: 1.5, fontWeight: 700 }}
                  >
                    {syncing ? 'Synchronizing Leads...' : 'Sync Google Sheet Now'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Synchronization Logs Table */}
          <Grid item xs={12} sx={{ mt: 3 }}>
            <Card className="hover-card-raise">
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>Synchronization Logs History</Typography>
                <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: 350 }}>
                  <Table stickyHeader size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700 }}>Date & Time</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 700 }} align="center">Imported</TableCell>
                        <TableCell sx={{ fontWeight: 700 }} align="center">Duplicates</TableCell>
                        <TableCell sx={{ fontWeight: 700 }} align="center">Failed</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Remarks / Error Details</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {sheetSettings.sync_history && sheetSettings.sync_history.length > 0 ? (
                        sheetSettings.sync_history.map((log, index) => (
                          <TableRow key={index} hover>
                            <TableCell>{log.timestamp ? new Date(log.timestamp).toLocaleString() : 'N/A'}</TableCell>
                            <TableCell>
                              <Chip 
                                label={log.status?.toUpperCase()} 
                                size="small"
                                color={log.status === 'success' ? 'success' : 'error'}
                                sx={{ fontWeight: 700, fontSize: '0.65rem' }}
                              />
                            </TableCell>
                            <TableCell align="center">{log.imported ?? 0}</TableCell>
                            <TableCell align="center">{log.duplicates ?? 0}</TableCell>
                            <TableCell align="center">{log.failed ?? 0}</TableCell>
                            <TableCell sx={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {log.error_message || 'Synchronization executed successfully.'}
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} align="center">
                            <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>No sync execution records found.</Typography>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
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
