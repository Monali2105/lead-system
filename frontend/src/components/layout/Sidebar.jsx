import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Tooltip, IconButton, Divider, Typography, Collapse, Avatar,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import EventNoteIcon from '@mui/icons-material/EventNote';
import BarChartIcon from '@mui/icons-material/BarChart';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import MenuIcon from '@mui/icons-material/Menu';
import logo from '../../assets/logo.png';

const SIDEBAR_OPEN_WIDTH = 240;
const SIDEBAR_CLOSED_WIDTH = 64;

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard', permission: null },
  { label: 'Leads', icon: <PeopleAltIcon />, path: '/leads', permission: 'leads.view' },
  { label: 'Follow Ups', icon: <EventNoteIcon />, path: '/followups', permission: 'followups.view' },
  { label: 'Reports', icon: <BarChartIcon />, path: '/reports', permission: 'reports.view' },
  { label: 'Users', icon: <ManageAccountsIcon />, path: '/users', permission: 'users.view' },
  { label: 'Roles', icon: <AdminPanelSettingsIcon />, path: '/roles', permission: 'roles.view' },
  { label: 'Notifications', icon: <NotificationsIcon />, path: '/notifications', permission: null },
  { label: 'Settings', icon: <SettingsIcon />, path: '/settings', permission: null },
];

export default function Sidebar({ open, onToggle }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector(s => s.auth);
  const permissions = user?.role?.permissions || [];
  const [isHovered, setIsHovered] = useState(false);

  const isExpanded = open || isHovered;

  const canAccess = (permission) => {
    if (!permission) return true;
    return permissions.includes(permission);
  };

  const visibleItems = navItems.filter(item => canAccess(item.permission));

  return (
    <Box
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        width: isExpanded ? SIDEBAR_OPEN_WIDTH : SIDEBAR_CLOSED_WIDTH,
        minHeight: '100vh',
        bgcolor: 'sidebar.main',
        borderRight: '1px solid',
        borderColor: 'sidebar.border',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        zIndex: 1200,
      }}
    >
      {/* Logo */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: isExpanded ? 1.5 : 0, minHeight: 64, justifyContent: isExpanded ? 'flex-start' : 'center' }}>
        <Box component="img" src={logo} alt="LeadFlow Logo" sx={{ width: 32, height: 32, borderRadius: '8px', objectFit: 'cover' }} />
        {isExpanded && (
          <>
            <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 800, letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>
              LeadFlow
            </Typography>
            <Box sx={{ ml: 'auto' }}>
              <IconButton onClick={(e) => { e.stopPropagation(); onToggle(); }} size="small" sx={{ color: 'sidebar.text' }}>
                {open ? <ChevronLeftIcon /> : <MenuIcon />}
              </IconButton>
            </Box>
          </>
        )}
      </Box>

      <Divider sx={{ borderColor: 'sidebar.border' }} />

      {/* Navigation */}
      <List sx={{ p: 1, flex: 1 }}>
        {visibleItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Tooltip key={item.path} title={!open ? item.label : ''} placement="right">
              <ListItem disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: '0 8px 8px 0',
                    pl: isActive ? 1.5 : 2,
                    pr: 1.5,
                    py: 1,
                    bgcolor: isActive ? 'sidebar.active' : 'transparent',
                    borderLeft: isActive ? '3px solid #2563eb' : '3px solid transparent',
                    '&:hover': { 
                      bgcolor: 'sidebar.hover',
                      '& .MuiListItemIcon-root': { 
                        transform: 'translateX(2px)' 
                      }
                    },
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <ListItemIcon sx={{
                    color: isActive ? 'sidebar.activeText' : 'sidebar.text',
                    minWidth: isExpanded ? 36 : 'auto',
                    transition: 'color 0.25s, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}>
                    {item.icon}
                  </ListItemIcon>
                  {isExpanded && (
                    <ListItemText
                      primary={item.label}
                      slotProps={{
                        primary: {
                          sx: {
                            fontSize: '0.875rem',
                            fontWeight: isActive ? 600 : 500,
                            color: isActive ? 'sidebar.activeText' : 'sidebar.text',
                          }
                        }
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            </Tooltip>
          );
        })}
      </List>

      {/* User info at bottom */}
      {user && (
        <Box sx={{ 
          p: isExpanded ? 2 : 1.5, 
          borderTop: '1px solid', 
          borderColor: 'sidebar.border', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: isExpanded ? 'flex-start' : 'center',
          gap: 1.5 
        }}>
          <Tooltip title={!isExpanded ? `${user.name} (${user.role?.name})` : ''} placement="right">
            <Avatar 
              src={user?.role?.slug ? `/avatars/${user.role.slug}.png` : undefined}
              sx={{ width: 36, height: 36, fontSize: '0.85rem', fontWeight: 700 }}
            >
              {user.name?.[0]?.toUpperCase()}
            </Avatar>
          </Tooltip>
          {isExpanded && (
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, display: 'block' }}>{user.role?.name}</Typography>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
