// import { useCallback, useEffect, useState } from "react";
// import {
//   AppBar, Toolbar, Box, Typography, Stack, Button,
//   Container, Paper, Tabs, Tab, TextField,
//   FormControl, Select, MenuItem, InputAdornment,
//   Radio, RadioGroup, FormControlLabel,
//   Card, CardMedia, CardContent, Chip, IconButton, Divider, Autocomplete,
//   Skeleton , Grow
// } from "@mui/material";

// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import SearchIcon from "@mui/icons-material/Search";
// import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
// import { useNavigate } from "react-router-dom";
// import api from "../../../services/api";



// const colors = {
//   navy: "#0A1128",
//   navyDeep: "#060912",
//   gold: "#D4AF37",
//   goldSoft: "#E9CB6B",
//   red: "#E11D2E",
//   redDark: "#B8172A",
//   teal: "#12B4C4",
//   tealDark: "#0B7E8C",
//   slate: "#475569",
//   line: "#E2E8F0",
//   yellow:"#f7ff01"
// };

// const cities = ["Pune", "Mumbai", "Bengaluru", "Hyderabad", "Delhi NCR"];

// function PropertyCard({ image, tags = [], price, title, location, area }) {
//   const getChipBg = (color) => {
//     switch (color) {
//       case "red":
//         return colors.red;
//       case "teal":
//         return colors.tealDark;
//       case "gold":
//         return colors.gold;
//       case "purple":
//         return "#7E57C2";
//       case "orange":
//         return "#FB8C00";
//       case "yellow":
//         return "#f7ff01"
//       default:
//         return colors.navy;
//     }
//   };

//   return (
//     <Card
//       elevation={0}
//       sx={{
//         borderRadius: 4,
//         border: `1px solid ${colors.line}`,
//         overflow: "hidden",
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//         transition: "transform .25s ease, box-shadow .25s ease",
//         "&:hover": {
//           transform: "translateY(-6px)",
//           boxShadow: "0 20px 40px rgba(10,17,40,.12)",
//         },
//       }}
//     >
//       <Box sx={{ position: "relative" }}>
//         <CardMedia
//           component="img"
//           image={image}
//           alt={title}
//           sx={{ height: 190, objectFit: "cover" }}
//         />

//         {/* Status Tags */}
//         {tags.length > 0 && (
//           <Stack
//             spacing={1}
//             sx={{
//               position: "absolute",
//               top: 12,
//               left: 12,
//             }}
//           >
//             {tags.map((item, index) => (
//               <Chip
//                 key={index}
//                 label={item.label}
//                 size="small"
//                 sx={{
//                   bgcolor: getChipBg(item.color),
//                   color: "#fff",
//                   fontWeight: 700,
//                   fontSize: 11,
//                 }}
//               />
//             ))}
//           </Stack>
//         )}

//         <IconButton
//           size="small"
//           sx={{
//             position: "absolute",
//             top: 8,
//             right: 8,
//             bgcolor: "rgba(255,255,255,.9)",
//             "&:hover": { bgcolor: "#fff" },
//           }}
//         >
//           <FavoriteBorderIcon
//             sx={{ fontSize: 18, color: colors.red }}
//           />
//         </IconButton>
//       </Box>

//       <CardContent
//         sx={{
//           flexGrow: 1,
//           display: "flex",
//           flexDirection: "column",
//           p: 2.5,
//         }}
//       >
//         <Typography
//           sx={{
//             fontWeight: 800,
//             fontSize: 19,
//             color: colors.navy,
//           }}
//         >
//           {price}
//         </Typography>

//         <Typography
//           sx={{
//             fontWeight: 700,
//             fontSize: 15.5,
//             mt: 0.5,
//             color: colors.navy,
//           }}
//         >
//           {title}
//         </Typography>

//         <Stack
//           direction="row"
//           spacing={0.5}
//           alignItems="center"
//           sx={{ mt: 0.5, mb: 1.5 }}
//         >
//           <LocationOnOutlinedIcon
//             sx={{ fontSize: 16, color: colors.slate }}
//           />
//           <Typography
//             sx={{ fontSize: 13.5, color: colors.slate }}
//           >
//             {location}
//           </Typography>
//         </Stack>

//         <Divider sx={{ borderColor: colors.line }} />

//         <Stack
//           direction="row"
//           spacing={3}
//           sx={{ mt: 1.5, flexWrap: "wrap" }}
//         >
//           <Stack direction="row" spacing={0.5} alignItems="center">
//             <SquareFootOutlinedIcon
//               sx={{ fontSize: 17, color: colors.slate }}
//             />
//             <Typography
//               sx={{ fontSize: 13, color: colors.slate }}
//             >
//               {area}
//             </Typography>
//           </Stack>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// }

// export default function Allproperties() {
//     const navigate = useNavigate();

