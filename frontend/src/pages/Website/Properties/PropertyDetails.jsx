import React, { useState, useEffect } from "react";
import {
    useNavigate,
    useParams,
    useLocation,
} from "react-router-dom";
import DOMPurify from "dompurify";


import {
    Box,
    Container,
    Typography,
    Button,
    Chip,
    TextField,
    Divider,
    Skeleton,
    Paper,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForwardOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

import api from "../../../services/api";

const PropertyDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();

    const propertyFromState = location.state?.property;

    const [property, setProperty] = useState(
        propertyFromState || null
    );

    const [loading, setLoading] = useState(
        !propertyFromState
    );

    

    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });


    useEffect(() => {
        if (propertyFromState) {
            setProperty(propertyFromState);
            setLoading(false);
            return;
        }

        fetchProperty();
    }, [id, propertyFromState]);

    const fetchProperty = async () => {
        try {
            setLoading(true);

            const response = await api.get(
                `/properties/${id}`
            );

            const propertyData =
                response?.data?.data ||
                response?.data?.property ||
                response?.data;

            setProperty(propertyData || null);
        } catch (error) {
            console.error(
                "Failed to fetch property:",
                error
            );

            setProperty(null);
        } finally {
            setLoading(false);
        }
    };



    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Enquiry:", {
            property_id:
                property?.property_id || id,
            ...form,
        });

    };


    const formatPrice = (price) => {
        if (
            price === null ||
            price === undefined ||
            price === "" ||
            Number(price) === 0
        ) {
            return "Price on Request";
        }

        return `₹${Number(price).toLocaleString(
            "en-IN"
        )}`;
    };

    const getAreas = () => {
        if (
            Array.isArray(property?.property_areas)
        ) {
            return property.property_areas;
        }

        return [];
    };

    const getAmenities = () => {
        if (
            Array.isArray(property?.amenities)
        ) {
            return property.amenities;
        }

        if (
            Array.isArray(property?.amenity)
        ) {
            return property.amenity;
        }

        return [];
    };


    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    bgcolor: "#F8FAFC",
                    py: 5,
                }}
            >
                <Container
                    maxWidth="xl"
                    sx={{
                        px: {
                            xs: 2,
                            sm: 3,
                            md: 4,
                            lg: 5,
                        },
                    }}
                >
                    <Skeleton
                        variant="rectangular"
                        sx={{
                            width: "100%",
                            height: {
                                xs: 280,
                                sm: 400,
                                md: 520,
                            },
                            borderRadius: 3,
                        }}
                    />

                    <Box sx={{ mt: 4 }}>
                        <Skeleton
                            width="55%"
                            height={45}
                        />

                        <Skeleton
                            width="35%"
                            height={30}
                            sx={{ mt: 1 }}
                        />

                        <Skeleton
                            width="90%"
                            height={80}
                            sx={{ mt: 2 }}
                        />
                    </Box>
                </Container>
            </Box>
        );
    }

    /*
     * ============================================================
     * PROPERTY NOT FOUND
     * ============================================================
     */

    if (!property) {
        return (
            <Box
                sx={{
                    minHeight: "70vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "#F8FAFC",
                    px: 2,
                }}
            >
                <Box
                    sx={{
                        textAlign: "center",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 26,
                            fontWeight: 800,
                            color: "#172554",
                            mb: 1,
                        }}
                    >
                        Property Not Found
                    </Typography>

                    <Typography
                        sx={{
                            color: "#64748B",
                            mb: 3,
                        }}
                    >
                        The property you are looking
                        for is unavailable.
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() =>
                            navigate(-1)
                        }
                        sx={{
                            bgcolor:
                                "rgb(231,0,69)",
                            textTransform: "none",
                            fontWeight: 700,
                            px: 3,
                            "&:hover": {
                                bgcolor:
                                    "rgb(205,0,61)",
                            },
                        }}
                    >
                        Back to Properties
                    </Button>
                </Box>
            </Box>
        );
    }



  const image =
    property.property_cover_image_url ||
    property.property_image ||
    property.image ||
    "/images/no-image.png";

const [selectedImage, setSelectedImage] = useState(null);

const areas = getAreas();
const amenities = getAmenities();

