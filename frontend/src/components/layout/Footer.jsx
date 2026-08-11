import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  IconButton,
  Link,
} from "@mui/material";

import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";

const usefulLinks = [
  "Home",
  "About Us",
  "Properties",
  "Our Agents",
  "Blogs",
  "Contact Us",
];

const services = [
  "Apartments",
  "Villas",
  "Commercial",
  "Plots & Land",
  "Property Valuation",
];

export default function Footer() {
  return (
    <>
      <Box sx={{ bgcolor: "#0A0A0A", color: "#fff"}}>
        <Container
          maxWidth="xl"
          sx={{
            py: { xs: 5, md: 7 },
            px: {
              xs: 2,
              sm: 3,
              md: 3,
              lg: 4,
              xl: 4,
            },
          }}
        >
          <Grid
              container
              rowSpacing={{ xs: 5, md: 4 }}
              columnSpacing={{ xs: 2, md: 6, lg: 10 }}
            >
            {/* Company */}
            <Grid
              size={{
                xs: 12,
                sm: 12,
                md: 6,
                lg: 4,
                xl: 4,
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                mb={3}
              >
             <Box
                sx={{
<<<<<<< HEAD
                  // bgcolor: "#fff",
=======
                  bgcolor: "#fff",
>>>>>>> 4b65b1a8838f67caea8dec35e446c822fea643bb
                  p: 1,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
              >
                <Box
                  component="img"
<<<<<<< HEAD
                  // src="/assets/Jfslogo.webp"
                  src="/assets/JfsRealtylogo.png"
=======
                  src="https://jfsrealty.co.in/theme/dhara-jfin/img/logo-blue.png"
>>>>>>> 4b65b1a8838f67caea8dec35e446c822fea643bb
                  alt="JFS Home Logo"
                  sx={{
                    height: {
                      xs: 42,
                      md: 55,
                    },
                    width: "auto",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </Box>
               
              </Stack>

              <Typography
                sx={{
                  color: "rgba(255,255,255,.75)",
                  lineHeight: 1.9,
                  fontSize: {
                    xs: 15,
                    md: 16,
                  },
                  mb: 4,
                  maxWidth: 450,
                }}
              >
                JFS Realty is your trusted real estate partner,
                helping buyers, sellers, and investors discover
                premium residential and commercial properties.
                We make finding your dream property simple,
                transparent, and hassle-free.
              </Typography>

              <Stack
                direction="row"
                spacing={1.5}
                flexWrap="wrap"
                useFlexGap
              >
                <IconButton
                  sx={{
                    bgcolor: "#fff",
                    color: "#0A66C2",
                    width: 50,
                    height: 50,
                    "&:hover": {
                      bgcolor: "#F5A623",
                      color: "#fff",
                    },
                  }}
                >
                  <LinkedInIcon />
                </IconButton>

                <IconButton
                  sx={{
                    bgcolor: "#fff",
                    color: "#1877F2",
                    width: 50,
                    height: 50,
                    "&:hover": {
                      bgcolor: "#F5A623",
                      color: "#fff",
                    },
                  }}
                >
                  <FacebookIcon />
                </IconButton>

                <IconButton
                  sx={{
                    bgcolor: "#fff",
                    color: "#E4405F",
                    width: 50,
                    height: 50,
                    "&:hover": {
                      bgcolor: "#F5A623",
                      color: "#fff",
                    },
                  }}
                >
                  <InstagramIcon />
                </IconButton>

                <IconButton
                  sx={{
                    bgcolor: "#fff",
                    color: "#000",
                    width: 50,
                    height: 50,
                    "&:hover": {
                      bgcolor: "#F5A623",
                      color: "#fff",
                    },
                  }}
                >
                  <XIcon />
                </IconButton>

                <IconButton
                  sx={{
                    bgcolor: "#fff",
                    color: "#25D366",
                    width: 50,
                    height: 50,
                    "&:hover": {
                      bgcolor: "#F5A623",
                      color: "#fff",
                    },
                  }}
                >
                  <WhatsAppIcon />
                </IconButton>
              </Stack>
            </Grid>

            {/* Useful Links */}
            <Grid
              size={{
                xs: 6,
                sm: 6,
                md: 3,
                lg: 2,
              }}
            >
              <Typography
                  variant="h5"
                  sx={{
                      fontWeight:700,
                      mb:3,
                      fontSize:{
                          xs:22,
                          md:28
                      }
                  }}
              >
                Useful Links
              </Typography>

              <Stack spacing={2}>
                {usefulLinks.map((item) => (
                  <Link
                    key={item}
                    href="#"
                    underline="none"
                    color="inherit"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "rgba(255,255,255,.8)",
                      transition: ".3s",
                      "&:hover": {
                        color: "#F5A623",
                        pl: 1,
                      },
                    }}
                  >
                    <KeyboardArrowRightIcon fontSize="small" />
                    {item}
                  </Link>
                ))}
              </Stack>
            </Grid>

            {/* Services */}
            <Grid
              size={{
                xs: 6,
                sm: 6,
                md: 3,
                lg: 3,
              }}
            >
              <Typography
                variant="h5"
                fontWeight={700}
                mb={4}
              >
                Properties
              </Typography>

              <Stack spacing={2}>
                {services.map((item) => (
                  <Link
                    key={item}
                    href="#"
                    underline="none"
                    color="inherit"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "rgba(255,255,255,.8)",
                      transition: ".3s",
                      "&:hover": {
                        color: "#F5A623",
                        pl: 1,
                      },
                    }}
                  >
                    <KeyboardArrowRightIcon fontSize="small" />
                    {item}
                  </Link>
                ))}
              </Stack>
            </Grid>

            {/* Contact */}
            <Grid
              size={{
                xs: 12,
                sm: 12,
                md: 6,
                lg: 3,
              }}
            >
              <Typography
                variant="h5"
                fontWeight={700}
                mb={4}
              >
                Reach Us
              </Typography>

              <Stack spacing={3}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="flex-start"
                >
                  <LocationOnOutlinedIcon
                    sx={{
                      color: "#F5A623",
                      mt: 0.4,
                    }}
                  />

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,.8)",
                      lineHeight: 1.9,
                      fontSize: {
                        xs: 15,
                        md: 16,
                      },
                    }}
                  >
                    Office No. 423,
                    <br />
                    Sterling Centre,
                    <br />
                    MG Road, Camp,
                    <br />
                    Pune, Maharashtra 411001
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <EmailOutlinedIcon
                    sx={{ color: "#F5A623" }}
                  />

                  <Typography color="rgba(255,255,255,.8)">
                    contact@jfshome.com
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <PhoneOutlinedIcon
                    sx={{ color: "#F5A623" }}
                  />

                  <Typography color="rgba(255,255,255,.8)">
                    +91 98765 43210
                  </Typography>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Container>

        {/* Bottom Footer */}

        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,.08)",
            bgcolor: "#050505",
          }}
        >
          <Container maxWidth="lg">
            <Stack
              py={3}
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
            >
              <Typography
                variant="body2"
                color="rgba(255,255,255,.65)"
              >
                © 2026 JFS Home. All Rights Reserved. |
                Designed & Developed by JFS Technologies.
              </Typography>

              <Stack direction="row" spacing={3}>
                <Link
                  href="#"
                  underline="none"
                  color="rgba(255,255,255,.75)"
                  sx={{
                    "&:hover": {
                      color: "#F5A623",
                    },
                  }}
                >
                  Privacy Policy
                </Link>

                <Link
                  href="#"
                  underline="none"
                  color="rgba(255,255,255,.75)"
                  sx={{
                    "&:hover": {
                      color: "#F5A623",
                    },
                  }}
                >
                  Terms & Conditions
                </Link>
              </Stack>
            </Stack>
          </Container>
        </Box>
      </Box>
    </>
  );
}