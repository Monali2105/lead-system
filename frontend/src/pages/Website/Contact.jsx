import {React , useState} from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    Button,
    Dialog
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

const Contact = () => {

    const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [selectedLocationImage, setSelectedLocationImage] = useState(null);

    const handleContactChange = (e) => {
        const { name, value } = e.target;

        setContactForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleContactSubmit = (e) => {
        e.preventDefault();
        

        console.log("Contact Form:", contactForm);

        // API call here
    };
    return (
        <>
        <Box
            sx={{
                mt: 0,
                pt: { xs: 3, md: 5 },
                pb: { xs: 6, md: 8 },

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
            {/* =========================================================
                BACKGROUND GLOW - TOP RIGHT
            ========================================================= */}

            <Box
                sx={{
                    position: "absolute",

                    top: -120,
                    right: -120,

                    width: {
                        xs: 260,
                        md: 320,
                    },

                    height: {
                        xs: 260,
                        md: 320,
                    },

                    borderRadius: "50%",

                    background:
                        "rgba(239,68,68,.08)",

                    filter: "blur(100px)",

                    pointerEvents: "none",
                }}
            />

            {/* =========================================================
                BACKGROUND GLOW - BOTTOM LEFT
            ========================================================= */}

            <Box
                sx={{
                    position: "absolute",

                    bottom: -150,
                    left: -120,

                    width: {
                        xs: 280,
                        md: 360,
                    },

                    height: {
                        xs: 280,
                        md: 360,
                    },

                    borderRadius: "50%",

                    background:
                        "rgba(37,99,235,.08)",

                    filter: "blur(110px)",

                    pointerEvents: "none",
                }}
            />

            {/* =========================================================
                MAIN CONTAINER
            ========================================================= */}

            <Container
                maxWidth="xl"
                sx={{
                    position: "relative",
                    zIndex: 1,
                }}
            >
                {/* =====================================================
                    SECTION INTRO
                ===================================================== */}

                <Box
                    sx={{
                        textAlign: "center",

                        maxWidth: 800,

                        mx: "auto",

                        mb: {
                            xs: 4,
                            md: 6,
                        },
                    }}
                >
                    <Typography
                        sx={{
                            color: "rgb(231,0,69)",

                            fontSize: {
                                xs: 10,
                                md: 12,
                            },

                            fontWeight: 800,

                            letterSpacing: 2.5,

                            textTransform: "uppercase",

                            mb: 1,
                        }}
                    >
                        Get In Touch
                    </Typography>

                    <Typography
                        sx={{
                            color: "#172554",

                            fontWeight: 800,

                            fontSize: {
                                xs: 20,
                                sm: 25,
                                md: 35,
                            },

                            lineHeight: 1.1,
                        }}
                    >
                        Contact JFS Realty
                    </Typography>

                    <Box
                        sx={{
                            width: 60,
                            height: 3,

                            bgcolor: "rgb(231,0,69)",

                            mx: "auto",

                            mt: 2,

                            borderRadius: 2,
                        }}
                    />

                    <Typography
                        sx={{
                            mt: 2.5,

                            color: "#64748B",

                            fontSize: {
                                xs: 13.5,
                                md: 16,
                            },

                            lineHeight: 1.8,

                            maxWidth: 700,

                            mx: "auto",
                        }}
                    >
                        Have a question about a property, want to schedule a
                        visit, or need assistance? Our team is here to help.
                    </Typography>
                </Box>

                {/* CONTACT FORM + OFFICE DETAILS  */}

                <Box
                    sx={{
                        display: "grid",

                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "1.15fr 0.85fr",
                        },

                        gap: {
                            xs: 3,
                            md: 5,
                            lg: 7,
                        },

                        alignItems: "stretch",

                        maxWidth: 1150,

                        mx: "auto",
                    }}
                >

                    <Paper
                        component="form"
                        onSubmit={handleContactSubmit}
                        elevation={0}
                        sx={{
                            p: {
                                xs: 2.5,
                                sm: 3.5,
                                md: 4.5,
                            },

                            width: "100%",

                            boxSizing: "border-box",

                            bgcolor:
                                "rgba(255,255,255,.96)",

                            border:
                                "1px solid rgba(15,23,42,.07)",

                            borderRadius: {
                                xs: 3,
                                md: 4,
                            },

                            boxShadow:
                                "0 20px 55px rgba(15,23,42,.08)",
                        }}
                    >

                        <Box
                            sx={{
                                mb: 3,
                            }}
                        >
                            <Typography
                                sx={{
                                    color: "#172554",

                                    fontWeight: 800,

                                    fontSize: {
                                        xs: 21,
                                        md: 25,
                                    },

                                    mb: 0.6,
                                }}
                            >
                                Send Us a Message
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#64748B",

                                    fontSize: {
                                        xs: 12,
                                        md: 13,
                                    },

                                    lineHeight: 1.7,
                                }}
                            >
                                Fill in your details and our team will get
                                back to you shortly.
                            </Typography>
                        </Box>


                        <Box
                            sx={{
                                display: "grid",

                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "1fr 1fr",
                                },

                                gap: 2,

                                mb: 2,
                            }}
                        >

                            <Box>
                                <Typography
                                    component="label"
                                    sx={{
                                        display: "block",

                                        color: "#172554",

                                        fontSize: 12,

                                        fontWeight: 700,

                                        mb: 0.8,
                                    }}
                                >
                                    Full Name
                                </Typography>

                                <Box
                                    component="input"
                                    type="text"
                                    name="name"
                                    value={contactForm.name}
                                    onChange={handleContactChange}
                                    placeholder="Enter your full name"
                                    required
                                    sx={{
                                        width: "100%",

                                        height: 46,

                                        boxSizing: "border-box",

                                        px: 1.5,

                                        border:
                                            "1px solid #E2E8F0",

                                        borderRadius: 1.8,

                                        outline: "none",

                                        color: "#172554",

                                        fontSize: 13,

                                        bgcolor: "#F8FAFC",

                                        fontFamily: "inherit",

                                        "&:focus": {
                                            borderColor:
                                                "rgba(231,0,69,.45)",

                                            boxShadow:
                                                "0 0 0 3px rgba(231,0,69,.07)",
                                        },

                                        "&::placeholder": {
                                            color: "#94A3B8",
                                        },
                                    }}
                                />
                            </Box>


                            <Box>
                                <Typography
                                    component="label"
                                    sx={{
                                        display: "block",

                                        color: "#172554",

                                        fontSize: 12,

                                        fontWeight: 700,

                                        mb: 0.8,
                                    }}
                                >
                                    Email Address
                                </Typography>

                                <Box
                                    component="input"
                                    type="email"
                                    name="email"
                                    value={contactForm.email}
                                    onChange={handleContactChange}
                                    placeholder="Enter your email"
                                    required
                                    sx={{
                                        width: "100%",

                                        height: 46,

                                        boxSizing: "border-box",

                                        px: 1.5,

                                        border:
                                            "1px solid #E2E8F0",

                                        borderRadius: 1.8,

                                        outline: "none",

                                        color: "#172554",

                                        fontSize: 13,

                                        bgcolor: "#F8FAFC",

                                        fontFamily: "inherit",

                                        "&:focus": {
                                            borderColor:
                                                "rgba(231,0,69,.45)",

                                            boxShadow:
                                                "0 0 0 3px rgba(231,0,69,.07)",
                                        },

                                        "&::placeholder": {
                                            color: "#94A3B8",
                                        },
                                    }}
                                />
                            </Box>
                        </Box>


                        <Box
                            sx={{
                                display: "grid",

                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "1fr 1fr",
                                },

                                gap: 2,

                                mb: 2,
                            }}
                        >

                            <Box>
                                <Typography
                                    component="label"
                                    sx={{
                                        display: "block",

                                        color: "#172554",

                                        fontSize: 12,

                                        fontWeight: 700,

                                        mb: 0.8,
                                    }}
                                >
                                    Phone Number
                                </Typography>

                                <Box
                                    component="input"
                                    type="tel"
                                    name="phone"
                                    value={contactForm.phone}
                                    onChange={handleContactChange}
                                    placeholder="Enter phone number"
                                    required
                                    sx={{
                                        width: "100%",

                                        height: 46,

                                        boxSizing: "border-box",

                                        px: 1.5,

                                        border:
                                            "1px solid #E2E8F0",

                                        borderRadius: 1.8,

                                        outline: "none",

                                        color: "#172554",

                                        fontSize: 13,

                                        bgcolor: "#F8FAFC",

                                        fontFamily: "inherit",

                                        "&:focus": {
                                            borderColor:
                                                "rgba(231,0,69,.45)",

                                            boxShadow:
                                                "0 0 0 3px rgba(231,0,69,.07)",
                                        },

                                        "&::placeholder": {
                                            color: "#94A3B8",
                                        },
                                    }}
                                />
                            </Box>

                            <Box>
                                <Typography
                                    component="label"
                                    sx={{
                                        display: "block",

                                        color: "#172554",

                                        fontSize: 12,

                                        fontWeight: 700,

                                        mb: 0.8,
                                    }}
                                >
                                    Subject / Property of Interest
                                </Typography>

                                <Box
                                    component="input"
                                    type="text"
                                    name="subject"
                                    value={contactForm.subject}
                                    onChange={handleContactChange}
                                    placeholder="Property name or subject"
                                    required
                                    sx={{
                                        width: "100%",

                                        height: 46,

                                        boxSizing: "border-box",

                                        px: 1.5,

                                        border:
                                            "1px solid #E2E8F0",

                                        borderRadius: 1.8,

                                        outline: "none",

                                        color: "#172554",

                                        fontSize: 13,

                                        bgcolor: "#F8FAFC",

                                        fontFamily: "inherit",

                                        "&:focus": {
                                            borderColor:
                                                "rgba(231,0,69,.45)",

                                            boxShadow:
                                                "0 0 0 3px rgba(231,0,69,.07)",
                                        },

                                        "&::placeholder": {
                                            color: "#94A3B8",
                                        },
                                    }}
                                />
                            </Box>
                        </Box>


                        <Box
                            sx={{
                                mb: 2.5,
                            }}
                        >
                            <Typography
                                component="label"
                                sx={{
                                    display: "block",

                                    color: "#172554",

                                    fontSize: 12,

                                    fontWeight: 700,

                                    mb: 0.8,
                                }}
                            >
                                Message
                            </Typography>

                            <Box
                                component="textarea"
                                name="message"
                                value={contactForm.message}
                                onChange={handleContactChange}
                                placeholder="Write your message..."
                                rows={6}
                                required
                                sx={{
                                    width: "100%",

                                    boxSizing: "border-box",

                                    resize: "vertical",

                                    minHeight: 140,

                                    p: 1.5,

                                    border:
                                        "1px solid #E2E8F0",

                                    borderRadius: 1.8,

                                    outline: "none",

                                    color: "#172554",

                                    fontSize: 13,

                                    lineHeight: 1.6,

                                    bgcolor: "#F8FAFC",

                                    fontFamily: "inherit",

                                    "&:focus": {
                                        borderColor:
                                            "rgba(231,0,69,.45)",

                                        boxShadow:
                                            "0 0 0 3px rgba(231,0,69,.07)",
                                    },

                                    "&::placeholder": {
                                        color: "#94A3B8",
                                    },
                                }}
                            />
                        </Box>


                        <Button
                            type="submit"
                            variant="contained"
                            endIcon={<ArrowForwardIcon />}
                            fullWidth
                            sx={{
                                py: 1.4,

                                borderRadius: 2,

                                bgcolor:
                                    "rgb(231,0,69)",

                                color: "#FFFFFF",

                                fontWeight: 800,

                                fontSize: 14,

                                textTransform: "none",

                                boxShadow:
                                    "0 10px 25px rgba(231,0,69,.18)",

                                "&:hover": {
                                    bgcolor:
                                        "rgb(205,0,61)",

                                    transform:
                                        "translateY(-2px)",

                                    boxShadow:
                                        "0 14px 30px rgba(231,0,69,.25)",
                                },

                                transition:
                                    "all .25s ease",
                            }}
                        >
                            Submit Message
                        </Button>
                    </Paper>


                    <Box
                        sx={{
                            display: "flex",

                            flexDirection: "column",

                            gap: 2,
                        }}
                    >

                        <Paper
                            elevation={0}
                            sx={{
                                p: {
                                    xs: 2.5,
                                    sm: 3,
                                    md: 3.5,
                                },

                                bgcolor:
                                    "rgba(255,255,255,.96)",

                                border:
                                    "1px solid rgba(15,23,42,.07)",

                                borderRadius: {
                                    xs: 3,
                                    md: 4,
                                },

                                boxShadow:
                                    "0 20px 55px rgba(15,23,42,.08)",
                            }}
                        >
                            <Typography
                                sx={{
                                    color: "rgb(231,0,69)",

                                    fontSize: 10,

                                    fontWeight: 800,

                                    letterSpacing: 2,

                                    textTransform: "uppercase",

                                    mb: 0.8,
                                }}
                            >
                                Our Offices
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#172554",

                                    fontSize: {
                                        xs: 22,
                                        md: 26,
                                    },

                                    fontWeight: 800,

                                    mb: 1,
                                }}
                            >
                                Visit or Contact Us
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#64748B",

                                    fontSize: 13,

                                    lineHeight: 1.7,
                                }}
                            >
                                Connect with our team for property
                                enquiries, site visits, partnerships,
                                and general assistance.
                            </Typography>
                        </Paper>


                        <Paper
                            elevation={0}
                            sx={{
                                p: {
                                    xs: 2.5,
                                    sm: 3,
                                },

                                bgcolor:
                                    "rgba(255,255,255,.96)",

                                border:
                                    "1px solid rgba(15,23,42,.07)",

                                borderRadius: {
                                    xs: 3,
                                    md: 4,
                                },

                                boxShadow:
                                    "0 15px 40px rgba(15,23,42,.06)",
                            }}
                        >
                            <Typography
                                sx={{
                                    color: "#172554",

                                    fontSize: 18,

                                    fontWeight: 800,

                                    mb: 2,
                                }}
                            >
                                JFS Realty — Head Office
                            </Typography>


                            <Box
                                sx={{
                                    display: "flex",

                                    alignItems: "flex-start",

                                    gap: 1.5,

                                    mb: 2,
                                }}
                            >
                                <LocationOnOutlinedIcon
                                    sx={{
                                        color:
                                            "rgb(231,0,69)",

                                        fontSize: 21,

                                        mt: 0.2,
                                    }}
                                />

                                <Box>
                                    <Typography
                                        sx={{
                                            color: "#172554",

                                            fontSize: 12,

                                            fontWeight: 700,

                                            mb: 0.3,
                                        }}
                                    >
                                        Office Address
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#64748B",

                                            fontSize: 13,

                                            lineHeight: 1.7,
                                        }}
                                    >
                                        Office No.710, 7th Floor, DNK SQUARE, 111-112, 
                                        Airport Road, Sakore Nagar, Viman Nagar, 
                                        Pune, Maharashtra 411014
                                        
                                    </Typography>
                                </Box>
                            </Box>


                            <Box
                                sx={{
                                    display: "flex",

                                    alignItems: "flex-start",

                                    gap: 1.5,

                                    mb: 2,
                                }}
                            >
                                <PhoneOutlinedIcon
                                    sx={{
                                        color:
                                            "rgb(231,0,69)",

                                        fontSize: 20,

                                        mt: 0.2,
                                    }}
                                />

                                <Box>
                                    <Typography
                                        sx={{
                                            color: "#172554",

                                            fontSize: 12,

                                            fontWeight: 700,

                                            mb: 0.3,
                                        }}
                                    >
                                        Phone
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#64748B",

                                            fontSize: 13,
                                        }}
                                    >
                                        +91 7758017751
                                    </Typography>
                                </Box>
                            </Box>


                            <Box
                                sx={{
                                    display: "flex",

                                    alignItems: "flex-start",

                                    gap: 1.5,
                                }}
                            >
                                <EmailOutlinedIcon
                                    sx={{
                                        color:
                                            "rgb(231,0,69)",

                                        fontSize: 20,

                                        mt: 0.2,
                                    }}
                                />

                                <Box>
                                    <Typography
                                        sx={{
                                            color: "#172554",

                                            fontSize: 12,

                                            fontWeight: 700,

                                            mb: 0.3,
                                        }}
                                    >
                                        Email
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#64748B",

                                            fontSize: 13,
                                            wordBreak: "break-word",
                                        }}
                                    >
                                        info@jfsrealty.co.in
                                    </Typography>
                                </Box>
                            </Box>

                            {/* DNK SQUARE LOCATION GALLERY */}

                            <Box
                                sx={{
                                    mt: 1,
                                    pt: 1,
                                    borderTop: "1px solid rgba(15,23,42,.07)",
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: "rgb(231,0,69)",
                                        fontSize: 10,
                                        fontWeight: 800,
                                        letterSpacing: 1.8,
                                        textTransform: "uppercase",
                                        mb: 1,
                                    }}
                                >
                                    Our Location
                                </Typography>


                                <Box
                            sx={{
                                display: "flex",
                                gap: 1,
                                alignItems: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            {[
                                {
                                    src: "/assets/DNK2.webp",
                                    alt: "DNK Square exterior",
                                },
                                {
                                    src: "/assets/DNK4.webp",
                                    alt: "DNK Square entrance",
                                },
                                {
                                    src: "/assets/DNK5.webp",
                                    alt: "DNK Square building",
                                },
                                {
                                    src: "/assets/DNK1.webp",
                                    alt: "DNK Square building",
                                },
                                {
                                    src: "/assets/DNK6.webp",
                                    alt: "DNK Square building",
                                },
                            ].map((image, index) => (
                                <Box
                                    key={index}
                                    onClick={() => setSelectedLocationImage(image)}
                                    sx={{
                                        position: "relative",

                                        width: {
                                            xs: 65,
                                            sm: 70,
                                            md: 75,
                                        },

                                        height: {
                                            xs: 65,
                                            sm: 70,
                                            md: 90,
                                        },

                                        borderRadius: 1.8,
                                        overflow: "visible",
                                        cursor: "pointer",
                                        flexShrink: 0,

                                        transition:
                                            "transform .35s cubic-bezier(.2,.8,.2,1)",

                                        "&:hover": {
                                            transform: {
                                                xs: "scale(1.08)",
                                                sm: "scale(1.25)",
                                                md: "scale(1.35)",
                                            },

                                            zIndex: 20,
                                        },
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={image.src}
                                        alt={image.alt}
                                        sx={{
                                            width: "100%",
                                            height: "100%",

                                            objectFit: "cover",
                                            display: "block",

                                            borderRadius: 1.8,

                                            border: "2px solid #FFFFFF",

                                            boxShadow:
                                                "0 5px 15px rgba(15,23,42,.12)",

                                            transition:
                                                "transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease",

                                            transformOrigin: "center center",

                                            "&:hover": {
                                                transform: "scale(1.08)",

                                                boxShadow:
                                                    "0 15px 35px rgba(15,23,42,.30)",
                                            },
                                        }}
                                    />
                                </Box>
                            ))}
                                </Box>


                                
                            </Box>

                        </Paper>

                        
                    </Box>
                </Box>

                {/* Location Map */}
                <Box
                        sx={{
                            width: "100%",
                            maxWidth: 1150,
                            mx: "auto",
                            mt: {
                                xs: 3,
                                md: 5,
                                lg: 6,
                            },
                        }}
                    >
                        <Paper
                            elevation={0}
                            sx={{
                                overflow: "hidden",

                                bgcolor: "rgba(255,255,255,.96)",

                                border:
                                    "1px solid rgba(15,23,42,.07)",

                                borderRadius: {
                                    xs: 3,
                                    md: 4,
                                },

                                boxShadow:
                                    "0 20px 55px rgba(15,23,42,.08)",
                            }}
                        >
                            <Box
                                sx={{
                                    px: {
                                        xs: 2.5,
                                        sm: 3,
                                        md: 3.5,
                                    },

                                    py: {
                                        xs: 2,
                                        md: 2.5,
                                    },

                                    display: "flex",
                                    alignItems: {
                                        xs: "flex-start",
                                        sm: "center",
                                    },
                                    justifyContent: "space-between",
                                    gap: 2,

                                    flexDirection: {
                                        xs: "column",
                                        sm: "row",
                                    },

                                    borderBottom:
                                        "1px solid rgba(15,23,42,.07)",
                                }}
                            >
                                <Box>
                                    <Typography
                                        sx={{
                                            color: "rgb(231,0,69)",

                                            fontSize: 10,

                                            fontWeight: 800,

                                            letterSpacing: 2,

                                            textTransform: "uppercase",

                                            mb: 0.6,
                                        }}
                                    >
                                        Find Us
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#172554",

                                            fontSize: {
                                                xs: 20,
                                                md: 23,
                                            },

                                            fontWeight: 800,

                                            mb: 0.5,
                                        }}
                                    >
                                        Our Location
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#64748B",

                                            fontSize: {
                                                xs: 12,
                                                md: 13,
                                            },

                                            lineHeight: 1.6,

                                            maxWidth: 700,
                                        }}
                                    >
                                        Visit our head office at DNK SQUARE, Viman Nagar,
                                        Pune.
                                    </Typography>
                                </Box>

                                <Button
                                    component="a"
                                    href="https://www.google.com/maps/search/?api=1&query=Office+No.710%2C+7th+Floor%2C+DNK+SQUARE%2C+111-112%2C+Airport+Road%2C+Sakore+Nagar%2C+Viman+Nagar%2C+Pune%2C+Maharashtra+411014"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="outlined"
                                    startIcon={<LocationOnOutlinedIcon />}
                                    sx={{
                                        flexShrink: 0,

                                        borderColor:
                                            "rgba(231,0,69,.25)",

                                        color:
                                            "rgb(231,0,69)",

                                        borderRadius: 2,

                                        px: 2,

                                        py: 1,

                                        fontSize: 12,

                                        fontWeight: 800,

                                        textTransform: "none",

                                        whiteSpace: "nowrap",

                                        "&:hover": {
                                            borderColor:
                                                "rgb(231,0,69)",

                                            bgcolor:
                                                "rgba(231,0,69,.04)",
                                        },
                                    }}
                                >
                                    Open in Google Maps
                                </Button>
                            </Box>

                            <Box
                                sx={{
                                    position: "relative",

                                    width: "100%",

                                    height: {
                                        xs: 280,
                                        sm: 350,
                                        md: 420,
                                    },

                                    bgcolor: "#F1F5F9",
                                }}
                            >
                                <Box
                                    component="iframe"
                                    title="JFS Realty Head Office Location"
                                    src="https://www.google.com/maps?q=Office+No.710%2C+7th+Floor%2C+DNK+SQUARE%2C+111-112%2C+Airport+Road%2C+Sakore+Nagar%2C+Viman+Nagar%2C+Pune%2C+Maharashtra+411014&output=embed"
                                    sx={{
                                        position: "absolute",

                                        inset: 0,

                                        width: "100%",

                                        height: "100%",

                                        border: 0,

                                        display: "block",
                                    }}
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </Box>

                            {/* Address Below Map */}
                            <Box
                                sx={{
                                    px: {
                                        xs: 2.5,
                                        sm: 3,
                                        md: 3.5,
                                    },

                                    py: {
                                        xs: 2,
                                        md: 2.5,
                                    },

                                    display: "flex",

                                    alignItems: "flex-start",

                                    gap: 1.5,
                                }}
                            >
                                <LocationOnOutlinedIcon
                                    sx={{
                                        color: "rgb(231,0,69)",

                                        fontSize: 21,

                                        mt: 0.2,

                                        flexShrink: 0,
                                    }}
                                />

                                <Box>
                                    <Typography
                                        sx={{
                                            color: "#172554",

                                            fontSize: 12,

                                            fontWeight: 800,

                                            mb: 0.4,
                                        }}
                                    >
                                        JFS Realty — Head Office
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#64748B",

                                            fontSize: {
                                                xs: 12,
                                                md: 13,
                                            },

                                            lineHeight: 1.7,
                                        }}
                                    >
                                        Office No. 710, 7th Floor, DNK SQUARE, 111-112,
                                        Airport Road, Sakore Nagar, Viman Nagar, Pune,
                                        Maharashtra 411014
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                </Box>

            </Container>


        </Box>
        <Dialog
            open={Boolean(selectedLocationImage)}
            onClose={() => setSelectedLocationImage(null)}
            maxWidth={false}
            fullWidth={false}
            PaperProps={{
                sx: {
                    margin: {
                        xs: 1,
                        sm: 2,
                    },

                    /* SMALL FIXED POPUP */
                    width: "auto",
                    height: "auto",

                    maxWidth: {
                        xs: "calc(100vw - 32px)",
                        sm: 500,
                        md: 650,
                        lg: 750,
                    },

                    maxHeight: {
                        xs: "calc(100vh - 32px)",
                        sm: "calc(100vh - 60px)",
                        md: "calc(100vh - 80px)",
                    },

                    bgcolor: "#000",
                    borderRadius: {
                        xs: 1.5,
                        sm: 2,
                    },

                    overflow: "hidden",

                    boxShadow:
                        "0 25px 70px rgba(0,0,0,.45)",

                    /* IMPORTANT */
                    display: "inline-flex",
                },
            }}
        >
            <Box
                sx={{
                    position: "relative",

                    display: "inline-flex",

                    width: "fit-content",
                    height: "fit-content",

                    bgcolor: "#000",

                    overflow: "hidden",
                }}
            >
                {/* IMAGE */}
                {selectedLocationImage && (
                    <Box
                        component="img"
                        src={selectedLocationImage.src}
                        alt={selectedLocationImage.alt}
                        sx={{
                            display: "block",

                            width: "auto",
                            height: "auto",

                            maxWidth: {
                                xs: "calc(100vw - 32px)",
                                sm: 500,
                                md: 650,
                                lg: 750,
                            },

                            maxHeight: {
                                xs: "calc(100vh - 32px)",
                                sm: "calc(100vh - 60px)",
                                md: "calc(100vh - 80px)",
                            },

                            objectFit: "contain",

                            animation:
                                "locationImageZoom .3s ease-out",

                            "@keyframes locationImageZoom": {
                                "0%": {
                                    opacity: 0,
                                    transform: "scale(.94)",
                                },

                                "100%": {
                                    opacity: 1,
                                    transform: "scale(1)",
                                },
                            },
                        }}
                    />
                )}

                {/* CLOSE BUTTON */}
                <IconButton
                    onClick={() =>
                        setSelectedLocationImage(null)
                    }
                    aria-label="Close image"
                    sx={{
                        position: "absolute",

                        top: {
                            xs: 6,
                            sm: 10,
                        },

                        right: {
                            xs: 6,
                            sm: 10,
                        },

                        zIndex: 20,

                        width: {
                            xs: 32,
                            sm: 38,
                        },

                        height: {
                            xs: 32,
                            sm: 38,
                        },

                        bgcolor: "rgba(255,255,255,.95)",

                        color: "#172554",

                        boxShadow:
                            "0 5px 18px rgba(15,23,42,.25)",

                        "&:hover": {
                            bgcolor: "#FFFFFF",
                            color: "rgb(231,0,69)",
                        },
                    }}
                >
                    <CloseIcon
                        sx={{
                            fontSize: {
                                xs: 19,
                                sm: 22,
                            },
                        }}
                    />
                </IconButton>
            </Box>
        </Dialog>
        </>
    )
}

export default Contact