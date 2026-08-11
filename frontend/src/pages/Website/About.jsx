"use client";

import { useEffect, useRef, useState } from "react";

import {
  Box,
  Typography,
  Stack,
  Container,
  Paper,
  Grid,
  Divider,
} from "@mui/material";

import VerifiedIcon from "@mui/icons-material/Verified";
import HandshakeIcon from "@mui/icons-material/Handshake";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ApartmentIcon from "@mui/icons-material/Apartment";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import HubIcon from "@mui/icons-material/Hub";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import DevelopersPartner from "../Website/DevelopersPartner";



const colors = {
  navy: "#0F172A",
  red: "#E11D2E",
  gold: "#D4AF37",
  light: "#F8FAFC",
  slate: "#64748B",
};

const teamMembers = [
  {
    name: "Dilip Kumar Yadav",
    designation: "Founder & Managing Director",
    image: "/assets/dilip_kumar.webp",
    details:
      "With a proven track record of driving over ₹2,000+ crore in sales, Dilip Kumar Yadav brings sharp market insight, strategic positioning and precise execution to every mandate.",
  },
  {
    name: "Amol Dagale",
    designation: "Joint Managing Director",
    image: "/assets/amol_dagale.webp",
    details:
      "Focused on building strong client relationships, understanding market opportunities and ensuring every mandate receives the right attention.",
  },
  {
    name: "Nilesh Palresha",
    designation: "Joint Managing Director",
    image: "/assets/sachin2.png",
    details:
      "Driving business excellence and delivering successful projects with innovative strategies.",
  },
];

const awards = [
  {
    title: "Trusted Realty Brand",
    year: "2025",
    image: null,
    icon: EmojiEventsOutlinedIcon,
  },
  {
    title: "Top Property Consultant",
    year: "2025",
    image: null,
    icon: AssignmentTurnedInOutlinedIcon,
  },
  {
    title: "Best Customer Service",
    year: "2025",
    image: null,
    icon: SupportAgentOutlinedIcon,
  },
  {
    title: "Excellence In Realty",
    year: "2025",
    image: null,
    icon: BusinessCenterOutlinedIcon,
  },
];



