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
import WhyChooseUs from "./WhyChooseUs";
import DevelopersPartner from "./DevelopersPartner";
import Testimonials from "./Testimonials";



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

// function PropertyCard({ image, tags = [], price, title, location, area , onClick,}) {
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
          
//           <Box
//             sx={{
//               mt: 1.5,
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//             }}
//           >
//             <Stack
//               direction="row"
//               spacing={0.8}
//               alignItems="center"
//             >
//               <SquareFootOutlinedIcon
//                 sx={{
//                   fontSize: 18,
//                   color: colors.slate,
//                 }}
//               />

//               <Typography
//                 sx={{
//                   fontSize: 13,
//                   color: colors.slate,
//                 }}
//               >
//                 {area}
//               </Typography>
//             </Stack>

//             <ArrowForwardIosIcon
//               className="arrow-icon"
//               sx={{
//                 fontSize: 16,
//                 color: "#9CA3AF",
//                 transition: ".25s",
//               }}
//             />
//           </Box>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// }

function PropertyCard({
  id,
  image,
  tags = [],
  price,
  title,
  location,
  area,
  onClick,
}) {
  const getChipBg = (color) => {
    switch (color) {
      case "red":
        return colors.red;

      case "teal":
        return colors.tealDark;

      case "gold":
        return colors.gold;

      case "purple":
        return "#7E57C2";

      case "orange":
        return "#FB8C00";

      case "yellow":
        return "#f7ff01";

      default:
        return colors.navy;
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

        transition:
          "transform .25s ease, box-shadow .25s ease",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow:
            "0 20px 40px rgba(10,17,40,.12)",
        },
      }}
    >
      {/* =====================================================
          IMAGE
      ===================================================== */}
      <Box
        sx={{
          position: "relative",
        }}
      >
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{
            height: 190,
            width: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* STATUS TAGS */}
        {tags.length > 0 && (
          <Stack
            spacing={1}
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              zIndex: 2,
            }}
          >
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

        {/* FAVORITE */}
        <IconButton
          size="small"
          onClick={(e) => {
            e.stopPropagation();
          }}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 3,

            bgcolor: "rgba(255,255,255,.9)",

            "&:hover": {
              bgcolor: "#fff",
            },
          }}
        >
          <FavoriteBorderIcon
            sx={{
              fontSize: 18,
              color: colors.red,
            }}
          />
        </IconButton>
      </Box>

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          p: 2.5,
        }}
      >
        {/* PRICE */}
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: 19,
            color: colors.navy,
          }}
        >
          {price}
        </Typography>

        {/* TITLE */}
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 15.5,
            mt: 0.5,
            color: colors.navy,

            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </Typography>

        {/* LOCATION */}
        <Stack
          direction="row"
          spacing={0.5}
          alignItems="center"
          sx={{
            mt: 0.5,
            mb: 1.5,
            minWidth: 0,
          }}
        >
          <LocationOnOutlinedIcon
            sx={{
              fontSize: 16,
              color: colors.slate,
              flexShrink: 0,
            }}
          />

          <Typography
            sx={{
              fontSize: 13.5,
              color: colors.slate,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {location}
          </Typography>
        </Stack>

        <Divider
          sx={{
            borderColor: colors.line,
          }}
        />

        {/* =====================================================
            AREA + READ MORE ARROW
        ===================================================== */}
        <Box
          sx={{
            mt: 1.5,

            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* AREA */}
          <Stack
            direction="row"
            spacing={0.8}
            alignItems="center"
          >
            <SquareFootOutlinedIcon
              sx={{
                fontSize: 18,
                color: colors.slate,
              }}
            />

            <Typography
              sx={{
                fontSize: 13,
                color: colors.slate,
              }}
            >
              {area}
            </Typography>
          </Stack>

          {/* =================================================
              READ MORE
          ================================================= */}
          <IconButton
            onClick={(e) => {
              e.stopPropagation();

              if (onClick) {
                onClick();
              }
            }}
            size="small"
            aria-label="View property details"
            sx={{
              width: 36,
              height: 36,

              borderRadius: "50%",

              bgcolor: "rgba(231,0,69,.08)",

              color: colors.red,

              transition:
                "all .25s ease",

              "&:hover": {
                bgcolor: colors.red,
                color: "#FFFFFF",

                transform:
                  "translateX(4px)",
              },
            }}
          >
            <ArrowForwardIosIcon
              sx={{
                fontSize: 15,
              }}
            />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}

const services = [
  {
    title: "Residential Properties",
    description:
      "Helping buyers discover homes with long-term value while enabling sellers to achieve faster and smarter closures.",
    image:
      "https://jfsrealty.co.in/theme/dhara-jfin/img/resi.webp",
  },
  {
    title: "Commercial Properties",
    description:
      "Strategic commercial opportunities backed by location intelligence and investment potential.",
    image:
      "https://jfsrealty.co.in/theme/dhara-jfin/img/comm.webp",
  },
  {
    title: "NA Plots Development & Selling",
    description:
      "From planning to positioning, transforming land into market-ready plotted developments.",
    image:
      "https://jfsrealty.co.in/theme/dhara-jfin/img/NA.webp",
  },
  {
    title: "R-Zone Plots Development",
    description:
      "Residential-zone developments curated for future appreciation and strong buyer demand.",
    image:
      "https://jfsrealty.co.in/theme/dhara-jfin/img/R-zone.webp",
  },
  {
    title: "Agricultural Land",
    description:
      "Structuring agricultural land into high-potential investment opportunities.",
    image:
      "https://jfsrealty.co.in/theme/dhara-jfin/img/agri.webp",
  },
  {
    title: "Land Acquisition",
    description:
      "Identifying and securing strategically located land parcels aligned with future growth corridors.",
    image:
      "https://jfsrealty.co.in/theme/dhara-jfin/img/land.webp",
  },
  {
    title: "Marketing Strategies",
    description:
      "Performance-driven real estate marketing designed to attract serious buyers.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
  },
  // {
  //   title: "Assistance in Raising Funds",
  //   description:
  //     "Connecting projects with the right financial ecosystem for seamless execution.",
  //   image:
  //     "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
  // },
  // {
  //   title: "Brand Development",
  //   description:
  //     "Creating real estate brands that stand apart through positioning and storytelling.",
  //   image:
  //     "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=80",
  // },
  // {
  //   title: "CRM Management",
  //   description:
  //     "Structured lead management systems designed for higher conversion efficiency.",
  //   image:
  //     "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80",
  // },
];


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

    const radius = isMobile ? 180 : 400;

    const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
      const handleScroll = () => {
        setScrollY(window.scrollY);
      };

      window.addEventListener("scroll", handleScroll);

      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scale = Math.max(1, 1.15 - scrollY * 0.0003);
    const translate = scrollY * 0.12;


     useEffect(() =>{
        fetchCities();
        fetchAreas();
        fetchPriceRange();
        fetchLocalities();
        fetchProperties();
    },[]);

    const fetchCities = async (stateId = "") => {
        try {
          setLoadingCities(true);
    
          const url = stateId
            ? `/cities?state_id=${stateId}`
            : "/cities";
    
          const response = await api.get(url);
    
          setCities(response.data.cities);
        } catch (e) {
          console.error(e);
        } finally {
          setLoadingCities(false);
        }
    };
    

    const fetchLocalities = async (cityId = "") => {
        try {
    
          const url = cityId ? `/locality?city_id=${cityId}`: '/locality' ;
    
          const response = await api.get(url);
    
          setLocality(response.data.localities);
          // console.log("localities", response.data.localities);
        } catch (e) {
          console.error(e);
        }
    };

    const fetchAreas = async (propertyCategoryId = "") => {
      const res = await api.get("/property-areas", {
          params: {
          property_category_id: propertyCategoryId,
          },
    });

    setPropertyArea(res.data.areas || []);
    };

    const fetchPriceRange = useCallback(async () => {
      setLoadingPriceRange(true);

      try {
          const res = await api.get("/price-ranges");

          setPriceRange(res.data.data.data || []);
      } catch (e) {
          console.log("Failed to fetch data from the server.");
      } finally {
          setLoadingPriceRange(false);
      }
    }, []);


    const fetchProperties = async () => {
      setLoadingProperties(true);

      try {
        const res = await api.get("/properties", {
        
        });

        // Used only for card counts
        setAllProperties(res.data.data || []);
        // console.log("Properties", res.data.data);
        

      } catch (err) {
        console.error(err);
      } finally {
        setLoadingProperties(false);
      }
    };



  return (
    <>
      
      <Box
        sx={{
          position: "relative",
          minHeight: { md: "60vh" },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          pb: { xs: 0, md: 12 },
          pt: { xs: 8, md: 0 },
        }}
      >
        
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,

              backgroundImage:
                'url("https://cdn.prod.website-files.com/64a483b190bfff9cdf96e8c8/697e3746e8b9f6763ecd61f5_Hero%20Cover_result_result%201.webp")',

              backgroundSize: "cover",

              backgroundPosition: {
                xs: "center",
                md: "75% center",
              },

              transform: `scale(${scale}) translateY(-${translate}px)`,

              transformOrigin: "center",

              transition: "transform 0.05s linear",

              willChange: "transform",
            }}
          />


          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(135deg, ${colors.navyDeep} 0%, ${colors.navy} 100%)`,
              clipPath: {
                xs: "polygon(0 0, 100% 0, 100% 62%, 0 46%)",
                md: "polygon(0 0, 58% 0, 34% 100%, 0 100%)",
              },
            }}
          />

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(135deg, ${colors.teal}, ${colors.tealDark})`,
              clipPath: {
                xs: "polygon(0 46%, 100% 62%, 100% 65%, 0 49%)",
                md: "polygon(58% 0, 61.5% 0, 37.5% 100%, 34% 100%)",
              },
            }}
          />    
        </Box>

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
          <Box sx={{ maxWidth: 620, py: { xs: 4, md: 0 } }}>
            <Typography
              sx={{
                color: colors.gold,
                fontWeight: 700,
                letterSpacing: 2,
                mb: 2,
                fontSize: { xs: 13, sm: 14, md: 16 },
              }}
            >
              INDIA&apos;S TRUSTED REAL ESTATE PLATFORM
            </Typography>

            <Typography
              sx={{
                color: "#fff",
                fontWeight: 800,
                lineHeight: 1.12,
                fontSize: { xs: 25, sm: 35, md: 45 },
              }}
            >
              
              Pune's Mandate-Driven Real Estate Partner
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,.72)",
                mt: 2,
                fontSize: { xs: 14, md: 16 },
                maxWidth: 460,
              }}
            >
              We don't just market properties. We position, promote, and close them with strategy, precision, and intent.
            </Typography>
          </Box>
        </Container>


        <Container
          maxWidth="xl"
          sx={{
            position: { xs: "static", md: "absolute" },
            left: 0,
            right: 0,
            bottom: { md: -72 },
            zIndex: 3,
          }}
        >
          <Paper
            elevation={12}
            sx={{
              borderRadius: 4,
              p: { xs: 2.5, md: 3.5 },
              mt: { xs: 4, md: 0 },
              maxWidth: 1200,
              mx: "auto",
              boxShadow: "0 20px 60px rgba(10,17,40,.18)",
            }}
          >
            <Tabs
              value={tab}
              onChange={(e, v) => setTab(v)}
              TabIndicatorProps={{ sx: { bgcolor: colors.red, height: 3 } }}
              sx={{
                minHeight: 40,
                mb: 2,
                borderBottom: `1px solid ${colors.line}`,
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: 15,
                  minHeight: 40,
                  color: colors.slate,
                },
                "& .Mui-selected": { color: `${colors.red} !important` },
              }}
            >
              <Tab label="Residential" />
              <Tab label="Commercial" />
            </Tabs>
 
            <Stack direction={{ xs: "column", lg: "row" }} spacing={2}>

              <Box sx={{ position: "relative", minWidth: 190 }}>
                <LocationOnOutlinedIcon
                    sx={{
                    position: "absolute",
                    left: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: colors.red,
                    zIndex: 2,
                    pointerEvents: "none",
                    }}
                />

                <Autocomplete
                    options={cities}
                    getOptionLabel={(option) => option.city || ""}
                    value={cities.find((c) => c.id === selectedCity) || null}
                    onChange={(_, value) => {
                    setSelectedCity(value?.id || "");
                    }}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    ListboxProps={{
                    style: {
                        maxHeight: 250,
                    },
                    }}
                    renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder="Select City"
                        sx={{
                        "& .MuiOutlinedInput-root": {
                            height: { xs: 54, md: 58 },
                            borderRadius: 3,
                            bgcolor: "#F8FAFC",
                            fontWeight: 700,
                            pl: 4.5, // space for icon
                            "& fieldset": {
                            borderColor: colors.line,
                            },
                        },
                        }}
                    />
                    )}
                />
                </Box>
 


                <Autocomplete
                    fullWidth
                    multiple
                    options={locality}
                    getOptionLabel={(option) => option.name || ""}
                    value={selectedLocalities}
                    onChange={(_, value) => {
                        if (value.length <= 3) {
                        setSelectedLocalities(value);
                        }
                    }}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    filterSelectedOptions
                    ListboxProps={{
                        style: {
                        maxHeight: 250,
                        },
                    }}
                    renderInput={(params) => (
                        <TextField
                        {...params}
                        placeholder="Search localities "
                        sx={{
                            flex: 2,
                            "& .MuiOutlinedInput-root": {
                            minHeight: { xs: 54, md: 58 },
                            borderRadius: 3,
                            bgcolor: "#F8FAFC",
                            },
                        }}
                        />
                    )}
                />
 
              <Button
                variant="contained"
                startIcon={<SearchIcon />}
                sx={{
                  height: { xs: 54, md: 58 },
                  width: { xs: "100%", lg: 190 },
                  borderRadius: 3,
                  fontWeight: 700,
                  fontSize: 16,
                  textTransform: "none",
                  bgcolor: colors.red,
                  boxShadow: "0 10px 24px rgba(225,29,46,.35)",
                  "&:hover": { bgcolor: colors.redDark },
                }}
              >
                Search
              </Button>
            </Stack>
 
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 1.5, sm: 3 }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              sx={{ mt: 2.5 }}
            >
              <RadioGroup
                row
                value={propertyKind}
                onChange={(e) => setPropertyKind(e.target.value)}
              >
                <FormControlLabel
                  value="full-house"
                  control={
                    <Radio
                      sx={{
                        color: colors.line,
                        "&.Mui-checked": { color: colors.navy },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 600, fontSize: 14.5 }}>
                      New Property
                    </Typography>
                  }
                />
                <FormControlLabel
                  value="land-plot"
                  control={
                    <Radio
                      sx={{
                        color: colors.line,
                        "&.Mui-checked": { color: colors.navy },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 600, fontSize: 14.5 }}>
                      Rent
                    </Typography>
                  }
                />
              </RadioGroup>
 
              {tab !== 1 ? (
                
                <FormControl sx={{ minWidth: { xs: "100%", sm: 170 } }}>
                    <Select
                        displayEmpty
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        sx={{
                        height: 46,
                        borderRadius: 2.5,
                        bgcolor: "#F8FAFC",
                        fontWeight: 600,
                        "& fieldset": {
                            borderColor: colors.line,
                        },
                        }}
                    >
                        <MenuItem value="">
                        <Typography sx={{ fontWeight: 600}}>
                        Select Area
                        </Typography>
                        </MenuItem>

                        {propertyArea.map((area) => (
                        <MenuItem key={area.id} value={area.id}>
                            {area.name}
                        </MenuItem>
                        ))}
                    </Select>
                </FormControl>
              ) : (
                <TextField
                  placeholder="Area (sq ft)"
                  value={commercialArea}
                  onChange={(e) => setCommercialArea(e.target.value)}
                  type="number"
                  sx={{
                    minWidth: { xs: "100%", sm: 170 },
                    "& .MuiOutlinedInput-root": {
                      height: 46,
                      borderRadius: 2.5,
                      bgcolor: "#F8FAFC",
                      fontWeight: 600,
                      "& fieldset": { borderColor: colors.line },
                    },
                  }}
                />
              )}
 
              <FormControl sx={{ minWidth: { xs: "100%", sm: 190 } }}>
                <Select
                  displayEmpty
                  defaultValue=""
                  sx={{
                    height: 46,
                    borderRadius: 2.5,
                    bgcolor: "#F8FAFC",
                    fontWeight: 600,
                    "& fieldset": { borderColor: colors.line },
                  }}
                  
                >
                  
                  <MenuItem value="" disabled>Property Status</MenuItem>
                  <MenuItem value="1">Ready to Move</MenuItem>
                  <MenuItem value="2">Under Construction</MenuItem>
                </Select>
              </FormControl>

              <FormControl
                sx={{ minWidth: { xs: "100%", sm: 250 } }}
                >
                <Select
                    displayEmpty
                    value={selectedPriceRange}
                    onChange={(e) => setSelectedPriceRange(e.target.value)}
                    sx={{
                    height: 46,
                    borderRadius: 2.5,
                    bgcolor: "#F8FAFC",
                    fontWeight: 600,
                    "& fieldset": {
                        borderColor: colors.line,
                    },
                    }}
                >
                    <MenuItem value="">
                    <Typography sx={{ fontWeight: 600}}>
                        Select Price Range
                    </Typography>
                    </MenuItem>

                    {priceRange.map((range) => (
                    <MenuItem
                        key={range.range_id}
                        value={range.range_id}
                    >
                        ₹ {Number(range.from_price).toLocaleString("en-IN")} - ₹{" "}
                        {Number(range.to_price).toLocaleString("en-IN")}
                    </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Stack>
          </Paper>
        </Container>
      </Box>


       {/* ---------------- All Properties ---------------- */}
      <Box
        sx={{
          pt: { xs: 6, md: 5 },
          pb: { xs: 2, md: 2 },
          position: "relative",
          overflow: "hidden",

          background: `
            radial-gradient(circle at top left, rgba(59,130,246,.12), transparent 35%),
            radial-gradient(circle at bottom right, rgba(239,68,68,.10), transparent 35%),
            linear-gradient(180deg,
              #F7FAFF 0%,
              #F2F7FF 30%,
              #EEF5FF 60%,
              #F8FBFF 100%)
          `,
        }}
      >
            <Box
              sx={{
                position: "absolute",
                top: -120,
                right: -120,
                width: 320,
                height: "auto",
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
                height: "auto",
                borderRadius: "50%",
                background: "rgba(37,99,235,.08)",
                filter: "blur(110px)",
              }}
            />
              <Container maxWidth="xl" sx={{ py: { xs: 4, md: 4 } }}>
              <Box
                sx={{
                  textAlign: "center",
                  maxWidth: 1200,
                  mx: "auto",
                  mb: { xs: 5, md: 7 },
                  mt: { xs: 5, md: 7 },
                }}
              >
                <Typography
                  sx={{
                    color: colors.red,
                    fontWeight: 700,
                    letterSpacing: 2,
                    fontSize: 13,
                    textTransform: "uppercase",
                    mb: 1,
                  }}
                >
                  FIND YOUR PERFECT PROPERTY
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: 25, md: 38 },
                    color: colors.navy,
                    lineHeight: 1.15,
                    mb: 2,
                  }}
                >
                  All Properties
                </Typography>

                <Typography
                  sx={{
                    color: colors.slate,
                    lineHeight: 1.9,
                    fontSize: { xs: 15, md: 17 },
                    mb: 4,
                  }}
                >
                  Explore our complete collection of verified residential,
                  commercial, luxury, and investment properties. Find the
                  perfect home, apartment, villa, plot, or office space that
                  suits your lifestyle and budget.
                </Typography>

              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    lg: "repeat(4, 1fr)",
                  },
                  gap: 3,
                }}
              >
                {loadingProperties ? (
                  [...Array(4)].map((_, index) => (
                    <Card
                      key={index}
                      sx={{
                        borderRadius: 4,
                        overflow: "hidden",
                      }}
                    >
                      <Skeleton variant="rectangular" height={190} />

                      <Box sx={{ p: 2 }}>
                        <Skeleton width="35%" height={28} />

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
                ) : allProperties.length > 0 ? (
                  allProperties.slice(0, 4).map((property) => {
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
                    <PropertyCard
                        key={property.property_id}
                        id={property.property_id}

                        onClick={() =>
                            navigate(
                                `/property-details/${property.property_id}`,
                                {
                                    state: {
                                        property: property,
                                    },
                                }
                            )
                        }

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
                            Array.isArray(property.property_areas)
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

                    );
                  })
                ) : (
                  <Box
                    sx={{
                      gridColumn: "1 / -1",
                      py: 8,
                      textAlign: "center",
                    }}
                  >
                    <Typography
                      variant="h6"
                      color="text.secondary"
                    >
                      No Properties Found
                    </Typography>
                  </Box>
                )}
              </Box>

              {allProperties.length > 4 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mt: 5,
                    mb: 0,
                  }}
                >
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => navigate("/all-properties")}
                    sx={{
                      px: 5,
                      py: 1.4,
                      borderRadius: "30px",
                      textTransform: "none",
                      fontWeight: 700,
                      fontSize: 16,
                      bgcolor: colors.red,
                      "&:hover": {
                        bgcolor: colors.redDark,
                      },
                    }}
                  >
                    Explore More
                  </Button>
                </Box>
              )}
            </Container>
      </Box>


      {/* ======================= ABOUT JFS REALTY ======================= */}

      <Box
        sx={{
          mt: 0,
          pt: { xs: 3, md: 2 },
          pb: { xs: 8, md: 5 },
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

      <Container maxWidth="xl">
      <Grid
        container
        spacing={{ xs: 5, md: 6, lg: 8 }}
        alignItems="center"
      >

        <Grid
          size={{ xs: 12, lg: 5 }}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 560,
              position: "relative",
              borderRadius: 6,
              overflow: "hidden",
              boxShadow: "0 35px 80px rgba(15,23,42,.18)",
              transition: ".4s",

              "&:hover": {
                transform: "translateY(-8px)",
              },
            }}
          >
            <Box
              component="img"
              src="https://jfsrealty.co.in/theme/dhara-jfin/img/abo.webp"
              alt="About JFS Realty"
              sx={{
                width: "100%",
                display: "block",
                objectFit: "cover",
              }}
            />

            <Paper
              elevation={0}
              sx={{
                position: "absolute",
                left: 24,
                bottom: 24,
                px: 3,
                py: 2,
                borderRadius: 4,
                bgcolor: "rgba(255,255,255,.94)",
                backdropFilter: "blur(18px)",
                boxShadow: "0 15px 35px rgba(0,0,0,.12)",
              }}
            >
              <Typography
                sx={{
                  color: colors.red,
                  fontWeight: 800,
                  fontSize: 30,
                  lineHeight: 1,
                }}
              >
                10+
              </Typography>

              <Typography
                sx={{
                  color: colors.navy,
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                Years of Excellence
              </Typography>
            </Paper>
          </Box>
        </Grid>


        <Grid
          size={{ xs: 12, lg: 7 }}
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 900,
            }}
          >
            <Typography
              sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: 13,
                textTransform: "uppercase",
                mb: 1,
              }}
            >
              ABOUT JFS REALTY
            </Typography>

            <Typography
              sx={{
                fontWeight: 800,
                fontSize: {
                  xs: 20,
                  sm: 25,
                  md: 30,
                  lg: 30,
                },
                color: colors.navy,
                lineHeight: 1.1,
                // letterSpacing: "-1px",
                mb: 2,
              }}
            >
              Not Just Another Real Estate Company
            </Typography>

            <Typography
              sx={{
                color: colors.red,
                fontWeight: 700,
                fontSize: 18,
                mb: 4,
              }}
            >
              Building Trust. Creating Opportunities.
            </Typography>

            <Typography
              sx={{
                color: colors.slate,
                fontSize: 17,
                lineHeight: 2,
              }}
            >
              In a market filled with endless listings and scattered brokers,
              <strong> JFS Realty </strong>
              was built differently. We operate on a mandate-driven approach,
              where every property is handled with focus, accountability, and a
              clear strategy for closure.
            </Typography>

            <Typography
              sx={{
                mt: 3,
                color: colors.slate,
                fontSize: 17,
                lineHeight: 2,
              }}
            >
              From premium residential spaces to
              <strong> NA plots</strong>,
              <strong> R-Zone developments</strong>,
              and
              <strong> agricultural land</strong>,
              we create opportunities backed by market intelligence,
              local expertise, and years of industry experience.
              Every opportunity is positioned strategically to maximize value
              for buyers, investors, and sellers alike.
            </Typography>

            <Typography
              sx={{
                mt: 3,
                color: colors.navy,
                fontWeight: 600,
                fontSize: 16,
                fontStyle: "italic",
                lineHeight: 1.8,
              }}
            >
              "Because successful real estate isn't about visibility alone.
              It's about positioning the right property in front of the right
              buyer at the right time."
            </Typography>


            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() => {navigate('/about')}}
              sx={{
                mt: 5,
                px: 5,
                py: 1.6,
                borderRadius: "40px",
                textTransform: "none",
                fontWeight: 700,
                fontSize: 16,
                background:
                  "linear-gradient(135deg,#EF4444,#DC2626)",
                boxShadow:
                  "0 18px 40px rgba(239,68,68,.30)",

                "&:hover": {
                  transform: "translateY(-3px)",
                  background:
                    "linear-gradient(135deg,#DC2626,#B91C1C)",
                },
              }}
            >
              Explore Our Story
            </Button>
          </Box>
        </Grid>
      </Grid>
      </Container>

      </Box>

      {/* Success Story */}
      <Box
        sx={{
          mt: 0,
          pt: { xs: 3, md: 2 },
          pb: { xs: 8, md: 5 },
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
        
        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
          <Box sx={{ textAlign: "center", mb: 7 }}>
            <Typography
              sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: 13,
                textTransform: "uppercase",
                mb: 1,
              }}
            >
              OUR ACHIEVEMENTS
            </Typography>

            <Typography
              sx={{
                fontWeight: 800,
                fontSize: {
                  xs: 25,
                  md: 35,
                },
                color: colors.navy,
                mb: 2,
              }}
            >
              From Design to Delivery, We Lead the Way!
            </Typography>

            <Typography
              sx={{
                color: colors.slate,
                maxWidth: 700,
                mx: "auto",
                fontSize: 17,
                lineHeight: 1.9,
              }}
            >
              At Maestro, we turn your real estate vision into reality. From concept to completion, we're with you every step of the way.
            </Typography>
          </Box>

          <Grid container spacing={3}>
          {[
            {
              value: "₹15,000+ Cr",
              title: "Sales Driven",
              subtitle:
                "Successfully facilitating high-value residential and commercial property transactions.",
            },
            {
              value: "18,000+",
              title: "Flats Sold",
              subtitle:
                "Helping families and investors find the perfect property across premium locations.",
            },
            {
              value: "150+",
              title: "Projects Worked With",
              subtitle:
                "Collaborating with reputed developers on residential and commercial developments.",
            },
            {
              value: "4,000+ Cr",
              title: "Active Property Mandates",
              subtitle:
                "Exclusive property mandates managed with strategy, transparency, and market expertise.",
            },
          ].map((item, index) => (
            <Grid
              key={index}
              size={{
                xs: 12,
                sm: 6,
                lg: 3,
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: "100%",
                  textAlign: "center",
                  borderRadius: 5,
                  background: "#fff",
                  border: "1px solid #E6EDF5",
                  transition: ".35s",
                  boxShadow: "0 15px 40px rgba(15,23,42,.06)",

                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 25px 55px rgba(15,23,42,.12)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: {
                      xs: 34,
                      md: 42,
                    },
                    fontWeight: 800,
                    color: colors.red,
                    mb: 1,
                  }}
                >
                  {item.value}
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 20,
                    color: colors.navy,
                    mb: 2,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: colors.slate,
                    fontSize: 15,
                    lineHeight: 1.8,
                    minHeight: 78,
                    mb: 3,
                  }}
                >
                  {item.subtitle}
                </Typography>

                <Box
                  sx={{
                    width: 45,
                    height: 4,
                    bgcolor: colors.red,
                    mx: "auto",
                    borderRadius: 5,
                  }}
                />
              </Paper>
            </Grid>
          ))}
          </Grid>

        </Container>

      </Box>

      {/* Services */}
      <Box
        sx={{
          mt: 0,
          pt: { xs: 3, md: 2 },
          pb: { xs: 8, md: 5 },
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
        <Container maxWidth="xl">
          <Box
            sx={{
              textAlign: "center",
              maxWidth: 850,
              mx: "auto",
              mb: 8,
            }}
          >
            <Typography
              sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: "uppercase",
                fontSize: 13,
                mb: 1,
              }}
            >
              OUR SERVICES
            </Typography>

            <Typography
              sx={{
                fontWeight: 800,
                color: colors.navy,
                fontSize: {
                  xs: 25,
                  md: 35,
                },
                mb: 2,
              }}
            >
              Curated Real Estate Solutions
            </Typography>

            <Typography
              sx={{
                color: colors.slate,
                fontSize: 17,
                lineHeight: 1.9,
              }}
            >
              A seamless suite of real estate services designed with strategy,
              precision, and market understanding. From acquisition to closure,
              every move is executed with intent.
            </Typography>
          </Box>


          <Swiper
            modules={[Navigation, Autoplay]}
            navigation
            loop
            speed={900}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            spaceBetween={30}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
          >
            {services.map((service, index) => (
              <SwiperSlide key={index}>
                <Box
                  sx={{
                    position: "relative",
                    height: 250,
                    borderRadius: 6,
                    overflow: "hidden",
                    cursor: "pointer",

                    "&:hover img": {
                      transform: "scale(1.1)",
                    },

                    "&:hover .overlay": {
                      background:
                        "linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.82))",
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={service.image}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: ".6s",
                    }}
                  />

                  <Box
                    className="overlay"
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.75))",
                      transition: ".4s",
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 35,
                      left: 30,
                      right: 30,
                      color: "#fff",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 28,
                        mb: 2,
                      }}
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "rgba(255,255,255,.85)",
                        lineHeight: 1.8,
                        mb: 3,
                      }}
                    >
                      {service.description}
                    </Typography>
                  </Box>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>

        </Container>
      </Box>

      <WhyChooseUs/>
      <DevelopersPartner/>
      <Testimonials/>

      {/* CTA  */}
      <Box
          sx={{
              mt: 0,

              // pt: {
              //     xs: 4,
              //     sm: 5,
              //     md: 6,
              //     lg: 7,
              // },

              pb: {
                  xs: 2,
                  sm: 3,
                  md: 4,
                  lg: 4,
              },

              position: "relative",
              overflow: "hidden",

              background: `
                  radial-gradient(
                      circle at 8% 15%,
                      rgba(59,130,246,.13),
                      transparent 30%
                  ),
                  radial-gradient(
                      circle at 92% 80%,
                      rgba(239,68,68,.09),
                      transparent 32%
                  ),
                  linear-gradient(
                      135deg,
                      #F4F8FF 0%,
                      #F8FAFF 45%,
                      #FFF8FA 100%
                  )
              `,
          }}
      >
          {/* TOP RIGHT GLOW */}
          <Box
              sx={{
                  position: "absolute",

                  top: -180,
                  right: -140,

                  width: 420,
                  height: 420,

                  borderRadius: "50%",

                  background:
                      "rgba(239,68,68,.07)",

                  filter: "blur(110px)",

                  pointerEvents: "none",
              }}
          />

          {/* BOTTOM LEFT GLOW */}
          <Box
              sx={{
                  position: "absolute",

                  bottom: -180,
                  left: -140,

                  width: 420,
                  height: 420,

                  borderRadius: "50%",

                  background:
                      "rgba(37,99,235,.07)",

                  filter: "blur(110px)",

                  pointerEvents: "none",
              }}
          />

          <Container
              maxWidth="xl"
              sx={{
                  position: "relative",
                  zIndex: 2,

                  px: {
                      xs: 2,
                      sm: 4,
                      md: 5,
                      lg: 6,
                      xl: 8,
                  },
              }}
          >
              <Box
                  sx={{
                      width: "100%",

                      maxWidth: 1380,

                      mx: "auto",

                      display: "grid",

                      gridTemplateColumns: {
                          xs: "1fr",
                          md: "0.95fr 1.05fr",
                      },

                      gap: {
                          xs: 4,
                          sm: 5,
                          md: 2,
                          lg: 2,
                      },

                      alignItems: "center",
                      // alignItems: "start",
                  }}
              >
                  <Box
                      sx={{
                          position: "relative",

                          zIndex: 3,

                          textAlign: {
                              xs: "center",
                              // md: "left",
                              md: "center",
                          },

                          py: {
                              xs: 2,
                              md: 3,
                          },

                          maxWidth: {
                              xs: 700,
                              md: 650,
                          },

                          mx: {
                              xs: "auto",
                              md: 0,
                          },
                      }}
                  >
                      {/* SMALL LABEL */}

                      <Typography
                          sx={{
                              color: "rgb(231,0,69)",

                              fontSize: {
                                  xs: 10,
                                  sm: 11,
                              },

                              fontWeight: 900,

                              letterSpacing: 2.5,

                              textTransform: "uppercase",

                              mb: 1.3,
                          }}
                      >
                          Let's Move Forward
                      </Typography>


                      <Typography
                          component="h2"
                          sx={{
                              color: "#172554",

                              fontWeight: 900,

                              fontSize: {
                                  xs: 20,
                                  sm: 25,
                                  md: 30,
                                  lg: 30,
                              },

                              lineHeight: {
                                  xs: 1.20,
                                  md: 1.20,
                              },

                              // letterSpacing: "-1px",

                              mb: 2.2,
                          }}
                      >
                          If It's Worth Selling,
                          <br />

                          <Box
                              component="span"
                              sx={{
                                  color: "rgb(231,0,69)",
                              }}
                          >
                              It's Worth Positioning Right.
                          </Box>
                      </Typography>

                      {/* DESCRIPTION */}

                      <Typography
                          sx={{
                              color: "#64748B",

                              fontSize: {
                                  xs: 13,
                                  sm: 14,
                                  md: 15,
                              },

                              lineHeight: 1.85,

                              maxWidth: 610,

                              mx: {
                                  xs: "auto",
                                  md: 0,
                              },

                              mb: {
                                  xs: 3,
                                  md: 3.5,
                              },
                          }}
                      >
                          Whether you're selling land, developing plots, or
                          looking for the right investment opportunity, JFS
                          Realty brings the strategy, network, and execution
                          to move it forward.
                      </Typography>


                      <Box
                          sx={{
                              display: "flex",

                              justifyContent: {
                                  xs: "center",
                                  // md: "flex-start",
                                  md: "center",
                              },

                              alignItems: "center",
                          }}
                      >
                          <Button
                              variant="contained"
                              onClick={() => navigate("/contact")}
                              endIcon={<ArrowForwardIcon />}
                              sx={{
                                  minWidth: {
                                      xs: 170,
                                      sm: 180,
                                  },

                                  px: 3.2,

                                  py: 1.45,

                                  borderRadius: 2.2,

                                  bgcolor:
                                      "rgb(231,0,69)",

                                  color: "#FFFFFF",

                                  fontSize: 14,

                                  fontWeight: 800,

                                  textTransform: "none",

                                  boxShadow:
                                      "0 14px 32px rgba(231,0,69,.20)",

                                  transition:
                                      "all .3s ease",

                                  "&:hover": {
                                      bgcolor:
                                          "rgb(205,0,61)",

                                      transform:
                                          "translateY(-3px)",

                                      boxShadow:
                                          "0 18px 38px rgba(231,0,69,.28)",
                                  },
                              }}
                          >
                              Get in Touch
                          </Button>
                      </Box>
                  </Box>


                  {/* =====================================================
                      RIGHT IMAGE
                  ===================================================== */}
                  <Box
          sx={{
              position: "relative",
              width: "100%",

              minHeight: {
                  xs: 260,
                  sm: 330,
                  md: 350,
                  lg: 350,
              },

              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              overflow: "visible",
          }}
      >
          {/* SOFT IMAGE GLOW */}
          <Box
              sx={{
                  position: "absolute",

                  width: {
                      xs: 230,
                      sm: 300,
                      md: 380,
                      lg: 420,
                  },

                  height: {
                      xs: 230,
                      sm: 300,
                      md: 380,
                      lg: 420,
                  },

                  borderRadius: "50%",

                  background:
                      "radial-gradient(circle, rgba(37,99,235,.08), transparent 68%)",

                  filter: "blur(25px)",

                  pointerEvents: "none",
              }}
          />

          {/* CTA IMAGE */}
          <Box
              component="img"
              src="/assets/CTA.avif"
              alt="JFS Realty property"
              sx={{
                  position: "relative",
                  zIndex: 2,

                  display: "block",

                  /* SMALLER IMAGE */
                  width: {
                      xs: "90%",
                      sm: "88%",
                      md: "90%",
                      lg: "88%",
                  },

                  height: {
                      xs: 270,
                      sm: 330,
                      md: 390,
                      lg: 430,
                  },

                  /* IMPORTANT:
                    contain = entire image stays visible */
                  objectFit: "contain",
                  objectPosition: "center",

                  transform: "none",

                  filter:
                      "drop-shadow(0 20px 30px rgba(23,37,84,.08))",

                  transition:
                      "transform .5s cubic-bezier(.2,.8,.2,1)",

                  "&:hover": {
                      transform: {
                          xs: "none",
                          md: "scale(1.02)",
                      },
                  },
              }}
          />
      </Box>
              </Box>
          </Container>
      </Box>


      {/* Blogs */}

      <Box
    sx={{
        mt: 0,

        pt: {
            xs: 2,
            sm: 3,
            md: 4,
            lg: 4,
        },

        pb: {
            xs: 6,
            sm: 7,
            md: 7,
            lg: 8,
        },

        position: "relative",
        overflow: "hidden",

        background: `
            radial-gradient(
                circle at 8% 15%,
                rgba(59,130,246,.13),
                transparent 30%
            ),
            radial-gradient(
                circle at 92% 80%,
                rgba(239,68,68,.09),
                transparent 32%
            ),
            linear-gradient(
                135deg,
                #F4F8FF 0%,
                #F8FAFF 45%,
                #FFF8FA 100%
            )
        `,
    }}
