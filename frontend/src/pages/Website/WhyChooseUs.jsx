// "use client";

// import { useCallback, useEffect, useState, useContext, useRef } from "react";
// import {
//   AppBar, Toolbar, Box, Typography, Stack, Button,
//   Container, Paper, Tabs, Tab, TextField,
//   FormControl, Select, MenuItem, InputAdornment,
//   Radio, RadioGroup, FormControlLabel,
//   Card, CardMedia, CardContent, Chip, IconButton, Divider, Autocomplete,
//   Skeleton, Grid, Avatar, useTheme 
// } from "@mui/material";
// import { useMediaQuery } from "@mui/material";

// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import SearchIcon from "@mui/icons-material/Search";
// import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
// import api from '../../services/api';
// import { useNavigate } from "react-router-dom";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
// import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
// import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
// import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
// import LandscapeOutlinedIcon from "@mui/icons-material/LandscapeOutlined";
// import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
// import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
// import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
// import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
// import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/autoplay";

// import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";
// import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
// import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
// import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";



// // ---- Brand tokens (pulled from the JFS Realty reference) ----
// const colors = {
//   navy: "#0A1128",
//   navyDeep: "#060912",
//   gold: "#D4AF37",
//   goldSoft: "#E9CB6B",
//   red: "#E11D2E",
//   // red:"#587cea",  if check the red color add inside this 
//   redDark: "#B8172A",
//   teal: "#12B4C4",
//   tealDark: "#0B7E8C",
//   slate: "#475569",
//   line: "#E2E8F0",
//   yellow:"#f7ff01"
// };

// const cities = ["Pune", "Mumbai", "Bengaluru", "Hyderabad", "Delhi NCR"];





// // const features = [
// //   {
// //     number: "01",
// //     title: "Mandate Selling",
// //     desc: "Exclusive property representation focused on faster and higher-value closures.",
// //     angle: 270,
// //   },
// //   {
// //     number: "02",
// //     title: "Market Intelligence",
// //     desc: "Accurate pricing and market insights backed by real-time analysis.",
// //     angle: 330,
// //   },
// //   {
// //     number: "03",
// //     title: "Professional Marketing",
// //     desc: "Premium branding and campaigns that attract genuine buyers.",
// //     angle: 30,
// //   },
// //   {
// //     number: "04",
// //     title: "Transparent Process",
// //     desc: "Complete clarity from listing to documentation and final closure.",
// //     angle: 90,
// //   },
// //   {
// //     number: "05",
// //     title: "Expert Negotiation",
// //     desc: "Skilled negotiation to maximize value for every transaction.",
// //     angle: 150,
// //   },
// //   {
// //     number: "06",
// //     title: "Dedicated Support",
// //     desc: "A single point of contact throughout your property journey.",
// //     angle: 210,
// //   },
// // ];

// // const features = [
// //   {
// //     number: "01",
// //     title: "Mandate-Based Selling",
// //     desc: "Exclusive property representation focused on faster and smarter closures.",
// //     angle: -90,
// //   },
// //   {
// //     number: "02",
// //     title: "Market Intelligence",
// //     desc: "Accurate pricing backed by local market insights.",
// //     angle: -30,
// //   },
// //   {
// //     number: "03",
// //     title: "Professional Marketing",
// //     desc: "Premium campaigns designed to attract genuine buyers.",
// //     angle: 30,
// //   },
// //   {
// //     number: "04",
// //     title: "Transparent Process",
// //     desc: "Clear communication from listing to documentation.",
// //     angle: 90,
// //   },
// //   {
// //     number: "05",
// //     title: "Expert Negotiation",
// //     desc: "Experienced negotiation that maximizes seller value.",
// //     angle: 150,
// //   },
// //   {
// //     number: "06",
// //     title: "Dedicated Support",
// //     desc: "Single point of contact throughout your property journey.",
// //     angle: 210,
// //   },
// // ];


// const features = [
//   {
//     number: "01",
//     title: "Mandate-Focused Execution",
//     desc: "Dedicated attention, strategy and accountability for every property.",
//     angle: -90,
//   },
//   {
//     number: "02",
//     title: "Market Intelligence",
//     desc: "Accurate pricing and market insights backed by real-time analysis.",
//     angle: -30,
//   },
//   {
//     number: "03",
//     title: "Professional Marketing",
//     desc: "Premium branding and campaigns that attract genuine buyers.",
//     angle: 30,
//   },
//   {
//     number: "04",
//     title: "Transparent Process",
//     desc: "Complete clarity from listing to documentation and final closure.",
//     angle: 90,
//   },
//   {
//     number: "05",
//     title: "Expert Negotiation",
//     desc: "Skilled negotiation to maximize value for every transaction.",
//     angle: 150,
//   },
//   {
//     number: "06",
//     title: "Dedicated Support",
//     desc: "A single point of contact throughout your property journey.",
//     angle: 210,
//   },
// ];



 
// const ITEMS = [
//   {
//     id: 1,
//     title: "Mandate-Focused Execution",
//     description:
//       "Every property receives dedicated attention, strategy, and accountability.",
//     image:
//       "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
//   },
//   {
//     id: 2,
//     title: "Micro-Market Expertise",
//     description:
//       "Deep understanding of Pune's fastest-growing investment corridors.",
//     image:
//       "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&q=80",
//   },
//   {
//     id: 3,
//     title: "High-Intent Buyer Network",
//     description:
//       "Properties are connected with qualified buyers, not casual enquiries.",
//     image:
//       "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
//   },
//   {
//     id: 4,
//     title: "Strategic Marketing",
//     description:
//       "Every campaign is designed to drive visibility, engagement and closures.",
//     image:
//       "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80",
//   },
//   {
//     id: 5,
//     title: "End-to-End Assistance",
//     description:
//       "From acquisition to negotiation, the complete journey is managed seamlessly.",
//     image:
//       "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=600&q=80",
//   },
// ];
 
// // Control points for the serpentine desktop path (viewBox 0 0 1200 1400)
// // Roughly follows the up/down curl pattern from the sketch.
// const PATH_D =
//   "M 140,120 " +
//   "C 420,120 420,340 220,380 " +
//   "C 20,420 20,620 260,660 " +
//   "C 480,690 560,560 560,460 " +
//   "C 560,330 700,300 820,380 " +
//   "C 940,460 940,650 780,700 " +
//   "C 660,735 640,860 780,930 " +
//   "C 900,990 1040,930 1060,800";
 
// // Node centers (approx, matched to the curve above) for desktop layout
// const NODE_POS = [
//   { x: 140, y: 120, side: "right" }, // 1
//   { x: 260, y: 660, side: "right" }, // 2
//   { x: 560, y: 460, side: "left" }, // 3
//   { x: 820, y: 380, side: "right" }, // 4
//   { x: 1060, y: 800, side: "left" }, // 5
// ];
 
