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

const developerLogos = [
  { name: "Godrej", logo: "/assets/Godrej.png" },
  { name: "Lodha", logo: "/assets/Lodha.png" },
  { name: "Kohinoor", logo: "/assets/Kohinoor.png" },
  { name: "Kumar", logo: "/assets/Kumar.png" },
  { name: "Majestique", logo: "/assets/Majestique.png" },
  { name: "Pristine", logo: "/assets/Pristine.png" },
  { name: "Gera", logo: "/assets/Gera.png" },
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
    const logos = [...developerLogos, ...developerLogos];


  return (
    <>

    <Box
    sx={{
        py: { xs: 4, md: 6 },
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
        <Container maxWidth="xl">

            <Box
            sx={{
                textAlign: "center",
                maxWidth: 900,
                mx: "auto",
                mb: 7,
            }}
            >
            <Typography
                sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: 13,
                mb: 1,
                textTransform: "uppercase",
                }}
            >
                OUR DEVELOPER PARTNERS
            </Typography>

            <Typography
                sx={{
                fontSize: { xs: 25, md: 35 },
                fontWeight: 800,
                color: colors.navy,
                mb: 2,
                }}
            >
                Built with Trust. Connected with Pune's Leading Developers.
            </Typography>


            <Typography
                sx={{
                color: colors.slate,
                lineHeight: 1.9,
                fontSize: 17,
                }}
            >
                Our collaborations with top developers and strategic partners
                across Pune enable us to deliver premium opportunities,
                stronger market access, and high-value investment potential.
            </Typography>
            </Box>

<Swiper
    modules={[Autoplay]}
    loop={true}
    loopAdditionalSlides={20}
    speed={2500}
    autoplay={{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    }}
    allowTouchMove={true}
    grabCursor
    breakpoints={{
        0: {
            slidesPerView: 2,
            spaceBetween: 15,
        },
        600: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        900: {
            slidesPerView: 4,
            spaceBetween: 25,
        },
        1200: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    }}
>

{/* <Swiper
  modules={[Autoplay]}
  loop
  speed={800}
  autoplay={{
    delay: 2000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  }}
  style={{
    paddingTop: 20,
    paddingBottom: 25,
    overflow: "visible",
  }}
  sx={{
    overflow: "visible",
    "& .swiper-wrapper": {
      overflow: "visible",
    },
    "& .swiper-slide": {
      overflow: "visible",
      paddingTop: "10px",
      paddingBottom: "10px",
    },
  }}
> */}
                {logos.map((item) => (
                    <SwiperSlide
                    key={item.name}
                    style={{
                        height: "auto",
                    }}
                    >
                    <Paper
                        elevation={0}
                        sx={{
                        height: 145,
                        borderRadius: "24px",
                        bgcolor: "#fff",
                        border: "1px solid #E7EDF6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        transition: "all .35s ease",

                        "&:hover": {
                            transform: "translateY(-8px)",
                            borderColor: colors.red,
                            boxShadow: "0 18px 45px rgba(15,23,42,.12)",
                        },

                        "& img": {
                            width: "78%",
                            height: "70px",
                            objectFit: "contain",
                            transition: "transform .35s ease",
                        },

                        "&:hover img": {
                            transform: "scale(1.08)",
                        },
                        }}
                    >
                        <Box
                        component="img"
                        src={item.logo}
                        alt={item.name}
                        loading="lazy"
                        />
                    </Paper>
                    </SwiperSlide>
                ))}
                </Swiper>
        </Container>

    </Box>

    </>
  );
}





  