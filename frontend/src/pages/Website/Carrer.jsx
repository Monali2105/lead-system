import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Collapse,
  IconButton,
  Checkbox,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const Carrer = () => {

    const [selectedJob, setSelectedJob] = useState(null);
    const [application, setApplication] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    resume: null,
    coverMessage: "",
    });
    const [contactAuthorization, setContactAuthorization] = useState(false);

    const handleApplicationChange = (event) => {
    const { name, value, files } = event.target;

    setApplication((prev) => ({
        ...prev,
        [name]: files ? files[0] : value,
    }));
    };

    const handleApplicationSubmit = (event) => {
    event.preventDefault();

    console.log("Application submitted:", application);

    // Connect your API here
    };


    // const scrollToApplicationForm = () => {
    //     const formSection = document.getElementById("application-form");

    //     if (formSection) {
    //         formSection.scrollIntoView({
    //             behavior: "smooth",
    //             block: "start",
    //         });
    //     }
    // };


    const scrollToApplicationForm = () => {
    const formSection = document.getElementById("application-form");

    if (formSection) {
        const headerOffset = window.innerWidth < 600 ? 80 : 100;

        const elementPosition =
            formSection.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
            top: elementPosition - headerOffset,
            behavior: "smooth",
        });
    }
};


  return (
    <>
    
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
            position: "relative",
            zIndex: 1,
            }}
        >

            <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                xs: "1fr",
                md: "0.9fr 1.1fr",
                },
                alignItems: "center",
                gap: {
                xs: 5,
                md: 7,
                lg: 10,
                },

                mb: {
                xs: 7,
                md: 10,
                },
            }}
            >

            <Box
                sx={{
                maxWidth: {
                    xs: "100%",
                    md: 560,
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
                    mb: 1.2,
                }}
                >
                Careers At JFS Realty
                </Typography>

                <Typography
                sx={{
                    color: "#172554",
                    fontWeight: 800,
                    fontSize: {
                    xs: 20,
                    sm: 25,
                    md: 35,
                    lg: 35,
                    },
                    lineHeight: 1.08,
                    letterSpacing: "-1.5px",
                }}
                >
                Join Our{" "}
                <Box
                    component="span"
                    sx={{
                    color: "rgb(231,0,69)",
                    }}
                >
                    Team
                </Box>
                </Typography>

                <Box
                sx={{
                    width: 55,
                    height: 3,
                    bgcolor: "rgb(231,0,69)",
                    mt: 2,
                    mb: 2.5,
                }}
                />

                <Typography
                sx={{
                    color: "#64748B",
                    fontSize: {
                    xs: 14,
                    sm: 15,
                    md: 16,
                    },
                    lineHeight: 1.8,
                    mb: 2.5,
                }}
                >
                At JFS Realty, we believe great people build great
                businesses. We foster a culture of collaboration,
                innovation and continuous growth, empowering every
                team member to make a meaningful impact in the real
                estate industry.
                </Typography>


                <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    mb: 3.5,
                }}
                >
                {[
                    {
                    number: "01",
                    title: "Grow With Us",
                    desc:
                        "Build your skills and grow alongside an ambitious real estate team.",
                    },
                    {
                    number: "02",
                    title: "Get Recognised",
                    desc:
                        "Your performance, ideas and contribution are valued and rewarded.",
                    },
                    {
                    number: "03",
                    title: "Make an Impact",
                    desc:
                        "Work on meaningful projects that shape real estate opportunities.",
                    },
                ].map((item) => (
                    <Box
                    key={item.number}
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                    }}
                    >
                    <Box
                        sx={{
                        flexShrink: 0,
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        bgcolor: "rgba(231,0,69,.08)",
                        border:
                            "1px solid rgba(231,0,69,.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "rgb(231,0,69)",
                        fontSize: 11,
                        fontWeight: 800,
                        }}
                    >
                        {item.number}
                    </Box>

                    <Box>
                        <Typography
                        sx={{
                            color: "#172554",
                            fontWeight: 800,
                            fontSize: {
                            xs: 14,
                            md: 15,
                            },
                            mb: 0.2,
                        }}
                        >
                        {item.title}
                        </Typography>

                        <Typography
                        sx={{
                            color: "#64748B",
                            fontSize: {
                            xs: 12,
                            md: 13,
                            },
                            lineHeight: 1.55,
                        }}
                        >
                        {item.desc}
                        </Typography>
                    </Box>
                    </Box>
                ))}
                </Box>

                <Box
                sx={{
                    display: "flex",
                    gap: 1.5,
                    flexWrap: "wrap",
                }}
                >
                <Button
                    variant="contained"
                    onClick={scrollToApplicationForm}
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                    px: {
                        xs: 3,
                        md: 3.5,
                    },
                    py: 1.3,
                    borderRadius: 2,
                    bgcolor: "rgb(231,0,69)",
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: 13,
                    textTransform: "none",
                    boxShadow:
                        "0 10px 25px rgba(231,0,69,.20)",

                    "&:hover": {
                        bgcolor: "rgb(205,0,61)",
                        transform: "translateY(-2px)",
                    },
                    }}
                >
                    Apply Now
                </Button>

                <Button
                    variant="outlined"
                    onClick={scrollToApplicationForm}
                    sx={{
                    px: {
                        xs: 3,
                        md: 3.5,
                    },
                    py: 1.3,
                    borderRadius: 2,
                    borderColor: "#CBD5E1",
                    color: "#172554",
                    fontWeight: 800,
                    fontSize: 13,
                    textTransform: "none",

                    "&:hover": {
                        borderColor: "#172554",
                        bgcolor: "rgba(15,23,42,.03)",
                    },
                    }}
                >
                    Explore Openings
                </Button>
                </Box>
            </Box>


            <Box
                sx={{
                position: "relative",
                width: "100%",
                maxWidth: 650,
                mx: "auto",
                }}
            >
                {/* Top decorative shape */}

                <Box
                sx={{
                    position: "absolute",
                    top: {
                    xs: -12,
                    md: -20,
                    },
                    right: {
                    xs: -12,
                    md: -20,
                    },
                    width: {
                    xs: 75,
                    md: 120,
                    },
                    height: {
                    xs: 75,
                    md: 120,
                    },
                    border:
                    "1px solid rgba(231,0,69,.22)",
                    borderRadius: 3,
                    zIndex: 0,
                }}
                />

                {/* Bottom decorative shape */}

                <Box
                sx={{
                    position: "absolute",
                    bottom: {
                    xs: -12,
                    md: -20,
                    },
                    left: {
                    xs: -12,
                    md: -20,
                    },
                    width: {
                    xs: 90,
                    md: 135,
                    },
                    height: {
                    xs: 90,
                    md: 135,
                    },
                    border:
                    "1px solid rgba(15,23,42,.12)",
                    borderRadius: 3,
                    zIndex: 0,
                }}
                />

                {/* IMAGE */}

                <Box
                sx={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    height: {
                    xs: 320,
                    sm: 390,
                    md: 460,
                    lg: 500,
                    },
                    overflow: "hidden",
                    borderRadius: {
                    xs: 3,
                    md: 4,
                    },
                    bgcolor: "#E2E8F0",
                    boxShadow:
                    "0 25px 65px rgba(15,23,42,.16)",
                }}
                >
                <Box
                    component="img"
                    src="/assets/career.webp"
                    alt="Join JFS Realty Team"
                    sx={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",
                    objectPosition: "center",
                    transition:
                        "transform .7s cubic-bezier(.22,.61,.36,1)",

                    "&:hover": {
                        transform: "scale(1.04)",
                    },
                    }}
                />

                {/* Image overlay */}

                <Box
                    sx={{
                    position: "absolute",
                    inset: 0,
                    background: `
                        linear-gradient(
                        to top,
                        rgba(15,23,42,.70) 0%,
                        rgba(15,23,42,.18) 45%,
                        rgba(15,23,42,0) 75%
                        )
                    `,
                    }}
                />

                {/* Image text */}

                <Box
                    sx={{
                    position: "absolute",
                    left: {
                        xs: 18,
                        md: 28,
                    },
                    right: {
                        xs: 18,
                        md: 28,
                    },
                    bottom: {
                        xs: 18,
                        md: 25,
                    },
                    }}
                >
                    <Typography
                    sx={{
                        color: "rgb(231,0,69)",
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: 2,
                        textTransform: "uppercase",
                        mb: 0.7,
                    }}
                    >
                    Build Your Future
                    </Typography>

                    <Typography
                    sx={{
                        color: "#FFFFFF",
                        fontWeight: 800,
                        fontSize: {
                        xs: 22,
                        sm: 27,
                        md: 32,
                        },
                        lineHeight: 1.15,
                        maxWidth: 420,
                    }}
                    >
                    Grow Your Career With JFS Realty
                    </Typography>
                </Box>
                </Box>
            </Box>
            </Box>
        </Container>
        </Box>

        <Box
            sx={{
                mt: 0,
                pt: { xs: 3, md: 5 },
                pb: { xs: 8, md: 8 },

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
                position: "relative",
                zIndex: 1,
                }}
            >

        {/* ======================================
                WHY WORK WITH US
            ====================================== */}

            <Box
            sx={{
                textAlign: "center",
                maxWidth: 800,
                mx: "auto",
                mb: {
                xs: 4,
                md: 5,
                },
            }}
            >
            <Typography
                sx={{
                color: "rgb(231,0,69)",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 2,
                textTransform: "uppercase",
                mb: 1,
                }}
            >
                Why Work With Us
            </Typography>

            <Typography
                sx={{
                color: "#172554",
                fontWeight: 800,
                fontSize: {
                    xs: 20,
                    sm: 30,
                    md: 30,
                },
                lineHeight: 1.15,
                }}
            >
                A Workplace Built For Growth
            </Typography>

            <Typography
                sx={{
                mt: 1.5,
                color: "#64748B",
                fontSize: {
                    xs: 13,
                    md: 15,
                },
                lineHeight: 1.7,
                }}
            >
                We create an environment where ambition, collaboration
                and performance come together.
            </Typography>
            </Box>

            <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, 1fr)",
                },
                gap: {
                xs: 2.5,
                md: 3,
                },
            }}
            >
            {[
                {
                title: "Growth Opportunities",
                icon: "📈",
                desc:
                    "Work on impactful projects, learn from industry experts and accelerate your professional journey.",
                },
                {
                title: "Performance Incentives",
                icon: "🏆",
                desc:
                    "A rewarding structure designed to recognise dedication, performance and meaningful results.",
                },
                {
                title: "Positive Work Culture",
                icon: "🤝",
                desc:
                    "A collaborative and supportive environment where ideas are valued and success is shared.",
                },
            ].map((item, index) => (
                <Paper
                key={index}
                elevation={0}
                sx={{
                    p: {
                    xs: 2.5,
                    md: 3,
                    },
                    height: "100%",
                    borderRadius: 3,
                    bgcolor: "rgba(255,255,255,.9)",
                    border:
                    "1px solid rgba(15,23,42,.07)",
                    boxShadow:
                    "0 15px 40px rgba(15,23,42,.06)",
                    transition:
                    "transform .3s ease, box-shadow .3s ease",

                    "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow:
                        "0 22px 50px rgba(15,23,42,.12)",
                    },
                }}
                >
                <Typography
                    sx={{
                    fontSize: 34,
                    mb: 1.2,
                    }}
                >
                    {item.icon}
                </Typography>

                <Typography
                    sx={{
                    color: "#172554",
                    fontWeight: 800,
                    fontSize: {
                        xs: 17,
                        md: 19,
                    },
                    mb: 0.8,
                    }}
                >
                    {item.title}
                </Typography>

                <Typography
                    sx={{
                    color: "#64748B",
                    lineHeight: 1.7,
                    fontSize: {
                        xs: 12.5,
                        md: 13.5,
                    },
                    }}
                >
                    {item.desc}
                </Typography>
                </Paper>
            ))}
            </Box>
            </Container>
        </Box>

        {/* <Box
                sx={{
                    mt: 0,
                    pt: { xs: 3, md: 5 },
                    pb: { xs: 8, md: 8 },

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

                <Box
                    sx={{
                    textAlign: "center",
                    maxWidth: 850,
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
                    Current Opportunities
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
                    Current Job Openings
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
                        maxWidth: 720,
                        mx: "auto",
                    }}
                    >
                    Explore opportunities to build your career with JFS Realty.
                    Find a role where your skills, ambition and ideas can create
                    meaningful impact.
                    </Typography>
                </Box>


                <Box
                    sx={{
                    maxWidth: 1050,
                    mx: "auto",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    }}
                >
                    {[
                    {
                        id: 1,

                        title: "Real Estate Sales Executive",

                        department: "Sales",

                        location: "Pune, Maharashtra",

                        experience: "1–3 Years",

                        type: "Full Time",

                        description:
                        "We are looking for an enthusiastic and result-oriented Real Estate Sales Executive to join our growing team. The ideal candidate should have strong communication skills, a customer-first approach and a passion for real estate.",

                        responsibilities: [
                        "Handle property enquiries and understand customer requirements.",
                        "Assist customers in identifying suitable residential and commercial properties.",
                        "Coordinate property visits and follow-ups with prospective buyers.",
                        "Maintain accurate customer and lead information.",
                        "Build strong relationships with clients and generate repeat/referral business.",
                        "Achieve assigned sales targets and contribute to team objectives.",
                        ],

                        requirements: [
                        "1–3 years of experience in real estate sales, property sales or a related field.",
                        "Strong verbal and written communication skills.",
                        "Good negotiation and relationship-building abilities.",
                        "Ability to work independently as well as within a team.",
                        "Strong target-oriented and customer-focused approach.",
                        ],
                    },

                    {
                        id: 2,

                        title: "Digital Marketing Executive",

                        department: "Marketing",

                        location: "Pune, Maharashtra",

                        experience: "1–3 Years",

                        type: "Full Time",

                        description:
                        "JFS Realty is looking for a creative and performance-focused Digital Marketing Executive to strengthen our online presence and generate quality real estate leads through digital channels.",

                        responsibilities: [
                        "Plan and execute digital marketing campaigns.",
                        "Manage social media platforms and marketing content.",
                        "Coordinate paid advertising campaigns across digital platforms.",
                        "Monitor campaign performance and lead quality.",
                        "Work with the sales team to improve lead conversion.",
                        "Prepare marketing reports and performance insights.",
                        ],

                        requirements: [
                        "1–3 years of experience in digital marketing.",
                        "Understanding of social media marketing and paid campaigns.",
                        "Basic knowledge of SEO and content marketing.",
                        "Strong analytical and communication skills.",
                        "Ability to manage multiple campaigns and deadlines.",
                        ],
                    },

                    {
                        id: 3,

                        title: "Property Relationship Manager",

                        department: "Client Relations",

                        location: "Pune, Maharashtra",

                        experience: "2–5 Years",

                        type: "Full Time",

                        description:
                        "The Property Relationship Manager will be responsible for developing strong client relationships and ensuring a smooth experience throughout the property buying and selling journey.",

                        responsibilities: [
                        "Understand client property requirements and investment objectives.",
                        "Coordinate between clients, sales teams and property partners.",
                        "Maintain regular communication with prospective and existing clients.",
                        "Support property presentations and site visits.",
                        "Track follow-ups and ensure timely communication.",
                        "Assist in improving customer satisfaction and retention.",
                        ],

                        requirements: [
                        "2–5 years of experience in real estate or relationship management.",
                        "Excellent interpersonal and communication skills.",
                        "Strong customer-handling capabilities.",
                        "Good understanding of the real estate market.",
                        "Ability to manage multiple client relationships.",
                        ],
                    },

                    {
                        id: 4,

                        title: "Real Estate Telecaller",

                        department: "Inside Sales",

                        location: "Pune, Maharashtra",

                        experience: "0–2 Years",

                        type: "Full Time",

                        description:
                        "We are seeking a motivated Telecaller to connect with prospective property buyers, understand their requirements and generate qualified opportunities for the sales team.",

                        responsibilities: [
                        "Make outbound calls to prospective customers.",
                        "Understand customer property requirements.",
                        "Provide basic property information to interested customers.",
                        "Generate and qualify leads for the sales team.",
                        "Maintain call records and follow-up schedules.",
                        "Coordinate appointments and site visits.",
                        ],

                        requirements: [
                        "0–2 years of experience in telecalling, sales or customer service.",
                        "Freshers with strong communication skills can also apply.",
                        "Confident communication and interpersonal skills.",
                        "Basic computer knowledge.",
                        "Positive attitude and willingness to learn.",
                        ],
                    },
                    ].map((job) => {
                    const isOpen = selectedJob === job.id;

                    return (
                        <Paper
                        key={job.id}
                        elevation={0}
                        sx={{
                            overflow: "hidden",

                            bgcolor: "rgba(255,255,255,.92)",

                            border: isOpen
                            ? "1px solid rgba(231,0,69,.22)"
                            : "1px solid rgba(15,23,42,.07)",

                            borderRadius: {
                            xs: 2.5,
                            md: 3,
                            },

                            boxShadow: isOpen
                            ? "0 18px 45px rgba(231,0,69,.08)"
                            : "0 10px 30px rgba(15,23,42,.05)",

                            transition:
                            "border-color .25s ease, box-shadow .25s ease",
                        }}
                        >

                        <Box
                            onClick={() =>
                            setSelectedJob(
                                isOpen ? null : job.id
                            )
                            }
                            sx={{
                            cursor: "pointer",

                            px: {
                                xs: 2,
                                sm: 2.5,
                                md: 3,
                            },

                            py: {
                                xs: 2,
                                md: 2.5,
                            },

                            display: "flex",

                            alignItems: {
                                xs: "flex-start",
                                md: "center",
                            },

                            justifyContent: "space-between",

                            gap: 2,

                            "&:hover": {
                                bgcolor: "rgba(231,0,69,.025)",
                            },
                            }}
                        >

                            <Box
                            sx={{
                                flex: 1,
                                minWidth: 0,
                            }}
                            >
                            <Typography
                                sx={{
                                color: "#172554",
                                fontWeight: 800,
                                fontSize: {
                                    xs: 16,
                                    sm: 18,
                                    md: 20,
                                },
                                lineHeight: 1.3,
                                mb: 1.5,
                                }}
                            >
                                {job.title}
                            </Typography>


                            <Box
                                sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: {
                                    xs: 1,
                                    md: 1.5,
                                },
                                }}
                            >
                                {[
                                job.department,
                                job.location,
                                job.experience,
                                job.type,
                                ].map((item, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                    px: 1.2,
                                    py: 0.55,

                                    borderRadius: 1.5,

                                    bgcolor:
                                        index === 0
                                        ? "rgba(231,0,69,.07)"
                                        : "#F8FAFC",

                                    border:
                                        index === 0
                                        ? "1px solid rgba(231,0,69,.10)"
                                        : "1px solid #E2E8F0",
                                    }}
                                >
                                    <Typography
                                    sx={{
                                        color:
                                        index === 0
                                            ? "rgb(231,0,69)"
                                            : "#64748B",

                                        fontSize: {
                                        xs: 10,
                                        md: 11,
                                        },

                                        fontWeight: 700,
                                    }}
                                    >
                                    {item}
                                    </Typography>
                                </Box>
                                ))}
                            </Box>
                            </Box>


                            <IconButton
                            sx={{
                                flexShrink: 0,

                                width: 38,
                                height: 38,

                                bgcolor: isOpen
                                ? "rgba(231,0,69,.08)"
                                : "#F8FAFC",

                                color: isOpen
                                ? "rgb(231,0,69)"
                                : "#64748B",

                                transition:
                                "transform .3s ease, background .3s ease",

                                transform: isOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",

                                "&:hover": {
                                bgcolor:
                                    "rgba(231,0,69,.08)",
                                },
                            }}
                            >
                            <ExpandMoreIcon />
                            </IconButton>
                        </Box>


                        <Collapse in={isOpen} timeout={450}>
                            <Box
                            sx={{
                                borderTop:
                                "1px solid rgba(15,23,42,.07)",

                                px: {
                                xs: 2,
                                sm: 2.5,
                                md: 3,
                                },

                                py: {
                                xs: 2.5,
                                md: 3.5,
                                },
                            }}
                            >

                            <Typography
                                sx={{
                                color: "#172554",
                                fontWeight: 800,
                                fontSize: {
                                    xs: 16,
                                    md: 18,
                                },
                                mb: 1,
                                }}
                            >
                                Job Description
                            </Typography>

                            <Typography
                                sx={{
                                color: "#64748B",
                                fontSize: {
                                    xs: 13,
                                    md: 14,
                                },
                                lineHeight: 1.8,
                                maxWidth: 900,
                                mb: 3,
                                }}
                            >
                                {job.description}
                            </Typography>


                            <Box
                                sx={{
                                display: "grid",

                                gridTemplateColumns: {
                                    xs: "1fr",
                                    md: "1fr 1fr",
                                },

                                gap: {
                                    xs: 3,
                                    md: 5,
                                },
                                }}
                            >

                                <Box>
                                <Typography
                                    sx={{
                                    color: "#172554",
                                    fontWeight: 800,
                                    fontSize: {
                                        xs: 15,
                                        md: 17,
                                    },
                                    mb: 1.2,
                                    }}
                                >
                                    Responsibilities
                                </Typography>

                                <Box
                                    component="ul"
                                    sx={{
                                    m: 0,
                                    pl: 2.2,

                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1,
                                    }}
                                >
                                    {job.responsibilities.map(
                                    (item, index) => (
                                        <Box
                                        component="li"
                                        key={index}
                                        sx={{
                                            color: "#64748B",
                                            fontSize: {
                                            xs: 12.5,
                                            md: 13.5,
                                            },
                                            lineHeight: 1.65,

                                            "&::marker": {
                                            color:
                                                "rgb(231,0,69)",
                                            },
                                        }}
                                        >
                                        {item}
                                        </Box>
                                    )
                                    )}
                                </Box>
                                </Box>


                                <Box>
                                <Typography
                                    sx={{
                                    color: "#172554",
                                    fontWeight: 800,
                                    fontSize: {
                                        xs: 15,
                                        md: 17,
                                    },
                                    mb: 1.2,
                                    }}
                                >
                                    Requirements
                                </Typography>

                                <Box
                                    component="ul"
                                    sx={{
                                    m: 0,
                                    pl: 2.2,

                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1,
                                    }}
                                >
                                    {job.requirements.map(
                                    (item, index) => (
                                        <Box
                                        component="li"
                                        key={index}
                                        sx={{
                                            color: "#64748B",
                                            fontSize: {
                                            xs: 12.5,
                                            md: 13.5,
                                            },
                                            lineHeight: 1.65,

                                            "&::marker": {
                                            color:
                                                "rgb(231,0,69)",
                                            },
                                        }}
                                        >
                                        {item}
                                        </Box>
                                    )
                                    )}
                                </Box>
                                </Box>
                            </Box>


                            <Box
                                sx={{
                                mt: 3.5,

                                pt: 2.5,

                                borderTop:
                                    "1px solid rgba(15,23,42,.07)",

                                display: "flex",

                                alignItems: {
                                    xs: "stretch",
                                    sm: "center",
                                },

                                justifyContent: "space-between",

                                gap: 2,

                                flexDirection: {
                                    xs: "column",
                                    sm: "row",
                                },
                                }}
                            >
                                <Typography
                                sx={{
                                    color: "#64748B",
                                    fontSize: {
                                    xs: 12,
                                    md: 13,
                                    },
                                }}
                                >
                                Interested in this opportunity?
                                </Typography>

                                <Button
                                variant="contained"
                                endIcon={<ArrowForwardIcon />}
                                onClick={(event) => {
                                    event.stopPropagation();

                                    window.location.href =
                                    `/contact?job=${encodeURIComponent(
                                        job.title
                                    )}`;
                                }}
                                sx={{
                                    alignSelf: {
                                    xs: "stretch",
                                    sm: "auto",
                                    },

                                    px: 3,

                                    py: 1.2,

                                    borderRadius: 2,

                                    bgcolor:
                                    "rgb(231,0,69)",

                                    color: "#FFFFFF",

                                    fontWeight: 800,

                                    fontSize: 13,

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
                                Apply Now
                                </Button>
                            </Box>
                            </Box>
                        </Collapse>
                        </Paper>
                    );
                    })}
                </Box>
        </Box>

        <Box
                sx={{
                    mt: 0,
                    pt: { xs: 3, md: 5 },
                    pb: { xs: 8, md: 8 },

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


                <Box
                    sx={{
                        width: "100%",
                        maxWidth: 900,
                        mx: "auto",

                        display: "flex",
                        justifyContent: "center",
                    }}
                >
                    <Paper
                        component="form"
                        onSubmit={handleApplicationSubmit}
                        elevation={0}
                        sx={{
                            width: "100%",

                            p: {
                                xs: 2.5,
                                sm: 3.5,
                                md: 4.5,
                            },

                            boxSizing: "border-box",

                            bgcolor: "rgba(255,255,255,.96)",

                            border: "1px solid rgba(15,23,42,.07)",

                            borderRadius: {
                                xs: 3,
                                md: 4,
                            },

                            boxShadow:
                                "0 20px 55px rgba(15,23,42,.08)",

                            position: "relative",

                            zIndex: 2,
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
                                Submit Your Application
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
                                Fill in your details and our team will review your
                                application.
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
                                    value={application.name}
                                    onChange={handleApplicationChange}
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
                                    value={application.email}
                                    onChange={handleApplicationChange}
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
                                    value={application.phone}
                                    onChange={handleApplicationChange}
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
                                    Position Applying For
                                </Typography>

                                <Box
                                    component="select"
                                    name="position"
                                    value={application.position}
                                    onChange={handleApplicationChange}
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

                                        color: application.position
                                            ? "#172554"
                                            : "#94A3B8",

                                        fontSize: 13,

                                        bgcolor: "#F8FAFC",

                                        fontFamily: "inherit",

                                        cursor: "pointer",

                                        "&:focus": {
                                            borderColor:
                                                "rgba(231,0,69,.45)",

                                            boxShadow:
                                                "0 0 0 3px rgba(231,0,69,.07)",
                                        },
                                    }}
                                >
                                    <option value="">
                                        Select a position
                                    </option>

                                    <option value="Real Estate Sales Executive">
                                        Real Estate Sales Executive
                                    </option>

                                    <option value="Digital Marketing Executive">
                                        Digital Marketing Executive
                                    </option>

                                    <option value="Property Relationship Manager">
                                        Property Relationship Manager
                                    </option>

                                    <option value="Real Estate Telecaller">
                                        Real Estate Telecaller
                                    </option>

                                    <option value="Other">
                                        Other
                                    </option>
                                </Box>
                            </Box>
                        </Box>


                        <Box
                            sx={{
                                mb: 2,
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
                                Resume
                            </Typography>

                            <Box
                                sx={{
                                    position: "relative",

                                    border:
                                        "1px dashed rgba(231,0,69,.35)",

                                    borderRadius: 2,

                                    bgcolor:
                                        "rgba(231,0,69,.025)",

                                    p: {
                                        xs: 1.5,
                                        md: 2,
                                    },

                                    transition: ".25s ease",

                                    "&:hover": {
                                        borderColor:
                                            "rgb(231,0,69)",

                                        bgcolor:
                                            "rgba(231,0,69,.04)",
                                    },
                                }}
                            >
                                <Box
                                    component="input"
                                    type="file"
                                    name="resume"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleApplicationChange}
                                    required
                                    sx={{
                                        width: "100%",

                                        fontSize: 12,

                                        color: "#64748B",

                                        cursor: "pointer",

                                        "&::file-selector-button": {
                                            border: "none",

                                            bgcolor:
                                                "rgb(231,0,69)",

                                            color: "#FFFFFF",

                                            px: 1.8,

                                            py: 0.8,

                                            mr: 1.5,

                                            borderRadius: 1.5,

                                            fontWeight: 700,

                                            cursor: "pointer",
                                        },
                                    }}
                                />

                                <Typography
                                    sx={{
                                        mt: 0.7,

                                        color: "#94A3B8",

                                        fontSize: 10.5,
                                    }}
                                >
                                    Accepted formats: PDF, DOC, DOCX
                                </Typography>
                            </Box>
                        </Box>


                        <Box
                            sx={{
                                mb: 2,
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
                                Cover Message
                            </Typography>

                            <Box
                                component="textarea"
                                name="coverMessage"
                                value={application.coverMessage}
                                onChange={handleApplicationChange}
                                placeholder="Tell us briefly about yourself and why you would like to join JFS Realty..."
                                rows={5}
                                sx={{
                                    width: "100%",

                                    boxSizing: "border-box",

                                    resize: "vertical",

                                    minHeight: 120,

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


                        <Box
                            sx={{
                                mt: 1,

                                mb: 2.5,

                                display: "flex",

                                alignItems: "flex-start",

                                gap: 1,
                            }}
                        >
                            <Checkbox
                                checked={contactAuthorization}
                                onChange={(e) =>
                                    setContactAuthorization(
                                        e.target.checked
                                    )
                                }
                                sx={{
                                    p: 0.3,

                                    mt: 0.1,

                                    color: "#94A3B8",

                                    "&.Mui-checked": {
                                        color:
                                            "rgb(231,0,69)",
                                    },
                                }}
                            />

                            <Typography
                                sx={{
                                    color: "#64748B",

                                    fontSize: {
                                        xs: 12,
                                        sm: 13,
                                    },

                                    lineHeight: 1.6,
                                }}
                            >
                                I authorize JFS Realty & its representatives
                                to contact me with updates and notifications
                                via Email/SMS/WhatsApp/Call.
                            </Typography>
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
                            Submit Application
                        </Button>
                    </Paper>
                </Box>
        </Box> */}


        <Box
        sx={{
            mt: 0,
            pt: { xs: 6, md: 6 },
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


            <Box
                sx={{
                    position: "relative",
                    zIndex: 1,

                    width: "100%",
                    maxWidth: "auto",

                    mx: "auto",

                    px: {
                        xs: 2,
                        sm: 3,
                        md: 4,
                        lg: 5,
                    },

                    display: "grid",

                    gridTemplateColumns: {
                        xs: "1fr",
                        lg: "1.15fr 0.85fr",
                    },

                    gap: {
                        xs: 5,
                        md: 6,
                        lg: 7,
                    },

                    alignItems: "start",
                }}
            >

                <Box
                    sx={{
                        minWidth: 0,
                    }}
                >

                    <Box
                        sx={{
                            mb: {
                                xs: 3,
                                md: 4,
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
                            Current Opportunities
                        </Typography>

                        <Typography
                            sx={{
                                color: "#172554",

                                fontWeight: 800,
                                

                                fontSize: {
                                    xs: 20,
                                    sm: 25,
                                    md: 30,
                                },

                                lineHeight: 1.15,
                            }}
                        >
                            Current Job Openings
                        </Typography>


                        <Typography
                            sx={{
                                mt: 2,

                                color: "#64748B",

                                fontSize: {
                                    xs: 13,
                                    md: 14,
                                },

                                lineHeight: 1.8,

                                maxWidth: 650,
                            }}
                        >
                            Explore opportunities to build your career with JFS
                            Realty. Find a role where your skills, ambition and
                            ideas can create meaningful impact.
                        </Typography>

                    </Box>


                    <Box
                        sx={{
                            display: "flex",

                            flexDirection: "column",

                            gap: 2,
                        }}
                    >

                        {[
                            {
                                id: 1,

                                title: "Real Estate Sales Executive",

                                department: "Sales",

                                location: "Pune, Maharashtra",

                                experience: "1–3 Years",

                                type: "Full Time",

                                description:
                                    "We are looking for an enthusiastic and result-oriented Real Estate Sales Executive to join our growing team. The ideal candidate should have strong communication skills, a customer-first approach and a passion for real estate.",

                                responsibilities: [
                                    "Handle property enquiries and understand customer requirements.",
                                    "Assist customers in identifying suitable residential and commercial properties.",
                                    "Coordinate property visits and follow-ups with prospective buyers.",
                                    "Maintain accurate customer and lead information.",
                                    "Build strong relationships with clients and generate repeat/referral business.",
                                    "Achieve assigned sales targets and contribute to team objectives.",
                                ],

                                requirements: [
                                    "1–3 years of experience in real estate sales, property sales or a related field.",
                                    "Strong verbal and written communication skills.",
                                    "Good negotiation and relationship-building abilities.",
                                    "Ability to work independently as well as within a team.",
                                    "Strong target-oriented and customer-focused approach.",
                                ],
                            },

                            {
                                id: 2,

                                title: "Digital Marketing Executive",

                                department: "Marketing",

                                location: "Pune, Maharashtra",

                                experience: "1–3 Years",

                                type: "Full Time",

                                description:
                                    "JFS Realty is looking for a creative and performance-focused Digital Marketing Executive to strengthen our online presence and generate quality real estate leads through digital channels.",

                                responsibilities: [
                                    "Plan and execute digital marketing campaigns.",
                                    "Manage social media platforms and marketing content.",
                                    "Coordinate paid advertising campaigns across digital platforms.",
                                    "Monitor campaign performance and lead quality.",
                                    "Work with the sales team to improve lead conversion.",
                                    "Prepare marketing reports and performance insights.",
                                ],

                                requirements: [
                                    "1–3 years of experience in digital marketing.",
                                    "Understanding of social media marketing and paid campaigns.",
                                    "Basic knowledge of SEO and content marketing.",
                                    "Strong analytical and communication skills.",
                                    "Ability to manage multiple campaigns and deadlines.",
                                ],
                            },

                            {
                                id: 3,

                                title: "Property Relationship Manager",

                                department: "Client Relations",

                                location: "Pune, Maharashtra",

                                experience: "2–5 Years",

                                type: "Full Time",

                                description:
                                    "The Property Relationship Manager will be responsible for developing strong client relationships and ensuring a smooth experience throughout the property buying and selling journey.",

                                responsibilities: [
                                    "Understand client property requirements and investment objectives.",
                                    "Coordinate between clients, sales teams and property partners.",
                                    "Maintain regular communication with prospective and existing clients.",
                                    "Support property presentations and site visits.",
                                    "Track follow-ups and ensure timely communication.",
                                    "Assist in improving customer satisfaction and retention.",
                                ],

                                requirements: [
                                    "2–5 years of experience in real estate or relationship management.",
                                    "Excellent interpersonal and communication skills.",
                                    "Strong customer-handling capabilities.",
                                    "Good understanding of the real estate market.",
                                    "Ability to manage multiple client relationships.",
                                ],
                            },

                            {
                                id: 4,

                                title: "Real Estate Telecaller",

                                department: "Inside Sales",

                                location: "Pune, Maharashtra",

                                experience: "0–2 Years",

                                type: "Full Time",

                                description:
                                    "We are seeking a motivated Telecaller to connect with prospective property buyers, understand their requirements and generate qualified opportunities for the sales team.",

                                responsibilities: [
                                    "Make outbound calls to prospective customers.",
                                    "Understand customer property requirements.",
                                    "Provide basic property information to interested customers.",
                                    "Generate and qualify leads for the sales team.",
                                    "Maintain call records and follow-up schedules.",
                                    "Coordinate appointments and site visits.",
                                ],

                                requirements: [
                                    "0–2 years of experience in telecalling, sales or customer service.",
                                    "Freshers with strong communication skills can also apply.",
                                    "Confident communication and interpersonal skills.",
                                    "Basic computer knowledge.",
                                    "Positive attitude and willingness to learn.",
                                ],
                            },
                        ].map((job) => {

                            const isOpen = selectedJob === job.id;

                            return (
                                <Paper
                                key={job.id}
                                elevation={0}
                                sx={{
                                    overflow: "hidden",
                                    bgcolor: "rgba(255,255,255,.94)",
                                    border: isOpen
                                        ? "1px solid rgba(231,0,69,.22)"
                                        : "1px solid rgba(15,23,42,.07)",
                                    borderRadius: {
                                        xs: 2.5,
                                        md: 3,
                                    },
                                    boxShadow: isOpen
                                        ? "0 18px 45px rgba(231,0,69,.08)"
                                        : "0 10px 30px rgba(15,23,42,.05)",
                                    transition:
                                        "border-color .25s ease, box-shadow .25s ease",
                                }}
                            >
                                <Box
                                    onClick={() => {
                                        const nextOpen = !isOpen;

                                        setSelectedJob(
                                            nextOpen ? job.id : null
                                        );

                                        if (nextOpen) {
                                            setApplication((prev) => ({
                                                ...prev,
                                                position: job.title,
                                            }));

                                            setTimeout(() => {
                                                scrollToApplicationForm();
                                            }, 100);
                                        }
                                    }}
                                    sx={{
                                        cursor: "pointer",
                                        px: {
                                            xs: 2,
                                            sm: 2.5,
                                            md: 3,
                                        },
                                        py: {
                                            xs: 2,
                                            md: 2.5,
                                        },
                                        display: "flex",
                                        alignItems: {
                                            xs: "flex-start",
                                            md: "center",
                                        },
                                        justifyContent: "space-between",
                                        gap: 2,
                                        "&:hover": {
                                            bgcolor:
                                                "rgba(231,0,69,.025)",
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            flex: 1,
                                            minWidth: 0,
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                color: "#172554",
                                                fontWeight: 800,
                                                fontSize: {
                                                    xs: 15,
                                                    sm: 17,
                                                    md: 19,
                                                },
                                                lineHeight: 1.3,
                                                mb: 1.3,
                                            }}
                                        >
                                            {job.title}
                                        </Typography>

                                        <Box
                                            sx={{
                                                display: "flex",
                                                flexWrap: "wrap",
                                                gap: {
                                                    xs: 0.8,
                                                    md: 1,
                                                },
                                            }}
                                        >
                                            {[
                                                job.department,
                                                job.location,
                                                job.experience,
                                                job.type,
                                            ].map((item, index) => (
                                                <Box
                                                    key={index}
                                                    sx={{
                                                        px: 1.1,
                                                        py: 0.5,
                                                        borderRadius: 1.5,
                                                        bgcolor:
                                                            index === 0
                                                                ? "rgba(231,0,69,.07)"
                                                                : "#F8FAFC",
                                                        border:
                                                            index === 0
                                                                ? "1px solid rgba(231,0,69,.10)"
                                                                : "1px solid #E2E8F0",
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            color:
                                                                index === 0
                                                                    ? "rgb(231,0,69)"
                                                                    : "#64748B",
                                                            fontSize: {
                                                                xs: 9.5,
                                                                md: 10.5,
                                                            },
                                                            fontWeight: 700,
                                                        }}
                                                    >
                                                        {item}
                                                    </Typography>
                                                </Box>
                                            ))}
                                        </Box>
                                    </Box>

                                    <IconButton
                                        onClick={(event) => {
                                            event.stopPropagation();

                                            const nextOpen = !isOpen;

                                            setSelectedJob(
                                                nextOpen ? job.id : null
                                            );

                                            if (nextOpen) {
                                                setApplication((prev) => ({
                                                    ...prev,
                                                    position: job.title,
                                                }));

                                                setTimeout(() => {
                                                    scrollToApplicationForm();
                                                }, 100);
                                            }
                                        }}
                                        sx={{
                                            flexShrink: 0,
                                            width: 38,
                                            height: 38,
                                            bgcolor: isOpen
                                                ? "rgba(231,0,69,.08)"
                                                : "#F8FAFC",
                                            color: isOpen
                                                ? "rgb(231,0,69)"
                                                : "#64748B",
                                            transition:
                                                "transform .3s ease, background .3s ease",
                                            transform: isOpen
                                                ? "rotate(180deg)"
                                                : "rotate(0deg)",
                                            "&:hover": {
                                                bgcolor:
                                                    "rgba(231,0,69,.08)",
                                            },
                                        }}
                                    >
                                        <ExpandMoreIcon />
                                    </IconButton>
                                </Box>

                                <Collapse in={isOpen} timeout={450}>
                                    <Box
                                        sx={{
                                            borderTop:
                                                "1px solid rgba(15,23,42,.07)",
                                            px: {
                                                xs: 2,
                                                sm: 2.5,
                                                md: 3,
                                            },
                                            py: {
                                                xs: 2.5,
                                                md: 3.5,
                                            },
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                color: "#172554",
                                                fontWeight: 800,
                                                fontSize: {
                                                    xs: 16,
                                                    md: 18,
                                                },
                                                mb: 1,
                                            }}
                                        >
                                            Job Description
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: "#64748B",
                                                fontSize: {
                                                    xs: 13,
                                                    md: 14,
                                                },
                                                lineHeight: 1.8,
                                                mb: 3,
                                            }}
                                        >
                                            {job.description}
                                        </Typography>

                                        <Box
                                            sx={{
                                                display: "grid",
                                                gridTemplateColumns: {
                                                    xs: "1fr",
                                                    md: "1fr 1fr",
                                                },
                                                gap: {
                                                    xs: 3,
                                                    md: 5,
                                                },
                                            }}
                                        >
                                            <Box>
                                                <Typography
                                                    sx={{
                                                        color: "#172554",
                                                        fontWeight: 800,
                                                        fontSize: {
                                                            xs: 15,
                                                            md: 17,
                                                        },
                                                        mb: 1.2,
                                                    }}
                                                >
                                                    Responsibilities
                                                </Typography>

                                                <Box
                                                    component="ul"
                                                    sx={{
                                                        m: 0,
                                                        pl: 2.2,
                                                        display: "flex",
                                                        flexDirection:
                                                            "column",
                                                        gap: 1,
                                                    }}
                                                >
                                                    {job.responsibilities.map(
                                                        (
                                                            item,
                                                            index
                                                        ) => (
                                                            <Box
                                                                component="li"
                                                                key={index}
                                                                sx={{
                                                                    color:
                                                                        "#64748B",
                                                                    fontSize: {
                                                                        xs: 12.5,
                                                                        md: 13.5,
                                                                    },
                                                                    lineHeight:
                                                                        1.65,
                                                                    "&::marker":
                                                                        {
                                                                            color: "rgb(231,0,69)",
                                                                        },
                                                                }}
                                                            >
                                                                {item}
                                                            </Box>
                                                        )
                                                    )}
                                                </Box>
                                            </Box>

                                            <Box>
                                                <Typography
                                                    sx={{
                                                        color: "#172554",
                                                        fontWeight: 800,
                                                        fontSize: {
                                                            xs: 15,
                                                            md: 17,
                                                        },
                                                        mb: 1.2,
                                                    }}
                                                >
                                                    Requirements
                                                </Typography>

                                                <Box
                                                    component="ul"
                                                    sx={{
                                                        m: 0,
                                                        pl: 2.2,
                                                        display: "flex",
                                                        flexDirection:
                                                            "column",
                                                        gap: 1,
                                                    }}
                                                >
                                                    {job.requirements.map(
                                                        (
                                                            item,
                                                            index
                                                        ) => (
                                                            <Box
                                                                component="li"
                                                                key={index}
                                                                sx={{
                                                                    color:
                                                                        "#64748B",
                                                                    fontSize: {
                                                                        xs: 12.5,
                                                                        md: 13.5,
                                                                    },
                                                                    lineHeight:
                                                                        1.65,
                                                                    "&::marker":
                                                                        {
                                                                            color: "rgb(231,0,69)",
                                                                        },
                                                                }}
                                                            >
                                                                {item}
                                                            </Box>
                                                        )
                                                    )}
                                                </Box>
                                            </Box>
                                        </Box>

                                        <Box
                                            sx={{
                                                mt: 3.5,
                                                pt: 2.5,
                                                borderTop:
                                                    "1px solid rgba(15,23,42,.07)",
                                                display: "flex",
                                                alignItems: {
                                                    xs: "stretch",
                                                    sm: "center",
                                                },
                                                justifyContent:
                                                    "space-between",
                                                gap: 2,
                                                flexDirection: {
                                                    xs: "column",
                                                    sm: "row",
                                                },
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    color: "#64748B",
                                                    fontSize: {
                                                        xs: 12,
                                                        md: 13,
                                                    },
                                                }}
                                            >
                                                Interested in this
                                                opportunity?
                                            </Typography>

                                            <Button
                                                variant="contained"
                                                endIcon={
                                                    <ArrowForwardIcon />
                                                }
                                                onClick={(event) => {
                                                    event.stopPropagation();

                                                    setApplication(
                                                        (prev) => ({
                                                            ...prev,
                                                            position:
                                                                job.title,
                                                        })
                                                    );

                                                    setTimeout(() => {
                                                        scrollToApplicationForm();
                                                    }, 50);
                                                }}
                                                sx={{
                                                    alignSelf: {
                                                        xs: "stretch",
                                                        sm: "auto",
                                                    },
                                                    px: 3,
                                                    py: 1.2,
                                                    borderRadius: 2,
                                                    bgcolor:
                                                        "rgb(231,0,69)",
                                                    color: "#FFFFFF",
                                                    fontWeight: 800,
                                                    fontSize: 13,
                                                    textTransform:
                                                        "none",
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
                                                Apply Now
                                            </Button>
                                        </Box>
                                    </Box>
                                </Collapse>
                            </Paper>
                            );
                        })}

                    </Box>

                </Box>

                <Box
                    id="application-form"
                    sx={{
                        width: "100%",
                        position: "relative",
                        alignSelf: "start",
                        scrollMarginTop: {
                            xs: 80,
                            sm: 90,
                            md: 100,
                        },
                    }}
                    
                >

                    <Paper
                        component="form"
                        onSubmit={handleApplicationSubmit}
                        elevation={0}
                        sx={{
                            width: "100%",

                            p: {
                                xs: 2.5,
                                sm: 3.5,
                                md: 4,
                            },

                            boxSizing: "border-box",

                            bgcolor: "rgba(255,255,255,.97)",

                            border:
                                "1px solid rgba(15,23,42,.07)",

                            borderRadius: {
                                xs: 3,
                                md: 3.5,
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
                                        md: 24,
                                    },

                                    mb: 0.6,
                                }}
                            >
                                Submit Your Application
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#64748B",

                                    fontSize: 12.5,

                                    lineHeight: 1.7,
                                }}
                            >
                                Fill in your details and our team will review
                                your application.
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
                                    value={application.name}
                                    onChange={handleApplicationChange}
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
                                    value={application.email}
                                    onChange={handleApplicationChange}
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
                                    value={application.phone}
                                    onChange={handleApplicationChange}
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
                                    Position Applying For
                                </Typography>

                                <Box
                                    component="select"
                                    name="position"
                                    value={application.position}
                                    onChange={handleApplicationChange}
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

                                        color:
                                            application.position
                                                ? "#172554"
                                                : "#94A3B8",

                                        fontSize: 13,

                                        bgcolor: "#F8FAFC",

                                        fontFamily: "inherit",

                                        cursor: "pointer",

                                        "&:focus": {
                                            borderColor:
                                                "rgba(231,0,69,.45)",

                                            boxShadow:
                                                "0 0 0 3px rgba(231,0,69,.07)",
                                        },
                                    }}
                                >
                                    <option value="">
                                        Select a position
                                    </option>

                                    <option value="Real Estate Sales Executive">
                                        Real Estate Sales Executive
                                    </option>

                                    <option value="Digital Marketing Executive">
                                        Digital Marketing Executive
                                    </option>

                                    <option value="Property Relationship Manager">
                                        Property Relationship Manager
                                    </option>

                                    <option value="Real Estate Telecaller">
                                        Real Estate Telecaller
                                    </option>

                                    <option value="Other">
                                        Other
                                    </option>
                                </Box>
                            </Box>

                        </Box>

                        <Box sx={{ mb: 2 }}>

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
                                Resume
                            </Typography>

                            <Box
                                sx={{
                                    border:
                                        "1px dashed rgba(231,0,69,.35)",

                                    borderRadius: 2,

                                    bgcolor:
                                        "rgba(231,0,69,.025)",

                                    p: {
                                        xs: 1.5,
                                        md: 2,
                                    },
                                }}
                            >

                                <Box
                                    component="input"
                                    type="file"
                                    name="resume"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleApplicationChange}
                                    required
                                    sx={{
                                        width: "100%",

                                        fontSize: 12,

                                        color: "#64748B",

                                        cursor: "pointer",

                                        "&::file-selector-button": {
                                            border: "none",

                                            bgcolor:
                                                "rgb(231,0,69)",

                                            color: "#FFFFFF",

                                            px: 1.8,

                                            py: 0.8,

                                            mr: 1.5,

                                            borderRadius: 1.5,

                                            fontWeight: 700,

                                            cursor: "pointer",
                                        },
                                    }}
                                />

                                <Typography
                                    sx={{
                                        mt: 0.7,

                                        color: "#94A3B8",

                                        fontSize: 10.5,
                                    }}
                                >
                                    Accepted formats: PDF, DOC, DOCX
                                </Typography>

                            </Box>

                        </Box>


                        <Box sx={{ mb: 2 }}>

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
                                Cover Message
                            </Typography>

                            <Box
                                component="textarea"
                                name="coverMessage"
                                value={application.coverMessage}
                                onChange={handleApplicationChange}
                                placeholder="Tell us briefly about yourself and why you would like to join JFS Realty..."
                                rows={5}
                                sx={{
                                    width: "100%",

                                    boxSizing: "border-box",

                                    resize: "vertical",

                                    minHeight: 120,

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



                        <Box
                            sx={{
                                mt: 1,

                                mb: 2.5,

                                display: "flex",

                                alignItems: "flex-start",

                                gap: 1,
                            }}
                        >

                            <Checkbox
                                checked={contactAuthorization}
                                onChange={(e) =>
                                    setContactAuthorization(
                                        e.target.checked
                                    )
                                }
                                sx={{
                                    p: 0.3,

                                    mt: 0.1,

                                    color: "#94A3B8",

                                    "&.Mui-checked": {
                                        color:
                                            "rgb(231,0,69)",
                                    },
                                }}
                            />

                            <Typography
                                sx={{
                                    color: "#64748B",

                                    fontSize: {
                                        xs: 12,
                                        sm: 13,
                                    },

                                    lineHeight: 1.6,
                                }}
                            >
                                I authorize JFS Realty & its representatives
                                to contact me with updates and notifications
                                via Email/SMS/WhatsApp/Call.
                            </Typography>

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
                            Submit Application
                        </Button>

                    </Paper>

                </Box>

            </Box>

        </Box>

        
 
    </>
  );
};

export default Carrer;