// function useInView(threshold = 0.25) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
 
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setInView(true);
//           observer.disconnect();
//         }
//       },
//       { threshold }
//     );
//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [threshold]);
 
//   return [ref, inView];
// }
 
// // Smooth curve through every point, in order — guarantees the line
// // actually passes through each badge center.
// function catmullRomToBezierPath(points) {
//   if (points.length < 2) return "";
//   let d = `M ${points[0].x},${points[0].y} `;
//   for (let i = 0; i < points.length - 1; i++) {
//     const p0 = points[i - 1] || points[i];
//     const p1 = points[i];
//     const p2 = points[i + 1];
//     const p3 = points[i + 2] || p2;
//     const cp1x = p1.x + (p2.x - p0.x) / 6;
//     const cp1y = p1.y + (p2.y - p0.y) / 6;
//     const cp2x = p2.x - (p3.x - p1.x) / 6;
//     const cp2y = p2.y - (p3.y - p1.y) / 6;
//     d += `C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y} `;
//   }
//   return d;
// }
 
// function NodeCard({ item, badgeRef, delay }) {
//   const [ref, inView] = useInView(0.3);
//   const side = item.side;
 
//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: side === "left" ? "flex-start" : "flex-end",
//       }}
//     >
//       <Box
//         ref={ref}
//         sx={{
//           display: "flex",
//           flexDirection: { xs: "row", md: side === "left" ? "row-reverse" : "row" },
//           alignItems: "center",
//           gap: 2,
//           opacity: inView ? 1 : 0,
//           transform: inView ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
//           transition: `opacity .6s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform .6s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
//         }}
//       >
//         <Box
//           ref={badgeRef}
//           sx={{
//             flexShrink: 0,
//             width: 48,
//             height: 48,
//             borderRadius: "50%",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             fontWeight: 800,
//             fontSize: 15,
//             color: "#fff",
//             background: "linear-gradient(135deg, #2563EB, #EF4444)",
//             boxShadow: "0 8px 18px rgba(37,99,235,.35)",
//             position: "relative",
//             zIndex: 2,
//             transition: "transform .3s ease",
//             "&:hover": { transform: "scale(1.08) rotate(-4deg)" },
//           }}
//         >
//           {String(item.id).padStart(2, "0")}
//         </Box>
 
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             gap: 2,
//             background: "rgba(255,255,255,0.9)",
//             backdropFilter: "blur(6px)",
//             border: "1px solid rgba(37,99,235,0.10)",
//             borderRadius: "16px",
//             p: "14px 18px",
//             width: { xs: "auto", md: 340 },
//             boxShadow: "0 10px 26px rgba(15,23,42,0.08)",
//             transition: "transform .3s ease, box-shadow .3s ease",
//             "&:hover": {
//               transform: "translateY(-5px)",
//               boxShadow: "0 16px 36px rgba(15,23,42,0.13)",
//             },
//           }}
//         >
//           <Box
//             component="img"
//             src={item.image}
//             alt={item.title}
//             sx={{
//               width: 56,
//               height: 56,
//               borderRadius: "12px",
//               objectFit: "cover",
//               flexShrink: 0,
//               boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
//             }}
//           />
//           <Box>
//             <Typography sx={{ fontWeight: 800, fontSize: "0.9rem", color: "#0F172A", mb: 0.5, lineHeight: 1.25 }}>
//               {item.title}
//             </Typography>
//             <Typography sx={{ fontSize: "0.78rem", color: "#5B667A", lineHeight: 1.5 }}>
//               {item.description}
//             </Typography>
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// export default function Home() {
  
//     const [tab, setTab] = useState(0);
//     const [propertyKind, setPropertyKind] = useState("full-house");
//     const [commercialArea, setCommercialArea] = useState("");

//     const [cities, setCities] = useState([]);
//     const [loadingCities, setLoadingCities] = useState(false);
//     const [selectedCity, setSelectedCity] = useState(null);

//     const [propertyArea, setPropertyArea] = useState([]);
//     const [selectedArea, setSelectedArea] = useState("");

//     const [priceRange, setPriceRange] = useState([]);
//     const [selectedPriceRange, setSelectedPriceRange] = useState("");
//     const [loadingPriceRange, setLoadingPriceRange] = useState(false);

//     const [selectedLocalities, setSelectedLocalities] = useState([]);
//     const [locality, setLocality] = useState([]);

//     const [allProperties, setAllProperties] = useState([]);
//     const [featuredProperties, setFeaturedProperties] = useState([]);
//     const [activeProperties, setActiveProperties] = useState([]);
//     const [premiumProperties, setPremiumProperties] = useState([]);
//     const [readyToMovePropeties, setReadyToMovePropeties] = useState([]);
//     const [saleProperties, setSaleProperties] = useState([]);
//     const [newProperties, setNewProperties] = useState([]);
//     const [rentProperties, setRentProperties] = useState([]);
//     const [loadingProperties, setLoadingProperties] = useState(false);

//     const navigate = useNavigate();

//     const theme = useTheme();

//     const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

//     const radius = isMobile ? 180 : 400;

//   const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
//   const [pathRef, pathInView] = useInView(0.15);
//   const [headingRef, headingInView] = useInView(0.4);


  


//   return (
//     <>

//       {/* Why JFS Realty  */}
//       {/* cards with the icon */}

//       {/* <Box
//         sx={{
//                 mt: 0,
//                 pt: { xs: 3, md: 2 },
//                 pb: { xs: 8, md: 5 },
//                 background: `
//                   radial-gradient(circle at top left, rgba(59,130,246,.12), transparent 35%),
//                   radial-gradient(circle at bottom right, rgba(239,68,68,.10), transparent 35%),
//                   linear-gradient(180deg,
//                     #F7FAFF 0%,
//                     #F2F7FF 30%,
//                     #EEF5FF 60%,
//                     #F8FBFF 100%)
//                 `,

//                 position: "relative",
//                 overflow: "hidden",
//         }}
//             >
//               <Box
//                 sx={{
//                   position: "absolute",
//                   top: -120,
//                   right: -120,
//                   width: 320,
//                   height: 320,
//                   borderRadius: "50%",
//                   background: "rgba(239,68,68,.08)",
//                   filter: "blur(100px)",
//                 }}
//               />

//               <Box
//                 sx={{
//                   position: "absolute",
//                   bottom: -150,
//                   left: -120,
//                   width: 360,
//                   height: 360,
//                   borderRadius: "50%",
//                   background: "rgba(37,99,235,.08)",
//                   filter: "blur(110px)",
//                 }}
//               />
//         <Container maxWidth="xl">