export default function About() {

  const aboutSectionRef = useRef(null);


  const [isAboutVisible, setIsAboutVisible] = useState(false);



  useEffect(() => {

    const section = aboutSectionRef.current;

    if (!section) return;


    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting) {

          setIsAboutVisible(true);

        } else {

          setIsAboutVisible(false);

        }

      },
      {
        threshold: 0.20,
      }
    );


    observer.observe(section);


    return () => {
      observer.disconnect();
    };

  }, []);


  return (
    <>

    {/* HERO */}

      <Box
        sx={{
          height: {
            xs: 300,
            sm: 360,
            md: 450,
          },

          backgroundImage:
            "linear-gradient(rgba(10,15,30,.65), rgba(10,15,30,.65)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800)",

          backgroundSize: "cover",

          backgroundPosition: "center",

          display: "flex",

          alignItems: "center",
        }}
      >

        <Container maxWidth="lg">

          <Typography
            variant="h3"
            fontWeight={800}
            color="#fff"
            gutterBottom
            sx={{
              fontSize: {
                xs: 34,
                sm: 42,
                md: 52,
              },

              lineHeight: 1.15,
            }}
          >
            About JFS Realty
          </Typography>


          <Typography
            color="rgba(255,255,255,.8)"
            sx={{
              maxWidth: 650,

              fontSize: {
                xs: 15,
                sm: 16,
                md: 18,
              },

              lineHeight: 1.8,
            }}
          >
            Pune's trusted mandate-driven real estate partner delivering
            premium residential, commercial and investment opportunities.
          </Typography>

        </Container>

      </Box>


      {/* Floting Image with Imporatnt About Comoany */}
      <Box
        ref={aboutSectionRef}
        sx={{
          position: "relative",
          background: `
            radial-gradient(
              circle at left center,
              rgba(59,130,246,.12),
              transparent 38%
            ),
            radial-gradient(
              circle at right center,
              rgba(239,68,68,.07),
              transparent 38%
            ),
            linear-gradient(
              180deg,
              #F7FAFF 0%,
              #F2F7FF 35%,
              #EEF5FF 70%,
              #F8FBFF 100%
            )
          `,
          py: {
            xs: 5,
            sm: 5,
            md: 5,
          },
          overflow: "hidden",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              textAlign: "center",
              maxWidth: 850,
              mx: "auto",
              // mb: {
              //   xs: 5,
              //   sm: 7,
              //   md: 8,
              // },
              px: {
                xs: 1,
                sm: 2,
              },
            }}
          >
            <Typography
              sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2.5,
                fontSize: {
                  xs: 12,
                  md: 14,
                },
                mb: 1.5,
              }}
            >
              WHO WE ARE
            </Typography>

            <Typography
              sx={{
                color: colors.navy,
                fontWeight: 800,
                fontSize: {
                  xs: 25,
                  sm: 32,
                  md: 42,
                },
                lineHeight: 1.15,
                mb: 2,
              }}
            >
              Building Trust.
              <br />

              <Box
                component="span"
                sx={{
                  color: colors.red,
                }}
              >
                Creating Opportunities.
              </Box>
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                fontSize: {
                  xs: 14,
                  sm: 15,
                  md: 17,
                },
                lineHeight: 1.8,
                maxWidth: "auto",
                mx: "auto",
              }}
            >
              A focused, mandate-driven approach to real estate
              that puts strategy, transparency and closure first.
            </Typography>
          </Box>

          <Box
            sx={{
              position: "relative",
              minHeight: {
                xs: "auto",
                lg: 650,
              },
              display: "flex",
              flexDirection: {
                xs: "column",
                lg: "row",
              },
              alignItems: {
                xs: "stretch",
                lg: "center",
              },
              overflow: "visible",
              px: {
                xs: 0,
                sm: 1,
                md: 2,
                lg: 0,
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: {
                  xs: -100,
                  lg: -120,
                },
                right: {
                  xs: -150,
                  lg: -120,
                },
                width: {
                  xs: 250,
                  lg: 320,
                },
                height: {
                  xs: 250,
                  lg: 320,
                },
                borderRadius: "50%",
                background: "rgba(239,68,68,.08)",
                filter: "blur(100px)",
                pointerEvents: "none",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                bottom: {
                  xs: -100,
                  lg: -150,
                },
                left: {
                  xs: -150,
                  lg: -120,
                },
                width: {
                  xs: 280,
                  lg: 360,
                },
                height: {
                  xs: 280,
                  lg: 360,
                },
                borderRadius: "50%",
                background: "rgba(37,99,235,.08)",
                filter: "blur(110px)",
                pointerEvents: "none",
              }}
            />

            <Box
              sx={{
                width: {
                  xs: "100%",
                  sm: "100%",
                  md: "68%",
                  lg: "54%",
                },
                height: {
                  xs: 280,
                  sm: 360,
                  md: 500,
                  lg: 590,
                },
                borderRadius: {
                  xs: 3,
                  sm: 4,
                  md: 5,
                },
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 30px 80px rgba(15,23,42,.16)",
                opacity: {
                  xs: 1,
                  lg: isAboutVisible ? 1 : 0.7,
                },
                transform: {
                  xs: "none",
                  lg: isAboutVisible ? "scale(1)" : "scale(.94)",
                },
                transition: {
                  lg:
                    "transform 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s ease",
                },
                zIndex: 1,
                willChange: "transform, opacity",
              }}
            >
              <Box
                component="img"
                src="https://jfsrealty.co.in/theme/dhara-jfin/img/abo.webp"
                alt="JFS Realty About Us"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                  transform: {
                    xs: "scale(1)",
                    lg: isAboutVisible ? "scale(1.04)" : "scale(1)",
                  },
                  transition: {
                    lg:
                      "transform 1.8s cubic-bezier(0.22, 1, 0.36, 1)",
                  },
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg, rgba(15,23,42,.05), rgba(15,23,42,.38))",
                  pointerEvents: "none",
                }}
              />
            </Box>

            <Paper
              elevation={0}
              sx={{
                position: {
                  xs: "relative",
                  lg: "absolute",
                },

                right: {
                  lg: "2%",
                },

                top: {
                  lg: "50%",
                },

                transform: {
                  xs: "none",
                  lg: isAboutVisible
                    ? "translate3d(0, -50%, 0)"
                    : "translate3d(180px, -50%, 0)",
                },

                opacity: {
                  xs: 1,
                  lg: isAboutVisible ? 1 : 0,
                },

                transition: {
                  lg:
                    "transform 1.25s cubic-bezier(0.22, 1, 0.36, 1), opacity .8s ease",
                },

                mt: {
                  xs: 3,
                  sm: 4,
                  md: 4,
                  lg: 0,
                },

                ml: {
                  xs: 0,
                  sm: 0,
                  md: 0,
                  lg: 0,
                },

                alignSelf: {
                  xs: "center",
                  lg: "auto",
                },

                width: {
                  xs: "100%",
                  sm: "94%",
                  md: "62%",
                  lg: "55%",
                },

                minHeight: {
                  xs: "auto",
                  lg: 200,
                },

                p: {
                  xs: 2.5,
                  sm: 3.5,
                  md: 3.5,
                  lg: 3,
                },

                borderRadius: {
                  xs: 3,
                  sm: 4,
                  md: 5,
                },

                bgcolor: "rgba(255,255,255,.97)",

                backdropFilter: "blur(22px)",

                boxShadow:
                  "0 25px 70px rgba(15,23,42,.18)",

                zIndex: 10,

                border:
                  "1px solid rgba(255,255,255,.7)",

                willChange: "transform, opacity",
              }}
            >
              <Typography
                sx={{
                  color: colors.navy,
                  fontWeight: 800,
                  fontSize: {
                    xs: 24,
                    sm: 28,
                    md: 32,
                    lg: 30,
                  },
                  lineHeight: 1.12,
                  mb: 2.5,
                }}
              >
                Real Estate.
                <br />

                <Box
                  component="span"
                  sx={{
                    color: colors.red,
                  }}
                >
                  Done Differently.
                </Box>
              </Typography>

              <Typography
                sx={{
                  color: colors.slate,
                  fontSize: {
                    xs: 14,
                    sm: 15,
                    md: 16,
                  },
                  lineHeight: 1.85,
                  mb: 2.5,
                }}
              >
                JFS Realty was established in 2022 with a clear intent —
                to change how property selling actually works.
              </Typography>

              <Typography
                sx={{
                  color: colors.slate,
                  fontSize: {
                    xs: 14,
                    sm: 15,
                    md: 16,
                  },
                  lineHeight: 1.85,
                  mb: 3,
                }}
              >
                We operate on{" "}
                <Box
                  component="span"
                  sx={{
                    color: colors.navy,
                    fontWeight: 700,
                  }}
                >
                  mandate-driven model
                </Box>
                , taking full responsibility for every property we
                represent — strategically, transparently and with
                one clear objective: closure.
              </Typography>

              <Box
                sx={{
                  p: {
                    xs: 2,
                    sm: 2.5,
                  },
                  bgcolor: "#F8FAFC",
                  borderRadius: 3,
                  borderLeft: `4px solid ${colors.gold}`,
                  mb: 3,
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.5}
                  alignItems="center"
                >
                  <VerifiedIcon
                    sx={{
                      color: colors.gold,
                      fontSize: {
                        xs: 27,
                        sm: 30,
                      },
                      flexShrink: 0,
                    }}
                  />

                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: colors.navy,
                        fontSize: {
                          xs: 13,
                          sm: 14,
                          md: 15,
                        },
                      }}
                    >
                      Best Marketer of the Year
                    </Typography>

                    <Typography
                      color="text.secondary"
                      sx={{
                        fontSize: 12,
                        mt: 0.3,
                        lineHeight: 1.6,
                      }}
                    >
                      Recognised for creativity and results
                    </Typography>
                  </Box>
                </Stack>
              </Box>

              <Stack
                direction="row"
                spacing={{
                  xs: 3,
                  sm: 4,
                  md: 5,
                }}
                sx={{
                  pt: 2.5,
                  borderTop:
                    "1px solid rgba(15,23,42,.10)",
                  flexWrap: {
                    xs: "wrap",
                    sm: "nowrap",
                  },
                  rowGap: 2,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: colors.red,
                      fontSize: {
                        xs: 21,
                        md: 28,
                      },
                    }}
                  >
                    2022
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      fontSize: 11,
                    }}
                  >
                    Established
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: colors.red,
                      fontSize: {
                        xs: 21,
                        md: 28,
                      },
                    }}
                  >
                    5+
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      fontSize: 11,
                    }}
                  >
                    Segments
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: colors.red,
                      fontSize: {
                        xs: 21,
                        md: 28,
                      },
                    }}
                  >
                    Pune
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      fontSize: 11,
                    }}
                  >
                    Core Market
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Box>
        </Container>
      </Box>

      {/* Complete Infomarion abou company */}
      <Box
        sx={{
          position: "relative",
          background: `
            radial-gradient(
              circle at left center,
              rgba(59,130,246,.12),
              transparent 38%
            ),
            radial-gradient(
              circle at right center,
              rgba(239,68,68,.07),
              transparent 38%
            ),
            linear-gradient(
              180deg,
              #F7FAFF 0%,
              #F2F7FF 35%,
              #EEF5FF 70%,
              #F8FBFF 100%
            )
          `,
          py: {
            xs: 3,
            sm: 3,
            md: 5,
          },
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -180,
            right: -160,
            width: {
              xs: 260,
              md: 420,
            },
            height: {
              xs: 260,
              md: 420,
            },
            borderRadius: "50%",
            background: "rgba(239,68,68,.06)",
            filter: "blur(100px)",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: -180,
            left: -160,
            width: {
              xs: 280,
              md: 450,
            },
            height: {
              xs: 280,
              md: 450,
            },
            borderRadius: "50%",
            background: "rgba(37,99,235,.07)",
            filter: "blur(110px)",
            pointerEvents: "none",
          }}
        />

        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 2,
          }}
        >
          <Grid
            container
            spacing={{
              xs: 5,
              sm: 6,
              md: 8,
              lg: 10,
            }}
            alignItems="center"
          >
            <Grid
              size={{
                xs: 12,
                md: 5,
              }}
            >
              <Box
                sx={{
                  maxWidth: {
                    xs: 700,
                    md: 520,
                  },
                  mx: {
                    xs: "auto",
                    md: 0,
                  },
                  textAlign: {
                    xs: "center",
                    md: "left",
                  },
                }}
              >
                <Typography
                  sx={{
                    color: colors.red,
                    fontWeight: 700,
                    letterSpacing: 2.5,
                    fontSize: {
                      xs: 11,
                      sm: 12,
                      md: 13,
                    },
                    mb: 1.5,
                  }}
                >
                  OUR STORY
                </Typography>

                <Typography
                  sx={{
                    color: colors.navy,
                    fontWeight: 800,
                    fontSize: {
                      xs: 20,
                      sm: 25,
                      md: 35,
                      lg: 35,
                    },
                    lineHeight: 1.08,
                    letterSpacing: "-1px",
                    mb: 2.5,
                  }}
                >
                  A Different Way of Working
                </Typography>


                <Typography
                  sx={{
                    color: colors.slate,
                    fontSize: {
                      xs: 15,
                      sm: 16,
                      md: 17,
                    },
                    lineHeight: {
                      xs: 1.85,
                      md: 1.95,
                    },
                    mb: 3,
                  }}
                >
                  JFS Realty was established in 2022 with a clear intent —
                  to change how property selling actually works.
                </Typography>

                <Typography
                  sx={{
                    color: colors.slate,
                    fontSize: {
                      xs: 15,
                      sm: 16,
                      md: 17,
                    },
                    lineHeight: {
                      xs: 1.85,
                      md: 1.95,
                    },
                    mb: 3,
                  }}
                >
                  In a market crowded with brokers chasing volume,{" "}
                  <Box
                    component="span"
                    sx={{
                      color: colors.navy,
                      fontWeight: 700,
                    }}
                  >
                    JFS Realty chose focus over noise.
                  </Box>{" "}
                  The company operates on a mandate-driven model, meaning
                  that once a property is taken on, JFS Realty takes full
                  responsibility for selling it — strategically,
                  transparently, and with intent.
                </Typography>

                <Typography
                  sx={{
                    color: colors.slate,
                    fontSize: {
                      xs: 15,
                      sm: 16,
                      md: 17,
                    },
                    lineHeight: {
                      xs: 1.85,
                      md: 1.95,
                    },
                  }}
                >
                  Rooted in Pune's dynamic real estate market, JFS Realty
                  works across residential projects, commercial projects,
                  NA plots, R-zone land, and agricultural parcels, catering
                  to both investors and end-users.
                </Typography>
              </Box>
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 7,
              }}
            >
              <Grid
                container
                spacing={{
                  xs: 2,
                  sm: 2.5,
                  md: 3,
                }}
              >
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: {
                        xs: 3,
                        sm: 3.5,
                        md: 4,
                      },
                      minHeight: {
                        xs: 180,
                        md: 215,
                      },
                      height: "100%",
                      borderRadius: {
                        xs: 3.5,
                        md: 4.5,
                      },
                      bgcolor: "rgba(255,255,255,.82)",
                      backdropFilter: "blur(18px)",
                      border: "1px solid rgba(255,255,255,.95)",
                      boxShadow:
                        "0 18px 50px rgba(15,23,42,.07)",
                      transition:
                        "transform .35s ease, box-shadow .35s ease",
                      "&:hover": {
                        transform: "translateY(-7px)",
                        boxShadow:
                          "0 25px 60px rgba(15,23,42,.12)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "rgba(239,68,68,.08)",
                        mb: 2.5,
                      }}
                    >
                      <ApartmentIcon
                        sx={{
                          color: colors.red,
                          fontSize: 28,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: colors.navy,
                        fontSize: {
                          xs: 17,
                          md: 19,
                        },
                        mb: 1,
                      }}
                    >
                      Residential
                    </Typography>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 13,
                          md: 14,
                        },
                        lineHeight: 1.7,
                      }}
                    >
                      Premium residential projects for end-users
                      and investors.
                    </Typography>
                  </Paper>
                </Grid>

                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: {
                        xs: 3,
                        sm: 3.5,
                        md: 4,
                      },
                      minHeight: {
                        xs: 180,
                        md: 215,
                      },
                      height: "100%",
                      borderRadius: {
                        xs: 3.5,
                        md: 4.5,
                      },
                      bgcolor: "rgba(255,255,255,.82)",
                      backdropFilter: "blur(18px)",
                      border: "1px solid rgba(255,255,255,.95)",
                      boxShadow:
                        "0 18px 50px rgba(15,23,42,.07)",
                      transition:
                        "transform .35s ease, box-shadow .35s ease",
                      "&:hover": {
                        transform: "translateY(-7px)",
                        boxShadow:
                          "0 25px 60px rgba(15,23,42,.12)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "rgba(37,99,235,.08)",
                        mb: 2.5,
                      }}
                    >
                      <HandshakeIcon
                        sx={{
                          color: colors.red,
                          fontSize: 28,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: colors.navy,
                        fontSize: {
                          xs: 17,
                          md: 19,
                        },
                        mb: 1,
                      }}
                    >
                      Commercial
                    </Typography>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 13,
                          md: 14,
                        },
                        lineHeight: 1.7,
                      }}
                    >
                      Commercial opportunities positioned with
                      market-focused strategy.
                    </Typography>
                  </Paper>
                </Grid>

                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: {
                        xs: 3,
                        sm: 3.5,
                        md: 4,
                      },
                      minHeight: {
                        xs: 180,
                        md: 215,
                      },
                      height: "100%",
                      borderRadius: {
                        xs: 3.5,
                        md: 4.5,
                      },
                      bgcolor: "rgba(255,255,255,.82)",
                      backdropFilter: "blur(18px)",
                      border: "1px solid rgba(255,255,255,.95)",
                      boxShadow:
                        "0 18px 50px rgba(15,23,42,.07)",
                      transition:
                        "transform .35s ease, box-shadow .35s ease",
                      "&:hover": {
                        transform: "translateY(-7px)",
                        boxShadow:
                          "0 25px 60px rgba(15,23,42,.12)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "rgba(239,68,68,.08)",
                        mb: 2.5,
                      }}
                    >
                      <TrendingUpIcon
                        sx={{
                          color: colors.red,
                          fontSize: 28,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: colors.navy,
                        fontSize: {
                          xs: 17,
                          md: 19,
                        },
                        mb: 1,
                      }}
                    >
                      NA & R-Zone
                    </Typography>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 13,
                          md: 14,
                        },
                        lineHeight: 1.7,
                      }}
                    >
                      Strategic land opportunities including
                      NA plots and R-zone developments.
                    </Typography>
                  </Paper>
                </Grid>

                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: {
                        xs: 3,
                        sm: 3.5,
                        md: 4,
                      },
                      minHeight: {
                        xs: 180,
                        md: 215,
                      },
                      height: "100%",
                      borderRadius: {
                        xs: 3.5,
                        md: 4.5,
                      },
                      bgcolor: "rgba(255,255,255,.82)",
                      backdropFilter: "blur(18px)",
                      border: "1px solid rgba(255,255,255,.95)",
                      boxShadow:
                        "0 18px 50px rgba(15,23,42,.07)",
                      transition:
                        "transform .35s ease, box-shadow .35s ease",
                      "&:hover": {
                        transform: "translateY(-7px)",
                        boxShadow:
                          "0 25px 60px rgba(15,23,42,.12)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "rgba(37,99,235,.08)",
                        mb: 2.5,
                      }}
                    >
                      <VerifiedIcon
                        sx={{
                          color: colors.red,
                          fontSize: 28,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: colors.navy,
                        fontSize: {
                          xs: 17,
                          md: 19,
                        },
                        mb: 1,
                      }}
                    >
                      Agricultural
                    </Typography>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 13,
                          md: 14,
                        },
                        lineHeight: 1.7,
                      }}
                    >
                      Agricultural parcels evaluated with
                      purpose and market understanding.
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>


      {/* Mission, Vision, Values */}

      {/* <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          py: {
            xs: 3,
            sm: 5,
            md: 5,
            lg: 7,
          },
          background: `
            radial-gradient(
              circle at 8% 50%,
              rgba(37,99,235,.10),
              transparent 30%
            ),
            radial-gradient(
              circle at 92% 50%,
              rgba(239,68,68,.07),
              transparent 30%
            ),
            linear-gradient(
              180deg,
              #FFFFFF 0%,
              #F8FAFF 50%,
              #FFFFFF 100%
            )
          `,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -180,
            left: -180,
            width: {
              xs: 280,
              md: 450,
            },
            height: {
              xs: 280,
              md: 450,
            },
            borderRadius: "50%",
            background: "rgba(37,99,235,.06)",
            filter: "blur(100px)",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: -200,
            right: -180,
            width: {
              xs: 300,
              md: 480,
            },
            height: {
              xs: 300,
              md: 480,
            },
            borderRadius: "50%",
            background: "rgba(239,68,68,.05)",
            filter: "blur(110px)",
            pointerEvents: "none",
          }}
        /> */}

        <Box
        sx={{
          position: "relative",
          background: `
            radial-gradient(
              circle at left center,
              rgba(59,130,246,.12),
              transparent 38%
            ),
            radial-gradient(
              circle at right center,
              rgba(239,68,68,.07),
              transparent 38%
            ),
            linear-gradient(
              180deg,
              #F7FAFF 0%,
              #F2F7FF 35%,
              #EEF5FF 70%,
              #F8FBFF 100%
            )
          `,
          py: {
            xs: 3,
            sm: 3,
            md: 5,
          },
          overflow: "hidden",
        }}
      >
        {/* Background - Top Right Glow */}
        <Box
          sx={{
            position: "absolute",
            top: -180,
            right: -160,
            width: {
              xs: 260,
              md: 420,
            },
            height: {
              xs: 260,
              md: 420,
            },
            borderRadius: "50%",
            background: "rgba(239,68,68,.06)",
            filter: "blur(100px)",
            pointerEvents: "none",
          }}
        />

        {/* Background - Bottom Left Glow */}
        <Box
          sx={{
            position: "absolute",
            bottom: -180,
            left: -160,
            width: {
              xs: 280,
              md: 450,
            },
            height: {
              xs: 280,
              md: 450,
            },
            borderRadius: "50%",
            background: "rgba(37,99,235,.07)",
            filter: "blur(110px)",
            pointerEvents: "none",
          }}
        />


        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 2,
          }}
        >
          <Box
            sx={{
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                color: colors.red,
                fontWeight: 700,
                letterSpacing: 2.5,
                fontSize: {
                  xs: 11,
                  md: 13,
                },
                mb: 1.5,
              }}
            >
              WHAT DRIVES US
            </Typography>

            <Typography
              sx={{
                color: colors.navy,
                fontWeight: 800,
                fontSize: {
                  xs: 20,
                  sm: 25,
                  md: 35,
                  lg: 35,
                },
                lineHeight: 1.1,
                letterSpacing: "-1px",
              }}
            >
              Driven by Property Excellence.
            </Typography>
          </Box>

          {/* <Box
            sx={{
              position: "relative",
            }}
          >
            <Grid
              container
              spacing={{
                xs: 8,
                md: 3,
                lg: 5,
              }}
              alignItems="center"
              justifyContent="center"
            >
              <Grid
                size={{
                  xs: 12,
                  md: 4,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "center",
                    "&::after": {
                      content: '""',
                      display: {
                        xs: "none",
                        md: "block",
                      },
                      position: "absolute",
                      width: {
                        md: 150,
                        lg: 190,
                      },
                      height: 90,
                      right: {
                        md: -115,
                        lg: -145,
                      },
                      top: "50%",
                      borderTop: "2px dashed rgba(15,23,42,.25)",
                      borderRadius: "50%",
                      transform: "rotate(8deg)",
                      pointerEvents: "none",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: {
                        xs: 300,
                        sm: 350,
                        md: 350,
                        lg: 390,
                      },
                      height: {
                        xs: 300,
                        sm: 350,
                        md: 350,
                        lg: 390,
                      },
                      maxWidth: "100%",
                      borderRadius: "50%",
                      bgcolor: "rgba(255,255,255,.92)",
                      border: "2px solid rgba(15,23,42,.85)",
                      boxShadow:
                        "0 18px 55px rgba(15,23,42,.09)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      px: {
                        xs: 5,
                        md: 6,
                        lg: 7,
                      },
                      transition:
                        "transform .4s ease, box-shadow .4s ease",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow:
                          "0 28px 70px rgba(15,23,42,.14)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: {
                          xs: -18,
                          md: -16,
                        },
                        right: {
                          xs: 25,
                          md: 30,
                        },
                        width: {
                          xs: 72,
                          md: 82,
                        },
                        height: {
                          xs: 72,
                          md: 82,
                        },
                        borderRadius: "50%",
                        bgcolor: "rgb(231, 0, 69)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow:
                          "0 12px 30px rgba(7,86,166,.25)",
                        zIndex: 3,
                      }}
                    >
                      <TrackChangesIcon
                        sx={{
                          color: "#fff",
                          fontSize: {
                            xs: 34,
                            md: 40,
                          },
                        }}
                      />
                    </Box>

                    <Box
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          color: colors.navy,
                          fontWeight: 800,
                          fontFamily: "Georgia, serif",
                          fontSize: {
                            xs: 26,
                            md: 30,
                          },
                          mb: 2,
                        }}
                      >
                        Our Mission
                      </Typography>

                      <Typography
                        sx={{
                          color: "#111827",
                          fontSize: {
                            xs: 15,
                            md: 16,
                          },
                          lineHeight: 1.65,
                        }}
                      >
                        To simplify property selling through a
                        mandate-driven approach, bringing clarity,
                        strategy, and the right buyers to every deal,
                        ensuring faster and more meaningful closures.
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              <Grid
                size={{
                  xs: 12,
                  md: 4,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "center",
                    "&::after": {
                      content: '""',
                      display: {
                        xs: "none",
                        md: "block",
                      },
                      position: "absolute",
                      width: {
                        md: 150,
                        lg: 190,
                      },
                      height: 90,
                      right: {
                        md: -115,
                        lg: -145,
                      },
                      top: "50%",
                      borderTop: "2px dashed rgba(15,23,42,.25)",
                      borderRadius: "50%",
                      transform: "rotate(-8deg)",
                      pointerEvents: "none",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: {
                        xs: 300,
                        sm: 350,
                        md: 350,
                        lg: 390,
                      },
                      height: {
                        xs: 300,
                        sm: 350,
                        md: 350,
                        lg: 390,
                      },
                      maxWidth: "100%",
                      borderRadius: "50%",
                      bgcolor: "rgba(255,255,255,.92)",
                      border: "2px solid rgba(15,23,42,.85)",
                      boxShadow:
                        "0 18px 55px rgba(15,23,42,.09)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      px: {
                        xs: 5,
                        md: 6,
                        lg: 7,
                      },
                      transform: {
                        xs: "none",
                        md: "translateY(50px)",
                      },
                      transition:
                        "transform .4s ease, box-shadow .4s ease",
                      "&:hover": {
                        transform: {
                          xs: "translateY(-8px)",
                          md: "translateY(42px)",
                        },
                        boxShadow:
                          "0 28px 70px rgba(15,23,42,.14)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: {
                          xs: -18,
                          md: -16,
                        },
                        right: {
                          xs: 25,
                          md: 30,
                        },
                        width: {
                          xs: 72,
                          md: 82,
                        },
                        height: {
                          xs: 72,
                          md: 82,
                        },
                        borderRadius: "50%",
                        bgcolor:"rgb(231, 0, 69)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow:
                          "0 12px 30px rgba(7,86,166,.25)",
                        zIndex: 3,
                      }}
                    >
                      <VisibilityIcon
                        sx={{
                          color: "#fff",
                          fontSize: {
                            xs: 34,
                            md: 40,
                          },
                        }}
                      />
                    </Box>

                    <Box
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          color: colors.navy,
                          fontWeight: 800,
                          fontFamily: "Georgia, serif",
                          fontSize: {
                            xs: 26,
                            md: 30,
                          },
                          mb: 2,
                        }}
                      >
                        Our Vision
                      </Typography>

                      <Typography
                        sx={{
                          color: "#111827",
                          fontSize: {
                            xs: 15,
                            md: 16,
                          },
                          lineHeight: 1.65,
                        }}
                      >
                        To redefine real estate selling in Pune by
                        becoming the most trusted mandate partner —
                        known not for volume, but for consistent,
                        high-quality deal execution.
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              <Grid
                size={{
                  xs: 12,
                  md: 4,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: {
                        xs: 300,
                        sm: 350,
                        md: 350,
                        lg: 390,
                      },
                      height: {
                        xs: 300,
                        sm: 350,
                        md: 350,
                        lg: 390,
                      },
                      maxWidth: "100%",
                      borderRadius: "50%",
                      bgcolor: "rgba(255,255,255,.92)",
                      border: "2px solid rgba(15,23,42,.85)",
                      boxShadow:
                        "0 18px 55px rgba(15,23,42,.09)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      px: {
                        xs: 5,
                        md: 6,
                        lg: 7,
                      },
                      transition:
                        "transform .4s ease, box-shadow .4s ease",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow:
                          "0 28px 70px rgba(15,23,42,.14)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: {
                          xs: -18,
                          md: -16,
                        },
                        right: {
                          xs: 25,
                          md: 30,
                        },
                        width: {
                          xs: 72,
                          md: 82,
                        },
                        height: {
                          xs: 72,
                          md: 82,
                        },
                        borderRadius: "50%",
                        bgcolor: "rgb(231, 0, 69)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow:
                          "0 12px 30px rgba(7,86,166,.25)",
                        zIndex: 3,
                      }}
                    >
                      <HubIcon
                        sx={{
                          color: "#fff",
                          fontSize: {
                            xs: 34,
                            md: 40,
                          },
                        }}
                      />
                    </Box>

                    <Box
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          color: colors.navy,
                          fontWeight: 800,
                          fontFamily: "Georgia, serif",
                          fontSize: {
                            xs: 26,
                            md: 30,
                          },
                          mb: 2,
                        }}
                      >
                        Our Values
                      </Typography>

                      <Stack
                        spacing={0.8}
                        sx={{
                          textAlign: "left",
                        }}
                      >
                        {[
                          {
                            title: "Ownership",
                            text: "We take responsibility for every mandate we handle.",
                          },
                          {
                            title: "Clarity",
                            text: "Transparent pricing, honest communication, no noise.",
                          },
                          {
                            title: "Focus",
                            text: "Fewer properties, stronger results.",
                          },
                          {
                            title: "Insight-Driven",
                            text: "Decisions backed by real market understanding.",
                          },
                          {
                            title: "Trust",
                            text: "Built through consistency, not promises.",
                          },
                        ].map((item) => (
                          <Typography
                            key={item.title}
                            sx={{
                              color: "#111827",
                              fontSize: {
                                xs: 12.5,
                                md: 13.5,
                              },
                              lineHeight: 1.45,
                            }}
                          >
                            <Box
                              component="span"
                              sx={{
                                color: colors.navy,
                                fontWeight: 800,
                              }}
                            >
                              {item.title}
                            </Box>{" "}
                            - {item.text}
                          </Typography>
                        ))}
                      </Stack>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box> */}

          {/* <Box
            sx={{
              position: "relative",
              mt: {
                xs: 6,
                md: 8,
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                left: {
                  xs: 18,
                  md: "50%",
                },
                top: 30,
                bottom: 30,
                width: 2,
                bgcolor: "rgba(15,23,42,.10)",
                transform: {
                  xs: "none",
                  md: "translateX(-50%)",
                },
                zIndex: 0,
              }}
            />

            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                gap: {
                  xs: 4,
                  md: 6,
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: {
                    xs: "flex-start",
                    md: "flex-start",
                  },
                  pl: {
                    xs: 0,
                    md: 2,
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: {
                      xs: "100%",
                      md: "48%",
                    },
                    ml: {
                      xs: 0,
                      md: 0,
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: {
                        xs: 8,
                        md: "auto",
                      },
                      right: {
                        xs: "auto",
                        md: -48,
                      },
                      top: {
                        xs: 22,
                        md: 28,
                      },
                      width: {
                        xs: 22,
                        md: 24,
                      },
                      height: {
                        xs: 22,
                        md: 24,
                      },
                      borderRadius: "50%",
                      bgcolor: "rgb(231, 0, 69)",
                      border: "5px solid #F7FAFF",
                      boxShadow: "0 4px 14px rgba(231,0,69,.25)",
                      zIndex: 3,
                    }}
                  />

                  <Paper
                    elevation={0}
                    sx={{
                      ml: {
                        xs: 4,
                        md: 0,
                      },
                      p: {
                        xs: 3,
                        sm: 3.5,
                        md: 4.5,
                      },
                      borderRadius: {
                        xs: 3,
                        md: 4,
                      },
                      bgcolor: "rgba(255,255,255,.88)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(15,23,42,.08)",
                      boxShadow:
                        "0 18px 50px rgba(15,23,42,.07)",
                      transition:
                        "transform .35s ease, box-shadow .35s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow:
                          "0 25px 60px rgba(15,23,42,.11)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2.5,
                          bgcolor: "rgba(231,0,69,.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <TrackChangesIcon
                          sx={{
                            color: "rgb(231,0,69)",
                            fontSize: 25,
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            color: "rgb(231,0,69)",
                            fontWeight: 700,
                            fontSize: 11,
                            letterSpacing: 1.5,
                            mb: 0.3,
                          }}
                        >
                          01
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 800,
                            fontSize: {
                              xs: 21,
                              md: 25,
                            },
                          }}
                        >
                          Our Mission
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 14,
                          md: 16,
                        },
                        lineHeight: 1.8,
                      }}
                    >
                      To simplify property selling through a
                      mandate-driven approach, bringing clarity,
                      strategy, and the right buyers to every deal,
                      ensuring faster and more meaningful closures.
                    </Typography>
                  </Paper>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: {
                    xs: "flex-start",
                    md: "flex-end",
                  },
                  pr: {
                    xs: 0,
                    md: 2,
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: {
                      xs: "100%",
                      md: "48%",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: {
                        xs: 8,
                        md: -48,
                      },
                      top: {
                        xs: 22,
                        md: 28,
                      },
                      width: {
                        xs: 22,
                        md: 24,
                      },
                      height: {
                        xs: 22,
                        md: 24,
                      },
                      borderRadius: "50%",
                      bgcolor: colors.navy,
                      border: "5px solid #F7FAFF",
                      boxShadow:
                        "0 4px 14px rgba(15,23,42,.2)",
                      zIndex: 3,
                    }}
                  />

                  <Paper
                    elevation={0}
                    sx={{
                      ml: {
                        xs: 4,
                        md: 0,
                      },
                      p: {
                        xs: 3,
                        sm: 3.5,
                        md: 4.5,
                      },
                      borderRadius: {
                        xs: 3,
                        md: 4,
                      },
                      bgcolor: "rgba(255,255,255,.88)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(15,23,42,.08)",
                      boxShadow:
                        "0 18px 50px rgba(15,23,42,.07)",
                      transition:
                        "transform .35s ease, box-shadow .35s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow:
                          "0 25px 60px rgba(15,23,42,.11)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2.5,
                          bgcolor: "rgba(15,23,42,.06)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <VisibilityIcon
                          sx={{
                            color: colors.navy,
                            fontSize: 25,
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 700,
                            fontSize: 11,
                            letterSpacing: 1.5,
                            mb: 0.3,
                          }}
                        >
                          02
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 800,
                            fontSize: {
                              xs: 21,
                              md: 25,
                            },
                          }}
                        >
                          Our Vision
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 14,
                          md: 16,
                        },
                        lineHeight: 1.8,
                      }}
                    >
                      To redefine real estate selling in Pune by
                      becoming the most trusted mandate partner —
                      known not for volume, but for consistent,
                      high-quality deal execution.
                    </Typography>
                  </Paper>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: {
                    xs: "flex-start",
                    md: "flex-start",
                  },
                  pl: {
                    xs: 0,
                    md: 2,
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: {
                      xs: "100%",
                      md: "48%",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: {
                        xs: 8,
                        md: "auto",
                      },
                      right: {
                        xs: "auto",
                        md: -48,
                      },
                      top: {
                        xs: 22,
                        md: 28,
                      },
                      width: {
                        xs: 22,
                        md: 24,
                      },
                      height: {
                        xs: 22,
                        md: 24,
                      },
                      borderRadius: "50%",
                      bgcolor: "rgb(231,0,69)",
                      border: "5px solid #F7FAFF",
                      boxShadow:
                        "0 4px 14px rgba(231,0,69,.25)",
                      zIndex: 3,
                    }}
                  />

                  <Paper
                    elevation={0}
                    sx={{
                      ml: {
                        xs: 4,
                        md: 0,
                      },
                      p: {
                        xs: 3,
                        sm: 3.5,
                        md: 4.5,
                      },
                      borderRadius: {
                        xs: 3,
                        md: 4,
                      },
                      bgcolor: "rgba(255,255,255,.92)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(15,23,42,.08)",
                      boxShadow:
                        "0 18px 50px rgba(15,23,42,.07)",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 3,
                      }}
                    >
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2.5,
                          bgcolor: "rgba(231,0,69,.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <HubIcon
                          sx={{
                            color: "rgb(231,0,69)",
                            fontSize: 25,
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            color: "rgb(231,0,69)",
                            fontWeight: 700,
                            fontSize: 11,
                            letterSpacing: 1.5,
                            mb: 0.3,
                          }}
                        >
                          03
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 800,
                            fontSize: {
                              xs: 21,
                              md: 25,
                            },
                          }}
                        >
                          Our Values
                        </Typography>
                      </Box>
                    </Box>

                    <Grid
                      container
                      spacing={{
                        xs: 1.5,
                        md: 2,
                      }}
                    >
                      {[
                        {
                          title: "Ownership",
                          text: "We take responsibility for every mandate we handle.",
                        },
                        {
                          title: "Clarity",
                          text: "Transparent pricing, honest communication, no noise.",
                        },
                        {
                          title: "Focus",
                          text: "Fewer properties, stronger results.",
                        },
                        {
                          title: "Insight-Driven",
                          text: "Decisions backed by real market understanding.",
                        },
                        {
                          title: "Trust",
                          text: "Built through consistency, not promises.",
                        },
                      ].map((item) => (
                        <Grid
                          size={{
                            xs: 12,
                            sm: 6,
                          }}
                          key={item.title}
                        >
                          <Box
                            sx={{
                              height: "100%",
                              p: 2,
                              borderRadius: 2.5,
                              bgcolor: "#F8FAFC",
                              border:
                                "1px solid rgba(15,23,42,.06)",
                            }}
                          >
                            <Typography
                              sx={{
                                color: colors.navy,
                                fontWeight: 800,
                                fontSize: 14,
                                mb: 0.5,
                              }}
                            >
                              {item.title}
                            </Typography>

                            <Typography
                              sx={{
                                color: colors.slate,
                                fontSize: 12.5,
                                lineHeight: 1.55,
                              }}
                            >
                              {item.text}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Paper>
                </Box>
              </Box>
            </Box>
          </Box> */}

          <Box
            sx={{
              position: "relative",
              mt: {
                xs: 3,
                md: 5,
              },
              width: "100%",
              overflow: "visible",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: {
                  xs: 20,
                  md: 25,
                },
                bottom: {
                  xs: 20,
                  md: 25,
                },
                left: {
                  xs: 14,
                  md: "50%",
                },
                width: "2px",
                bgcolor: "rgba(15,23,42,.12)",
                transform: {
                  xs: "none",
                  md: "translateX(-50%)",
                },
                zIndex: 0,
              }}
            />

            <Stack
              spacing={{
                xs: 3,
                md: 5,
                lg: 5,
              }}
              sx={{
                position: "relative",
                zIndex: 1,
                width: "100%",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  flexDirection: {
                    xs: "column",
                    md: "row",
                  },
                  gap: {
                    xs: 3,
                    md: 6,
                    lg: 9,
                  },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: {
                      xs: 16,
                      md: "50%",
                    },
                    left: {
                      xs: 7,
                      md: "50%",
                    },
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    bgcolor: "rgb(231,0,69)",
                    border: "4px solid #F7FAFF",
                    boxShadow: "0 3px 12px rgba(231,0,69,.3)",
                    transform: {
                      xs: "none",
                      md: "translate(-50%, -50%)",
                    },
                    zIndex: 5,
                  }}
                />

                <Box
                  sx={{
                    width: {
                      xs: "calc(100% - 35px)",
                      md: "calc(50% - 50px)",
                    },
                    ml: {
                      xs: 4,
                      md: 0,
                    },
                    order: {
                      xs: 1,
                      md: 1,
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      maxWidth: {
                        xs: 320,
                        sm: 380,
                        md: 430,
                        lg: 470,
                      },
                      mx: {
                        xs: "auto",
                        md: "auto",
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src="/assets/Mission.jpg"
                      alt="JFS Realty Mission"
                      loading="lazy"
                      sx={{
                        display: "block",
                        width: "100%",
                        height: {
                          xs: 180,
                          sm: 210,
                          md: 280,
                          lg: 310,
                        },
                        objectFit: "cover",
                        borderRadius: {
                          xs: 3,
                          md: 4,
                        },
                        boxShadow:
                          "0 18px 45px rgba(15,23,42,.12)",
                      }}
                    />
                  </Box>
                </Box>

                <Box
                  sx={{
                    width: {
                      xs: "calc(100% - 35px)",
                      md: "calc(50% - 50px)",
                    },
                    ml: {
                      xs: 4,
                      md: 0,
                    },
                    order: {
                      xs: 2,
                      md: 2,
                    },
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      width: "100%",
                      p: {
                        xs: 2.5,
                        sm: 3,
                        md: 3.5,
                      },
                      borderRadius: {
                        xs: 3,
                        md: 4,
                      },
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(15,23,42,.07)",
                      boxShadow:
                        "0 18px 45px rgba(15,23,42,.07)",
                      position: "relative",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2,
                          bgcolor: "rgba(231,0,69,.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <TrackChangesIcon
                          sx={{
                            color: "rgb(231,0,69)",
                            fontSize: 23,
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            color: "rgb(231,0,69)",
                            fontSize: 10,
                            fontWeight: 800,
                            letterSpacing: 1.5,
                          }}
                        >
                          01
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 800,
                            fontSize: {
                              xs: 20,
                              md: 24,
                            },
                          }}
                        >
                          Our Mission
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 13.5,
                          sm: 14,
                          md: 15,
                        },
                        lineHeight: 1.75,
                      }}
                    >
                      To simplify property selling through a
                      mandate-driven approach, bringing clarity,
                      strategy, and the right buyers to every deal,
                      ensuring faster and more meaningful closures.
                    </Typography>
                  </Paper>
                </Box>
              </Box>

              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  flexDirection: {
                    xs: "column",
                    md: "row",
                  },
                  gap: {
                    xs: 3,
                    md: 6,
                    lg: 9,
                  },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: {
                      xs: 16,
                      md: "50%",
                    },
                    left: {
                      xs: 7,
                      md: "50%",
                    },
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    bgcolor: colors.navy,
                    border: "4px solid #F7FAFF",
                    boxShadow:
                      "0 3px 12px rgba(15,23,42,.25)",
                    transform: {
                      xs: "none",
                      md: "translate(-50%, -50%)",
                    },
                    zIndex: 5,
                  }}
                />

                <Box
                  sx={{
                    width: {
                      xs: "calc(100% - 35px)",
                      md: "calc(50% - 50px)",
                    },
                    ml: {
                      xs: 4,
                      md: 0,
                    },
                    order: {
                      xs: 1,
                      md: 1,
                    },
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      width: "100%",
                      p: {
                        xs: 2.5,
                        sm: 3,
                        md: 3.5,
                      },
                      borderRadius: {
                        xs: 3,
                        md: 4,
                      },
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(15,23,42,.07)",
                      boxShadow:
                        "0 18px 45px rgba(15,23,42,.07)",
                      position: "relative",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2,
                          bgcolor: "rgba(15,23,42,.06)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <VisibilityIcon
                          sx={{
                            color: colors.navy,
                            fontSize: 23,
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            color: colors.navy,
                            fontSize: 10,
                            fontWeight: 800,
                            letterSpacing: 1.5,
                          }}
                        >
                          02
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 800,
                            fontSize: {
                              xs: 20,
                              md: 24,
                            },
                          }}
                        >
                          Our Vision
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      sx={{
                        color: colors.slate,
                        fontSize: {
                          xs: 13.5,
                          sm: 14,
                          md: 15,
                        },
                        lineHeight: 1.75,
                      }}
                    >
                      To redefine real estate selling in Pune by
                      becoming the most trusted mandate partner —
                      known not for volume, but for consistent,
                      high-quality deal execution.
                    </Typography>
                  </Paper>
                </Box>

                <Box
                  sx={{
                    width: {
                      xs: "calc(100% - 35px)",
                      md: "calc(50% - 50px)",
                    },
                    ml: {
                      xs: 4,
                      md: 0,
                    },
                    order: {
                      xs: 2,
                      md: 2,
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      maxWidth: {
                        xs: 320,
                        sm: 380,
                        md: 430,
                        lg: 470,
                      },
                      mx: {
                        xs: "auto",
                        md: "auto",
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src="/assets/Vision5.jpg"
                      alt="JFS Realty Vision"
                      loading="lazy"
                      sx={{
                        display: "block",
                        width: "100%",
                        height: {
                          xs: 180,
                          sm: 210,
                          md: 280,
                          lg: 310,
                        },
                        objectFit: "cover",
                        borderRadius: {
                          xs: 3,
                          md: 4,
                        },
                        boxShadow:
                          "0 18px 45px rgba(15,23,42,.12)",
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  flexDirection: {
                    xs: "column",
                    md: "row",
                  },
                  gap: {
                    xs: 3,
                    md: 6,
                    lg: 9,
                  },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: {
                      xs: 16,
                      md: "50%",
                    },
                    left: {
                      xs: 7,
                      md: "50%",
                    },
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    bgcolor: "rgb(231,0,69)",
                    border: "4px solid #F7FAFF",
                    boxShadow:
                      "0 3px 12px rgba(231,0,69,.3)",
                    transform: {
                      xs: "none",
                      md: "translate(-50%, -50%)",
                    },
                    zIndex: 5,
                  }}
                />

                <Box
                  sx={{
                    width: {
                      xs: "calc(100% - 35px)",
                      md: "calc(50% - 50px)",
                    },
                    ml: {
                      xs: 4,
                      md: 0,
                    },
                    order: {
                      xs: 1,
                      md: 1,
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      maxWidth: {
                        xs: 320,
                        sm: 380,
                        md: 430,
                        lg: 470,
                      },
                      mx: "auto",
                    }}
                  >
                    <Box
                      component="img"
                      src="/assets/Value4.jpg"
                      alt="JFS Realty Values"
                      loading="lazy"
                      sx={{
                        display: "block",
                        width: "100%",
                        height: {
                          xs: 180,
                          sm: 210,
                          md: 280,
                          lg: 310,
                        },
                        objectFit: "cover",
                        borderRadius: {
                          xs: 3,
                          md: 4,
                        },
                        boxShadow:
                          "0 18px 45px rgba(15,23,42,.12)",
                      }}
                    />
                  </Box>
                </Box>

                <Box
                  sx={{
                    width: {
                      xs: "calc(100% - 35px)",
                      md: "calc(50% - 50px)",
                    },
                    ml: {
                      xs: 4,
                      md: 0,
                    },
                    order: {
                      xs: 2,
                      md: 2,
                    },
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      width: "100%",
                      p: {
                        xs: 2.5,
                        sm: 3,
                        md: 3.5,
                      },
                      borderRadius: {
                        xs: 3,
                        md: 4,
                      },
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(15,23,42,.07)",
                      boxShadow:
                        "0 18px 45px rgba(15,23,42,.07)",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2,
                          bgcolor: "rgba(231,0,69,.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <HubIcon
                          sx={{
                            color: "rgb(231,0,69)",
                            fontSize: 23,
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            color: "rgb(231,0,69)",
                            fontSize: 10,
                            fontWeight: 800,
                            letterSpacing: 1.5,
                          }}
                        >
                          03
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 800,
                            fontSize: {
                              xs: 20,
                              md: 24,
                            },
                          }}
                        >
                          Our Values
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: {
                          xs: "1fr",
                          sm: "repeat(2, 1fr)",
                          md: "repeat(2, 1fr)",
                        },
                        gap: {
                          xs: 1,
                          sm: 1.2,
                          md: 1.3,
                        },
                      }}
                    >
                      {[
                        {
                          title: "Ownership",
                          text: "We take responsibility for every mandate we handle.",
                        },
                        {
                          title: "Clarity",
                          text: "Transparent pricing, honest communication, no noise.",
                        },
                        {
                          title: "Focus",
                          text: "Fewer properties, stronger results.",
                        },
                        {
                          title: "Insight-Driven",
                          text: "Decisions backed by real market understanding.",
                        },
                        {
                          title: "Trust",
                          text: "Built through consistency, not promises.",
                        },
                      ].map((item) => (
                        <Box
                          key={item.title}
                          sx={{
                            display: "flex",
                            gap: 1,
                            alignItems: "flex-start",
                            p: {
                              xs: 1.2,
                              sm: 1.3,
                              md: 1.4,
                            },
                            borderRadius: 2,
                            bgcolor: "#F8FAFC",
                            border: "1px solid rgba(15,23,42,.06)",
                            minWidth: 0,
                          }}
                        >
                          <Box
                            sx={{
                              width: 7,
                              height: 7,
                              borderRadius: "50%",
                              bgcolor: "rgb(231,0,69)",
                              mt: 0.7,
                              flexShrink: 0,
                            }}
                          />

                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              sx={{
                                color: colors.navy,
                                fontWeight: 800,
                                fontSize: {
                                  xs: 12,
                                  sm: 12.5,
                                  md: 13,
                                },
                                lineHeight: 1.3,
                                mb: 0.2,
                              }}
                            >
                              {item.title}
                            </Typography>

                            <Typography
                              sx={{
                                color: colors.slate,
                                fontSize: {
                                  xs: 11,
                                  sm: 11.5,
                                  md: 12,
                                },
                                lineHeight: 1.4,
                              }}
                            >
                              {item.text}
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Paper>
                </Box>
              </Box>
            </Stack>
          </Box>
        </Container>
      </Box>


      {/* About the Founder */}

        <Box
        sx={{
          position: "relative",
          background: `
            radial-gradient(
              circle at left center,
              rgba(59,130,246,.12),
              transparent 38%
            ),
            radial-gradient(
              circle at right center,
              rgba(239,68,68,.07),
              transparent 38%
            ),
            linear-gradient(
              180deg,
              #F7FAFF 0%,
              #F2F7FF 35%,
              #EEF5FF 70%,
              #F8FBFF 100%
            )
          `,
          py: {
            xs: 3,
            sm: 3,
            md: 5,
          },
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -180,
            right: -160,
            width: {
              xs: 260,
              md: 420,
            },
            height: {
              xs: 260,
              md: 420,
            },
            borderRadius: "50%",
            background: "rgba(239,68,68,.06)",
            filter: "blur(100px)",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: -180,
            left: -160,
            width: {
              xs: 280,
              md: 450,
            },
            height: {
              xs: 280,
              md: 450,
            },
            borderRadius: "50%",
            background: "rgba(37,99,235,.07)",
            filter: "blur(110px)",
            pointerEvents: "none",
          }}
        />

        {/* =========================
            CONTENT
        ========================== */}

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1250,
            mx: "auto",
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },
          }}
        >
          {/* =========================
              SECTION HEADING
          ========================== */}

          <Box
            sx={{
              textAlign: "center",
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
              About the Founder
            </Typography>

            <Typography
              sx={{
                color: colors.navy,
                fontWeight: 800,
                // fontFamily: "Georgia, serif",
                fontSize: {
                  xs: 20,
                  sm: 25,
                  md: 35,
                  lg: 35,
                },
                lineHeight: 1.15,
              }}
            >
              The Mind Behind the Mandates
            </Typography>
          </Box>



          <Grid
            container
            spacing={{
              xs: 3,
              sm: 4,
              md: 5,
            }}
            sx={{
              width: "100%",
              justifyContent: "center",
            }}
          >
            {[
              {
              name: "Dilip Kumar Yadav",
              designation: "Founder & Managing Director",
              image: "/assets/dilip_kumar.webp",
              details:
                "With a proven track record of driving over ₹2,000+ crore in sales, Dilip Kumar Yadav brings sharp market insight, strategic positioning and precise execution to every mandate.",
            },
            {
              name: "Amol Dagale",
              designation: "Joint Managing Director",
              image: "/assets/amol_dagale.webp",
              details:
                "Focused on building strong client relationships, understanding market opportunities and ensuring every mandate receives the right attention.",
            },
            {
              name: "Nilesh Palresha",
              designation: "Joint Managing Director",
              image: "/assets/sachin2.png",
              details:
                "Driving business excellence and delivering successful projects with innovative strategies.",
            },
            ].map((member, index) => {
              const [flipped, setFlipped] = useState(false);

              return (
                <Grid
                  key={member.name + index}
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 4,
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      maxWidth: {
                        xs: 360,
                        sm: "100%",
                        md: 370,
                      },
                      mx: "auto",
                      perspective: "1200px",
                      cursor: "pointer",
                    }}
                    onMouseEnter={() => setFlipped(true)}
                    onMouseLeave={() => setFlipped(false)}
                    onClick={() => setFlipped((prev) => !prev)}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        height: {
                          xs: 430,
                          sm: 450,
                          md: 470,
                        },
                        transformStyle: "preserve-3d",
                        transition:
                          "transform .7s cubic-bezier(.4,.2,.2,1)",
                        transform: flipped
                          ? "rotateY(180deg)"
                          : "rotateY(0deg)",
                      }}
                    >

                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          bgcolor: "#FFFFFF",
                          border:
                            "1px solid rgba(15,23,42,.07)",
                          borderRadius: {
                            xs: 3,
                            md: 4,
                          },
                          overflow: "hidden",
                          boxShadow:
                            "0 18px 45px rgba(15,23,42,.10)",
                        }}
                      >
                        {/* Image */}

                        <Box
                          sx={{
                            position: "relative",
                            width: "100%",
                            height: {
                              xs: 430,
                              sm: 450,
                              md: 470,
                            },
                            overflow: "hidden",
                          }}
                        >
                          <Box
                            component="img"
                            src={member.image}
                            alt={member.name}
                            loading="lazy"
                            sx={{
                              display: "block",
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              objectPosition: "center top",
                              transition:
                                "transform .6s ease",
                            }}
                          />



                          <Box
                            sx={{
                              position: "absolute",
                              inset: 0,
                              background:
                                "linear-gradient(to top, rgba(15,23,42,.72) 0%, rgba(15,23,42,.12) 45%, rgba(15,23,42,0) 70%)",
                            }}
                          />

                          <Box
                            sx={{
                              position: "absolute",
                              left: 20,
                              right: 20,
                              bottom: 20,
                            }}
                          >
                            <Typography
                              sx={{
                                color: "#FFFFFF",
                                fontWeight: 800,
                                fontSize: {
                                  xs: 21,
                                  md: 23,
                                },
                                lineHeight: 1.2,
                              }}
                            >
                              {member.name}
                            </Typography>

                            <Typography
                              sx={{
                                color:
                                  "rgba(255,255,255,.88)",
                                fontSize: {
                                  xs: 11,
                                  md: 12,
                                },
                                fontWeight: 700,
                                letterSpacing: 1,
                                textTransform:
                                  "uppercase",
                                mt: 0.7,
                              }}
                            >
                              {member.designation}
                            </Typography>

                            <Box
                              sx={{
                                width: 35,
                                height: 2,
                                bgcolor:
                                  "rgb(231,0,69)",
                                mt: 1.2,
                              }}
                            />
                          </Box>
                        </Box>
                      </Box>


                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          backfaceVisibility:
                            "hidden",
                          WebkitBackfaceVisibility:
                            "hidden",
                          transform:
                            "rotateY(180deg)",
                          bgcolor: "#FFFFFF",
                          border:
                            "1px solid rgba(15,23,42,.07)",
                          borderRadius: {
                            xs: 3,
                            md: 4,
                          },
                          overflow: "hidden",
                          boxShadow:
                            "0 18px 45px rgba(15,23,42,.10)",
                        }}
                      >
                        {/* Top accent */}

                        {/* <Box
                          sx={{
                            height: 5,
                            width: "100%",
                            bgcolor:
                              "rgb(231,0,69)",
                          }}
                        /> */}

                        <Box
                          sx={{
                            height:
                              "calc(100% - 5px)",
                            display: "flex",
                            flexDirection:
                              "column",
                            justifyContent:
                              "space-between",
                            p: {
                              xs: 2.5,
                              md: 3,
                            },
                          }}
                        >
                          <Box>

                            {/* Name */}

                            <Typography
                              sx={{
                                color: colors.navy,
                                fontWeight: 800,
                                fontSize: {
                                  xs: 22,
                                  md: 25,
                                },
                                lineHeight: 1.25,
                              }}
                            >
                              {member.name}
                            </Typography>

                            {/* Designation */}

                            <Typography
                              sx={{
                                color:
                                  "rgb(231,0,69)",
                                fontWeight: 700,
                                fontSize: 11,
                                letterSpacing: 1,
                                textTransform:
                                  "uppercase",
                                mt: 0.7,
                              }}
                            >
                              {member.designation}
                            </Typography>

                            <Box
                              sx={{
                                width: 40,
                                height: 2,
                                bgcolor:
                                  "rgb(231,0,69)",
                                mt: 1.5,
                                mb: 2.5,
                              }}
                            />

                            {/* Details */}

                            <Typography
                              sx={{
                                color: colors.slate,
                                fontSize: {
                                  xs: 13.5,
                                  md: 14,
                                },
                                lineHeight: 1.8,
                              }}
                            >
                              {member.details}
                            </Typography>
                          </Box>

                        
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Box>

      </Box>

      {/*  Award and Certification */}
      <Box
        sx={{
          position: "relative",
          background: `
            radial-gradient(
              circle at left center,
              rgba(59,130,246,.12),
              transparent 38%
            ),
            radial-gradient(
              circle at right center,
              rgba(239,68,68,.07),
              transparent 38%
            ),
            linear-gradient(
              180deg,
              #F7FAFF 0%,
              #F2F7FF 35%,
              #EEF5FF 70%,
              #F8FBFF 100%
            )
          `,
          py: {
            xs: 3,
            sm: 3,
            md: 5,
          },
          overflow: "hidden",
        }}
      >
        {/* Background - Top Right Glow */}
        <Box
          sx={{
            position: "absolute",
            top: -180,
            right: -160,
            width: {
              xs: 260,
              md: 420,
            },
            height: {
              xs: 260,
              md: 420,
            },
            borderRadius: "50%",
            background: "rgba(239,68,68,.06)",
            filter: "blur(100px)",
            pointerEvents: "none",
          }}
        />

        {/* Background - Bottom Left Glow */}
        <Box
          sx={{
            position: "absolute",
            bottom: -180,
            left: -160,
            width: {
              xs: 280,
              md: 450,
            },
            height: {
              xs: 280,
              md: 450,
            },
            borderRadius: "50%",
            background: "rgba(37,99,235,.07)",
            filter: "blur(110px)",
            pointerEvents: "none",
          }}
        />

        {/* Same Background - Right Glow */}
        <Box
          sx={{
            position: "absolute",
            top: {
              xs: 40,
              md: 80,
            },
            right: {
              xs: -100,
              md: -180,
            },
            width: {
              xs: 220,
              md: 380,
            },
            height: {
              xs: 220,
              md: 380,
            },
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(231,0,69,.10) 0%, rgba(231,0,69,0) 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Same Background - Left Glow */}
        <Box
          sx={{
            position: "absolute",
            bottom: {
              xs: 0,
              md: -80,
            },
            left: {
              xs: -100,
              md: -180,
            },
            width: {
              xs: 220,
              md: 360,
            },
            height: {
              xs: 220,
              md: 360,
            },
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(15,23,42,.06) 0%, rgba(15,23,42,0) 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Main Content */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1250,
            mx: "auto",
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },
          }}
        >
          {/* Section Heading */}
          <Box
            sx={{
              textAlign: "center",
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
              Awards & Certifications
            </Typography>

            <Typography
              sx={{
                color: colors.navy,
                fontWeight: 800,
                fontSize: {
                  xs: 20,
                  sm: 25,
                  md: 35,
                  lg: 35,
                },
                lineHeight: 1.15,
              }}
            >
              Recognition That Speaks
            </Typography>

            <Typography
              sx={{
                maxWidth: 680,
                mx: "auto",
                mt: 2,
                color: colors.slate,
                fontSize: {
                  xs: 13.5,
                  md: 15,
                },
                lineHeight: 1.8,
              }}
            >
              Our commitment to excellence has been recognised through
              industry awards and certifications that reflect our
              dedication to results, trust and quality.
            </Typography>
          </Box>

          {/* Awards */}
          <Grid
            container
            spacing={{
              xs: 3,
              sm: 4,
              md: 5,
            }}
            justifyContent="center"
          >
            {[
              {
                title: "Best Marketer of the Year",
                organization: "Real Estate Excellence Awards",
                year: "2024",
                image: null,
                icon: EmojiEventsOutlinedIcon,
              },
              {
                title: "Excellence in Real Estate",
                organization: "Realty Leadership Awards",
                year: "2024",
                image: null,
                icon: WorkspacePremiumOutlinedIcon,
              },
              {
                title: "Outstanding Sales Achievement",
                organization: "Property Industry Awards",
                year: "2023",
                image: null,
                icon: AssignmentTurnedInOutlinedIcon,
              },
            ].map((award, index) => {
              const AwardIcon = award.icon;

              return (
                <Grid
                  key={`${award.title}-${index}`}
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 4,
                  }}
                >
                  <Box
                    sx={{
                      height: "100%",
                    }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        height: "100%",
                        overflow: "hidden",
                        bgcolor: "#FFFFFF",
                        border:
                          "1px solid rgba(15,23,42,.07)",
                        borderRadius: {
                          xs: 3,
                          md: 4,
                        },
                        boxShadow:
                          "0 18px 45px rgba(15,23,42,.08)",
                        transition:
                          "transform .35s ease, box-shadow .35s ease",
                        "&:hover": {
                          transform: "translateY(-7px)",
                          boxShadow:
                            "0 25px 55px rgba(15,23,42,.13)",
                        },
                      }}
                    >
                      {/* Award Visual Area */}
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          height: {
                            xs: 250,
                            sm: 270,
                            md: 290,
                          },
                          bgcolor: "#F8FAFC",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          overflow: "hidden",
                        }}
                      >
                        {award.image ? (
                          <Box
                            component="img"
                            src={award.image}
                            alt={award.title}
                            loading="lazy"
                            sx={{
                              display: "block",
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                              p: 3,
                            }}
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                              const fallback =
                                event.currentTarget.parentElement?.querySelector(
                                  ".award-fallback-icon"
                                );

                              if (fallback) {
                                fallback.style.display = "flex";
                              }
                            }}
                          />
                        ) : null}

                        {/* Fallback Icon */}
                        <Box
                          className="award-fallback-icon"
                          sx={{
                            display: award.image
                              ? "none"
                              : "flex",
                            width: {
                              xs: 125,
                              md: 145,
                            },
                            height: {
                              xs: 125,
                              md: 145,
                            },
                            borderRadius: "50%",
                            bgcolor: "#FFFFFF",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow:
                              "0 10px 30px rgba(15,23,42,.10)",
                          }}
                        >
                          <AwardIcon
                            sx={{
                              fontSize: {
                                xs: 62,
                                md: 72,
                              },
                              color: "rgb(231,0,69)",
                            }}
                          />
                        </Box>

                        {/* Award Number */}
                        <Box
                          sx={{
                            position: "absolute",
                            top: 14,
                            left: 14,
                            width: 34,
                            height: 34,
                            borderRadius: "50%",
                            bgcolor:
                              "rgba(255,255,255,.96)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow:
                              "0 5px 18px rgba(0,0,0,.12)",
                          }}
                        >
                          <Typography
                            sx={{
                              color: "rgb(231,0,69)",
                              fontSize: 11,
                              fontWeight: 800,
                            }}
                          >
                            0{index + 1}
                          </Typography>
                        </Box>

                        {/* Year */}
                        <Box
                          sx={{
                            position: "absolute",
                            bottom: 14,
                            right: 14,
                            px: 1.4,
                            py: 0.6,
                            bgcolor:
                              "rgba(255,255,255,.96)",
                            borderRadius: 2,
                            boxShadow:
                              "0 5px 15px rgba(0,0,0,.08)",
                          }}
                        >
                          <Typography
                            sx={{
                              color: colors.navy,
                              fontSize: 11,
                              fontWeight: 800,
                            }}
                          >
                            {award.year}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Award Details */}
                      <Box
                        sx={{
                          p: {
                            xs: 2.2,
                            sm: 2.5,
                            md: 3,
                          },
                        }}
                      >
                        <Typography
                          sx={{
                            color: colors.navy,
                            fontWeight: 800,
                            fontSize: {
                              xs: 17,
                              md: 19,
                            },
                            lineHeight: 1.3,
                            mb: 0.8,
                          }}
                        >
                          {award.title}
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.slate,
                            fontSize: {
                              xs: 12,
                              md: 13,
                            },
                            lineHeight: 1.5,
                          }}
                        >
                          {award.organization}
                        </Typography>

                        <Box
                          sx={{
                            width: 35,
                            height: 2,
                            bgcolor: "rgb(231,0,69)",
                            mt: 1.5,
                          }}
                        />
                      </Box>
                    </Paper>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Box>

      <DevelopersPartner/>


    </>
  );
}







import React from 'react'

const About = () => {
  return (
    <div>About</div>
  )
}

export default About