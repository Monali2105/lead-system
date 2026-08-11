"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AppBar, Toolbar, Box, Typography, Stack, Button,
  Container, Paper, Tabs, Tab, TextField,
  FormControl, Select, MenuItem, InputAdornment,
  Radio, RadioGroup, FormControlLabel,
  Card, CardMedia, CardContent, Chip, IconButton, Divider, Autocomplete,
  Skeleton
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import api from '../../../services/api';
import { useNavigate } from "react-router-dom";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

const links = ["Home", "About Us", "Properties", "Services", "Contact"];

// ---- Brand tokens (pulled from the JFS Realty reference) ----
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
  yellow:"#f7ff01"
};

const cities = ["Pune", "Mumbai", "Bengaluru", "Hyderabad", "Delhi NCR"];

function PropertyCard({ image, tags = [], price, title, location, area }) {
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
        return "#f7ff01"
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

        {/* Status Tags */}
        {tags.length > 0 && (
          <Stack
            spacing={1}
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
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

        <IconButton
          size="small"
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            bgcolor: "rgba(255,255,255,.9)",
            "&:hover": { bgcolor: "#fff" },
          }}
        >
          <FavoriteBorderIcon
            sx={{ fontSize: 18, color: colors.red }}
          />
        </IconButton>
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          p: 2.5,
        }}
      >
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: 19,
            color: colors.navy,
          }}
        >
          {price}
        </Typography>

        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 15.5,
            mt: 0.5,
            color: colors.navy,
          }}
        >
          {title}
        </Typography>

        <Stack
          direction="row"
          spacing={0.5}
          alignItems="center"
          sx={{ mt: 0.5, mb: 1.5 }}
        >
          <LocationOnOutlinedIcon
            sx={{ fontSize: 16, color: colors.slate }}
          />
          <Typography
            sx={{ fontSize: 13.5, color: colors.slate }}
          >
            {location}
          </Typography>
        </Stack>

        <Divider sx={{ borderColor: colors.line }} />

        <Stack
          direction="row"
          spacing={3}
          sx={{ mt: 1.5, flexWrap: "wrap" }}
        >
          <Stack direction="row" spacing={0.5} alignItems="center">
            <SquareFootOutlinedIcon
              sx={{ fontSize: 17, color: colors.slate }}
            />
            <Typography
              sx={{ fontSize: 13, color: colors.slate }}
            >
              {area}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}


const PremiumProperties = () => {
    const [properties, setProperties] = useState([]);
    const [loadingProperties, setLoadingProperties] = useState([]);

    const navigate = useNavigate();
    useEffect(() => {
        fetchPremiumPropeties();
    }, []);

    const fetchPremiumPropeties = async () => {
        setLoadingProperties(true);
        try {
        const res = await api.get("/home-properties");

        setProperties(res.data.premium || []);
        } catch (err) {
        console.error(err);
        } finally {
        setLoadingProperties(false);
        }
    };

  return (
<Box
                sx={{
                    mt: 0,
                    // pt: { xs: 3, md: 5 },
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

                  <Container maxWidth="xl" sx={{ py: 5 }}>
     <Box
  sx={{
    mb: 4,
    display: "flex",
    justifyContent: "flex-start",
  }}
>
  <Button
    startIcon={<ArrowBackRoundedIcon />}
    onClick={() => navigate(-1)}
    variant="outlined"
    sx={{
      borderRadius: "30px",
      px: 3,
      py: 1,
      textTransform: "none",
      fontWeight: 700,
      color: colors.navy,
      borderColor: colors.line,
      bgcolor: "#fff",
      transition: ".25s",

      "&:hover": {
        bgcolor: colors.navy,
        color: "#fff",
        borderColor: colors.navy,
        transform: "translateX(-3px)",
      },
    }}
  >
    Back
  </Button>
</Box>
   
    <Box
        sx={{
            mb: 5,
            textAlign: "center",
        }}
    >
    <Typography
        sx={{
        color: colors.red,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: 3,
        textTransform: "uppercase",
        mb: 1,
        }}
    >
        Luxury Living Collection
    </Typography>

    <Typography
        variant="h3"
        sx={{
        fontWeight: 800,
        color: colors.navy,
        mb: 1.5,
        fontSize: {
            xs: "2rem",
            md: "2.6rem",
        },
        }}
    >
        Premium Properties
    </Typography>

    <Typography
        sx={{
        maxWidth: 1100,
        mx: "auto",
        color: colors.slate,
        fontSize: 16,
        lineHeight: 1.8,
        }}
    >
        Explore an exclusive collection of luxury homes, premium apartments,
        elegant villas, penthouses, and high-value investment properties in
        the most sought-after locations. Every listing is verified to deliver
        exceptional comfort, world-class amenities, and lasting value.
    </Typography>

    <Box
        sx={{
        width: 90,
        height: 5,
        bgcolor: colors.red,
        borderRadius: 10,
        mx: "auto",
        mt: 3,
        }}
    />
    </Box>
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
        {loadingProperties ? (
            [...Array(4)].map((_, index) => (
            <Card
                key={index}
                sx={{
                borderRadius: 4,
                overflow: "hidden",
                border: `1px solid ${colors.line}`,
                }}
            >
                <Skeleton variant="rectangular" height={190} />

                <Box sx={{ p: 2 }}>
                <Skeleton width="35%" height={28} />

                <Skeleton
                    width="75%"
                    height={24}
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
        ) : properties.length > 0 ? (
            properties.map((property) => {
            const tags = [];

            if (property.is_premium)
                tags.push({
                label: "Premium",
                color: "red",
                });

            if (property.is_new)
                tags.push({
                label: "New Launch",
                color: "orange",
                });


            return (
                <PropertyCard
                key={property.property_id}
                image={
                    property.property_cover_image_url ||
                    "/images/no-image.png"
                }
                tags={tags}
                price={`₹${Number(
                    property.s_price || 0
                ).toLocaleString("en-IN")}`}
                title={property.property_name}
                location={property.location || property.address || ""}
                area={
                    Array.isArray(property.property_areas)
                    ? property.property_areas
                        .map((item) =>
                            item.toLowerCase().includes("bhk")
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
            <Typography variant="h6" color="text.secondary">
                No Properties Found
            </Typography>
            </Box>
        )}
    </Box>
    </Container>

            
            </Box>
  
  );
};

export default PremiumProperties