//           <Box
//             sx={{
//               textAlign: "center",
//               mb: 8,
//               maxWidth: 850,
//               mx: "auto",
//             }}
//           >
//             <Typography
//               sx={{
//                 color: colors.red,
//                 fontWeight: 700,
//                 letterSpacing: 2,
//                 textTransform: "uppercase",
//                 fontSize: 13,
//                 mb: 1,
//               }}
//             >
//               WHY JFS REALTY
//             </Typography>

//             <Typography
//               sx={{
//                 fontWeight: 800,
//                 color: colors.navy,
//                 fontSize: {
//                   xs: 30,
//                   md: 44,
//                 },
//                 mb: 2,
//               }}
//             >
//               Why Serious Sellers Choose JFS Realty
//             </Typography>

//             <Typography
//               sx={{
//                 color: colors.slate,
//                 fontSize: 17,
//                 lineHeight: 1.9,
//               }}
//             >
//               Every mandate is handled with strategy, transparency and complete
//               accountability—from property positioning to successful closure.
//             </Typography>
//           </Box>

//           <Grid container spacing={4}>
//             {[
//               {
//                 icon: <TrackChangesOutlinedIcon />,
//                 title: "Mandate-Focused Execution",
//                 desc:
//                   "Dedicated attention, strategic planning and accountability for every property we represent.",
//               },
//               {
//                 icon: <LocationOnOutlinedIcon />,
//                 title: "Micro-Market Expertise",
//                 desc:
//                   "Deep understanding of Pune's fastest-growing investment corridors and buyer demand.",
//               },
//               {
//                 icon: <GroupsOutlinedIcon />,
//                 title: "High-Intent Buyer Network",
//                 desc:
//                   "Connecting every property with verified buyers instead of casual enquiries.",
//               },
//               {
//                 icon: <CampaignOutlinedIcon />,
//                 title: "Strategic Marketing",
//                 desc:
//                   "Professional campaigns that maximize visibility and generate quality buyer leads.",
//               },
//               {
//                 icon: <HandshakeOutlinedIcon />,
//                 title: "End-to-End Assistance",
//                 desc:
//                   "Complete guidance from acquisition and documentation to negotiation and final closure.",
//               },
//               {
//                 icon: <VerifiedOutlinedIcon />,
//                 title: "Trusted Advisory",
//                 desc:
//                   "Honest advice backed by market intelligence, transparency and long-term relationships.",
//               },
//             ].map((item, index) => (
//               <Grid
//                 key={index}
//                 size={{
//                   xs: 12,
//                   sm: 6,
//                   lg: 4,
//                 }}
//               >
//                 <Paper
//                   elevation={0}
//                   sx={{
//                     p: 4,
//                     borderRadius: 5,
//                     height: "100%",
//                     border: "1px solid #E8EDF5",
//                     transition: ".35s",
//                     background: "#fff",
//                     boxShadow: "0 15px 40px rgba(15,23,42,.05)",

//                     "&:hover": {
//                       transform: "translateY(-10px)",
//                       boxShadow: "0 25px 60px rgba(15,23,42,.12)",
//                       borderColor: colors.red,
//                     },
//                   }}
//                 >
//                   <Box
//                     sx={{
//                       width: 70,
//                       height: 70,
//                       borderRadius: "18px",
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       bgcolor: "#FEF2F2",
//                       color: colors.red,
//                       mb: 3,

//                       "& svg": {
//                         fontSize: 34,
//                       },
//                     }}
//                   >
//                     {item.icon}
//                   </Box>

//                   <Typography
//                     sx={{
//                       fontWeight: 700,
//                       fontSize: 22,
//                       color: colors.navy,
//                       mb: 2,
//                     }}
//                   >
//                     {item.title}
//                   </Typography>

//                   <Typography
//                     sx={{
//                       color: colors.slate,
//                       lineHeight: 1.9,
//                       fontSize: 15,
//                     }}
//                   >
//                     {item.desc}
//                   </Typography>
//                 </Paper>
//               </Grid>
//             ))}
//           </Grid>
//         </Container>
//       </Box> */}

//       {/* Cards And image Hor */}
//       {/* <Box
//               sx={{
//                       mt: 0,
//                       pt: { xs: 3, md: 2 },
//                       pb: { xs: 8, md: 5 },
//                       background: `
//                         radial-gradient(circle at top left, rgba(59,130,246,.12), transparent 35%),
//                         radial-gradient(circle at bottom right, rgba(239,68,68,.10), transparent 35%),
//                         linear-gradient(180deg,
//                           #F7FAFF 0%,
//                           #F2F7FF 30%,
//                           #EEF5FF 60%,
//                           #F8FBFF 100%)
//                       `,

//                       position: "relative",
//                       overflow: "hidden",
//               }}
//                   >
//                     <Box
//                       sx={{
//                         position: "absolute",
//                         top: -120,
//                         right: -120,
//                         width: 320,
//                         height: 320,
//                         borderRadius: "50%",
//                         background: "rgba(239,68,68,.08)",
//                         filter: "blur(100px)",
//                       }}
//                     />

//                     <Box
//                       sx={{
//                         position: "absolute",
//                         bottom: -150,
//                         left: -120,
//                         width: 360,
//                         height: 360,
//                         borderRadius: "50%",
//                         background: "rgba(37,99,235,.08)",
//                         filter: "blur(110px)",
//                       }}
//                     />
//         <Container maxWidth="xl">
//           <Box
//             sx={{
//               textAlign: "center",
//               maxWidth: 850,
//               mx: "auto",
//               mb: 8,
//             }}
//           >
//             <Typography
//               sx={{
//                 color: colors.red,
//                 fontWeight: 700,
//                 letterSpacing: 2,
//                 fontSize: 13,
//                 textTransform: "uppercase",
//                 mb: 1,
//               }}
//             >
//               WHY JFS REALTY
//             </Typography>

//             <Typography
//               sx={{
//                 fontWeight: 800,
//                 color: colors.navy,
//                 fontSize: {
//                   xs: 30,
//                   md: 42,
//                 },
//                 mb: 2,
//               }}
//             >
//               Why Serious Sellers Choose JFS Realty
//             </Typography>

//             <Typography
//               sx={{
//                 color: colors.slate,
//                 fontSize: 17,
//                 lineHeight: 1.8,
//               }}
//             >
//               Every mandate is handled with strategy, transparency and complete
//               accountability—from property positioning to successful closure.
//             </Typography>
//           </Box>

//           <Grid container alignItems="center" spacing={5}>

//             <Grid size={{ xs: 12, lg: 3 }}>
//               <Stack spacing={4}>
//                 {features.slice(0, 3).map((item) => (
//                   <Paper
//                     key={item.number}
//                     elevation={0}
//                     sx={{
//                       p: 3,
//                       borderRadius: 5,
//                       display: "flex",
//                       gap: 2,
//                       alignItems: "center",
//                       background: "#fff",
//                       border: "1px solid #E8EDF5",
//                       boxShadow: "0 20px 45px rgba(15,23,42,.08)",
//                     }}
//                   >
//                     <Avatar
//                       sx={{
//                         bgcolor: colors.red,
//                         width: 56,
//                         height: 56,
//                         fontWeight: 700,
//                       }}
//                     >
//                       {item.number}
//                     </Avatar>

