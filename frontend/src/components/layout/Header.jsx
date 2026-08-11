import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Stack,
  Button,
  Container,
  Menu,
  MenuItem,  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  IconButton,
} from "@mui/material";

import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import { useState } from "react";
import { useNavigate , useLocation} from "react-router-dom";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";


const links = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Properties", path: "/all-properties" },
  { label: "Services", path: "/services" },
  { label: "Blogs", path: "/blogs" },
  { label: "Channel Partner", path: "/channel-Partner" },
  { label: "Career", path: "/career"},
  { label: "Contact", path: "/contact" },
];

export default function Header() {

    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
    };

    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

  return (
    <>
      
  

    <AppBar
  position="sticky"
  elevation={0}
  sx={{
    bgcolor: "#1e1111",
    borderBottom: "1px solid #1e1111",
    boxShadow: "0 4px 20px rgba(0,0,0,.05)",
    borderRadius: 0,
  }}
>
  <Container maxWidth="xl">
    <Toolbar
      disableGutters
      sx={{
        height: 72,
        justifyContent: "space-between",
      }}
    >
      {/* ================= Logo ================= */}
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
      >
        <Box
          component="img"
          src="/assets/JfsRealtylogo.png"
          alt="JFS Home Logo"
          sx={{
            height: {
              xs: 42,
              md: 55,
            },
            width: "auto",
            objectFit: "contain",
          }}
        />
      </Stack>

      {/* ================= Desktop Menu ================= */}
      <Stack
        direction="row"
        spacing={{
          md: 3,
          lg: 5,
        }}
        sx={{
          display: {
            xs: "none",
            md: "flex",
          },
        }}
      >
        {links.map((item) => {
          const active = location.pathname === item.path;

          return (
            <Typography
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                position: "relative",
                cursor: "pointer",
                fontWeight: active ? 700 : 500,
                color: active ? "#F5A623" : "#ffffff",
                transition: ".3s",

                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: -6,
                  width: active ? "100%" : 0,
                  height: 2,
                  bgcolor: "#F5A623",
                  transition: ".3s",
                },

                "&:hover": {
                  color: "#F5A623",
                },

                "&:hover::after": {
                  width: "100%",
                },
              }}
            >
              {item.label}
            </Typography>
          );
        })}
      </Stack>

      {/* ================= Desktop Sign Up ================= */}
      <Box
        sx={{
          display: {
            xs: "none",
            md: "block",
          },
        }}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
      >
        <Button
          variant="contained"
          endIcon={<KeyboardArrowDownIcon />}
          sx={{
            borderRadius: 0, // No rounded corners
            px: 3,
            py: 1.2,
            bgcolor: "#172554",
            textTransform: "none",
            boxShadow: "none",

            "&:hover": {
              bgcolor: "#F5A623",
              boxShadow: "none",
            },
          }}
        >
          Sign Up
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            onMouseEnter: handleOpen,
            onMouseLeave: handleClose,
          }}
        >
          <MenuItem
            onClick={() => {
              navigate("/login");
              handleClose();
            }}
          >
            <LoginIcon sx={{ mr: 1 }} />
            Employee Login
          </MenuItem>
        </Menu>
      </Box>

      {/* ================= Mobile Menu Button ================= */}
      <IconButton
        onClick={toggleDrawer}
        sx={{
          display: {
            xs: "flex",
            md: "none",
          },
          color: "#fff",
          borderRadius: 0,
        }}
      >
        <MenuIcon />
      </IconButton>
    </Toolbar>
  </Container>

  {/* ================= Mobile Drawer ================= */}
  <Drawer
    anchor="right"
    open={mobileOpen}
    onClose={toggleDrawer}
    PaperProps={{
      sx: {
        borderRadius: 0,
      },
    }}
  >
    <Box
      sx={{
        width: 280,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
        >
          Menu
        </Typography>

        <IconButton
          onClick={toggleDrawer}
          sx={{
            borderRadius: 0,
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider />

      <List>
        {links.map((item) => (
          <ListItemButton
            key={item.path}
            onClick={() => {
              navigate(item.path);
              toggleDrawer();
            }}
            sx={{
              borderRadius: 0,
            }}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      <Box p={2}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => {
            navigate("/login");
            toggleDrawer();
          }}
          sx={{
            borderRadius: 0, // No rounded corners
            py: 1.4,
            boxShadow: "none",

            "&:hover": {
              boxShadow: "none",
            },
          }}
        >
          Employee Login
        </Button>
      </Box>
    </Box>
  </Drawer>
    </AppBar>

    </>
  );
}


//   <AppBar
//     position="sticky"
//     elevation={0}
//     // sx={{
//     //     bgcolor: "#fff",
//     //     borderBottom: "1px solid #ECECEC",
//     //     boxShadow: "0 4px 20px rgba(0,0,0,.05)",
//     // }}
//     sx={{
//         bgcolor: "#1e1111",
//         borderBottom: "1px solid #1e1111",
//         boxShadow: "0 4px 20px rgba(0,0,0,.05)",
//     }}
//     >
//     <Container maxWidth="xl">
//         <Toolbar
//         disableGutters
//         sx={{
//             height: 72,
//             justifyContent: "space-between",
//         }}
//         >
//         {/* ================= Logo ================= */}

//         <Stack
//             direction="row"
//             spacing={1.5}
//             alignItems="center"
//         >
//             <Box
//                 component="img"
//                 // src="/assets/Jfslogo.webp"
//                 src="/assets/JfsRealtylogo.png"
//                 alt="JFS Home Logo"
//                 sx={{
//                     height: {
//                     xs: 42,
//                     md: 55,
//                     },
//                     width: "auto",
//                     objectFit: "contain",
//                 }}
//                 />

//             <Box>
//             </Box>
//         </Stack>

//         {/* ================= Desktop Menu ================= */}

//         <Stack
//             direction="row"
//             spacing={{
//             md: 3,
//             lg: 5,
//             }}
//             sx={{
//             display: {
//                 xs: "none",
//                 md: "flex",
//             },
//             }}
//         >
//             {links.map((item) => {
//             const active = location.pathname === item.path;

//             return (
//                 <Typography
//                 key={item.path}
//                 onClick={() => navigate(item.path)}
//                 sx={{
//                     position: "relative",
//                     cursor: "pointer",
//                     fontWeight: active ? 700 : 500,
//                     // color: active ? "#F5A623" : "#1E293B",
//                     color: active ? "#F5A623" : "#ffffff",
//                     transition: ".3s",

//                     "&::after": {
//                     content: '""',
//                     position: "absolute",
//                     left: 0,
//                     bottom: -6,
//                     width: active ? "100%" : 0,
//                     height: 2,
//                     bgcolor: "#F5A623",
//                     transition: ".3s",
//                     },

//                     "&:hover": {
//                     color: "#F5A623",
//                     },

//                     "&:hover::after": {
//                     width: "100%",
//                     },
//                 }}
//                 >
//                 {item.label}
//                 </Typography>
//             );
//             })}
//         </Stack>

//         {/* ================= Desktop SignUp ================= */}

//         <Box
//             sx={{
//             display: {
//                 xs: "none",
//                 md: "block",
//             },
//             }}
//             onMouseEnter={handleOpen}
//             onMouseLeave={handleClose}
//         >
//             <Button
//             variant="contained"
//             endIcon={<KeyboardArrowDownIcon />}
//             sx={{
//                 borderRadius: "30px",
//                 px: 3,
//                 py: 1.2,
//                 bgcolor: "#172554",
//                 textTransform: "none",

//                 "&:hover": {
//                 bgcolor: "#F5A623",
//                 },
//             }}
//             >
//             Sign Up
//             </Button>

//             <Menu
//             anchorEl={anchorEl}
//             open={open}
//             onClose={handleClose}
//             MenuListProps={{
//                 onMouseEnter: handleOpen,
//                 onMouseLeave: handleClose,
//             }}
//             >
//             <MenuItem
//                 onClick={() => {
//                 navigate("/login");
//                 handleClose();
//                 }}
//             >
//                 <LoginIcon sx={{ mr: 1 }} />
//                 Employee Login
//             </MenuItem>
//             </Menu>
//         </Box>

//         {/* ================= Mobile Menu Button ================= */}

//         <IconButton
//             onClick={toggleDrawer}
//             sx={{
//             display: {
//                 xs: "flex",
//                 md: "none",
//             },
//             }}
//         >
//             <MenuIcon />
//         </IconButton>
//         </Toolbar>
//     </Container>

//     {/* ================= Mobile Drawer ================= */}

//     <Drawer
//         anchor="right"
//         open={mobileOpen}
//         onClose={toggleDrawer}
//     >
//         <Box
//         sx={{
//             width: 280,
//         }}
//         >
//         <Box
//             sx={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             p: 2,
//             }}
//         >
//             <Typography
//             variant="h6"
//             fontWeight={700}
//             >
//             Menu
//             </Typography>

//             <IconButton onClick={toggleDrawer}>
//             <CloseIcon />
//             </IconButton>
//         </Box>

//         <Divider />

//         <List>
//             {links.map((item) => (
//             <ListItemButton
//                 key={item}
//                 onClick={toggleDrawer}
//             >
//                 <ListItemText primary={item} />
//             </ListItemButton>
//             ))}
//         </List>

//         <Divider sx={{ my: 2 }} />

//         <Box p={2}>
//             <Button
//             fullWidth
//             variant="contained"
//             onClick={() => {
//                 navigate("/login");
//                 toggleDrawer();
//             }}
//             sx={{
//                 borderRadius: 3,
//                 py: 1.4,
//             }}
//             >
//             Employee Login
//             </Button>
//         </Box>
//         </Box>
//     </Drawer>
//     </AppBar>