import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ExpandMoreIcon from "@mui/icons-material/ExpandCircleDownRounded";
import ExpandLessIcon from "@mui/icons-material/ExpandLessRounded";

const Services = () => {
  const serviceImages = [
    {
      src: "/assets/whatWeDeliver.webp",
      alt: "JFS Realty Property Services",
      label: "End-to-End Solutions",
    },
    {
      src: "/assets/Vision1.jpg",
      alt: "JFS Realty Real Estate Services",
      label: "Strategic Property Advisory",
    },
    {
      src: "/assets/Vision2.jpg",
      alt: "JFS Realty Property Marketing",
      label: "Property Marketing",
    },
    {
      src: "/assets/Vision3.jpg",
      alt: "JFS Realty Property Consultation",
      label: "Real Estate Consultation",
    },
  ];

    const [showAllServices, setShowAllServices] = useState(false);

  const services = [
    {
      title: "Residential Properties",
      description:
        "Helping buyers find homes that truly fit their needs while enabling sellers to close faster.",
      image:
        "https://jfsrealty.co.in/theme/dhara-jfin/img/resi.webp",
      points: [
        "Each property is positioned with the right pricing and audience targeting.",
        "Focus is on meaningful demand, not just enquiries.",
        "Helping buyers and sellers move toward confident closures.",
      ],
      tag: "Residential",
      expandable: true,
    },

    {
      title: "Commercial Properties",
      description:
        "High-potential commercial spaces backed by location intelligence and investment potential.",
      image:
        "https://jfsrealty.co.in/theme/dhara-jfin/img/comm.webp",
      points: [
        "From offices to retail, every deal is driven by location and business viability.",
        "Strong ROI outlooks guide the property selection process.",
        "Decisions are backed by market insight, not guesswork.",
      ],
      tag: "Commercial",
      expandable: true,
    },

    {
      title: "NA Plots Development & Selling",
      description:
        "From land conversion to market-ready plotted developments, every project is planned for usability and investment appeal.",
      image:
        "https://jfsrealty.co.in/theme/dhara-jfin/img/NA.webp",
      points: [
        "Managing the journey from land conversion to market-ready development.",
        "Projects are planned for maximum usability and investment appeal.",
        "Sales strategy focuses on faster absorption and better value realisation.",
      ],
      tag: "Land Development",
      expandable: false,
    },

    {
      title: "R-Zone Plots Development & Selling",
      description:
        "Residential-zone developments positioned for future appreciation and strong end-user demand.",
      image:
        "https://jfsrealty.co.in/theme/dhara-jfin/img/R-zone.webp",
      points: [
        "Identifying residential-zone plots in growth corridors.",
        "Every plot is positioned for long-term appreciation.",
        "Strategy balances development potential with strong marketability.",
      ],
      tag: "R-Zone",
      expandable: false,
    },

    {
      title: "Agricultural Land Development & Selling",
      description:
        "Transforming agricultural land into structured and accessible investment opportunities.",
      image:
        "https://jfsrealty.co.in/theme/dhara-jfin/img/agri.webp",
      points: [
        "Transforming agricultural land into structured investment opportunities.",
        "Clear positioning and right targeting make assets more accessible.",
        "Buyers see both present value and future potential.",
      ],
      tag: "Agricultural Land",
      expandable: false,
    },

    {
      title: "Land Acquisition",
      description:
        "Sourcing strategically located land parcels aligned with project feasibility and future growth.",
      image:
        "https://jfsrealty.co.in/theme/dhara-jfin/img/land.webp",
      points: [
        "Sourcing land aligned with project feasibility and location growth.",
        "Every acquisition is backed by due diligence and market understanding.",
        "Focus remains on securing land that delivers long-term returns.",
      ],
      tag: "Acquisition",
      expandable: false,
    },

    {
      title: "Marketing Strategies",
      description:
        "Performance-driven real estate marketing designed to attract serious buyers and generate meaningful conversions.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
      points: [
        "Designing campaigns that go beyond visibility and drive conversions.",
        "Digital and on-ground efforts are targeted and intentional.",
        "The goal is to reach the right buyer at the right time.",
      ],
      tag: "Marketing",
      expandable: false,
    },

    {
      title: "Assistance in Raising Funds for Projects",
      description:
        "Connecting developers with the right financial partners and investors for smoother project execution.",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
      points: [
        "Connecting developers with suitable financial partners and investors.",
        "Helping reduce financial gaps during project execution.",
        "Funding strategies are aligned with project scale and timelines.",
      ],
      tag: "Project Funding",
      expandable: false,
    },

    {
      title: "Brand Development",
      description:
        "Building real estate brands that stand out through clear positioning, communication and market identity.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=80",
      points: [
        "Building brands that stand out in a crowded real estate market.",
        "Identity and communication are crafted with clarity and purpose.",
        "Stronger recall, trust and market positioning are the goal.",
      ],
      tag: "Brand Strategy",
      expandable: false,
    },

    {
      title: "CRM Management",
      description:
        "Structured CRM solutions for developer clients that streamline leads, follow-ups and customer interactions.",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80",
      points: [
        "Streamlining lead tracking, follow-ups and customer interactions.",
        "Structured CRM ensures no opportunity is missed.",
        "Better systems lead to faster and more efficient closures.",
      ],
      tag: "Developer Service",
      expandable: false,
    },
  ];

  const visibleServices = showAllServices
    ? services
    : services.slice(0, 3);

  const [currentImage, setCurrentImage] = useState(0);
  const [nextImage, setNextImage] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex =
        (currentImage + 1) % serviceImages.length;

      setNextImage(nextIndex);
      setIsAnimating(true);

      const animationTimer = setTimeout(() => {
        setCurrentImage(nextIndex);
        setNextImage(null);
        setIsAnimating(false);
      }, 1500);

      return () => clearTimeout(animationTimer);
    }, 4500);

    return () => clearInterval(interval);
  }, [currentImage, serviceImages.length]);

  const handleApplyNow = () => {
    window.location.href = "/contact";
  };

  return (
    <>
     <Box
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",

        background: `
          radial-gradient(
            circle at left center,
            rgba(59,130,246,.10),
            transparent 38%
          ),
          radial-gradient(
            circle at right center,
            rgba(231,0,69,.07),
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
          xs: 2,
          sm: 3,
          md: 4,
          lg: 4,
        },
      }}
    >
      {/* =====================================================
          BACKGROUND GLOW - RIGHT
      ===================================================== */}

      <Box
        sx={{
          position: "absolute",
          top: -150,
          right: -180,
          width: {
            xs: 240,
            md: 420,
          },
          height: {
            xs: 240,
            md: 420,
          },
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(231,0,69,.10) 0%, rgba(231,0,69,0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* =====================================================
          BACKGROUND GLOW - LEFT
      ===================================================== */}

      <Box
        sx={{
          position: "absolute",
          bottom: -170,
          left: -180,
          width: {
            xs: 260,
            md: 440,
          },
          height: {
            xs: 260,
            md: 440,
          },
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(15,23,42,.06) 0%, rgba(15,23,42,0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* =====================================================
            CENTERED SECTION TITLE
        ===================================================== */}

        <Box
          sx={{
            textAlign: "center",
            maxWidth: 900,
            mx: "auto",
            mb: {
              xs: 2,
              sm: 4,
              md: 5,
            },
          }}
        >
          {/* Small Label */}

          <Typography
            sx={{
              color: "rgb(231,0,69)",
              fontSize: {
                xs: 10,
                sm: 11,
                md: 12,
              },
              fontWeight: 800,
              letterSpacing: 2.8,
              textTransform: "uppercase",
              mb: 1.2,
            }}
          >
            Our Services
          </Typography>

          {/* Main Heading */}

          <Typography
            sx={{
              color: "#172554",
              fontWeight: 800,
              fontSize: {
                xs: 20,
                sm: 25,
                md: 40,
                lg: 40,
              },
              lineHeight: 1.08,
              letterSpacing: "-1.8px",
            }}
          >
            What We Deliver
          </Typography>

          {/* Accent */}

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

          {/* Intro */}

          <Typography
            sx={{
              maxWidth: 720,
              mx: "auto",
              mt: 2.5,
              color: "#64748B",
              fontSize: {
                xs: 13.5,
                sm: 14.5,
                md: 16,
              },
              lineHeight: 1.85,
            }}
          >
            At JFS Realty, end-to-end real estate solutions are
            crafted with precision and discretion. From
            acquisition to closure, every move is strategically
            elevated.
          </Typography>
        </Box>

        {/* =====================================================
            CONTENT + IMAGE
        ===================================================== */}

        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              md: "0.9fr 1.1fr",
            },

            alignItems: "center",

            gap: {
              xs: 4,
              sm: 5,
              md: 6,
              lg: 8,
            },
          }}
        >
          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <Box
            sx={{
              maxWidth: {
                xs: "100%",
                md: 500,
              },
            }}
          >
            {/* Small Heading */}

            <Typography
              sx={{
                color: "rgb(231,0,69)",
                fontSize: {
                  xs: 9,
                  md: 10,
                },
                fontWeight: 800,
                letterSpacing: 1.8,
                textTransform: "uppercase",
                mb: 0.8,
              }}
            >
              More Than Just Property
            </Typography>

            {/* Important Heading */}

            <Typography
              sx={{
                color: "#172554",
                fontWeight: 800,
                fontSize: {
                  xs: 20,
                  sm: 22,
                  md: 28,
                  lg: 30,
                },
                lineHeight: 1.12,
                letterSpacing: "-0.8px",
                mb: 1.5,
              }}
            >
              Every Move Is{" "}
              <Box
                component="span"
                sx={{
                  color: "rgb(231,0,69)",
                }}
              >
                Strategically Elevated.
              </Box>
            </Typography>

            {/* Description */}

            <Typography
              sx={{
                color: "#64748B",
                fontSize: {
                  xs: 13,
                  sm: 14,
                  md: 14.5,
                },
                lineHeight: 1.7,
                mb: 2.2,
                maxWidth: 500,
              }}
            >
              Whether you are acquiring, selling, marketing or
              evaluating a property, JFS Realty brings together
              market intelligence, strategic positioning and
              disciplined execution to make every transaction
              more effective.
            </Typography>

            {/* =================================================
                IMPORTANT POINTS
            ================================================= */}

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.2,
                mb: 2.5,
              }}
            >
              {/* Point 1 */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1.2,
                }}
              >
                <Box
                  sx={{
                    flexShrink: 0,

                    width: 27,
                    height: 27,

                    borderRadius: "50%",

                    bgcolor: "rgba(231,0,69,.08)",

                    border:
                      "1px solid rgba(231,0,69,.12)",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    color: "rgb(231,0,69)",

                    fontSize: 10,
                    fontWeight: 800,
                  }}
                >
                  01
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: "#172554",
                      fontWeight: 800,

                      fontSize: {
                        xs: 13,
                        md: 14,
                      },

                      mb: 0.15,
                    }}
                  >
                    Strategic Property Advisory
                  </Typography>

                  <Typography
                    sx={{
                      color: "#64748B",

                      fontSize: {
                        xs: 11.5,
                        md: 12,
                      },

                      lineHeight: 1.45,
                    }}
                  >
                    Data-driven guidance to identify the right
                    property and opportunity.
                  </Typography>
                </Box>
              </Box>

              {/* Point 2 */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1.2,
                }}
              >
                <Box
                  sx={{
                    flexShrink: 0,

                    width: 27,
                    height: 27,

                    borderRadius: "50%",

                    bgcolor: "rgba(231,0,69,.08)",

                    border:
                      "1px solid rgba(231,0,69,.12)",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    color: "rgb(231,0,69)",

                    fontSize: 10,
                    fontWeight: 800,
                  }}
                >
                  02
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: "#172554",
                      fontWeight: 800,

                      fontSize: {
                        xs: 13,
                        md: 14,
                      },

                      mb: 0.15,
                    }}
                  >
                    High-Impact Property Marketing
                  </Typography>

                  <Typography
                    sx={{
                      color: "#64748B",

                      fontSize: {
                        xs: 11.5,
                        md: 12,
                      },

                      lineHeight: 1.45,
                    }}
                  >
                    Positioning and visibility designed to
                    attract serious buyers.
                  </Typography>
                </Box>
              </Box>

              {/* Point 3 */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1.2,
                }}
              >
                <Box
                  sx={{
                    flexShrink: 0,

                    width: 27,
                    height: 27,

                    borderRadius: "50%",

                    bgcolor: "rgba(231,0,69,.08)",

                    border:
                      "1px solid rgba(231,0,69,.12)",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    color: "rgb(231,0,69)",

                    fontSize: 10,
                    fontWeight: 800,
                  }}
                >
                  03
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: "#172554",
                      fontWeight: 800,

                      fontSize: {
                        xs: 13,
                        md: 14,
                      },
                      

                      mb: 0.15,
                    }}
                  >
                    Precision From Acquisition to Closure
                  </Typography>

                  <Typography
                    sx={{
                      color: "#64748B",

                      fontSize: {
                        xs: 11.5,
                        md: 12,
                      },

                      lineHeight: 1.45,
                    }}
                  >
                    A disciplined process that keeps every
                    stage clear, efficient and focused.
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* =================================================
                CTA
            ================================================= */}

            <Button
              variant="contained"
              onClick={handleApplyNow}
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: {
                  xs: 2.5,
                  md: 3,
                },

                py: {
                  xs: 1,
                  md: 1.15,
                },

                borderRadius: 1.8,

                bgcolor: "rgb(231,0,69)",
                color: "#FFFFFF",

                fontWeight: 800,

                fontSize: {
                  xs: 12,
                  md: 13,
                },

                textTransform: "none",

                boxShadow:
                  "0 8px 20px rgba(231,0,69,.18)",

                transition: "all .25s ease",

                "&:hover": {
                  bgcolor: "rgb(205,0,61)",
                  transform: "translateY(-2px)",
                  boxShadow:
                    "0 12px 25px rgba(231,0,69,.25)",
                },
              }}
            >
              Apply Now
            </Button>
          </Box>

          {/* =================================================
              RIGHT IMAGE
          ================================================= */}

          <Box
            sx={{
              position: "relative",
              width: "100%",
              maxWidth: 600,
              mx: "auto",
            }}
          >
            {/* Top Decorative Shape */}

            <Box
              sx={{
                position: "absolute",

                top: {
                  xs: -8,
                  md: -14,
                },

                right: {
                  xs: -8,
                  md: -14,
                },

                width: {
                  xs: 65,
                  md: 100,
                },

                height: {
                  xs: 65,
                  md: 100,
                },

                border:
                  "1px solid rgba(231,0,69,.22)",

                borderRadius: 2.5,

                zIndex: 0,
              }}
            />

            {/* Bottom Decorative Shape */}

            <Box
              sx={{
                position: "absolute",

                bottom: {
                  xs: -8,
                  md: -14,
                },

                left: {
                  xs: -8,
                  md: -14,
                },

                width: {
                  xs: 70,
                  md: 105,
                },

                height: {
                  xs: 70,
                  md: 105,
                },

                border:
                  "1px solid rgba(15,23,42,.12)",

                borderRadius: 2.5,

                zIndex: 0,
              }}
            />

            {/* =================================================
                IMAGE FRAME
            ================================================= */}

            <Box
              sx={{
                position: "relative",

                zIndex: 1,

                width: "100%",

                height: {
                  xs: 280,
                  sm: 330,
                  md: 400,
                  lg: 430,
                },

                overflow: "hidden",

                borderRadius: {
                  xs: 2.5,
                  md: 3.5,
                },

                bgcolor: "#E2E8F0",

                boxShadow:
                  "0 20px 45px rgba(15,23,42,.14)",
              }}
            >
              {/* =================================================
                  CURRENT IMAGE
              ================================================= */}

              <Box
                component="img"
                src={serviceImages[currentImage].src}
                alt={serviceImages[currentImage].alt}
                sx={{
                  position: "absolute",
                  inset: 0,

                  width: "100%",
                  height: "100%",

                  display: "block",

                  objectFit: "cover",
                  objectPosition: "center",

                  zIndex: 1,
                }}
              />

              {/* =================================================
                  NEW IMAGE
                  LEFT → FULL POSITION
              ================================================= */}

              {nextImage !== null && (
                <Box
                  component="img"
                  src={serviceImages[nextImage].src}
                  alt={serviceImages[nextImage].alt}
                  sx={{
                    position: "absolute",

                    top: "50%",
                    left: 0,

                    width: "100%",
                    height: "100%",

                    display: "block",

                    objectFit: "cover",
                    objectPosition: "center",

                    transformOrigin:
                      "left center",

                    zIndex: 2,

                    animation:
                      "serviceImageSlideGrow 1.5s cubic-bezier(.22,.61,.36,1) forwards",

                    "@keyframes serviceImageSlideGrow": {
                      "0%": {
                        transform:
                          "translate(-72%, -50%) scale(.28)",
                        opacity: 0.95,
                      },

                      "20%": {
                        transform:
                          "translate(-48%, -50%) scale(.38)",
                        opacity: 1,
                      },

                      "55%": {
                        transform:
                          "translate(-18%, -50%) scale(.70)",
                        opacity: 1,
                      },

                      "100%": {
                        transform:
                          "translate(0%, -50%) scale(1)",
                        opacity: 1,
                      },
                    },
                  }}
                />
              )}

              {/* =================================================
                  DARK OVERLAY
              ================================================= */}

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,

                  zIndex: 3,

                  background: `
                    linear-gradient(
                      to top,
                      rgba(15,23,42,.70) 0%,
                      rgba(15,23,42,.15) 48%,
                      rgba(15,23,42,0) 75%
                    )
                  `,

                  pointerEvents: "none",
                }}
              />

              {/* =================================================
                  IMAGE TITLE
              ================================================= */}

              <Box
                sx={{
                  position: "absolute",

                  left: {
                    xs: 16,
                    sm: 20,
                    md: 24,
                  },

                  bottom: {
                    xs: 16,
                    sm: 20,
                    md: 22,
                  },

                  zIndex: 4,
                }}
              >
                <Typography
                  sx={{
                    color: "#FFFFFF",

                    fontSize: {
                      xs: 9,
                      md: 10,
                    },

                    fontWeight: 700,

                    letterSpacing: 1.7,

                    textTransform: "uppercase",

                    mb: 0.5,
                  }}
                >
                  JFS Realty
                </Typography>

                <Typography
                  sx={{
                    color: "#FFFFFF",

                    fontWeight: 800,

                    fontSize: {
                      xs: 18,
                      sm: 21,
                      md: 25,
                    },

                    lineHeight: 1.15,

                    maxWidth: 380,
                  }}
                >
                  {serviceImages[currentImage].label}
                </Typography>

                <Box
                  sx={{
                    width: 32,
                    height: 2,

                    bgcolor: "rgb(231,0,69)",

                    mt: 1,
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>

      <Box
        sx={{
          mt: 0,
          pt: {
            xs: 3,
            md: 2,
          },
          pb: {
            xs: 8,
            md: 5,
          },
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
        {/* =========================================
            BACKGROUND GLOWS
        ========================================= */}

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
            width: {
              xs: 280,
              md: 360,
            },
            height: {
              xs: 280,
              md: 360,
            },
            borderRadius: "50%",
            background: "rgba(37,99,235,.08)",
            filter: "blur(110px)",
            pointerEvents: "none",
          }}
        />

        {/* Same JFS background right glow */}
        <Box
          sx={{
            position: "absolute",
            top: {
              xs: 80,
              md: 120,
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
              "radial-gradient(circle, rgba(231,0,69,.08) 0%, rgba(231,0,69,0) 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Same JFS background left glow */}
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

        {/* =========================================
            CONTENT CONTAINER
        ========================================= */}

        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 1,
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },
          }}
        >
          {/* =========================================
              SECTION HEADING
          ========================================= */}

          <Box
            sx={{
              textAlign: "center",
              mb: {
                xs: 4,
                md: 6,
                lg: 7,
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
              What We Sell
            </Typography>

            <Typography
              sx={{
                color: "#172554",
                fontWeight: 800,
                fontSize: {
                  xs: 20,
                  sm: 22,
                  md: 30,
                  lg: 30,
                },
                lineHeight: 1.15,
              }}
            >
              What We Sell (And Sell Well)
            </Typography>

            <Box
              sx={{
                width: 55,
                height: 3,
                bgcolor: "rgb(231,0,69)",
                mx: "auto",
                mt: 2,
                borderRadius: 2,
              }}
            />

            <Typography
              sx={{
                maxWidth: 760,
                mx: "auto",
                mt: 2,
                color: "#64748B",
                fontSize: {
                  xs: 13.5,
                  sm: 14.5,
                  md: 15.5,
                },
                lineHeight: 1.8,
              }}
            >
              From homes and commercial spaces to land development,
              acquisition, marketing and CRM solutions, JFS Realty
              delivers focused real estate services designed around
              stronger positioning, meaningful demand and better
              outcomes.
            </Typography>
          </Box>

        
          <Box>
            {/* =========================
                SERVICES GRID
            ========================= */}

            <Box
              sx={{
                display: "grid",

                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  lg: "repeat(3, 1fr)",
                },

                gap: {
                  xs: 2.5,
                  sm: 3,
                  md: 4,
                },

                alignItems: "stretch",
              }}
            >
              {visibleServices.map((service, index) => (
                <Box
                  key={`${service.title}-${index}`}
                  sx={{
                    height: "100%",

                    animation: showAllServices
                      ? "serviceCardReveal .55s ease both"
                      : "none",

                    "@keyframes serviceCardReveal": {
                      "0%": {
                        opacity: 0,
                        transform: "translateY(20px)",
                      },
                      "100%": {
                        opacity: 1,
                        transform: "translateY(0)",
                      },
                    },
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      position: "relative",
                      height: "100%",

                      display: "flex",
                      flexDirection: "column",

                      overflow: "hidden",

                      bgcolor: "rgba(255,255,255,.94)",

                      border:
                        "1px solid rgba(15,23,42,.07)",

                      borderRadius: {
                        xs: 3,
                        md: 4,
                      },

                      boxShadow:
                        "0 18px 45px rgba(15,23,42,.07)",

                      transition:
                        "transform .35s ease, box-shadow .35s ease, border-color .35s ease",

                      "&:hover": {
                        transform: "translateY(-7px)",

                        boxShadow:
                          "0 25px 55px rgba(15,23,42,.13)",

                        borderColor:
                          "rgba(231,0,69,.18)",

                        "& .service-image": {
                          transform: "scale(1.06)",
                        },

                        "& .service-arrow": {
                          transform: "translateX(4px)",
                        },
                      },
                    }}
                  >
                    {/* =========================
                        IMAGE
                    ========================= */}

                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",

                        height: {
                          xs: 210,
                          sm: 220,
                          md: 230,
                        },

                        overflow: "hidden",

                        bgcolor: "#E2E8F0",
                      }}
                    >
                      <Box
                        component="img"
                        className="service-image"
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        sx={{
                          display: "block",

                          width: "100%",
                          height: "100%",

                          objectFit: "cover",
                          objectPosition: "center",

                          transition:
                            "transform .65s cubic-bezier(.22,.61,.36,1)",
                        }}
                      />

                      {/* Image Overlay */}

                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,

                          background: `
                            linear-gradient(
                              to top,
                              rgba(15,23,42,.58) 0%,
                              rgba(15,23,42,.10) 55%,
                              rgba(15,23,42,0) 75%
                            )
                          `,
                        }}
                      />

                      {/* Tag */}

                      <Box
                        sx={{
                          position: "absolute",

                          right: 14,
                          top: 14,

                          px: 1.3,
                          py: 0.55,

                          borderRadius: 2,

                          bgcolor:
                            "rgba(255,255,255,.92)",

                          backdropFilter:
                            "blur(8px)",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#172554",
                            fontSize: 9.5,
                            fontWeight: 800,
                            letterSpacing: 0.7,
                            textTransform:
                              "uppercase",
                          }}
                        >
                          {service.tag}
                        </Typography>
                      </Box>

                      {/* Image Title */}

                      <Box
                        sx={{
                          position: "absolute",

                          left: 18,
                          right: 18,
                          bottom: 17,
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#FFFFFF",

                            fontWeight: 800,

                            fontSize: {
                              xs: 18,
                              md: 19,
                            },

                            lineHeight: 1.2,
                          }}
                        >
                          {service.title}
                        </Typography>
                      </Box>
                    </Box>

                    {/* =========================
                        CONTENT
                    ========================= */}

                    <Box
                      sx={{
                        p: {
                          xs: 2.2,
                          sm: 2.5,
                          md: 2.8,
                        },

                        display: "flex",
                        flexDirection: "column",

                        flex: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#172554",

                          fontWeight: 800,

                          fontSize: {
                            xs: 18,
                            md: 20,
                          },

                          lineHeight: 1.3,

                          mb: 1,
                        }}
                      >
                        {service.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#64748B",

                          fontSize: {
                            xs: 12.5,
                            md: 13.5,
                          },

                          lineHeight: 1.65,

                          mb: 1.8,
                        }}
                      >
                        {service.description}
                      </Typography>

                      {/* Accent */}

                      <Box
                        sx={{
                          width: 35,
                          height: 2,

                          bgcolor:
                            "rgb(231,0,69)",

                          mb: 1.8,
                        }}
                      />

                      {/* Points */}

                      <Box
                        component="ul"
                        sx={{
                          m: 0,
                          p: 0,
                          pl: 2,

                          color: "#64748B",

                          display: "flex",
                          flexDirection: "column",

                          gap: 1,
                        }}
                      >
                        {service.points.map(
                          (point, pointIndex) => (
                            <Box
                              component="li"
                              key={pointIndex}
                              sx={{
                                pl: 0.3,

                                fontSize: {
                                  xs: 12,
                                  md: 12.5,
                                },

                                lineHeight: 1.55,

                                "&::marker": {
                                  color:
                                    "rgb(231,0,69)",
                                },
                              }}
                            >
                              {point}
                            </Box>
                          )
                        )}
                      </Box>
                    </Box>
                  </Paper>
                </Box>
              ))}
            </Box>

            {/* =========================
                VIEW MORE / VIEW LESS
            ========================= */}

            {services.length > 3 && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mt: {
                    xs: 4,
                    md: 5,
                  },
                }}
              >
                <Button
                  onClick={() =>
                    setShowAllServices(
                      (prev) => !prev
                    )
                  }
                  endIcon={
                    showAllServices ? (
                      <ExpandLessIcon />
                    ) : (
                      <ExpandMoreIcon />
                    )
                  }
                  sx={{
                    minWidth: {
                      xs: 150,
                      sm: 175,
                    },

                    px: 3,
                    py: 1.25,

                    borderRadius: 2,

                    // bgcolor: "#FFFFFF",
                    // color: "#172554",
                    bgcolor: "rgb(231,0,69)",
                    color: "#FFFFFF",

                    border:
                      "1px solid rgba(15,23,42,.10)",

                    fontSize: {
                      xs: 12,
                      md: 13,
                    },

                    fontWeight: 800,

                    textTransform: "none",

                    boxShadow:
                      "0 8px 25px rgba(15,23,42,.06)",

                    transition:
                      "all .25s ease",

                    "&:hover": {
                      bgcolor:
                        "rgb(231,0,69)",

                      color: "#FFFFFF",

                      borderColor:
                        "rgb(231,0,69)",

                      transform:
                        "translateY(-2px)",

                      boxShadow:
                        "0 12px 28px rgba(231,0,69,.20)",
                    },
                  }}
                >
                  {showAllServices
                    ? "View Less"
                    : "View More"}
                </Button>
              </Box>
            )}
          </Box>
          
        </Container>
      </Box>
    </>
   
  );
};

export default Services;