//                     <Box>
//                       <Typography
//                         sx={{
//                           fontWeight: 700,
//                           color: colors.navy,
//                           fontSize: 20,
//                         }}
//                       >
//                         {item.title}
//                       </Typography>

//                       <Typography
//                         sx={{
//                           color: colors.slate,
//                           mt: 1,
//                           lineHeight: 1.7,
//                         }}
//                       >
//                         {item.desc}
//                       </Typography>
//                     </Box>
//                   </Paper>
//                 ))}
//               </Stack>
//             </Grid>


//             <Grid
//               size={{ xs: 12, lg: 6 }}
//               sx={{
//                 display: "flex",
//                 justifyContent: "center",
//               }}
//             >
//               <Box
//                 sx={{
//                   width: {
//                     xs: 320,
//                     md: 470,
//                   },
//                   height: {
//                     xs: 320,
//                     md: 470,
//                   },
//                   borderRadius: "50%",
//                   overflow: "hidden",
//                   border: "12px solid white",
//                   boxShadow: "0 30px 80px rgba(15,23,42,.18)",
//                 }}
//               >
//                 <Box
//                   component="img"
//                   src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200"
//                   sx={{
//                     width: "100%",
//                     height: "100%",
//                     objectFit: "cover",
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid size={{ xs: 12, lg: 3 }}>
//               <Stack spacing={4}>
//                 {features.slice(3).map((item) => (
//                   <Paper
//                     key={item.number}
//                     elevation={0}
//                     sx={{
//                       p: 3,
//                       borderRadius: 5,
//                       display: "flex",
//                       gap: 2,
//                       alignItems: "center",
//                       background: "#fff",
//                       border: "1px solid #E8EDF5",
//                       boxShadow: "0 20px 45px rgba(15,23,42,.08)",
//                     }}
//                   >
//                     <Avatar
//                       sx={{
//                         bgcolor: colors.red,
//                         width: 56,
//                         height: 56,
//                         fontWeight: 700,
//                       }}
//                     >
//                       {item.number}
//                     </Avatar>

//                     <Box>
//                       <Typography
//                         sx={{
//                           fontWeight: 700,
//                           color: colors.navy,
//                           fontSize: 20,
//                         }}
//                       >
//                         {item.title}
//                       </Typography>

//                       <Typography
//                         sx={{
//                           color: colors.slate,
//                           mt: 1,
//                           lineHeight: 1.7,
//                         }}
//                       >
//                         {item.desc}
//                       </Typography>
//                     </Box>
//                   </Paper>
//                 ))}
//               </Stack>
//             </Grid>
//           </Grid>
//         </Container>
//       </Box> */}


    
// {/* Circular LIKE */}

// {/* <Box
//   sx={{
//     py: { xs: 8, md: 10 },
//     position: "relative",
//     overflow: "hidden",

//     background: `
//       radial-gradient(circle at top left, rgba(59,130,246,.12), transparent 35%),
//       radial-gradient(circle at bottom right, rgba(239,68,68,.10), transparent 35%),
//       linear-gradient(
//         180deg,
//         #F7FAFF 0%,
//         #F2F7FF 30%,
//         #EEF5FF 60%,
//         #F8FBFF 100%
//       )
//     `,
//   }}
// >
//   <Box
//     sx={{
//       position: "absolute",
//       top: -120,
//       right: -120,
//       width: 320,
//       height: 320,
//       borderRadius: "50%",
//       bgcolor: "rgba(239,68,68,.08)",
//       filter: "blur(100px)",
//       zIndex: 0,
//     }}
//   />

//   <Box
//     sx={{
//       position: "absolute",
//       bottom: -120,
//       left: -120,
//       width: 360,
//       height: 360,
//       borderRadius: "50%",
//       bgcolor: "rgba(37,99,235,.08)",
//       filter: "blur(110px)",
//       zIndex: 0,
//     }}
//   />


//   <Container maxWidth="xl">


//   <Box
//     sx={{
//       textAlign: "center",
//       maxWidth: 850,
//       mx: "auto",
//       mb: { xs: 5, md: 8 },
//     }}
//   >
//     <Typography
//       sx={{
//         color: colors.red,
//         fontWeight: 700,
//         letterSpacing: 2,
//         textTransform: "uppercase",
//         fontSize: 13,
//         mb: 1,
//       }}
//     >
//       WHY JFS REALTY
//     </Typography>

//     <Typography
//       sx={{
//         color: colors.navy,
//         fontWeight: 800,
//         fontSize: {
//           xs: 30,
//           md: 42,
//         },
//         mb: 2,
//       }}
//     >
//       Why Serious Sellers Choose JFS Realty
//     </Typography>

//     <Typography
//       sx={{
//         color: colors.slate,
//         lineHeight: 1.9,
//         fontSize: {
//           xs: 15,
//           md: 17,
//         },
//       }}
//     >
//       Every mandate is handled with strategy, transparency and complete
//       accountability—from property positioning to successful closure.
//     </Typography>
//   </Box>


//   {isMobile ? (
//     <>

//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",
//           mb: 4,
//         }}
//       >
//         <Box
//           sx={{
//             width: 220,
//             height: 220,
//             borderRadius: "50%",
//             overflow: "hidden",
//             border: "8px solid white",
//             boxShadow: "0 20px 50px rgba(0,0,0,.15)",
//           }}
//         >
//           <Box
//             component="img"
//             src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200"
//             sx={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//             }}
//           />
//         </Box>
//       </Box>

//       <Swiper
//         modules={[Autoplay]}
//         autoplay={{
//           delay: 2500,
//           disableOnInteraction: false,
//         }}
//         centeredSlides
//         slidesPerView={1.1}
//         spaceBetween={20}
//         style={{
//           paddingBottom: 25,
//           paddingLeft: 15,
//           paddingRight: 15,
//         }}
//       >
//         {features.map((item) => (
//           <SwiperSlide key={item.number}>
//             <Paper
//               elevation={0}
//               sx={{
//                 borderRadius: 5,
//                 p: 3,
//                 minHeight: 220,
//                 bgcolor: "#fff",
//                 border: "1px solid #E6EDF5",
//                 boxShadow: "0 20px 45px rgba(15,23,42,.08)",
//               }}
//             >
//               <Typography
//                 sx={{
//                   color: colors.red,
//                   fontWeight: 800,
//                   fontSize: 34,
//                   mb: 1,
//                 }}
//               >
//                 {item.number}
//               </Typography>