>

    <Box
        sx={{
            position: "absolute",

            top: -180,
            right: -140,

            width: 420,
            height: 420,

            borderRadius: "50%",

            background:
                "rgba(239,68,68,.07)",

            filter: "blur(110px)",

            pointerEvents: "none",
        }}
    />

    <Box
        sx={{
            position: "absolute",

            bottom: -180,
            left: -140,

            width: 420,
            height: 420,

            borderRadius: "50%",

            background:
                "rgba(37,99,235,.07)",

            filter: "blur(110px)",

            pointerEvents: "none",
        }}
    />


    <Container
        maxWidth="xl"
        sx={{
            position: "relative",
            zIndex: 2,

            px: {
                xs: 2,
                sm: 3,
                md: 5,
                lg: 6,
                xl: 8,
            },
        }}
    >

        <Box
            sx={{
                textAlign: "center",

                maxWidth: "auto",

                mx: "auto",

                mb: {
                    xs: 3.5,
                    sm: 4,
                    md: 5,
                },
            }}
        >
            <Typography
                sx={{
                    color: "rgb(231,0,69)",

                    fontSize: {
                        xs: 10,
                        sm: 11,
                    },

                    fontWeight: 900,

                    letterSpacing: 2.5,

                    textTransform: "uppercase",

                    mb: 1.2,
                }}
            >
                Real Estate Insights
            </Typography>

            <Typography
                component="h2"
                sx={{
                    color: "#172554",

                    fontWeight: 800,

                    fontSize: {
                        xs: 20,
                        sm: 25,
                        md: 35,
                        lg: 35,
                    },

                    lineHeight: 1.15,

                    // letterSpacing: "-1px",

                    mb: 1.5,
                }}
            >
                Insights That Help You
                <Box
                    component="span"
                    sx={{
                        color: "rgb(231,0,69)",
                    }}
                >
                    {" "}Move Smarter
                    </Box>
            </Typography>

            <Typography
                sx={{
                    color: "#64748B",

                    fontSize: {
                        xs: 13,
                        sm: 14,
                        md: 15,
                    },

                    lineHeight: 1.8,

                    maxWidth: 680,

                    mx: "auto",
                }}
            >
                Stay informed with the latest real estate trends,
                property insights, investment opportunities and
                market updates from JFS Realty.
            </Typography>
        </Box>

        {[
            {
                image: "/assets/blog1.webp",
                category: "Real Estate",
                date: "Aug 08, 2026",
                title:
                    "How to Choose the Right Property for Your Investment Goals",
                excerpt:
                    "Understand the key factors to consider before investing in a property and how to identify the right opportunity.",
            },
            {
                image: "/assets/blog2.webp",
                category: "Investment",
                date: "Aug 05, 2026",
                title:
                    "Smart Real Estate Investment Strategies for Today's Market",
                excerpt:
                    "Explore practical strategies that can help investors make confident and informed real estate decisions.",
            },
            {
                image: "/assets/blog3.webp",
                category: "Property Guide",
                date: "Aug 02, 2026",
                title:
                    "Things to Know Before Buying Land in Pune",
                excerpt:
                    "From location and connectivity to documentation and future growth, here are the essentials to check before buying land.",
            },
            {
                image: "/assets/blog4.webp",
                category: "Market Insights",
                date: "Jul 29, 2026",
                title:
                    "Why Location Still Matters in Real Estate",
                excerpt:
                    "Discover how infrastructure, connectivity and surrounding development influence long-term property value.",
            },
        ]
            .slice(0, 4)
            .map((blog, index) => (
                <Box
                    key={index}
                    sx={{
                        display: {
                            xs: "block",
                            sm: "grid",
                        },

                        gridTemplateColumns: {
                            sm: "repeat(2, 1fr)",
                            md: "repeat(4, 1fr)",
                        },

                        gap: {
                            xs: 2,
                            sm: 2.5,
                            md: 3,
                        },

                    }}
                >
                </Box>
            ))}


        <Box
            sx={{
                display: "grid",

                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(4, 1fr)",
                },

                gap: {
                    xs: 2.5,
                    sm: 3,
                    md: 3,
                    lg: 3.5,
                },
            }}
        >
            {[
                {
                    image: "/assets/blog1.webp",
                    category: "Real Estate",
                    date: "Aug 08, 2026",
                    title:
                        "How to Choose the Right Property for Your Investment Goals",
                    excerpt:
                        "Understand the key factors to consider before investing in a property and how to identify the right opportunity.",
                },
                {
                    image: "/assets/blog2.webp",
                    category: "Investment",
                    date: "Aug 05, 2026",
                    title:
                        "Smart Real Estate Investment Strategies for Today's Market",
                    excerpt:
                        "Explore practical strategies that can help investors make confident and informed real estate decisions.",
                },
                {
                    image: "/assets/blog3.webp",
                    category: "Property Guide",
                    date: "Aug 02, 2026",
                    title:
                        "Things to Know Before Buying Land in Pune",
                    excerpt:
                        "From location and connectivity to documentation and future growth, here are the essentials to check before buying land.",
                },
                {
                    image: "/assets/blog4.webp",
                    category: "Market Insights",
                    date: "Jul 29, 2026",
                    title:
                        "Why Location Still Matters in Real Estate",
                    excerpt:
                        "Discover how infrastructure, connectivity and surrounding development influence long-term property value.",
                },
            ]
                .slice(0, 4)
                .map((blog, index) => (
                    <Box
                        key={index}
                        sx={{
                            position: "relative",

                            display: "flex",
                            flexDirection: "column",

                            height: "100%",

                            bgcolor:
                                "rgba(255,255,255,.88)",

                            border:
                                "1px solid rgba(23,37,84,.08)",

                            borderRadius: 3,

                            overflow: "hidden",

                            boxShadow:
                                "0 12px 35px rgba(23,37,84,.07)",

                            transition:
                                "transform .3s ease, box-shadow .3s ease",

                            "&:hover": {
                                transform:
                                    "translateY(-6px)",

                                boxShadow:
                                    "0 20px 45px rgba(23,37,84,.13)",
                            },
                        }}
                    >

                        <Box
                            sx={{
                                position: "relative",

                                width: "100%",

                                height: {
                                    xs: 190,
                                    sm: 180,
                                    md: 175,
                                    lg: 185,
                                },

                                overflow: "hidden",
                            }}
                        >
                            <Box
                                component="img"
                                src={blog.image}
                                alt={blog.title}
                                sx={{
                                    width: "100%",
                                    height: "100%",

                                    display: "block",

                                    objectFit: "cover",

                                    transition:
                                        "transform .6s ease",

                                    "&:hover": {
                                        transform:
                                            "scale(1.06)",
                                    },
                                }}
                            />


                            <Box
                                sx={{
                                    position: "absolute",

                                    top: 12,
                                    left: 12,

                                    px: 1.3,
                                    py: 0.6,

                                    bgcolor:
                                        "rgba(255,255,255,.94)",

                                    borderRadius: 1.5,

                                    fontSize: 10,

                                    fontWeight: 800,

                                    color:
                                        "rgb(231,0,69)",

                                    letterSpacing: ".5px",

                                    textTransform:
                                        "uppercase",
                                }}
                            >
                                {blog.category}
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",

                                flexDirection: "column",

                                flex: 1,

                                p: {
                                    xs: 2,
                                    sm: 2.2,
                                    md: 2.4,
                                },
                            }}
                        >

                            <Typography
                                sx={{
                                    color: "#94A3B8",

                                    fontSize: 11,

                                    fontWeight: 600,

                                    mb: 1,
                                }}
                            >
                                {blog.date}
                            </Typography>



                            <Typography
                                component="h3"
                                sx={{
                                    color: "#172554",

                                    fontSize: {
                                        xs: 16,
                                        md: 17,
                                    },

                                    lineHeight: 1.35,

                                    fontWeight: 800,

                                    mb: 1.2,

                                    display:
                                        "-webkit-box",

                                    WebkitLineClamp: 2,

                                    WebkitBoxOrient:
                                        "vertical",

                                    overflow: "hidden",
                                }}
                            >
                                {blog.title}
                            </Typography>


                            <Typography
                                sx={{
                                    color: "#64748B",

                                    fontSize: 12.5,

                                    lineHeight: 1.7,

                                    mb: 2,

                                    display:
                                        "-webkit-box",

                                    WebkitLineClamp: 3,

                                    WebkitBoxOrient:
                                        "vertical",

                                    overflow: "hidden",
                                }}
                            >
                                {blog.excerpt}
                            </Typography>



                            <Button
                                onClick={() =>
                                    navigate("/blogs")
                                }
                                endIcon={
                                    <ArrowForwardIcon
                                        sx={{
                                            fontSize:
                                                "16px !important",
                                        }}
                                    />
                                }
                                sx={{
                                    mt: "auto",

                                    alignSelf:
                                        "flex-start",

                                    p: 0,

                                    minWidth: "auto",

                                    color:
                                        "rgb(231,0,69)",

                                    fontSize: 12.5,

                                    fontWeight: 800,

                                    textTransform:
                                        "none",

                                    "&:hover": {
                                        bgcolor:
                                            "transparent",

                                        color:
                                            "rgb(205,0,61)",

                                        "& .MuiButton-endIcon":
                                            {
                                                transform:
                                                    "translateX(3px)",
                                            },
                                    },

                                    "& .MuiButton-endIcon":
                                        {
                                            transition:
                                                "transform .25s ease",
                                        },
                                }}
                            >
                                Read More
                            </Button>
                        </Box>
                    </Box>
                ))}
        </Box>


        <Box
            sx={{
                display: "flex",

                // justifyContent: "center",
                justifyContent: "flex-end",

                mt: {
                    xs: 3.5,
                    md: 4.5,
                },
            }}
        >
            <Button
                variant="outlined"
                onClick={() => navigate("/blogs")}
                endIcon={<ArrowForwardIcon />}
                sx={{
                    px: 3,

                    py: 1.25,

                    borderRadius: 2,

                    border:
                        "1px solid rgba(23,37,84,.20)",

                    color:"#ffff",

                    bgcolor: "rgb(231,0,69)",

                    alignItems: "flex-end",

                    fontSize: 13.5,

                    fontWeight: 800,

                    textTransform: "none",

                    transition:
                        "all .25s ease",

                    "&:hover": {
                        borderColor:
                            "rgb(231,0,69)",

                        color:
                            "#ffff",

                        bgcolor: "rgb(231,0,69)",

                        transform:
                            "translateY(-2px)",
                    },
                }}
            >
                Explore More Articles
            </Button>
        </Box>
    </Container>
</Box>

    </>
  );
}









  