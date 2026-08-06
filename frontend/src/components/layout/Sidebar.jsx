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
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CategoryIcon from '@mui/icons-material/Category';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import logo from '../../assets/logo.png';
import DatasetIcon from '@mui/icons-material/Dataset';
import ChairIcon from '@mui/icons-material/Chair';

const SIDEBAR_OPEN_WIDTH = 240;
const SIDEBAR_CLOSED_WIDTH = 64;

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard', permission: null },
  { label: 'Leads', icon: <PeopleAltIcon />, path: '/leads', permission: 'leads.view' },
  { label: 'Follow Ups', icon: <EventNoteIcon />, path: '/followups', permission: 'followups.view' },
  { label: 'Property', icon: <HomeWorkIcon />, path: '/property', permission: 'property.view' },
  { label: 'Reports', icon: <BarChartIcon />, path: '/reports', permission: 'reports.view' },
  { label: 'Users', icon: <ManageAccountsIcon />, path: '/users', permission: 'users.view' },
  { label: 'Roles', icon: <AdminPanelSettingsIcon />, path: '/roles', permission: 'roles.view' },
  // {
  //   label: 'Masters',
  //   icon: <DatasetIcon />,
  //   path: '/masters',
  //   permission: 'masters.view',
  //   children: [
  //     { label: 'Property Type', icon: <CategoryIcon fontSize="small" />, path: '/masters/property-type' },
  //     { label: 'Property Varient', icon: <HomeWorkIcon fontSize="small" />, path: '/masters/property-areas' },
  //     { label: 'Amenities', icon: <HomeWorkIcon fontSize="small" />, path: '/masters/amenities'},
  //     { label: 'Price Range', icon: <HomeWorkIcon fontSize="small" />, path: '/masters/price-range'},
  
  //   ],
  // },
  {
    label: 'Masters',
    icon: <DatasetIcon />,
    path: '/masters',
    children: [
      {
        label: 'Property Type',
        icon: <CategoryIcon fontSize="small" />,
        path: '/masters/property-type',
        permission: 'property-type.view',
      },
      {
        label: 'Property Variant',
        icon: <HomeWorkIcon fontSize="small" />,
        path: '/masters/property-areas',
        permission: 'property-variant.view',
      },
      {
        label: 'Amenities',
        icon: <ChairIcon fontSize="small" />,
        path: '/masters/amenities',
        permission: 'amenities.view',
      },
      {
        label: 'Price Range',
        icon: <CurrencyRupeeIcon fontSize="small" />,
        path: '/masters/price-range',
        permission: 'price-range.view',
      },
    ],
  },
  { label: 'Notifications', icon: <NotificationsIcon />, path: '/notifications', permission: null },
  { label: 'Settings', icon: <SettingsIcon />, path: '/settings', permission: null },
];