//               <Typography
//                 sx={{
//                   fontWeight: 700,
//                   fontSize: 22,
//                   color: colors.navy,
//                   mb: 1,
//                 }}
//               >
//                 {item.title}
//               </Typography>

//               <Typography
//                 sx={{
//                   color: colors.slate,
//                   lineHeight: 1.8,
//                 }}
//               >
//                 {item.desc}
//               </Typography>
//             </Paper>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </>
//   ) : (
//     <Box
//       sx={{
//         position: "relative",
//         width: "100%",
//         height: 1050,
//         mt: 6,
//       }}
//     >

//       <Box
//         sx={{
//           position: "absolute",
//           left: "50%",
//           top: "50%",
//           transform: "translate(-50%,-50%)",
//           width: 840,
//           height: 840,
//           borderRadius: "50%",
//           border: "2px dashed rgba(220,38,38,.15)",
//         }}
//       />

//       <Box
//         sx={{
//           position: "absolute",
//           left: "50%",
//           top: "50%",
//           transform: "translate(-50%,-50%)",
//           width: 340,
//           height: 340,
//           borderRadius: "50%",
//           overflow: "hidden",
//           border: "10px solid white",
//           boxShadow: "0 30px 80px rgba(0,0,0,.18)",
//           zIndex: 5,
//         }}
//       >
//         <Box
//           component="img"
//           src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200"
//           sx={{
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//           }}
//         />
//       </Box>

//       {features.map((item) => {
//         const x = radius * Math.cos((item.angle * Math.PI) / 180);
//         const y = radius * Math.sin((item.angle * Math.PI) / 180);

//         return (
//           <Paper
//             key={item.number}
//             elevation={0}
//             sx={{
//               position: "absolute",
//               left: "50%",
//               top: "50%",
//               transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
//               width: 400,
//               minHeight: 160,
//               p: 3,
//               borderRadius: "26px",
//               bgcolor: "#fff",
//               border: "1px solid #E6EDF5",
//               boxShadow: "0 18px 45px rgba(15,23,42,.08)",
//               transition: ".3s",

//               "&:hover": {
//                 transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(1.03)`,
//                 borderColor: colors.red,
//                 boxShadow: "0 30px 70px rgba(15,23,42,.15)",
//               },
//             }}
//           >
//             <Typography
//               sx={{
//                 color: colors.red,
//                 fontWeight: 800,
//                 fontSize: 36,
//                 mb: 1,
//               }}
//             >
//               {item.number}
//             </Typography>

//             <Typography
//               sx={{
//                 color: colors.navy,
//                 fontWeight: 700,
//                 fontSize: 22,
//                 mb: 1,
//               }}
//             >
//               {item.title}
//             </Typography>

//             <Typography
//               sx={{
//                 color: colors.slate,
//                 fontSize: 15,
//                 lineHeight: 1.9,
//               }}
//             >
//               {item.desc}
//             </Typography>
//           </Paper>
//         );
//       })}
//     </Box>
//   )}
// </Container>
// </Box> */}


// <Box
//   sx={{
//     py: { xs: 8, md: 12 },
//     background: `
//       radial-gradient(circle at top left, rgba(59,130,246,.10), transparent 35%),
//       radial-gradient(circle at bottom right, rgba(239,68,68,.08), transparent 35%),
//       linear-gradient(
//         180deg,
//         #F7FAFF 0%,
//         #F2F7FF 35%,
//         #EEF5FF 70%,
//         #F8FBFF 100%
//       )
//     `,
//   }}
// >
//   <Container maxWidth="xl">

//     <Grid container spacing={6} alignItems="center">

//       <Grid size={{ xs: 12, lg: 7 }}>

//         <Box
//           sx={{
//             position: "relative",
//             pl: 5,
//           }}
//         >


//           <Box
//             sx={{
//               position: "absolute",
//               left: 26,
//               top: 0,
//               bottom: 0,
//               width: 2,
//               bgcolor: "#D7E2EF",
//             }}
//           />

//           {features.map((item, index) => (

//             <Box
//               key={item.number}
//               sx={{
//                 position: "relative",
//                 display: "flex",
//                 justifyContent:
//                   index % 2 === 0 ? "flex-start" : "flex-end",
//                 mb: 4,
//               }}
//             >

//               <Avatar
//                 sx={{
//                   position: "absolute",
//                   left: -1,
//                   top: 28,
//                   width: 54,
//                   height: 54,
//                   bgcolor: colors.red,
//                   fontWeight: 800,
//                   fontSize: 18,
//                   zIndex: 2,
//                 }}
//               >
//                 {item.number}
//               </Avatar>

//               <Paper
//                 elevation={0}
//                 sx={{
//                   width: {
//                     xs: "100%",
//                     md: "78%",
//                   },
//                   ml: index % 2 === 0 ? 7 : 0,
//                   mr: index % 2 === 1 ? 2 : 0,
//                   p: 3.5,
//                   borderRadius: 4,
//                   border: "1px solid #E6EDF5",
//                   background: "#fff",
//                   boxShadow:
//                     "0 18px 40px rgba(15,23,42,.08)",
//                   transition: ".35s",

//                   "&:hover": {
//                     transform: "translateY(-6px)",
//                     borderColor: colors.red,
//                   },
//                 }}
//               >
//                 <Typography
//                   sx={{
//                     fontWeight: 700,
//                     fontSize: 22,
//                     color: colors.navy,
//                     mb: 1,
//                   }}
//                 >
//                   {item.title}
//                 </Typography>

//                 <Typography
//                   sx={{
//                     color: colors.slate,
//                     lineHeight: 1.8,
//                   }}
//                 >
//                   {item.desc}
//                 </Typography>
//               </Paper>

//             </Box>

//           ))}

//         </Box>

//       </Grid>

//       <Grid size={{ xs: 12, lg: 5 }}>

//         <Typography
//           sx={{
//             color: colors.red,
//             fontWeight: 700,
//             letterSpacing: 2,
//             fontSize: 13,
//             mb: 1,
//           }}
//         >
//           WHY JFS REALTY
//         </Typography>

//         <Typography
//           sx={{
//             fontWeight: 800,
//             color: colors.navy,
//             fontSize: {
//               xs: 32,
//               md: 46,
//             },
//             lineHeight: 1.2,
//             mb: 3,
//           }}
//         >
//           Why Serious Sellers
//           <br />
//           Choose JFS Realty
//         </Typography>

//         <Typography
//           sx={{
//             color: colors.slate,
//             lineHeight: 1.9,
//             mb: 5,
//           }}
//         >
//           Every mandate is handled with strategy,
//           transparency and complete accountability—
//           from property positioning to successful closure.
//         </Typography>