//     const [featuredProperties, setFeaturedProperties] = useState([]);
//     const [premiumProperties, setPremiumProperties] = useState([]);
//     const [newProperties, setNewProperties] = useState([]);
//     const [readyToMoveProperties, setReadyToMoveProperties] = useState([]);
//     const [saleProperties, setSaleProperties] = useState([]);
//     const [rentProperties, setRentProperties] = useState([]);
//     const [allProperties, setAllProperties] = useState([]);
//     const [activeProperties, setActiveProperties] = useState([]);

//     const [loadingProperties, setLoadingProperties] = useState(false);


//   useEffect(() => {
//     fetchProperties();
//   }, []);

  
//     const fetchProperties = async () => {
//       setLoadingProperties(true);

//       try {
//         const res = await api.get("/home-properties");

//         setAllProperties(res.data || []);
//         setFeaturedProperties(res.data.featured || []);
//         setActiveProperties(res.data.active || []);
//         setPremiumProperties(res.data.premium || []);
//         setNewProperties(res.data.new_launch || []);
//         setReadyToMoveProperties(res.data.ready_to_move || []);
//         setRentProperties(res.data.rented || []);
//         setSaleProperties(res.data.for_sale || []);

//         // console.log("Properties", res.data);
//       } catch (e) {
//         console.error(e); // Show the actual error
//         console.log("Failed to fetch data from the server.");
//       } finally {
//         setLoadingProperties(false);
//       }
//     };

//     const renderCards = (properties) => {
//         if (loadingProperties) {
//             return [...Array(4)].map((_, i) => (
//             <Skeleton
//                 key={i}
//                 variant="rounded"
//                 animation="wave"
//                 height={420}
//                 sx={{
//                 borderRadius: 4,
//                 }}
//             />
//             ));
//         }

//         if (!properties.length) {
//             return (
//             <Box
//                 sx={{
//                 gridColumn: "1/-1",
//                 py: 6,
//                 textAlign: "center",
//                 }}
//             >
//                 <Typography variant="h6" color="text.secondary">
//                 No Properties Found
//                 </Typography>
//             </Box>
//             );
//         }

//         return properties.slice(0, 4).map((property, index) => {
//             const tags = [];

//             if (property.is_premium) {
//             tags.push({
//                 label: "Premium",
//                 color: "red",
//             });
//             }

//             if (property.is_new) {
//             tags.push({
//                 label: "New Launch",
//                 color: "orange",
//             });
//             }

//             return (
//             <Grow
//                 key={property.property_id}
//                 in={true}
//                 timeout={500 + index * 200}
//             >
//                 <Box>
//                 <PropertyCard
//                     image={
//                     property.property_cover_image_url ||
//                     "/images/no-image.png"
//                     }
//                     tags={tags}
//                     price={`₹${Number(
//                     property.s_price || 0
//                     ).toLocaleString("en-IN")}`}
//                     title={property.property_name}
//                     location={property.location || property.address}
//                     area={
//                     Array.isArray(property.property_areas)
//                         ? property.property_areas
//                             .map((item) =>
//                             item.toLowerCase().includes("bhk")
//                                 ? item
//                                 : `${item} Sq.ft`
//                             )
//                             .join(" | ")
//                         : ""
//                     }
//                 />
//                 </Box>
//             </Grow>
//             );
//         });
//     };

//     const Section = ({
//     title,
//     subtitle,
//     properties = [],
//     route,
//     }) => (
//     <Box sx={{ mb: 10 }}>
//         <Stack
//         direction={{ xs: "column", md: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", md: "flex-end" }}
//         sx={{ mb: 4 }}
//         >
//         <Box>
//             <Typography
//             sx={{
//                 color: colors.red,
//                 fontWeight: 700,
//                 letterSpacing: 2,
//                 fontSize: 13,
//             }}
//             >
//             PROPERTY COLLECTION
//             </Typography>

//             <Typography
//             sx={{
//                 fontWeight: 800,
//                 fontSize: {
//                 xs: 28,
//                 md: 36,
//                 },
//                 color: colors.navy,
//                 mt: 0.5,
//             }}
//             >
//             {title}
//             </Typography>

//             <Typography
//             sx={{
//                 mt: 1,
//                 color: colors.slate,
//                 maxWidth: 650,
//             }}
//             >
//             {subtitle}
//             </Typography>
//         </Box>
//         </Stack>

//         <Box
//         sx={{
//             display: "grid",
//             gridTemplateColumns: {
//             xs: "1fr",
//             sm: "repeat(2,1fr)",
//             lg: "repeat(4,1fr)",
//             },
//             gap: 3,
//         }}
//         >
//         {properties.length > 0 ? (
//             renderCards(properties.slice(0, 4))
//         ) : (
//             <Box
//             sx={{
//                 gridColumn: "1 / -1",
//                 py: 6,
//                 textAlign: "center",
//             }}
//             >
//             <Typography variant="h6" color="text.secondary">
//                 No {title} Found
//             </Typography>
//             </Box>
//         )}
//         </Box>