const propertyImages = Array.isArray(
    property?.property_image_urls
)
    ? property.property_image_urls
          .map((item) =>
              typeof item === "string"
                  ? item
                  : item?.url ||
                    item?.image_url ||
                    item?.image
          )
          .filter(Boolean)
    : [];

const galleryImages = [
    image,
    ...propertyImages.filter(
        (img) => img !== image
    ),
].filter(Boolean);

const mainImage = selectedImage || image;



    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                position: "relative",
                overflow: "hidden",

                background: `
                    radial-gradient(
                        circle at 5% 10%,
                        rgba(59,130,246,.10),
                        transparent 28%
                    ),
                    radial-gradient(
                        circle at 95% 70%,
                        rgba(239,68,68,.08),
                        transparent 30%
                    ),
                    linear-gradient(
                        180deg,
                        #F7FAFF 0%,
                        #F8FBFF 55%,
                        #FFF8FA 100%
                    )
                `,

                py: {
                    xs: 3,
                    sm: 4,
                    md: 5,
                    lg: 6,
                },
            }}
        >

            <Box
                sx={{
                    position: "absolute",
                    top: -180,
                    right: -150,
                    width: 420,
                    height: 420,
                    borderRadius: "50%",
                    background:
                        "rgba(239,68,68,.06)",
                    filter: "blur(110px)",
                    pointerEvents: "none",
                }}
            />

            <Box
                sx={{
                    position: "absolute",
                    bottom: -180,
                    left: -150,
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
                        md: 4,
                        lg: 5,
                        xl: 6,
                    },
                }}
            >

                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() =>
                        navigate(-1)
                    }
                    sx={{
                        mb: 3,
                        color: "#172554",
                        fontWeight: 700,
                        textTransform: "none",
                        px: 0,

                        "&:hover": {
                            bgcolor:
                                "transparent",
                            color:
                                "rgb(231,0,69)",
                        },
                    }}
                >
                    Back to Properties
                </Button>


                <Box
                    sx={{
                        display: "grid",

                        gridTemplateColumns: {
                            xs: "1fr",
                            lg: "1.25fr .75fr",
                        },

                        gap: {
                            xs: 3,
                            md: 4,
                            lg: 5,
                        },

                        alignItems: "stretch",
                    }}
                >

                    <Box>
    {/* =================================================
        MAIN COVER IMAGE
    ================================================= */}

    <Box
        sx={{
            position: "relative",

            // Reduced height
            height: {
                xs: 240,
                sm: 320,
                md: 400,
                lg: 460,
            },

            overflow: "hidden",

            bgcolor: "#E2E8F0",

            borderRadius: {
                xs: 2,
                md: 2.5,
            },
        }}
    >
        <Box
            component="img"
            src={mainImage}
            alt={property.property_name || "Property"}
            onError={(e) => {
                e.currentTarget.src = "/images/no-image.png";
            }}
            sx={{
                width: "100%",
                height: "100%",
                display: "block",

                objectFit: "cover",
                objectPosition: "center",

                transition: "transform .7s ease",

                "&:hover": {
                    transform: "scale(1.025)",
                },
            }}
        />

        {/* IMAGE GRADIENT */}

        <Box
            sx={{
                position: "absolute",
                inset: 0,

                background: `
                    linear-gradient(
                        180deg,
                        rgba(0,0,0,0) 55%,
                        rgba(0,0,0,.45) 100%
                    )
                `,

                pointerEvents: "none",
            }}
        />

        {/* PRICE */}

        <Box
            sx={{
                position: "absolute",

                left: {
                    xs: 12,
                    sm: 16,
                },

                right: 16,

                bottom: {
                    xs: 12,
                    sm: 16,
                },
            }}
        >
            <Typography
                sx={{
                    color: "#fff",

                    fontSize: {
                        xs: 20,
                        sm: 24,
                        md: 28,
                    },

                    fontWeight: 900,

                    textShadow:
                        "0 2px 8px rgba(0,0,0,.3)",
                }}
            >
                {formatPrice(property.s_price)}
            </Typography>
        </Box>
    </Box>

    {/* =================================================
        PROPERTY IMAGE GALLERY
    ================================================= */}

    {galleryImages.length > 1 && (
        <Box
            sx={{
                display: "grid",

                gridTemplateColumns: {
                    xs: "repeat(4, 1fr)",
                    sm: "repeat(5, 1fr)",
                    md: "repeat(6, 1fr)",
                },

                gap: {
                    xs: 0.7,
                    sm: 1,
                    md: 1.2,
                },

                mt: {
                    xs: 1,
                    sm: 1.5,
                },
            }}
        >
            {galleryImages.map((img, index) => {
                const isSelected = mainImage === img;

                return (
                    <Box
                        key={`${img}-${index}`}
                        onClick={() =>
                            setSelectedImage(img)
                        }
                        sx={{
                            position: "relative",

                            width: "100%",

                            // Smaller square thumbnails
                            aspectRatio: "1 / 1",

                            overflow: "hidden",

                            cursor: "pointer",

                            bgcolor: "#E2E8F0",

                            borderRadius: {
                                xs: 1,
                                md: 1.5,
                            },

                            border: isSelected
                                ? "2px solid rgb(231,0,69)"
                                : "2px solid transparent",

                            transition:
                                "all .25s ease",

                            "&:hover img": {
                                transform:
                                    "scale(1.06)",
                            },

                            "&:hover": {
                                borderColor:
                                    "rgb(231,0,69)",
                            },
                        }}
                    >
                        <Box
                            component="img"
                            src={img}
                            alt={`${property.property_name || "Property"} ${
                                index + 1
                            }`}
                            onError={(e) => {
                                e.currentTarget.src =
                                    "/images/no-image.png";
                            }}
                            sx={{
                                width: "100%",
                                height: "100%",

                                objectFit: "cover",

                                display: "block",

                                transition:
                                    "transform .3s ease",
                            }}
                        />

                    </Box>
                );
            })}
        </Box>
    )}