//         <Box
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             mb: 5,
//           }}
//         >
//           <Box
//             component="img"
//             src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200"
//             sx={{
//               width: 330,
//               height: 330,
//               borderRadius: "50%",
//               objectFit: "cover",
//               border: "12px solid #fff",
//               boxShadow:
//                 "0 30px 70px rgba(15,23,42,.18)",
//             }}
//           />
//         </Box>

//         <Stack spacing={2}>

//           {[
//             "Mandate Selling",
//             "Market Intelligence",
//             "Professional Marketing",
//             "Transparent Process",
//             "Expert Negotiation",
//             "Dedicated Support",
//           ].map((item) => (

//             <Stack
//               key={item}
//               direction="row"
//               spacing={2}
//               alignItems="center"
//             >

//               <Avatar
//                 sx={{
//                   width: 34,
//                   height: 34,
//                   bgcolor: "#FEF2F2",
//                   color: colors.red,
//                   fontWeight: 800,
//                 }}
//               >
//                 ✓
//               </Avatar>

//               <Typography
//                 sx={{
//                   fontWeight: 600,
//                   color: colors.navy,
//                 }}
//               >
//                 {item}
//               </Typography>

//             </Stack>

//           ))}

//         </Stack>

//       </Grid>

//     </Grid>

//   </Container>
// </Box>



//     {/* <Box
//       sx={{
//         mt: 0,
//         pt: { xs: 3, md: 2 },
//         pb: { xs: 8, md: 5 },
//         background: `
//           radial-gradient(circle at top left, rgba(59,130,246,.12), transparent 35%),
//           radial-gradient(circle at bottom right, rgba(239,68,68,.10), transparent 35%),
//           linear-gradient(180deg,
//             #F7FAFF 0%,
//             #F2F7FF 30%,
//             #EEF5FF 60%,
//             #F8FBFF 100%)
//         `,
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       <Box
//         sx={{
//           position: "absolute",
//           top: -120,
//           right: -120,
//           width: 320,
//           height: 320,
//           borderRadius: "50%",
//           background: "rgba(239,68,68,.08)",
//           filter: "blur(100px)",
//         }}
//       />
//       <Box
//         sx={{
//           position: "absolute",
//           bottom: -150,
//           left: -120,
//           width: 360,
//           height: 360,
//           borderRadius: "50%",
//           background: "rgba(37,99,235,.08)",
//           filter: "blur(110px)",
//         }}
//       />
//       <Box
//         ref={headingRef}
//         sx={{
//           position: "relative",
//           zIndex: 2,
//           textAlign: "center",
//           maxWidth: 780,
//           mx: "auto",
//           px: 3,
//           mb: { xs: 6, md: 8 },
//           opacity: headingInView ? 1 : 0,
//           transform: headingInView ? "translateY(0)" : "translateY(18px)",
//           transition: "opacity .7s ease, transform .7s ease",
//         }}
//       >
//         <Typography
//           sx={{
//             fontSize: "0.78rem",
//             fontWeight: 700,
//             letterSpacing: "2px",
//             textTransform: "uppercase",
//             color: "#EF4444",
//             mb: 1.5,
//           }}
//         >
//           Why JFS Realty
//         </Typography>
//         <Typography
//           component="h2"
//           sx={{
//             fontSize: { xs: "1.7rem", md: "2.4rem" },
//             fontWeight: 800,
//             color: "#0F172A",
//             lineHeight: 1.2,
//           }}
//         >
//           Why Serious Sellers Choose JFS Realty
//         </Typography>
//       </Box>
//       {isDesktop ? (
//         <Box
//           ref={pathRef}
//           sx={{
//             position: "relative",
//             zIndex: 2,
//             maxWidth: 1200,
//             mx: "auto",
//             px: 4,
//           }}
//         >
//           <Box
//             component="svg"
//             viewBox="0 0 1200 1000"
//             sx={{ position: "absolute", inset: 0, width: "100%", height: "auto", zIndex: 0 }}
//           >
//             <path
//               d={PATH_D}
//               fill="none"
//               stroke="url(#pathGradient)"
//               strokeWidth="3"
//               strokeLinecap="round"
//               strokeDasharray="2200"
//               strokeDashoffset={pathInView ? 0 : 2200}
//               style={{
//                 transition: "stroke-dashoffset 1.8s cubic-bezier(.2,.7,.2,1)",
//               }}
//             />
//             <defs>
//               <linearGradient id="pathGradient" x1="0" y1="0" x2="1" y2="1">
//                 <stop offset="0%" stopColor="#2563EB" />
//                 <stop offset="100%" stopColor="#EF4444" />
//               </linearGradient>
//             </defs>
//           </Box>
 
//           <Box sx={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
//             {ITEMS.map((item, i) => (
//               <Box
//                 key={item.id}
//                 sx={{
//                   display: "flex",
//                   justifyContent: NODE_POS[i].side === "left" ? "flex-start" : "flex-end",
//                 }}
//               >
//                 <NodeCard item={item} index={i} side={NODE_POS[i].side} delay={i * 140} />
//               </Box>
//             ))}
//           </Box>
//         </Box>
//       ) : (
//         <Box sx={{ position: "relative", zIndex: 2, maxWidth: 480, mx: "auto", px: 3 }}>
//           <Box
//             sx={{
//               position: "absolute",
//               left: 27,
//               top: 8,
//               bottom: 8,
//               width: "2px",
//               background: "linear-gradient(180deg, #2563EB, #EF4444)",
//               opacity: 0.25,
//             }}
//           />
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 5 }}>
//             {ITEMS.map((item, i) => (
//               <NodeCard key={item.id} item={item} index={i} side="right" delay={i * 120} />
//             ))}
//           </Box>
//         </Box>
//       )}
//     </Box> */}

//     </>
//   );
// }



"use client";

import { useCallback, useEffect, useState, useContext, useRef } from "react";
import {
  AppBar, Toolbar, Box, Typography, Stack, Button,
  Container, Paper, Tabs, Tab, TextField,
  FormControl, Select, MenuItem, InputAdornment,
  Radio, RadioGroup, FormControlLabel,
  Card, CardMedia, CardContent, Chip, IconButton, Divider, Autocomplete,
  Skeleton, Grid, Avatar, useTheme 
} from "@mui/material";
import { useMediaQuery } from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import api from '../../services/api';
import { useNavigate } from "react-router-dom";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import LandscapeOutlinedIcon from "@mui/icons-material/LandscapeOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";



// ---- Brand tokens (pulled from the JFS Realty reference) ----
const colors = {
  navy: "#0A1128",
  navyDeep: "#060912",
  gold: "#D4AF37",
  goldSoft: "#E9CB6B",
  red: "#E11D2E",
  // red:"#587cea",  if check the red color add inside this 
  redDark: "#B8172A",
  teal: "#12B4C4",
  tealDark: "#0B7E8C",
  slate: "#475569",
  line: "#E2E8F0",
  yellow:"#f7ff01"
};

