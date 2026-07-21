import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, Checkbox, FormControlLabel,
  FormGroup, Button, Divider, Chip, Skeleton, Accordion, AccordionSummary,
  AccordionDetails, Alert,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import api from '../../services/api';

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [allPermissions, setAllPermissions] = useState({});
  const [saving, setSaving] = useState(null);
  const [saved, setSaved] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/roles'), api.get('/permissions')]).then(([rr, pr]) => {
      setRoles(rr.data.roles);
      setAllPermissions(pr.data.permissions);
      setLoading(false);
    });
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

  if (loading) return <Box sx={{ p: 3 }}><Skeleton variant="rectangular" height={400} /></Box>;

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>Role Management</Typography>
        <Typography variant="body2" color="text.secondary">Configure access permissions for each role</Typography>
      </Box>

      {roles.map(role => (
        <Accordion key={role.id} sx={{ mb: 2, borderRadius: '12px !important', overflow: 'hidden', '&:before': { display: 'none' } }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ bgcolor: '#f8fafc' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="subtitle1" fontWeight={700}>{role.name}</Typography>
              <Chip label={`${role.permissions.length} permissions`} size="small" sx={{ bgcolor: '#eff6ff', color: '#2563eb' }} />
              {saved === role.id && <Chip label="Saved!" color="success" size="small" />}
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
    </Box>
  );
}