//         {properties.length > 0 && (
//         <Box
//             sx={{
//             mt: 3,
//             display: "flex",
//             justifyContent: "flex-end",
//             }}
//         >
//             <Button
//             variant="contained"
//             endIcon={<ArrowForwardIcon />}
//             onClick={() => navigate(route)}
//             sx={{
//                 borderRadius: "30px",
//                 px: 4,
//                 py: 1.2,
//                 textTransform: "none",
//                 fontWeight: 700,
//                 bgcolor: colors.red,
//                 "&:hover": {
//                 bgcolor: colors.redDark,
//                 },
//             }}
//             >
//             Explore More
//             </Button>
//         </Box>
//         )}
//     </Box>
//     );

//     return (
//         <Container maxWidth="xl" sx={{ py: 8 }}>
//         <Section
//             title="Featured Properties"
//             subtitle="Handpicked properties specially selected for you."
//             properties={featuredProperties}
//             route="/featured-properties"
//         />

//         <Section
//             title="Premium Properties"
//             subtitle="Luxury homes with premium amenities."
//             properties={premiumProperties}
//             route="/premium-properties"
//         />

//         <Section
//             title="New Launch"
//             subtitle="Explore the newest residential projects."
//             properties={newProperties}
//             route="/new-properties"
//         />

//         <Section
//             title="Ready To Move"
//             subtitle="Move into your dream home immediately."
//             properties={readyToMoveProperties}
//             route="/ready-to-move-properties"
//         />

//         <Section
//             title="For Sale"
//             subtitle="Verified properties available for sale."
//             properties={saleProperties}
//             route="/sale-properties"
//         />

//         <Section
//             title="Rented Properties"
//             subtitle="Find the best rental homes and apartments."
//             properties={rentProperties}
//             route="/rent-properties"
//         />
//         </Container>
//     );
// }
















import { useEffect, useState } from "react";
import {
  Box, Typography, Stack, Button, Container, Paper,
  TextField, FormControl, Select, MenuItem, InputAdornment,
  Card, CardMedia, CardContent, Chip, IconButton, Divider,
  Skeleton, Grow, Grid, Fade
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";
//     import { Fade, Grow, Box, Stack, Typography, Button } from "@mui/material";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const colors = {
  navy: "#0A1128",
  navyDeep: "#060912",
  gold: "#D4AF37",
  goldSoft: "#E9CB6B",
  red: "#E11D2E",
  redDark: "#B8172A",
  teal: "#12B4C4",
  tealDark: "#0B7E8C",
  slate: "#475569",
  line: "#E2E8F0",
};

const cities = ["Pune", "Mumbai", "Bengaluru", "Hyderabad", "Delhi NCR"];

const propertyTypes = [
  { label: "All types", value: "" },
  { label: "For sale", value: "sale" },
  { label: "For rent", value: "rent" },
  { label: "New launch", value: "new_launch" },
  { label: "Ready to move", value: "ready_to_move" },
];

const budgets = [
  { label: "Any budget", value: "" },
  { label: "Under ₹50L", value: "0-5000000" },
  { label: "₹50L - ₹1Cr", value: "5000000-10000000" },
  { label: "₹1Cr - ₹2Cr", value: "10000000-20000000" },
  { label: "Above ₹2Cr", value: "20000000-999999999" },
];

/* ---------- Property Card ---------- */

function PropertyCard({ image, tags = [], price, title, location, area }) {
  const getChipBg = (color) => {
    switch (color) {
      case "red": return colors.red;
      case "teal": return colors.tealDark;
      case "gold": return colors.gold;
      case "purple": return "#7E57C2";
      case "orange": return "#FB8C00";
      default: return colors.navy;
    }
  };

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        border: `1px solid ${colors.line}`,
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform .25s ease, box-shadow .25s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 20px 40px rgba(10,17,40,.12)",
        },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{ height: 190, objectFit: "cover" }}
        />

        {tags.length > 0 && (
          <Stack spacing={1} sx={{ position: "absolute", top: 12, left: 12 }}>
            {tags.map((item, index) => (
              <Chip
                key={index}
                label={item.label}
                size="small"
                sx={{
                  bgcolor: getChipBg(item.color),
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 11,
                }}
              />
            ))}
          </Stack>
        )}

        <IconButton
          size="small"
          aria-label="Add to favorites"
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            bgcolor: "rgba(255,255,255,.9)",
            "&:hover": { bgcolor: "#fff" },
          }}
        >
          <FavoriteBorderIcon sx={{ fontSize: 18, color: colors.red }} />
        </IconButton>
      </Box>

      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", p: 2.5 }}>
        <Typography sx={{ fontWeight: 800, fontSize: 19, color: colors.navy }}>
          {price}
        </Typography>

        <Typography sx={{ fontWeight: 700, fontSize: 15.5, mt: 0.5, color: colors.navy }}>
          {title}
        </Typography>

        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 0.5, mb: 1.5 }}>
          <LocationOnOutlinedIcon sx={{ fontSize: 16, color: colors.slate }} />
          <Typography sx={{ fontSize: 13.5, color: colors.slate }}>{location}</Typography>
        </Stack>

        <Divider sx={{ borderColor: colors.line }} />

        <Stack direction="row" spacing={3} sx={{ mt: 1.5, flexWrap: "wrap" }}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <SquareFootOutlinedIcon sx={{ fontSize: 17, color: colors.slate }} />
            <Typography sx={{ fontSize: 13, color: colors.slate }}>{area}</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