const cities = ["Pune", "Mumbai", "Bengaluru", "Hyderabad", "Delhi NCR"];

const features = [
  {
    number: "01",
    title: "Mandate-Focused Execution",
    desc: "Dedicated attention, strategy and accountability for every property.",
    angle: -90,
  },
  {
    number: "02",
    title: "Market Intelligence",
    desc: "Accurate pricing and market insights backed by real-time analysis.",
    angle: -30,
  },
  {
    number: "03",
    title: "Professional Marketing",
    desc: "Premium branding and campaigns that attract genuine buyers.",
    angle: 30,
  },
  {
    number: "04",
    title: "Transparent Process",
    desc: "Complete clarity from listing to documentation and final closure.",
    angle: 90,
  },
  {
    number: "05",
    title: "Expert Negotiation",
    desc: "Skilled negotiation to maximize value for every transaction.",
    angle: 150,
  },
  {
    number: "06",
    title: "Dedicated Support",
    desc: "A single point of contact throughout your property journey.",
    angle: 210,
  },
];

// ---- Content for the flower/petal diagram (image on every petal) ----
const ITEMS = [
  {
    id: 1,
    title: "Mandate-Focused Execution",
    description: "Dedicated attention, strategy and accountability for every property.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=80",
  },
  {
    id: 2,
    title: "Micro-Market Expertise",
    description: "Deep understanding of Pune's fastest-growing investment corridors.",
    image: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=400&q=80",
  },
  {
    id: 3,
    title: "High-Intent Buyer Network",
    description: "Properties are connected with qualified buyers, not casual enquiries.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80",
  },
  {
    id: 4,
    title: "Strategic Marketing",
    description: "Every campaign is designed to drive visibility, engagement and closures.",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400&q=80",
  },
  {
    id: 5,
    title: "End-to-End Assistance",
    description: "From acquisition to negotiation, the complete journey is managed seamlessly.",
    image: "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=400&q=80",
  },
];

// 5 petals, evenly spaced 72° apart, starting at the top and moving clockwise —
// matches the "flower" sketch (numbered petals opening one by one around a center).
const PETAL_ANGLES = [-90, -18, 54, 126, 198];

function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/**
 * One petal: a CSS "leaf" (elongated oval) that grows outward from the
 * center on a rotate + scaleX transform, plus the image/label pinned at
 * its tip. Every petal is delayed by `delay` so they bloom one after
 * another, exactly like the sketch.
 */
function FlowerPetal({ item, angle, radius, petalLength, delay, inView }) {
  const rad = (angle * Math.PI) / 180;
  const tipX = radius * Math.cos(rad);
  const tipY = radius * Math.sin(rad);
  const petalWidth = 34;

  return (
    <>
      {/* the petal shape itself */}
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: petalLength,
          height: petalWidth,
          mt: `-${petalWidth / 2}px`,
          borderRadius: "50%",
          background: `linear-gradient(90deg, rgba(225,29,46,0.12), ${colors.white})`,
          transformOrigin: "0% 50%",
          transform: `rotate(${angle}deg) scaleX(${inView ? 1 : 0})`,
          transition: `transform 0.85s cubic-bezier(.34,1.56,.64,1) ${delay}ms`,
          zIndex: 1,
        }}
      />

      {/* image + label at the petal tip */}
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: inView
            ? `translate(-50%, -50%) translate(${tipX}px, ${tipY}px) scale(1)`
            : `translate(-50%, -50%) translate(${tipX * 0.4}px, ${tipY * 0.4}px) scale(0.4)`,
          opacity: inView ? 1 : 0,
          transition: `transform 0.6s cubic-bezier(.34,1.56,.64,1) ${delay + 260}ms, opacity 0.5s ease ${delay + 260}ms`,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 160,
        }}
      >
        <Box sx={{ position: "relative" }}>
          <Box
            component="img"
            src={item.image}
            alt={item.title}
            sx={{
              width: 86,
              height: 86,
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid #fff",
              boxShadow: "0 14px 30px rgba(15,23,42,.18)",
              transition: "transform .35s ease, box-shadow .35s ease",
              "&:hover": {
                transform: "scale(1.08)",
                boxShadow: `0 18px 36px rgba(225,29,46,.35)`,
              },
            }}
          />
          <Avatar
            sx={{
              position: "absolute",
              top: -6,
              right: -6,
              width: 30,
              height: 30,
              fontSize: 12,
              fontWeight: 800,
              bgcolor: colors.red,
              border: "2px solid #fff",
            }}
          >
            {String(item.id).padStart(2, "0")}
          </Avatar>
        </Box>

        <Typography
          sx={{
            mt: 1.2,
            fontWeight: 700,
            fontSize: 13.5,
            color: colors.red,
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          {item.title}
        </Typography>
        <Typography
          sx={{
            mt: 0.4,
            fontSize: 12,
            color: colors.slate,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          {item.description}
        </Typography>
      </Box>
    </>
  );
}

/** Desktop flower diagram: central photo + 5 blooming petals. */
function FlowerDiagram() {
  const [ref, inView] = useInView(0.2);
  const radius = 230;
  const petalLength = 190;

  return (
    <Box
      ref={ref}
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 760,
        height: 660,
        mx: "auto",
      }}
    >
      <style>{`
        @keyframes jfsFloat {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-8px); }
        }
      `}</style>

      {/* dashed orbit ring, purely decorative */}
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%,-50%)",
          width: radius * 2 + 90,
          height: radius * 2 + 90,
          borderRadius: "50%",
          border: `2px dashed rgba(225,29,46,0.15)`,
        }}
      />

      {/* central hero image */}
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 250,
          height: 250,
          borderRadius: "50%",
          overflow: "hidden",
          border: "10px solid #fff",
          boxShadow: "0 30px 70px rgba(15,23,42,.2)",
          zIndex: 4,
          animation: "jfsFloat 5s ease-in-out infinite",
        }}
      >
        <Box
          component="img"
          src="https://jfsrealty.co.in/theme/dhara-jfin/img/circle.webp"
          alt="JFS Realty"
          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Box>

      {ITEMS.map((item, i) => (
        <FlowerPetal
          key={item.id}
          item={item}
          angle={PETAL_ANGLES[i]}
          radius={radius}
          petalLength={petalLength}
          delay={i * 260}
          inView={inView}
        />
      ))}
    </Box>
  );
}

