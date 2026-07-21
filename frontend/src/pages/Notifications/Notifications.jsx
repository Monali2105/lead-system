import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText,
  Chip, Button, Divider, Skeleton, Card,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { fetchNotifications, markAllRead } from '../../redux/slices/notificationSlice';
import api from '../../services/api';

const TYPE_COLORS = { lead_assigned: '#2563eb', status_changed: '#f59e0b', followup_reminder: '#10b981' };
const TYPE_ICONS = { lead_assigned: '👤', status_changed: '🔄', followup_reminder: '📅' };

export default function Notifications() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(s => s.notifications);

  useEffect(() => { dispatch(fetchNotifications()); }, []);

  const handleMarkAllRead = () => dispatch(markAllRead());

  const handleMarkOne = async (id) => {
    await api.post(`/notifications/${id}/read`);
    dispatch(fetchNotifications());
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Notifications</Typography>
          <Typography variant="body2" color="text.secondary">Stay updated on your leads and activities</Typography>
        </Box>
        <Button onClick={handleMarkAllRead} variant="outlined">Mark All as Read</Button>
      </Box>

      <Card>
        <List disablePadding>
          {loading ? Array.from({ length: 5 }).map((_, i) => (
            <React.Fragment key={i}>
              <ListItem sx={{ py: 2 }}>
                <ListItemAvatar><Skeleton variant="circular" width={40} height={40} /></ListItemAvatar>
                <ListItemText primary={<Skeleton width="60%" />} secondary={<Skeleton width="40%" />} />
              </ListItem>
              <Divider />
            </React.Fragment>
          )) : items.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <NotificationsIcon sx={{ fontSize: 48, color: '#cbd5e1' }} />
              <Typography color="text.secondary" mt={1}>No notifications yet.</Typography>
            </Box>
          ) : items.map((notif, i) => {
            const data = typeof notif.data === 'string' ? JSON.parse(notif.data) : notif.data;
            const isUnread = !notif.read_at;
            return (
              <React.Fragment key={notif.id}>
                {i > 0 && <Divider />}
                <ListItem
                  sx={{ py: 2, bgcolor: isUnread ? '#fafbff' : 'transparent', cursor: 'pointer' }}
                  onClick={() => isUnread && handleMarkOne(notif.id)}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: `${TYPE_COLORS[data.type]}15`, fontSize: '1.2rem' }}>
                      {TYPE_ICONS[data.type] || '🔔'}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                        <Typography variant="body2" fontWeight={isUnread ? 700 : 400}>{data.title}</Typography>
                        {isUnread && <Chip label="New" size="small" sx={{ bgcolor: '#eff6ff', color: '#2563eb', fontSize: '0.65rem', height: 18 }} />}
                      </Box>
                    }
                    secondary={
                      <>
                        <Typography variant="body2" color="text.secondary">{data.message}</Typography>
                        <Typography variant="caption" color="text.secondary">{new Date(notif.created_at).toLocaleString()}</Typography>
                      </>
                    }
                  />
                </ListItem>
              </React.Fragment>
            );
          })}
        </List>
      </Card>
    </Box>
  );
}
