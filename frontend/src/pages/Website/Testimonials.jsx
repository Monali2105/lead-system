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
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import StarIcon from "@mui/icons-material/Star";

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

const testimonials = [
  {
    name: "Nina Gupta",
    quote:
      "JFS Realty brought clarity and serious buyers from day one. The process felt structured, professional, and result-driven.",
  },
  {
    name: "Ashok Sarode",
    quote:
      "Their mandate approach genuinely makes a difference. Faster responses, better negotiations, and smoother closure.",
  },
  {
    name: "Verified Seller",
    quote:
      "Every interaction was transparent and professional. From marketing to negotiation, the entire experience exceeded expectations.",
  },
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
                    maxWidth: 1000,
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
                    CLIENT TESTIMONIALS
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
                    More Than Transactions. {" "}
                    {/* <br /> */}
                    Long-Term Relationships.
                </Typography>

                <Typography
                    sx={{
                    color: colors.slate,
                    fontSize: 17,
                    lineHeight: 1.9,
                    }}
                >
                    Every testimonial displayed here is approved from the
                    Admin Panel, reflecting the trust and long-term
                    relationships we build with every client.
                </Typography>
                </Box>
                

                <Grid container spacing={4}>
                {testimonials.map((item) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.name}>
                    <Paper
                        elevation={0}
                        sx={{
                        height: "100%",
                        p: 4,
                        borderRadius: 5,
                        border: "1px solid #E8EDF5",
                        background: "#fff",
                        position: "relative",
                        transition: ".35s",

                        "&:hover": {
                            transform: "translateY(-10px)",
                            borderColor: colors.red,
                            boxShadow:
                            "0 25px 55px rgba(15,23,42,.10)",
                        },
                        }}
                    >
                        

                        <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            mb: 2,
                        }}
                        >
                        <Typography
                            sx={{
                            fontSize: 70,
                            color: colors.red,
                            lineHeight: 0.6,
                            opacity: 0.15,
                            fontWeight: 700,
                            }}
                        >
                            ❝
                        </Typography>

                        <Stack direction="row" spacing={0.2}>
                            {[1, 2, 3, 4, 5].map((star) => (
                            <StarRoundedIcon
                                key={star}
                                sx={{
                                color: "#FDBA12",
                                fontSize: 22,
                                }}
                            />
                            ))}
                        </Stack>
                        </Box>

                        <Typography
                        sx={{
                            color: colors.slate,
                            lineHeight: 2,
                            fontStyle: "italic",
                            mb: 4,
                            fontSize: 16,
                        }}
                        >
                        "{item.quote}"
                        </Typography>

                        <Divider sx={{ mb: 3 }} />

                        <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                        >
                        <Avatar
                            sx={{
                            width: 56,
                            height: 56,
                            bgcolor: colors.red,
                            fontWeight: 700,
                            }}
                        >
                            {item.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </Avatar>

                        <Box>
                            <Typography
                            sx={{
                                fontWeight: 700,
                                color: colors.navy,
                                fontSize: 18,
                            }}
                            >
                            {item.name}
                            </Typography>

                            <Typography
                            sx={{
                                color: colors.slate,
                                fontSize: 14,
                            }}
                            >
                            Verified Seller
                            </Typography>
                        </Box>
                        </Stack>

                    </Paper>
                    </Grid>
                ))}
                </Grid>

                {/* <Stack
                direction="row"
                spacing={1}
                justifyContent="center"
                alignItems="center"
                sx={{ mt: 7 }}
                >
                {[1,2,3,4,5].map((i)=>(
                    <StarRoundedIcon
                    key={i}
                    sx={{
                        color:"#F59E0B",
                        fontSize:30,
                    }}
                    />
                ))}

                <Typography
                    sx={{
                    ml:2,
                    color:colors.navy,
                    fontWeight:700,
                    fontSize:18,
                    }}
                >
                    Trusted by Property Owners Across Pune
                </Typography>
                </Stack> */}

            </Container>
    </Box>

    </>
  );
}





  