/** Mobile fallback: same content, simple autoplay carousel. */
function FlowerMobileCarousel() {
  return (
    <Box sx={{ px: 2 }}>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2600, disableOnInteraction: false }}
        centeredSlides
        slidesPerView={1.1}
        spaceBetween={18}
        style={{ paddingBottom: 25 }}
      >
        {ITEMS.map((item) => (
          <SwiperSlide key={item.id}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 5,
                p: 3,
                bgcolor: "#fff",
                border: "1px solid #E6EDF5",
                boxShadow: "0 20px 45px rgba(15,23,42,.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <Box sx={{ position: "relative", mb: 2 }}>
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title}
                  sx={{
                    width: 96,
                    height: 96,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "4px solid #fff",
                    boxShadow: "0 14px 30px rgba(15,23,42,.18)",
                  }}
                />
                <Avatar
                  sx={{
                    position: "absolute",
                    top: -4,
                    right: -4,
                    width: 30,
                    height: 30,
                    fontSize: 12,
                    fontWeight: 800,
                    bgcolor: colors.navy,
                    border: "2px solid #fff",
                  }}
                >
                  {String(item.id).padStart(2, "0")}
                </Avatar>
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: 18, color: colors.navy, mb: 1 }}>
                {item.title}
              </Typography>
              <Typography sx={{ color: colors.slate, lineHeight: 1.7, fontSize: 14 }}>
                {item.description}
              </Typography>
            </Paper>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

export default function Home() {
  
    const [tab, setTab] = useState(0);
    const [propertyKind, setPropertyKind] = useState("full-house");
    const [commercialArea, setCommercialArea] = useState("");

    const [cities, setCities] = useState([]);
    const [loadingCities, setLoadingCities] = useState(false);
    const [selectedCity, setSelectedCity] = useState(null);

    const [propertyArea, setPropertyArea] = useState([]);
    const [selectedArea, setSelectedArea] = useState("");

    const [priceRange, setPriceRange] = useState([]);
    const [selectedPriceRange, setSelectedPriceRange] = useState("");
    const [loadingPriceRange, setLoadingPriceRange] = useState(false);

    const [selectedLocalities, setSelectedLocalities] = useState([]);
    const [locality, setLocality] = useState([]);

    const [allProperties, setAllProperties] = useState([]);
    const [featuredProperties, setFeaturedProperties] = useState([]);
    const [activeProperties, setActiveProperties] = useState([]);
    const [premiumProperties, setPremiumProperties] = useState([]);
    const [readyToMovePropeties, setReadyToMovePropeties] = useState([]);
    const [saleProperties, setSaleProperties] = useState([]);
    const [newProperties, setNewProperties] = useState([]);
    const [rentProperties, setRentProperties] = useState([]);
    const [loadingProperties, setLoadingProperties] = useState(false);

    const navigate = useNavigate();

    const theme = useTheme();

    const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

    const [headingRef, headingInView] = useInView(0.4);

  return (
    <>

      {/* Why JFS Realty — Flower / petal diagram */}
      {/* <Box
        sx={{
          mt: 0,
          pt: { xs: 3, md: 2 },
          pb: { xs: 8, md: 6 },
          background: `
            radial-gradient(circle at top left, rgba(59,130,246,.12), transparent 35%),
            radial-gradient(circle at bottom right, rgba(239,68,68,.10), transparent 35%),
            linear-gradient(180deg,
              #F7FAFF 0%,
              #F2F7FF 30%,
              #EEF5FF 60%,
              #F8FBFF 100%)
          `,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "rgba(239,68,68,.08)",
            filter: "blur(100px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -150,
            left: -120,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "rgba(37,99,235,.08)",
            filter: "blur(110px)",
          }}
        />

        <Box
          ref={headingRef}
          sx={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            maxWidth: 780,
            mx: "auto",
            px: 3,
            mb: { xs: 4, md: 5 },
            opacity: headingInView ? 1 : 0,
            transform: headingInView ? "translateY(0)" : "translateY(18px)",
            transition: "opacity .7s ease, transform .7s ease",
          }}
        >
          <Typography
            sx={{
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: colors.red,
              mb: 1.5,
            }}
          >
            Why JFS Realty
          </Typography>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "1.7rem", md: "2.4rem" },
              fontWeight: 800,
              color: colors.navy,
              lineHeight: 1.2,
            }}
          >
            Why Serious Sellers Choose JFS Realty
          </Typography>
        </Box>

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
          {isMobile ? <FlowerMobileCarousel /> : <FlowerDiagram />}
        </Container>
      </Box> */}


    <Box
    sx={{
        // py: { xs: 8, md: 12 },
        py: { xs: 2, md: 3 },
        background: `
        radial-gradient(circle at top left, rgba(59,130,246,.10), transparent 35%),
        radial-gradient(circle at bottom right, rgba(239,68,68,.08), transparent 35%),
        linear-gradient(
            180deg,
            #F7FAFF 0%,
            #F2F7FF 35%,
            #EEF5FF 70%,
            #F8FBFF 100%
        )
        `,
    }}
    >
    <Container maxWidth="xl" >

        <Grid container spacing={6} alignItems="center">

        <Grid size={{ xs: 12, lg: 7 }}>

            <Box
            sx={{
                position: "absolute",
                top: -120,
                right: -120,
                width: 320,
                height: 320,
                borderRadius: "50%",
                background: "rgba(239,68,68,.08)",
                filter: "blur(100px)",
            }}
            />
            <Box
            sx={{
                position: "absolute",
                bottom: -150,
                left: -120,
                width: 360,
                height: 360,
                borderRadius: "50%",
                background: "rgba(37,99,235,.08)",
                filter: "blur(110px)",
            }}
            />


            <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
            {isMobile ? <FlowerMobileCarousel /> : <FlowerDiagram />}
            </Container>

        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>

            <Typography
            sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: 13,
                mb: 1,
            }}
            >
            WHY JFS REALTY
            </Typography>

            <Typography
            sx={{
                fontWeight: 800,
                color: colors.navy,
                fontSize: {
                xs: 25,
                md: 35,
                },
                lineHeight: 1.2,
                mb: 3,
            }}
            >
            Why Serious Sellers
            <br />
            Choose JFS Realty
            </Typography>

            <Typography
            sx={{
                color: colors.slate,
                lineHeight: 1.9,
                mb: 5,
            }}
            >
            Every mandate is handled with strategy,
            transparency and complete accountability—
            from property positioning to successful closure.
            </Typography>

            <Stack spacing={2}>

            {[
                "Mandate Selling",
                "Market Intelligence",
                "Professional Marketing",
                "Transparent Process",
                "Expert Negotiation",
                "Dedicated Support",
            ].map((item) => (

                <Stack
                key={item}
                direction="row"
                spacing={2}
                alignItems="center"
                >

                <Avatar
                    sx={{
                    width: 34,
                    height: 34,
                    bgcolor: "#FEF2F2",
                    color: colors.red,
                    fontWeight: 800,
                    }}
                >
                    ✓
                </Avatar>

                <Typography
                    sx={{
                    fontWeight: 600,
                    color: colors.navy,
                    }}
                >
                    {item}
                </Typography>

                </Stack>

            ))}

            </Stack>

        </Grid>

        </Grid>

    </Container>
    </Box>

    </>
  );
}





  