/* ---------- Main Page ---------- */

export default function AllProperties() {
  const navigate = useNavigate();

  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [premiumProperties, setPremiumProperties] = useState([]);
  const [newProperties, setNewProperties] = useState([]);
  const [readyToMoveProperties, setReadyToMoveProperties] = useState([]);
  const [saleProperties, setSaleProperties] = useState([]);
  const [rentProperties, setRentProperties] = useState([]);

  const [loadingProperties, setLoadingProperties] = useState(false);

  // Search/filter bar state — client-side only, forwarded as query params on Explore More
  const [searchText, setSearchText] = useState("");
  const [city, setCity] = useState("Pune");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    setLoadingProperties(true);
    try {
      const res = await api.get("/home-properties");
      setFeaturedProperties(res.data.featured || []);
      setPremiumProperties(res.data.premium || []);
      setNewProperties(res.data.new_launch || []);
      setReadyToMoveProperties(res.data.ready_to_move || []);
      setRentProperties(res.data.rented || []);
      setSaleProperties(res.data.for_sale || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingProperties(false);
    }
  };

  // Builds the query string every "Explore More" click carries over
  // so the destination page opens pre-filtered with whatever the user typed here.
  const buildQuery = () => {
    const params = new URLSearchParams();
    if (searchText) params.set("q", searchText);
    if (city) params.set("city", city);
    if (propertyType) params.set("type", propertyType);
    if (budget) params.set("budget", budget);
    const qs = params.toString();
    return qs ? `?${qs}` : "";
  };

  const goToType = (route) => {
    navigate(`${route}${buildQuery()}`);
  };

  const handleSearch = () => {
    // Default search button — sends the user to the "For Sale" catalog with filters applied.
    // Swap the route if you'd rather land search on a combined /properties page.
    goToType("/sale-properties");
  };

  const renderCards = (properties) => {
    if (loadingProperties) {
      return [...Array(4)].map((_, i) => (
        <Grid item xs={12} sm={6} lg={3} key={i}>
          <Skeleton variant="rounded" animation="wave" height={420} sx={{ borderRadius: 4 }} />
        </Grid>
      ));
    }

    // Hard cap at 4 cards per type — the rest lives on the dedicated type page.
    return properties.slice(0, 4).map((property, index) => {
      const tags = [];
      if (property.is_premium) tags.push({ label: "Premium", color: "red" });
      if (property.is_new) tags.push({ label: "New Launch", color: "orange" });

      return (
        <Grid item xs={12} sm={6} lg={3} key={property.property_id}>
          <Grow in timeout={500 + index * 200}>
            <Box>
              <PropertyCard
                image={property.property_cover_image_url || "/images/no-image.png"}
                tags={tags}
                price={`₹${Number(property.s_price || 0).toLocaleString("en-IN")}`}
                title={property.property_name}
                location={property.location || property.address}
                area={
                  Array.isArray(property.property_areas)
                    ? property.property_areas
                        .map((item) => (item.toLowerCase().includes("bhk") ? item : `${item} Sq.ft`))
                        .join(" | ")
                    : ""
                }
              />
            </Box>
          </Grow>
        </Grid>
      );
    });
  };



    // const Section = ({
    // title,
    // subtitle,
    // properties = [],
    // route,
    // }) => (
    // <Box sx={{ mb: 10 }}>
    //     <Fade in timeout={600}>
    //     <Stack
    //         direction={{ xs: "column", md: "row" }}
    //         justifyContent="space-between"
    //         alignItems={{ xs: "flex-start", md: "flex-end" }}
    //         sx={{ mb: 4 }}
    //     >
    //         <Box>
    //         <Typography
    //             sx={{
    //             color: colors.red,
    //             fontWeight: 700,
    //             letterSpacing: 2,
    //             fontSize: 13,
    //             }}
    //         >
    //             PROPERTY COLLECTION
    //         </Typography>

    //         <Typography
    //             sx={{
    //             fontWeight: 800,
    //             fontSize: {
    //                 xs: 28,
    //                 md: 36,
    //             },
    //             color: colors.navy,
    //             mt: 0.5,
    //             }}
    //         >
    //             {title}
    //         </Typography>

    //         <Typography
    //             sx={{
    //             mt: 1,
    //             color: colors.slate,
    //             maxWidth: 650,
    //             }}
    //         >
    //             {subtitle}
    //         </Typography>
    //         </Box>
    //     </Stack>
    //     </Fade>

    //     <Box
    //             sx={{
    //                 display: "grid",
    //                 gridTemplateColumns: {
    //                 xs: "1fr",
    //                 sm: "repeat(2, 1fr)",
    //                 lg: "repeat(4, 1fr)",
    //                 },
    //                 gap: 3,
    //             }}
    //             >
    //             {loadingProperties ? (
    //                 [...Array(4)].map((_, index) => (
    //                 <Card
    //                     key={index}
    //                     sx={{
    //                     borderRadius: 4,
    //                     overflow: "hidden",
    //                     }}
    //                 >
    //                     <Skeleton variant="rectangular" height={190} />
        
    //                     <Box sx={{ p: 2 }}>
    //                     <Skeleton width="35%" height={28} />
        
    //                     <Skeleton
    //                         width="70%"
    //                         height={26}
    //                         sx={{ mt: 1 }}
    //                     />
        
    //                     <Skeleton
    //                         width="90%"
    //                         height={20}
    //                         sx={{ mt: 1 }}
    //                     />
        
    //                     <Skeleton
    //                         width="60%"
    //                         height={20}
    //                         sx={{ mt: 1 }}
    //                     />
    //                     </Box>
    //                 </Card>
    //                 ))
    //             ) : properties.length > 0 ? (
    //                 properties.slice(0, 4).map((property) => {
    //                 const tags = [];
        
    //                 if (property.is_premium) {
    //                     tags.push({
    //                     label: "Premium",
    //                     color: "red",
    //                     });
    //                 }
        
    //                 if (property.is_new) {
    //                     tags.push({
    //                     label: "New Launch",
    //                     color: "orange",
    //                     });
    //                 }
        
        
        
    //                 return (
    //                     <PropertyCard
    //                     key={property.property_id}
    //                     image={
    //                         property.property_cover_image_url ||
    //                         "/images/no-image.png"
    //                     }
    //                     tags={tags}
    //                     price={`₹${Number(
    //                         property.s_price || 0
    //                     ).toLocaleString("en-IN")}`}
    //                     title={property.property_name}
    //                     location={property.location || property.address || ""}
    //                     area={
    //                         Array.isArray(property.property_areas)
    //                         ? property.property_areas
    //                             .map((item) =>
    //                                 item.toLowerCase().includes("bhk")
    //                                 ? item
    //                                 : `${item} Sq.ft`
    //                             )
    //                             .join(" | ")
    //                         : ""
    //                     }
    //                     />
    //                 );
    //                 })
    //             ) : (
    //                 <Box
    //                 sx={{
    //                     gridColumn: "1 / -1",
    //                     py: 8,
    //                     textAlign: "center",
    //                 }}
    //                 >
    //                 <Typography
    //                     variant="h6"
    //                     color="text.secondary"
    //                 >
    //                     No Properties Found
    //                 </Typography>
    //                 </Box>
    //             )}
    //     </Box>
        

    //     {properties.length > 0 && (
    //     <Fade in timeout={1200}>
    //         <Box
    //         sx={{
    //             mt: 3,
    //             display: "flex",
    //             justifyContent: "flex-end",
    //         }}
    //         >
    //         <Button
    //             variant="contained"
    //             endIcon={<ArrowForwardIcon />}
    //             onClick={() => navigate(route)}
    //             sx={{
    //             borderRadius: "30px",
    //             px: 4,
    //             py: 1.2,
    //             textTransform: "none",
    //             fontWeight: 700,
    //             bgcolor: colors.red,
    //             transition: "transform .2s ease",
    //             "&:hover": {
    //                 bgcolor: colors.redDark,
    //                 transform: "translateX(4px)",
    //             },
    //             }}
    //         >
    //             Explore More
    //         </Button>
    //         </Box>
    //     </Fade>
    //     )}
    // </Box>
    // );


    const Section = ({
  title,
  subtitle,
  properties = [],
  route,
}) => {
  // Hide complete section if no data after loading
  if (!loadingProperties && properties.length === 0) {
    return null;
  }

  return (
    <Box sx={{ mb: 10 }}>
      <Fade in timeout={600}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          sx={{ mb: 4 }}
        >
          <Box>
            <Typography
              sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: 13,
              }}
            >
              PROPERTY COLLECTION
            </Typography>

            <Typography
              sx={{
                fontWeight: 800,
                fontSize: {
                  xs: 28,
                  md: 36,
                },
                color: colors.navy,
                mt: 0.5,
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: colors.slate,
                maxWidth: 650,
              }}
            >
              {subtitle}
            </Typography>
          </Box>
        </Stack>
      </Fade>

      {/* Property Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2,1fr)",
            lg: "repeat(4,1fr)",
          },
          gap: 3,
        }}
      >
        {loadingProperties
          ? [...Array(4)].map((_, index) => (
              <Card
                key={index}
                sx={{
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <Skeleton
                  variant="rectangular"
                  height={190}
                />

                <Box sx={{ p: 2 }}>
                  <Skeleton
                    width="35%"
                    height={28}
                  />

                  <Skeleton
                    width="70%"
                    height={26}
                    sx={{ mt: 1 }}
                  />

                  <Skeleton
                    width="90%"
                    height={20}
                    sx={{ mt: 1 }}
                  />

                  <Skeleton
                    width="60%"
                    height={20}
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Card>
            ))
          : properties
              .slice(0, 4)
              .map((property) => {
                const tags = [];

                if (property.is_premium) {
                  tags.push({
                    label: "Premium",
                    color: "red",
                  });
                }

                if (property.is_new) {
                  tags.push({
                    label: "New Launch",
                    color: "orange",
                  });
                }

                return (
                  <Fade
                    in
                    timeout={800}
                    key={property.property_id}
                  >
                    <Box>
                      <PropertyCard
                        image={
                          property.property_cover_image_url ||
                          "/images/no-image.png"
                        }
                        tags={tags}
                        price={`₹${Number(
                          property.s_price || 0
                        ).toLocaleString("en-IN")}`}
                        title={property.property_name}
                        location={
                          property.location ||
                          property.address ||
                          ""
                        }
                        area={
                          Array.isArray(
                            property.property_areas
                          )
                            ? property.property_areas
                                .map((item) =>
                                  item
                                    .toLowerCase()
                                    .includes("bhk")
                                    ? item
                                    : `${item} Sq.ft`
                                )
                                .join(" | ")
                            : ""
                        }
                      />
                    </Box>
                  </Fade>
                );
              })}
      </Box>

      {/* Explore More Button */}
      {!loadingProperties &&
        properties.length > 0 && (
          <Fade in timeout={1200}>
            <Box
              sx={{
                mt: 3,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate(route)}
                sx={{
                  borderRadius: "30px",
                  px: 4,
                  py: 1.2,
                  textTransform: "none",
                  fontWeight: 700,
                  bgcolor: colors.red,
                  transition:
                    "all .25s ease",

                  "&:hover": {
                    bgcolor: colors.redDark,
                    transform:
                      "translateX(5px)",
                  },
                }}
              >
                Explore More
              </Button>
            </Box>
          </Fade>
        )}
    </Box>
  );
};
  return (
//     <Container maxWidth="xl" sx={{ py: 8 }}>
//       {/* Search / filter bar */}
//     <Paper
//   elevation={0}
//   sx={{
//     position: "relative",
//     overflow: "hidden",
//     borderRadius: 5,
//     p: { xs: 2.5, md: 3.5 },
//     mb: 8,
//     display: "flex",
//     flexWrap: "wrap",
//     gap: 2,
//     alignItems: "center",

//     background:
//       "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 45%, #EEF4FF 100%)",

//     border: "1px solid rgba(25,118,210,.08)",

//     boxShadow:
//       "0 15px 40px rgba(15,23,42,.08)",

//     "&::before": {
//       content: '""',
//       position: "absolute",
//       top: -80,
//       right: -80,
//       width: 220,
//       height: 220,
//       borderRadius: "50%",
//       background:
//         "rgba(239,68,68,.06)",
//     },

//     "&::after": {
//       content: '""',
//       position: "absolute",
//       bottom: -70,
//       left: -70,
//       width: 180,
//       height: 180,
//       borderRadius: "50%",
//       background:
//         "rgba(37,99,235,.05)",
//     },
//   }}
// >
//   <TextField
//     placeholder="Search locality, project or landmark"
//     value={searchText}
//     onChange={(e) => setSearchText(e.target.value)}
//     size="small"
//     sx={{
//       flex: "2 1 260px",
//       zIndex: 1,

//       "& .MuiOutlinedInput-root": {
//         bgcolor: "#fff",
//         borderRadius: 3,
//       },
//     }}
//     InputProps={{
//       startAdornment: (
//         <InputAdornment position="start">
//           <SearchIcon
//             sx={{
//               color: colors.red,
//               fontSize: 20,
//             }}
//           />
//         </InputAdornment>
//       ),
//     }}
//   />

//   <FormControl
//     size="small"
//     sx={{
//       flex: "1 1 150px",
//       zIndex: 1,
//     }}
//   >
//     <Select
//       value={city}
//       onChange={(e) => setCity(e.target.value)}
//       sx={{
//         bgcolor: "#fff",
//         borderRadius: 3,
//       }}
//     >
//       {cities.map((c) => (
//         <MenuItem key={c} value={c}>
//           {c}
//         </MenuItem>
//       ))}
//     </Select>
//   </FormControl>

//   <FormControl
//     size="small"
//     sx={{
//       flex: "1 1 170px",
//       zIndex: 1,
//     }}
//   >
//     <Select
//       value={propertyType}
//       displayEmpty
//       onChange={(e) => setPropertyType(e.target.value)}
//       sx={{
//         bgcolor: "#fff",
//         borderRadius: 3,
//       }}
//     >
//       {propertyTypes.map((t) => (
//         <MenuItem key={t.value} value={t.value}>
//           {t.label}
//         </MenuItem>
//       ))}
//     </Select>
//   </FormControl>

//   <FormControl
//     size="small"
//     sx={{
//       flex: "1 1 170px",
//       zIndex: 1,
//     }}
//   >
//     <Select
//       value={budget}
//       displayEmpty
//       onChange={(e) => setBudget(e.target.value)}
//       sx={{
//         bgcolor: "#fff",
//         borderRadius: 3,
//       }}
//     >
//       {budgets.map((b) => (
//         <MenuItem key={b.value} value={b.value}>
//           {b.label}
//         </MenuItem>
//       ))}
//     </Select>
//   </FormControl>

//   <Button
//     variant="contained"
//     onClick={handleSearch}
//     sx={{
//       zIndex: 1,
//       height: 40,
//       px: 4,
//       borderRadius: "30px",
//       textTransform: "none",
//       fontWeight: 700,
//       background:
//         "linear-gradient(135deg,#EF4444,#DC2626)",
//       boxShadow: "0 10px 24px rgba(239,68,68,.35)",

//       "&:hover": {
//         background:
//           "linear-gradient(135deg,#DC2626,#B91C1C)",
//         transform: "translateY(-2px)",
//       },

//       transition: ".25s",
//     }}
//   >
//     Search
//   </Button>
//     </Paper>

//       <Section
//         title="Featured Properties"
//         subtitle="Handpicked properties specially selected for you."
//         properties={featuredProperties}
//         route="/featured-properties"
//       />
//       <Section
//         title="Premium Properties"
//         subtitle="Luxury homes with premium amenities."
//         properties={premiumProperties}
//         route="/premium-properties"
//       />
//       <Section
//         title="New Launch"
//         subtitle="Explore the newest residential projects."
//         properties={newProperties}
//         route="/new-properties"
//       />
//       <Section
//         title="For Sale"
//         subtitle="Verified properties available for sale."
//         properties={saleProperties}
//         route="/sale-properties"
//       />
//       <Section
//         title="Rented Properties"
//         subtitle="Find the best rental homes and apartments."
//         properties={rentProperties}
//         route="/rent-properties"
//       />
//     </Container>

<>
  {/* ================= Search Hero ================= */}

    {/* <Box
    sx={{
        // background:
        //   "linear-gradient(180deg,#F8FAFC 0%,#EEF4FF 100%)",

        backgroundImage:
                    'url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=3200&h=1300&fit=crop&crop=entropy")',
                backgroundSize: "cover",
                backgroundPosition: { xs: "center", md: "75% center" },
        pt: { xs: 1.5, md: 2.5 },
        pb: { xs: 3, md: 4 },
        mb: 4,
        
    }}
    > */}

    <Box
  sx={{
    position: "relative",
    overflow: "hidden",

    backgroundImage: `
      linear-gradient(
        rgba(206, 205, 205, 0.62),
        rgba(208, 207, 207, 0.55)
      ),
      url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=3200&auto=format&fit=crop")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    pt: { xs: 6, md: 7 },
    pb: { xs: 2, md: 2 },
<<<<<<< HEAD
    // mb: 5,
=======
    mb: 5,
>>>>>>> 4b65b1a8838f67caea8dec35e446c822fea643bb
  }}
>
    <Container maxWidth="xl">

        {/* Heading */}

        <Box
        sx={{
            textAlign: "center",
            mb: 3,
        }}
        >
        <Typography
            sx={{
            color: colors.red,
            fontWeight: 700,
            letterSpacing: 2,
            fontSize: 12,
            mb: .5,
            }}
        >
            FIND YOUR DREAM PROPERTY
        </Typography>

        <Typography
            sx={{
            fontWeight: 800,
            fontSize: {
                xs: 15,
                md: 25,
            },
            color: colors.navy,
            }}
        >
            Search Verified Properties
        </Typography>

        <Typography
            sx={{
            mt: 1,
            color: colors.slate,
            maxWidth: 650,
            mx: "auto",
            fontSize: 15,
            lineHeight: 1.6,
            }}
        >
            Browse apartments, villas, plots and commercial spaces
            across premium locations.
        </Typography>
        </Box>

        {/* Search */}

        <Paper
        elevation={0}
        sx={{
            p: 2,
            borderRadius: 4,

            bgcolor: "#fff",

            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 2,

            border: "1px solid #EEF2F7",

            boxShadow:
            "0 12px 30px rgba(15,23,42,.06)",
        }}
        >

        {/* TextField */}

        <TextField
            placeholder="Search locality, project or landmark"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            sx={{
            flex: "2 1 280px",

            "& .MuiOutlinedInput-root": {
                height: 48,
                borderRadius: 3,
                bgcolor: "#fff",
            },
            }}
            InputProps={{
            startAdornment: (
                <InputAdornment position="start">
                <SearchIcon
                    sx={{
                    color: colors.red,
                    }}
                />
                </InputAdornment>
            ),
            }}
        />

        {/* City */}

        <FormControl
            sx={{
            flex: "1 1 150px",
            }}
        >
            <Select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            sx={{
                height: 48,
                borderRadius: 3,
            }}
            >
            {cities.map((c) => (
                <MenuItem key={c} value={c}>
                {c}
                </MenuItem>
            ))}
            </Select>
        </FormControl>

        {/* Type */}

        <FormControl
            sx={{
            flex: "1 1 160px",
            }}
        >
            <Select
            value={propertyType}
            displayEmpty
            onChange={(e) => setPropertyType(e.target.value)}
            sx={{
                height: 48,
                borderRadius: 3,
            }}
            >
            {propertyTypes.map((type) => (
                <MenuItem
                key={type.value}
                value={type.value}
                >
                {type.label}
                </MenuItem>
            ))}
            </Select>
        </FormControl>

        {/* Budget */}

        <FormControl
            sx={{
            flex: "1 1 160px",
            }}
        >
            <Select
            value={budget}
            displayEmpty
            onChange={(e) => setBudget(e.target.value)}
            sx={{
                height: 48,
                borderRadius: 3,
            }}
            >
            {budgets.map((item) => (
                <MenuItem
                key={item.value}
                value={item.value}
                >
                {item.label}
                </MenuItem>
            ))}
            </Select>
        </FormControl>

        {/* Button */}

        <Button
            variant="contained"
            onClick={handleSearch}
            sx={{
            height: 48,
            px: 4,
            borderRadius: "28px",
            textTransform: "none",
            fontWeight: 700,

            background:
                "linear-gradient(135deg,#EF4444,#DC2626)",

            "&:hover": {
                background:
                "linear-gradient(135deg,#DC2626,#B91C1C)",
            },
            }}
        >
            Search
        </Button>

        </Paper>

    </Container>
    </Box>

<<<<<<< HEAD
    {/* ================= Property Sections ================= */}

    <Box
            sx={{
                mt: 0,
                pt: { xs: 3, md: 5 },
                // pb: { xs: 8, md: 8 },
    
                background: `
                radial-gradient(
                    circle at top left,
                    rgba(59,130,246,.12),
                    transparent 35%
                ),
                radial-gradient(
                    circle at bottom right,
                    rgba(239,68,68,.10),
                    transparent 35%
                ),
                linear-gradient(
                    180deg,
                    #F7FAFF 0%,
                    #F2F7FF 30%,
                    #EEF5FF 60%,
                    #F8FBFF 100%
                )
                `,
    
                position: "relative",
                overflow: "hidden",
            }}
            >
            {/* =========================
                BACKGROUND GLOWS
            ========================= */}
    
            <Box
                sx={{
                position: "absolute",
                top: -120,
                right: -120,
                width: { xs: 260, md: 320 },
                height: { xs: 260, md: 320 },
                borderRadius: "50%",
                background: "rgba(239,68,68,.08)",
                filter: "blur(100px)",
                pointerEvents: "none",
                }}
            />
    
            <Box
                sx={{
                position: "absolute",
                bottom: -150,
                left: -120,
                width: { xs: 280, md: 360 },
                height: { xs: 280, md: 360 },
                borderRadius: "50%",
                background: "rgba(37,99,235,.08)",
                filter: "blur(110px)",
                pointerEvents: "none",
                }}
            />

            <Container
      maxWidth="xl"
      sx={{
      //   pb: 8,
      }}
    >
      <Section
        title="Featured Properties"
        subtitle="Handpicked properties specially selected for you."
        properties={featuredProperties}
        route="/featured-properties"
      />

      <Section
        title="Premium Properties"
        subtitle="Luxury homes with premium amenities."
        properties={premiumProperties}
        route="/premium-properties"
      />

      <Section
        title="New Launch"
        subtitle="Explore the newest residential projects."
        properties={newProperties}
        route="/new-properties"
      />

      <Section
        title="For Sale"
        subtitle="Verified properties available for sale."
        properties={saleProperties}
        route="/sale-properties"
      />

      <Section
        title="Rented Properties"
        subtitle="Find the best rental homes and apartments."
        properties={rentProperties}
        route="/rent-properties"
      />
    </Container>
          
    </Box>

 
=======
  {/* ================= Property Sections ================= */}

  <Container
    maxWidth="xl"
    sx={{
    //   pb: 8,
    }}
  >
    <Section
      title="Featured Properties"
      subtitle="Handpicked properties specially selected for you."
      properties={featuredProperties}
      route="/featured-properties"
    />

    <Section
      title="Premium Properties"
      subtitle="Luxury homes with premium amenities."
      properties={premiumProperties}
      route="/premium-properties"
    />

    <Section
      title="New Launch"
      subtitle="Explore the newest residential projects."
      properties={newProperties}
      route="/new-properties"
    />

    <Section
      title="For Sale"
      subtitle="Verified properties available for sale."
      properties={saleProperties}
      route="/sale-properties"
    />

    <Section
      title="Rented Properties"
      subtitle="Find the best rental homes and apartments."
      properties={rentProperties}
      route="/rent-properties"
    />
  </Container>
>>>>>>> 4b65b1a8838f67caea8dec35e446c822fea643bb
</>
  );
}