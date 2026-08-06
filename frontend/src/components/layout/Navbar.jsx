import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppBar, Toolbar, Box, IconButton, Typography, InputBase, Badge,
  Avatar, Menu, MenuItem, Divider, ListItemIcon, Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
// import { logout } from '../../redux/slices/authSlice';
import { logoutUser } from '../../redux/slices/authSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const { unreadCount } = useSelector(s => s.notifications);
  const [anchorEl, setAnchorEl] = useState(null);

  // const handleLogout = () => {
  //   dispatch(logout());
  //   navigate('/login');
  // };

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login', { replace: true });
  };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <AppBar position="sticky" elevation={0} sx={{
      bgcolor: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      color: '#0f172a',
      zIndex: 1100,
    }}>
      <Toolbar sx={{ gap: 2 }}>
        {/* Search */}
        <Box sx={{
          display: 'flex', alignItems: 'center', bgcolor: '#f1f5f9',
          borderRadius: 2, px: 2, py: 0.5, flex: 1, maxWidth: 480,
        }}>
          <SearchIcon sx={{ color: '#94a3b8', mr: 1, fontSize: 20 }} />
          <InputBase placeholder="Search leads, contacts..." sx={{ fontSize: '0.875rem', flex: 1 }} />
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Notifications */}
        <Tooltip title="Notifications">
          <IconButton onClick={() => navigate('/notifications')} sx={{ color: '#64748b' }}>
            <Badge badgeContent={unreadCount} color="error" max={99}>
              <NotificationsOutlinedIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Profile */}
        <Tooltip title="Profile">
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0.5 }}>
            <Avatar 
              src={user?.role?.slug ? `/avatars/${user.role.slug}.png` : undefined}
              sx={{ bgcolor: '#2563eb', width: 34, height: 34, fontSize: '0.8rem', fontWeight: 700 }}
            >
              {initials}
            </Avatar>
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{ sx: { mt: 1, minWidth: 200, borderRadius: 2, border: '1px solid #e2e8f0' } }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle2" fontWeight={700}>{user?.name}</Typography>
            <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => { setAnchorEl(null); navigate('/profile'); }}>
            <ListItemIcon><PersonOutlineIcon fontSize="small" /></ListItemIcon>
            Profile
          </MenuItem>
          <MenuItem onClick={() => { setAnchorEl(null); navigate('/settings'); }}>
            <ListItemIcon><SettingsOutlinedIcon fontSize="small" /></ListItemIcon>
            Settings
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout} sx={{ color: '#ef4444' }}>
            <ListItemIcon><LogoutIcon fontSize="small" sx={{ color: '#ef4444' }} /></ListItemIcon>
            Sign Out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