export default function Sidebar({ open, onToggle }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector(s => s.auth);
  const permissions = user?.role?.permissions || [];
  const [isHovered, setIsHovered] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(
    location.pathname.startsWith('/masters') ? 'Masters' : null
  );

  const isExpanded = open || isHovered;

  const canAccess = (permission) => {
    if (!permission) return true;
    return permissions.includes(permission);
  };

  // Working for parent login only (menu)
  // const visibleItems = navItems.filter(item => canAccess(item.permission));

  const visibleItems = navItems
  .map(item => {
    if (!item.children) return item;

    const children = item.children.filter(child =>
      canAccess(child.permission)
    );

    return {
      ...item,
      children,
    };
  })
  .filter(item => {
    if (item.children) {
      return item.children.length > 0;
    }

    return canAccess(item.permission);
  });



  const handleItemClick = (item) => {
    if (item.children) {
      setExpandedMenu(prev => (prev === item.label ? null : item.label));
      if (!isExpanded) {
        navigate(item.children[0].path); // collapsed sidebar: just go to first child
      }
    } else {
      navigate(item.path);
    }
  };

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
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          // custom thin scrollbar
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.2)',
            borderRadius: '10px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: 'rgba(0,0,0,0.35)',
          },
          scrollbarWidth: 'thin', // Firefox
          scrollbarColor: 'rgba(0,0,0,0.2) transparent', // Firefox
        }}
      >
        <List sx={{ p: 1 }}>
          {visibleItems.map((item) => {
            const isActive = !item.children && location.pathname.startsWith(item.path);
            const isParentActive = item.children && location.pathname.startsWith('/masters');
            const isOpen = expandedMenu === item.label;

            return (
              <Box key={item.path}>
                <Tooltip title={!isExpanded ? item.label : ''} placement="right">
                  <ListItem disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                      onClick={() => handleItemClick(item)}
                      sx={{
                        borderRadius: '0 8px 8px 0',
                        pl: (isActive || isParentActive) ? 1.5 : 2,
                        pr: 1.5,
                        py: 1,
                        bgcolor: (isActive || isParentActive) ? 'sidebar.active' : 'transparent',
                        borderLeft: (isActive || isParentActive) ? '3px solid #2563eb' : '3px solid transparent',
                        '&:hover': {
                          bgcolor: 'sidebar.hover',
                          '& .MuiListItemIcon-root': { transform: 'translateX(2px)' }
                        },
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <ListItemIcon sx={{
                        color: (isActive || isParentActive) ? 'sidebar.activeText' : 'sidebar.text',
                        minWidth: isExpanded ? 36 : 'auto',
                        transition: 'color 0.25s, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}>
                        {item.icon}
                      </ListItemIcon>
                      {isExpanded && (
                        <>
                          <ListItemText
                            primary={item.label}
                            slotProps={{
                              primary: {
                                sx: {
                                  fontSize: '0.875rem',
                                  fontWeight: (isActive || isParentActive) ? 600 : 500,
                                  color: (isActive || isParentActive) ? 'sidebar.activeText' : 'sidebar.text',
                                }
                              }
                            }}
                          />
                          {item.children && (isOpen ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />)}
                        </>
                      )}
                    </ListItemButton>
                  </ListItem>
                </Tooltip>

                {/* Submenu */}
                {item.children && isExpanded && (
                  <Collapse in={isOpen} timeout="auto" unmountOnExit>
                    <List
                      component="div"
                      disablePadding
                      sx={{
                        pl: 2,
                        maxHeight: 240,
                        overflowY: 'auto',
                        '&::-webkit-scrollbar': { width: '5px' },
                        '&::-webkit-scrollbar-track': { background: 'transparent' },
                        '&::-webkit-scrollbar-thumb': {
                          backgroundColor: 'rgba(0,0,0,0.2)',
                          borderRadius: '10px',
                        },
                        scrollbarWidth: 'thin',
                        scrollbarColor: 'rgba(0,0,0,0.2) transparent',
                      }}
                    >
                      {item.children.map((child) => {
                        const isChildActive = location.pathname === child.path;
                        return (
                          <ListItem key={child.path} disablePadding sx={{ mb: 0.25 }}>
                            <ListItemButton
                              onClick={() => navigate(child.path)}
                              sx={{
                                borderRadius: '0 8px 8px 0',
                                pl: 2,
                                py: 0.75,
                                bgcolor: isChildActive ? 'sidebar.active' : 'transparent',
                                borderLeft: isChildActive ? '3px solid #2563eb' : '3px solid transparent',
                                '&:hover': { bgcolor: 'sidebar.hover' },
                              }}
                            >
                              <ListItemIcon sx={{
                                color: isChildActive ? 'sidebar.activeText' : 'sidebar.text',
                                minWidth: 32,
                              }}>
                                {child.icon}
                              </ListItemIcon>
                              <ListItemText
                                primary={child.label}
                                slotProps={{
                                  primary: {
                                    sx: {
                                      fontSize: '0.8125rem',
                                      fontWeight: isChildActive ? 600 : 500,
                                      color: isChildActive ? 'sidebar.activeText' : 'sidebar.text',
                                    }
                                  }
                                }}
                              />
                            </ListItemButton>
                          </ListItem>
                        );
                      })}
                    </List>
                  </Collapse>
                )}
              </Box>
            );
          })}
        </List>
      </Box>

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








// import React, { useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import {
//   Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
//   Tooltip, IconButton, Divider, Typography, Collapse, Avatar,
// } from '@mui/material';
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
// import EventNoteIcon from '@mui/icons-material/EventNote';
// import BarChartIcon from '@mui/icons-material/BarChart';
// import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
// import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
// import NotificationsIcon from '@mui/icons-material/Notifications';
// import SettingsIcon from '@mui/icons-material/Settings';
// import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// import MenuIcon from '@mui/icons-material/Menu';
// import logo from '../../assets/logo.png';
// import DatasetIcon from '@mui/icons-material/Dataset';

// const SIDEBAR_OPEN_WIDTH = 240;
// const SIDEBAR_CLOSED_WIDTH = 64;

// const navItems = [
//   { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard', permission: null },
//   { label: 'Leads', icon: <PeopleAltIcon />, path: '/leads', permission: 'leads.view' },
//   { label: 'Follow Ups', icon: <EventNoteIcon />, path: '/followups', permission: 'followups.view' },
//   { label: 'Reports', icon: <BarChartIcon />, path: '/reports', permission: 'reports.view' },
//   { label: 'Users', icon: <ManageAccountsIcon />, path: '/users', permission: 'users.view' },
//   { label: 'Roles', icon: <AdminPanelSettingsIcon />, path: '/roles', permission: 'roles.view' },
//   { label: 'Masters', icon: <DatasetIcon />, path: '/masters', permission: 'masters.view' },
//   { label: 'Notifications', icon: <NotificationsIcon />, path: '/notifications', permission: null },
//   { label: 'Settings', icon: <SettingsIcon />, path: '/settings', permission: null },
// ];

// export default function Sidebar({ open, onToggle }) {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { user } = useSelector(s => s.auth);
//   const permissions = user?.role?.permissions || [];
//   const [isHovered, setIsHovered] = useState(false);

//   const isExpanded = open || isHovered;

//   const canAccess = (permission) => {
//     if (!permission) return true;
//     return permissions.includes(permission);
//   };

//   const visibleItems = navItems.filter(item => canAccess(item.permission));

//   return (
//     <Box
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//       sx={{
//         width: isExpanded ? SIDEBAR_OPEN_WIDTH : SIDEBAR_CLOSED_WIDTH,
//         minHeight: '100vh',
//         bgcolor: 'sidebar.main',
//         borderRight: '1px solid',
//         borderColor: 'sidebar.border',
//         display: 'flex',
//         flexDirection: 'column',
//         transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
//         overflow: 'hidden',
//         flexShrink: 0,
//         position: 'sticky',
//         top: 0,
//         zIndex: 1200,
//       }}
//     >
//       {/* Logo */}
//       <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: isExpanded ? 1.5 : 0, minHeight: 64, justifyContent: isExpanded ? 'flex-start' : 'center' }}>
//         <Box component="img" src={logo} alt="LeadFlow Logo" sx={{ width: 32, height: 32, borderRadius: '8px', objectFit: 'cover' }} />
//         {isExpanded && (
//           <>
//             <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 800, letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>
//               LeadFlow
//             </Typography>
//             <Box sx={{ ml: 'auto' }}>
//               <IconButton onClick={(e) => { e.stopPropagation(); onToggle(); }} size="small" sx={{ color: 'sidebar.text' }}>
//                 {open ? <ChevronLeftIcon /> : <MenuIcon />}
//               </IconButton>
//             </Box>
//           </>
//         )}
//       </Box>

//       <Divider sx={{ borderColor: 'sidebar.border' }} />

//       {/* Navigation */}
//       <List sx={{ p: 1, flex: 1 }}>
//         {visibleItems.map((item) => {
//           const isActive = location.pathname.startsWith(item.path);
//           return (
//             <Tooltip key={item.path} title={!open ? item.label : ''} placement="right">
//               <ListItem disablePadding sx={{ mb: 0.5 }}>
//                 <ListItemButton
//                   onClick={() => navigate(item.path)}
//                   sx={{
//                     borderRadius: '0 8px 8px 0',
//                     pl: isActive ? 1.5 : 2,
//                     pr: 1.5,
//                     py: 1,
//                     bgcolor: isActive ? 'sidebar.active' : 'transparent',
//                     borderLeft: isActive ? '3px solid #2563eb' : '3px solid transparent',
//                     '&:hover': { 
//                       bgcolor: 'sidebar.hover',
//                       '& .MuiListItemIcon-root': { 
//                         transform: 'translateX(2px)' 
//                       }
//                     },
//                     transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
//                   }}
//                 >
//                   <ListItemIcon sx={{
//                     color: isActive ? 'sidebar.activeText' : 'sidebar.text',
//                     minWidth: isExpanded ? 36 : 'auto',
//                     transition: 'color 0.25s, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
//                   }}>
//                     {item.icon}
//                   </ListItemIcon>
//                   {isExpanded && (
//                     <ListItemText
//                       primary={item.label}
//                       slotProps={{
//                         primary: {
//                           sx: {
//                             fontSize: '0.875rem',
//                             fontWeight: isActive ? 600 : 500,
//                             color: isActive ? 'sidebar.activeText' : 'sidebar.text',
//                           }
//                         }
//                       }}
//                     />
//                   )}
//                 </ListItemButton>
//               </ListItem>
//             </Tooltip>
//           );
//         })}
//       </List>

//       {/* User info at bottom */}
//       {user && (
//         <Box sx={{ 
//           p: isExpanded ? 2 : 1.5, 
//           borderTop: '1px solid', 
//           borderColor: 'sidebar.border', 
//           display: 'flex', 
//           alignItems: 'center', 
//           justifyContent: isExpanded ? 'flex-start' : 'center',
//           gap: 1.5 
//         }}>
//           <Tooltip title={!isExpanded ? `${user.name} (${user.role?.name})` : ''} placement="right">
//             <Avatar 
//               src={user?.role?.slug ? `/avatars/${user.role.slug}.png` : undefined}
//               sx={{ width: 36, height: 36, fontSize: '0.85rem', fontWeight: 700 }}
//             >
//               {user.name?.[0]?.toUpperCase()}
//             </Avatar>
//           </Tooltip>
//           {isExpanded && (
//             <Box sx={{ minWidth: 0, flex: 1 }}>
//               <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//                 {user.name}
//               </Typography>
//               <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, display: 'block' }}>{user.role?.name}</Typography>
//             </Box>
//           )}
//         </Box>
//       )}
//     </Box>
//   );
// }