</Box>

                    <Paper
                        elevation={0}
                        sx={{
                            bgcolor:
                                "rgba(255,255,255,.94)",

                            border:
                                "1px solid rgba(23,37,84,.08)",

                            p: {
                                xs: 2.5,
                                sm: 3,
                                md: 4,
                            },

                            borderRadius: 3,

                            boxShadow:
                                "0 15px 45px rgba(23,37,84,.07)",
                        }}
                    >
                        <Typography
                            sx={{
                                color:
                                    "rgb(231,0,69)",
                                fontSize: 11,
                                fontWeight: 900,
                                letterSpacing: 2,
                                textTransform:
                                    "uppercase",
                                mb: 1,
                            }}
                        >
                            Property Details
                        </Typography>

                        <Typography
                            component="h1"
                            sx={{
                                color: "#172554",

                                fontSize: {
                                    xs: 26,
                                    sm: 30,
                                    md: 38,
                                },

                                fontWeight: 900,
                                lineHeight: 1.15,

                                mb: 1.5,
                            }}
                        >
                            {property.property_name ||
                                "Property"}
                        </Typography>

                        {/* LOCATION */}

                        <Box
                            sx={{
                                display: "flex",
                                alignItems:
                                    "flex-start",
                                gap: 1,
                                mb: 3,
                            }}
                        >
                            <LocationOnOutlinedIcon
                                sx={{
                                    color:
                                        "rgb(231,0,69)",
                                    mt: 0.2,
                                }}
                            />

                            <Typography
                                sx={{
                                    color:
                                        "#64748B",
                                    fontSize: 14,
                                    lineHeight: 1.6,
                                }}
                            >
                                {property.location ||
                                    property.address ||
                                    "Location not available"}
                            </Typography>
                        </Box>

                        <Divider sx={{ mb: 3 }} />

                        {/* QUICK DETAILS */}

                        <Box
                            sx={{
                                display: "grid",

                                gridTemplateColumns:
                                    "repeat(2, 1fr)",

                                gap: 1.5,
                                mb: 3,
                            }}
                        >
                            <DetailItem
                                icon={
                                    <HomeWorkOutlinedIcon />
                                }
                                label="Property Type"
                                value={
                                    property.property_type_name ||
                                    property.property_type ||
                                    "Property"
                                }
                            />

                            <DetailItem
                                icon={
                                    <StraightenOutlinedIcon />
                                }
                                label="Area"
                                value={
                                    areas.length
                                        ? areas
                                              .map(
                                                  (
                                                      area
                                                  ) =>
                                                      String(
                                                          area
                                                      )
                                                          .toLowerCase()
                                                          .includes(
                                                              "bhk"
                                                          )
                                                          ? area
                                                          : `${area} Sq.ft`
                                              )
                                              .join(
                                                  " | "
                                              )
                                        : "Available on request"
                                }
                            />

                            <DetailItem
                                icon={
                                    <BedOutlinedIcon />
                                }
                                label="Configuration"
                                value={
                                    property.bhk ||
                                    property.configuration ||
                                    "N/A"
                                }
                            />

                            <DetailItem
                                icon={
                                    <LocationOnOutlinedIcon />
                                }
                                label="City"
                                value={
                                    property.city_name ||
                                    property.city ||
                                    "N/A"
                                }
                            />
                        </Box>

                        {/* RERA */}

                        {property.rera && (
                            <Box
                                sx={{
                                    p: 1.5,
                                    mb: 3,
                                    bgcolor:
                                        "#F8FAFC",
                                    border:
                                        "1px solid #E2E8F0",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 11,
                                        color:
                                            "#94A3B8",
                                        fontWeight: 700,
                                    }}
                                >
                                    RERA NUMBER
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        color:
                                            "#172554",
                                        fontWeight: 800,
                                    }}
                                >
                                    {property.rera}
                                </Typography>
                            </Box>
                        )}

                        {/* ENQUIRY BUTTON */}

                        <Button
                            fullWidth
                            variant="contained"
                            endIcon={
                                <ArrowForwardIcon />
                            }
                            onClick={() =>
                                document
                                    .getElementById(
                                        "property-enquiry"
                                    )
                                    ?.scrollIntoView({
                                        behavior:
                                            "smooth",
                                    })
                            }
                            sx={{
                                minHeight: 54,

                                bgcolor:
                                    "rgb(231,0,69)",

                                color: "#fff",

                                fontWeight: 800,

                                fontSize: 15,

                                textTransform:
                                    "none",

                                borderRadius: 1.5,

                                boxShadow:
                                    "0 10px 25px rgba(231,0,69,.18)",

                                "&:hover": {
                                    bgcolor:
                                        "rgb(205,0,61)",
                                    transform:
                                        "translateY(-2px)",
                                },

                                transition:
                                    "all .25s ease",
                            }}
                        >
                            Enquire About This Property
                        </Button>
                    </Paper>
                </Box>

                {/* =================================================
                    DESCRIPTION + AMENITIES
                ================================================= */}

                <Box
                    sx={{
                        display: "grid",

                        gridTemplateColumns: {
                            xs: "1fr",
                            lg: "1.5fr .5fr",
                        },

                        gap: 4,

                        mt: {
                            xs: 4,
                            md: 6,
                        },
                    }}
                >
                    {/* DESCRIPTION */}

                    <Paper
                        elevation={0}
                        sx={{
                            bgcolor: "rgba(255,255,255,.9)",
                            border: "1px solid rgba(23,37,84,.08)",
                            p: {
                                xs: 2.5,
                                md: 4,
                            },
                            borderRadius: 3,
                        }}
                    >
                        <Typography
                            component="h2"
                            sx={{
                                color: "#172554",
                                fontWeight: 900,
                                fontSize: {
                                    xs: 22,
                                    md: 28,
                                },
                                mb: 2,
                            }}
                        >
                            About This Property
                        </Typography>

                        <Box
                            sx={{
                                color: "#64748B",
                                fontSize: 15,
                                lineHeight: 1.9,

                                "& p": {
                                    margin: "0 0 16px",
                                },

                                "& p:last-child": {
                                    marginBottom: 0,
                                },

                                "& h1": {
                                    color: "#172554",
                                    fontSize: {
                                        xs: 24,
                                        md: 30,
                                    },
                                    fontWeight: 800,
                                    margin: "24px 0 12px",
                                },

                                "& h2": {
                                    color: "#172554",
                                    fontSize: {
                                        xs: 21,
                                        md: 26,
                                    },
                                    fontWeight: 800,
                                    margin: "22px 0 10px",
                                },

                                "& h3": {
                                    color: "#172554",
                                    fontSize: {
                                        xs: 18,
                                        md: 22,
                                    },
                                    fontWeight: 800,
                                    margin: "20px 0 10px",
                                },

                                "& strong": {
                                    color: "#172554",
                                    fontWeight: 800,
                                },

                                "& ul": {
                                    paddingLeft: 3,
                                    margin: "12px 0 18px",
                                },

                                "& ol": {
                                    paddingLeft: 3,
                                    margin: "12px 0 18px",
                                },

                                "& li": {
                                    marginBottom: "8px",
                                },

                                "& a": {
                                    color: "rgb(231,0,69)",
                                    fontWeight: 600,
                                    textDecoration: "none",

                                    "&:hover": {
                                        textDecoration: "underline",
                                    },
                                },

                                "& img": {
                                    maxWidth: "100%",
                                    height: "auto",
                                    display: "block",
                                    margin: "20px auto",
                                },

                                "& table": {
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    margin: "20px 0",
                                },

                                "& th": {
                                    backgroundColor: "#F8FAFC",
                                    color: "#172554",
                                    fontWeight: 800,
                                    textAlign: "left",
                                    padding: "10px 12px",
                                    border: "1px solid #E2E8F0",
                                },

                                "& td": {
                                    padding: "10px 12px",
                                    border: "1px solid #E2E8F0",
                                },

                                "& blockquote": {
                                    margin: "20px 0",
                                    padding: "12px 18px",
                                    borderLeft: "4px solid rgb(231,0,69)",
                                    backgroundColor: "#F8FAFC",
                                    color: "#475569",
                                },
                            }}
                            dangerouslySetInnerHTML={{
                                __html: DOMPurify.sanitize(
                                    property.description ||
                                        property.property_description ||
                                        "<p>Detailed information about this property will be available soon.</p>"
                                ),
                            }}
                        />
                    </Paper>

                    {/* AMENITIES */}

                    <Paper
                        elevation={0}
                        sx={{
                            bgcolor:
                                "rgba(255,255,255,.9)",

                            border:
                                "1px solid rgba(23,37,84,.08)",

                            p: {
                                xs: 2.5,
                                md: 3,
                            },

                            borderRadius: 3,
                        }}
                    >
                        <Typography
                            component="h2"
                            sx={{
                                color: "#172554",
                                fontWeight: 900,
                                fontSize: 23,
                                mb: 2.5,
                            }}
                        >
                            Amenities
                        </Typography>

                        {amenities.length > 0 ? (
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection:
                                        "column",
                                    gap: 1.5,
                                }}
                            >
                                {amenities.map(
                                    (
                                        amenity,
                                        index
                                    ) => (
                                        <Box
                                            key={
                                                amenity?.id ||
                                                index
                                            }
                                            sx={{
                                                display:
                                                    "flex",
                                                alignItems:
                                                    "center",
                                                gap: 1,
                                            }}
                                        >
                                            <CheckCircleOutlineIcon
                                                sx={{
                                                    fontSize: 18,
                                                    color:
                                                        "rgb(231,0,69)",
                                                }}
                                            />

                                            <Typography
                                                sx={{
                                                    color:
                                                        "#475569",
                                                    fontSize: 14,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {typeof amenity ===
                                                "object"
                                                    ? amenity.name
                                                    : amenity}
                                            </Typography>
                                        </Box>
                                    )
                                )}
                            </Box>
                        ) : (
                            <Typography
                                sx={{
                                    color:
                                        "#94A3B8",
                                    fontSize: 14,
                                }}
                            >
                                Amenities information
                                will be available
                                soon.
                            </Typography>
                        )}
                    </Paper>
                </Box>

                {/* =================================================
                    PROPERTY ENQUIRY
                ================================================= */}

                <Paper
                    id="property-enquiry"
                    elevation={0}
                    sx={{
                        mt: {
                            xs: 4,
                            md: 6,
                        },

                        p: {
                            xs: 2.5,
                            sm: 3,
                            md: 5,
                        },

                        bgcolor: "#172554",

                        borderRadius: 3,

                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    {/* DECORATION */}

                    <Box
                        sx={{
                            position: "absolute",
                            width: 260,
                            height: 260,
                            right: -100,
                            top: -120,
                            borderRadius: "50%",
                            background:
                                "rgba(231,0,69,.15)",
                            filter: "blur(70px)",
                        }}
                    />

                    <Box
                        sx={{
                            position:
                                "relative",
                            zIndex: 2,
                        }}
                    >
                        <Typography
                            sx={{
                                color:
                                    "rgb(231,0,69)",
                                fontWeight: 900,
                                fontSize: 11,
                                letterSpacing: 2,
                                textTransform:
                                    "uppercase",
                                mb: 1,
                            }}
                        >
                            Interested?
                        </Typography>

                        <Typography
                            component="h2"
                            sx={{
                                color: "#FFFFFF",
                                fontWeight: 900,
                                fontSize: {
                                    xs: 25,
                                    md: 34,
                                },
                                mb: 1,
                            }}
                        >
                            Get More Information
                        </Typography>

                        <Typography
                            sx={{
                                color:
                                    "rgba(255,255,255,.7)",
                                fontSize: 14,
                                mb: 4,
                                maxWidth: 650,
                            }}
                        >
                            Submit your details and
                            our property consultant
                            will get in touch with you.
                        </Typography>

                        <Box
                            component="form"
                            onSubmit={handleSubmit}
                            sx={{
                                display: "grid",

                                gridTemplateColumns:
                                    {
                                        xs: "1fr",
                                        md: "repeat(2, 1fr)",
                                    },

                                gap: 2,
                            }}
                        >
                            <TextField
                                name="name"
                                value={form.name}
                                onChange={
                                    handleChange
                                }
                                placeholder="Your Name"
                                fullWidth
                                required
                                sx={inputStyle}
                            />

                            <TextField
                                name="phone"
                                value={form.phone}
                                onChange={
                                    handleChange
                                }
                                placeholder="Phone Number"
                                fullWidth
                                required
                                sx={inputStyle}
                            />

                            <TextField
                                name="email"
                                value={form.email}
                                onChange={
                                    handleChange
                                }
                                placeholder="Email Address"
                                type="email"
                                fullWidth
                                sx={inputStyle}
                            />

                            <TextField
                                name="message"
                                value={form.message}
                                onChange={
                                    handleChange
                                }
                                placeholder="Message"
                                fullWidth
                                multiline
                                minRows={1}
                                sx={inputStyle}
                            />

                            <Box
                                sx={{
                                    gridColumn: {
                                        xs: "auto",
                                        md: "1 / -1",
                                    },
                                }}
                            >
                                <Button
                                    type="submit"
                                    variant="contained"
                                    endIcon={
                                        <ArrowForwardIcon />
                                    }
                                    sx={{
                                        minHeight: 52,
                                        px: 4,

                                        bgcolor:
                                            "rgb(231,0,69)",

                                        color:
                                            "#FFFFFF",

                                        fontWeight: 800,

                                        textTransform:
                                            "none",

                                        "&:hover": {
                                            bgcolor:
                                                "rgb(205,0,61)",
                                        },
                                    }}
                                >
                                    Send Enquiry
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};



const DetailItem = ({
    icon,
    label,
    value,
}) => {
    return (
        <Box
            sx={{
                p: 1.5,
                bgcolor: "#F8FAFC",
                border:
                    "1px solid rgba(23,37,84,.06)",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 0.6,
                }}
            >
                <Box
                    sx={{
                        color:
                            "rgb(231,0,69)",
                        display: "flex",
                        alignItems:
                            "center",
                    }}
                >
                    {icon}
                </Box>

                <Typography
                    sx={{
                        fontSize: 10,
                        color: "#94A3B8",
                        fontWeight: 800,
                        textTransform:
                            "uppercase",
                    }}
                >
                    {label}
                </Typography>
            </Box>

            <Typography
                sx={{
                    color: "#172554",
                    fontSize: 13,
                    fontWeight: 800,
                }}
            >
                {value}
            </Typography>
        </Box>
    );
};

/*
 * ================================================================
 * INPUT STYLE
 * ================================================================
 */

const inputStyle = {
    "& .MuiOutlinedInput-root": {
        bgcolor:
            "rgba(255,255,255,.08)",

        color: "#FFFFFF",

        borderRadius: 1.5,

        "& fieldset": {
            borderColor:
                "rgba(255,255,255,.18)",
        },

        "&:hover fieldset": {
            borderColor:
                "rgba(255,255,255,.35)",
        },

        "&.Mui-focused fieldset": {
            borderColor:
                "rgb(231,0,69)",
        },

        "& input::placeholder": {
            color:
                "rgba(255,255,255,.55)",
            opacity: 1,
        },

        "& textarea::placeholder": {
            color:
                "rgba(255,255,255,.55)",
            opacity: 1,
        },
    },
};

export default PropertyDetails;