import React from "react";
import {
    Box,
    Container,
    Typography,
    Button,
    TextField
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";


const ChannelPartner = () => {
    return (
    <>
      <Box
      sx={{
          width: "100%",
          // minHeight: "100vh",

          position: "relative",
          overflow: "hidden",

          background: `
              radial-gradient(
                  circle at 8% 10%,
                  rgba(59,130,246,.10),
                  transparent 28%
              ),
              radial-gradient(
                  circle at 92% 70%,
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

          pt: {
              xs: 3,
              sm: 4,
              md: 5,
              lg: 6,
          },

          pb: {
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
              right: -140,

              width: 420,
              height: 420,

              borderRadius: "50%",

              background: "rgba(239,68,68,.07)",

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

              background: "rgba(37,99,235,.07)",

              filter: "blur(110px)",

              pointerEvents: "none",
          }}
      />

      <Box
          sx={{
              width: "100%",

              maxWidth: 1700,

              mx: "auto",

              px: {
                  xs: 2,
                  sm: 3,
                  md: 4,
                  lg: 5,
                  xl: 6,
              },

              position: "relative",

              zIndex: 2,
          }}
      >
          <Box
              sx={{
                  width: "100%",

                  display: "grid",

                  gridTemplateColumns: {
                      xs: "1fr",
                      md: "0.95fr 1.05fr",
                  },

                  gap: {
                      xs: 4,
                      sm: 5,
                      md: 5,
                      lg: 6,
                  },

                  alignItems: "center",
              }}
          >

              <Box
                  sx={{
                      position: "relative",

                      width: "100%",

                      height: {
                          xs: 300,
                          sm: 390,
                          md: 500,
                          lg: 500,
                      },

                      overflow: "hidden",

                      order: {
                          xs: 1,
                          md: 1,
                      },

                      backgroundColor: "#E8EEF7",
                      borderRadius: "40px"
                  }}
              >
                  <Box
                      component="img"
                      src="/assets/ChannelPartner.png"
                      alt="JFS Realty Channel Partner"
                      sx={{
                          width: "100%",

                          height: "100%",

                          display: "block",

                          objectFit: "cover",

                          objectPosition: "center",

                          transition:
                              "transform .7s cubic-bezier(.2,.8,.2,1)",

                          "&:hover": {
                              transform: "scale(1.025)",
                          },
                      }}
                  />

                  {/* IMAGE OVERLAY */}
                  <Box
                      sx={{
                          position: "absolute",

                          inset: 0,

                          background: `
                              linear-gradient(
                                  180deg,
                                  rgba(0,0,0,0) 55%,
                                  rgba(0,0,0,.10) 100%
                              )
                          `,

                          pointerEvents: "none",
                      }}
                  />
              </Box>


              {/* =================================================
                  RIGHT — CONTENT
              ================================================= */}
              <Box
                  sx={{
                      width: "100%",

                      order: {
                          xs: 2,
                          md: 2,
                      },

                      pr: {
                          md: 1,
                          lg: 3,
                          xl: 5,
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
                              md: 12,
                          },

                          fontWeight: 900,

                          letterSpacing: 2.5,

                          textTransform: "uppercase",

                          mb: {
                              xs: 1,
                              md: 1.5,
                          },
                      }}
                  >
                      JFS Realty
                  </Typography>


                  {/* HEADING */}
                  <Typography
                      component="h1"
                      sx={{
                          color: "#172554",

                          fontWeight: 700,

                          fontSize: {
                              xs: 20,
                              sm: 25,
                              md: 30,
                              lg: 34,
                              xl: 40,
                          },

                          lineHeight: {
                              xs: 1.2,
                              md: 1.18,
                          },

                          letterSpacing: "-.6px",

                          mb: {
                              xs: 2.5,
                              md: 3.5,
                          },

                          maxWidth: 800,
                      }}
                  >
                      Strategic Channel Partner Network
                  </Typography>


                  {/* =================================================
                      PARAGRAPH 1
                  ================================================= */}
                  <Typography
                      sx={{
                          color: "#334155",

                          fontSize: {
                              xs: 14,
                              sm: 15,
                              md: 16,
                              lg: 17,
                          },

                          lineHeight: {
                              xs: 1.8,
                              md: 1.95,
                          },

                          mb: {
                              xs: 2.5,
                              md: 3.2,
                          },

                          maxWidth: 850,
                      }}
                  >
                      Discover exciting growth opportunities with JFS
                      Realty — a trusted and forward-thinking real estate
                      brand focused on creating long-term business
                      success. Our Channel Partner Program is designed
                      to build strong professional relationships through
                      transparency, collaboration, and shared
                      achievements.
                  </Typography>


                  {/* =================================================
                      PARAGRAPH 2
                  ================================================= */}
                  <Typography
                      sx={{
                          color: "#334155",

                          fontSize: {
                              xs: 14,
                              sm: 15,
                              md: 16,
                              lg: 17,
                          },

                          lineHeight: {
                              xs: 1.8,
                              md: 1.95,
                          },

                          mb: {
                              xs: 2.5,
                              md: 3.2,
                          },

                          maxWidth: 850,
                      }}
                  >
                      Built on the vision of "Partnerships That Create
                      Progress," the program offers priority access to
                      premium property launches, attractive commission
                      structures, dedicated support, and advanced
                      marketing assistance to help you close deals
                      faster.
                  </Typography>


                  {/* =================================================
                      PARAGRAPH 3
                  ================================================= */}
                  <Typography
                      sx={{
                          color: "#334155",

                          fontSize: {
                              xs: 14,
                              sm: 15,
                              md: 16,
                              lg: 17,
                          },

                          lineHeight: {
                              xs: 1.8,
                              md: 1.95,
                          },

                          mb: {
                              xs: 3,
                              md: 4,
                          },

                          maxWidth: 850,
                      }}
                  >
                      Become a valued growth partner with JFS Realty and
                      take your real estate journey to the next level
                      with stronger opportunities, better support, and
                      sustainable business growth.
                  </Typography>


                  {/* =================================================
                      DOWNLOAD BROCHURE BUTTON
                  ================================================= */}
                  <Button
                      variant="contained"
                      startIcon={<DownloadOutlinedIcon />}
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                          minHeight: {
                              xs: 52,
                              sm: 56,
                              md: 60,
                          },

                          px: {
                              xs: 3,
                              sm: 4,
                              md: 4.5,
                          },

                          width: {
                              xs: "100%",
                              sm: "auto",
                          },

                          minWidth: {
                              sm: 300,
                              md: 350,
                              lg: 380,
                          },

                          bgcolor: "#FFFFFF",

                          color: "rgb(231,0,69)",

                          borderRadius: 0,

                          border:
                              "1px solid rgba(231,0,69,.18)",

                          fontSize: {
                              xs: 14,
                              sm: 16,
                              md: 17,
                          },

                          fontWeight: 700,

                          textTransform: "none",
                          borderRadius: "50px",

                          boxShadow: "none",

                          transition: "all .25s ease",

                          "&:hover": {
                              bgcolor: "rgb(231,0,69)",

                              color: "#FFFFFF",

                              borderColor:
                                  "rgb(231,0,69)",

                              boxShadow:
                                  "0 12px 30px rgba(231,0,69,.18)",

                              transform:
                                  "translateY(-2px)",
                          },

                          "& .MuiButton-startIcon": {
                              transition:
                                  "transform .25s ease",
                          },

                          "& .MuiButton-endIcon": {
                              transition:
                                  "transform .25s ease",
                          },

                          "&:hover .MuiButton-startIcon": {
                              transform:
                                  "translateY(-2px)",
                          },

                          "&:hover .MuiButton-endIcon": {
                              transform:
                                  "translateX(4px)",
                          },
                      }}
                  >
                      Download Partner Brochure
                  </Button>

              </Box>

          </Box>
      </Box>
      </Box>

      <Box
          sx={{
              width: "100%",
              minHeight: "100vh",

              position: "relative",
              overflow: "hidden",

              background: `
                  radial-gradient(
                      circle at 8% 10%,
                      rgba(59,130,246,.10),
                      transparent 28%
                  ),
                  radial-gradient(
                      circle at 92% 70%,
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

              pt: {
                  xs: 4,
                  sm: 5,
                  md: 7,
                  lg: 8,
              },

              pb: {
                  xs: 6,
                  sm: 7,
                  md: 8,
                  lg: 9,
              },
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

                  background: "rgba(239,68,68,.07)",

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

                  background: "rgba(37,99,235,.07)",

                  filter: "blur(110px)",

                  pointerEvents: "none",
              }}
          />


          <Box
              sx={{
                  position: "relative",

                  zIndex: 2,

                  width: "100%",

                  maxWidth: 1450,

                  mx: "auto",

                  px: {
                      xs: 2,
                      sm: 3,
                      md: 5,
                      lg: 6,
                      xl: 7,
                  },
              }}
          >

              {/* =================================================
                  GRID
              ================================================= */}
              <Box
                  sx={{
                      display: "grid",

                      gridTemplateColumns: {
                          xs: "1fr",
                          md: "0.9fr 1.1fr",
                      },
                      

                      gap: {
                          xs: 4,
                          sm: 5,
                          md: 6,
                          lg: 8,
                      },

                      // alignItems: "center",
                      alignItems: "start",
                  }}
              >

                  {/* =================================================
                      LEFT SIDE
                  ================================================= */}
                  <Box
                      sx={{
                          textAlign: {
                              xs: "center",
                              md: "left",
                          },

                          py: {
                              xs: 2,
                              md: 4,
                          },
                      }}
                  >

                      {/* LABEL */}
                      <Typography
                          sx={{
                              color: "rgb(231,0,69)",

                              fontSize: {
                                  xs: 10,
                                  sm: 11,
                                  md: 12,
                              },

                              fontWeight: 900,

                              letterSpacing: 2.5,

                              textTransform: "uppercase",

                              mb: 1.5,
                          }}
                      >
                          JFS Realty
                      </Typography>


                      {/* HEADING */}
                      <Typography
                          component="h2"
                          sx={{
                              color: "#172554",

                              fontWeight: 900,

                              fontSize: {
                                  xs: 20,
                                  sm: 25,
                                  md: 35,
                                  lg: 35,
                              },

                              lineHeight: 1.15,

                              letterSpacing: "-.8px",

                              maxWidth: 600,

                              mx: {
                                  xs: "auto",
                                  md: 0,
                              },

                              mb: 2.5,
                          }}
                      >
                          Register as a{" "}
                          <Box
                              component="span"
                              sx={{
                                  color: "rgb(231,0,69)",
                              }}
                          >
                              Channel Partner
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
                                  lg: 16,
                              },

                              lineHeight: 1.8,

                              maxWidth: 580,

                              mx: {
                                  xs: "auto",
                                  md: 0,
                              },

                              mb: {
                                  xs: 4,
                                  md: 5,
                              },
                          }}
                      >
                          Join JFS Realty's growing network of channel
                          partners and unlock new opportunities through
                          strong partnerships, premium projects and
                          dedicated support.
                      </Typography>


                      {/* =================================================
                          CONTACT INFORMATION
                      ================================================= */}
                      <Box
                          sx={{
                              display: "flex",

                              flexDirection: "column",

                              gap: 2.5,

                              alignItems: {
                                  xs: "center",
                                  md: "flex-start",
                              },
                          }}
                      >

                          {/* EMAIL */}
                          <Box
                              sx={{
                                  display: "flex",

                                  alignItems: "center",

                                  gap: 1.5,
                              }}
                          >
                              <Box
                                  sx={{
                                      width: 46,
                                      height: 46,

                                      display: "flex",

                                      alignItems: "center",

                                      justifyContent: "center",

                                      bgcolor: "#FFFFFF",

                                      color: "rgb(231,0,69)",

                                      border:
                                          "1px solid rgba(231,0,69,.10)",

                                      borderRadius: "50%",

                                      boxShadow:
                                          "0 8px 22px rgba(23,37,84,.07)",
                                  }}
                              >
                                  <EmailOutlinedIcon
                                      sx={{
                                          fontSize: 21,
                                      }}
                                  />
                              </Box>

                              <Box
                                  sx={{
                                      textAlign: "left",
                                  }}
                              >
                                  <Typography
                                      sx={{
                                          fontSize: 11,

                                          color: "#94A3B8",

                                          fontWeight: 700,

                                          textTransform: "uppercase",

                                          letterSpacing: 1,
                                      }}
                                  >
                                      Email
                                  </Typography>

                                  <Typography
                                      sx={{
                                          color: "#172554",

                                          fontSize: {
                                              xs: 13,
                                              md: 14,
                                          },

                                          fontWeight: 600,
                                      }}
                                  >
                                      cpconnect@jfsrealty.com
                                  </Typography>
                              </Box>
                          </Box>


                          {/* PHONE */}
                          <Box
                              sx={{
                                  display: "flex",

                                  alignItems: "center",

                                  gap: 1.5,
                              }}
                          >
                              <Box
                                  sx={{
                                      width: 46,
                                      height: 46,

                                      display: "flex",

                                      alignItems: "center",

                                      justifyContent: "center",

                                      bgcolor: "#FFFFFF",

                                      color: "rgb(231,0,69)",

                                      border:
                                          "1px solid rgba(231,0,69,.10)",

                                      borderRadius: "50%",

                                      boxShadow:
                                          "0 8px 22px rgba(23,37,84,.07)",
                                  }}
                              >
                                  <PhoneOutlinedIcon
                                      sx={{
                                          fontSize: 21,
                                      }}
                                  />
                              </Box>

                              <Box
                                  sx={{
                                      textAlign: "left",
                                  }}
                              >
                                  <Typography
                                      sx={{
                                          fontSize: 11,

                                          color: "#94A3B8",

                                          fontWeight: 700,

                                          textTransform: "uppercase",

                                          letterSpacing: 1,
                                      }}
                                  >
                                      Phone
                                  </Typography>

                                  <Typography
                                      sx={{
                                          color: "#172554",

                                          fontSize: {
                                              xs: 13,
                                              md: 14,
                                          },

                                          fontWeight: 600,
                                      }}
                                  >
                                      +91 89568 59614
                                  </Typography>
                              </Box>
                          </Box>

                      </Box>

                  </Box>


                  {/* =================================================
                      RIGHT SIDE — REGISTRATION FORM
                  ================================================= */}
                  <Box
                      sx={{
                          width: "100%",

                          maxWidth: 620,

                          mx: {
                              xs: "auto",
                              md: 0,
                          },

                          justifySelf: {
                              xs: "center",
                              md: "end",
                          },

                          bgcolor: "#FFFFFF",

                          border:
                              "1px solid rgba(23,37,84,.08)",

                          boxShadow:
                              "0 20px 60px rgba(23,37,84,.08)",

                          p: {
                              xs: 2.5,
                              sm: 3.5,
                              md: 4.5,
                              lg: 5,
                          },

                          borderRadius: {
                              xs: 2.5,
                              md: 3,
                          },
                      }}
                  >

                      {/* FORM HEADER */}
                      <Box
                          sx={{
                              mb: 3,
                          }}
                      >
                          <Typography
                              sx={{
                                  color: "#172554",

                                  fontSize: {
                                      xs: 22,
                                      sm: 25,
                                      md: 28,
                                  },

                                  fontWeight: 900,

                                  mb: 0.7,
                              }}
                          >
                              Registration Form
                          </Typography>

                          <Typography
                              sx={{
                                  color: "#94A3B8",

                                  fontSize: 13,

                                  lineHeight: 1.6,
                              }}
                          >
                              Fill in your details to join our channel
                              partner network.
                          </Typography>
                      </Box>


                      {/* =================================================
                          NAME
                      ================================================= */}
                      <TextField
                          fullWidth
                          label="Name"
                          variant="outlined"
                          sx={{
                              mb: 2.2,

                              "& .MuiOutlinedInput-root": {
                                  height: 52,

                                  borderRadius: 1.5,

                                  bgcolor: "#F8FAFC",

                                  "& fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.12)",
                                  },

                                  "&:hover fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.25)",
                                  },

                                  "&.Mui-focused fieldset": {
                                      borderColor:
                                          "rgb(231,0,69)",
                                  },
                              },

                              "& .MuiInputLabel-root.Mui-focused": {
                                  color: "rgb(231,0,69)",
                              },
                          }}
                      />


                      {/* =================================================
                          PHONE
                      ================================================= */}
                      <TextField
                          fullWidth
                          label="Phone"
                          variant="outlined"
                          type="tel"
                          sx={{
                              mb: 2.2,

                              "& .MuiOutlinedInput-root": {
                                  height: 52,

                                  borderRadius: 1.5,

                                  bgcolor: "#F8FAFC",

                                  "& fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.12)",
                                  },

                                  "&:hover fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.25)",
                                  },

                                  "&.Mui-focused fieldset": {
                                      borderColor:
                                          "rgb(231,0,69)",
                                  },
                              },

                              "& .MuiInputLabel-root.Mui-focused": {
                                  color: "rgb(231,0,69)",
                              },
                          }}
                      />


                      {/* =================================================
                          EMAIL
                      ================================================= */}
                      <TextField
                          fullWidth
                          label="Email"
                          variant="outlined"
                          type="email"
                          sx={{
                              mb: 2.2,

                              "& .MuiOutlinedInput-root": {
                                  height: 52,

                                  borderRadius: 1.5,

                                  bgcolor: "#F8FAFC",

                                  "& fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.12)",
                                  },

                                  "&:hover fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.25)",
                                  },

                                  "&.Mui-focused fieldset": {
                                      borderColor:
                                          "rgb(231,0,69)",
                                  },
                              },

                              "& .MuiInputLabel-root.Mui-focused": {
                                  color: "rgb(231,0,69)",
                              },
                          }}
                      />


                      {/* =================================================
                          RERA
                      ================================================= */}
                      <TextField
                          fullWidth
                          label="RERA No."
                          variant="outlined"
                          sx={{
                              mb: 2.2,

                              "& .MuiOutlinedInput-root": {
                                  height: 52,

                                  borderRadius: 1.5,

                                  bgcolor: "#F8FAFC",

                                  "& fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.12)",
                                  },

                                  "&:hover fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.25)",
                                  },

                                  "&.Mui-focused fieldset": {
                                      borderColor:
                                          "rgb(231,0,69)",
                                  },
                              },

                              "& .MuiInputLabel-root.Mui-focused": {
                                  color: "rgb(231,0,69)",
                              },
                          }}
                      />


                      {/* =================================================
                          COMPANY
                      ================================================= */}
                      <TextField
                          fullWidth
                          label="Company Name"
                          variant="outlined"
                          sx={{
                              mb: 2.5,

                              "& .MuiOutlinedInput-root": {
                                  height: 52,

                                  borderRadius: 1.5,

                                  bgcolor: "#F8FAFC",

                                  "& fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.12)",
                                  },

                                  "&:hover fieldset": {
                                      borderColor:
                                          "rgba(23,37,84,.25)",
                                  },

                                  "&.Mui-focused fieldset": {
                                      borderColor:
                                          "rgb(231,0,69)",
                                  },
                              },

                              "& .MuiInputLabel-root.Mui-focused": {
                                  color: "rgb(231,0,69)",
                              },
                          }}
                      />


                      {/* =================================================
                          FILE UPLOAD
                      ================================================= */}
                      <Box
                          sx={{
                              mb: 3,
                          }}
                      >
                          <Typography
                              sx={{
                                  color: "#475569",

                                  fontSize: 12,

                                  fontWeight: 700,

                                  mb: 1,
                              }}
                          >
                              Upload MahaRERA Certificate
                          </Typography>

                          <Button
                              component="label"
                              variant="outlined"
                              fullWidth
                              startIcon={
                                  <UploadFileOutlinedIcon />
                              }
                              sx={{
                                  height: 52,

                                  justifyContent: "flex-start",

                                  px: 2,

                                  borderRadius: 1.5,

                                  borderColor:
                                      "rgba(23,37,84,.15)",

                                  bgcolor: "#F8FAFC",

                                  color: "#475569",

                                  textTransform: "none",

                                  fontWeight: 600,

                                  "&:hover": {
                                      borderColor:
                                          "rgb(231,0,69)",

                                      bgcolor:
                                          "rgba(231,0,69,.03)",
                                  },
                              }}
                          >
                              Choose Certificate

                              <input
                                  type="file"
                                  hidden
                                  accept=".pdf,.jpg,.jpeg,.png"
                              />
                          </Button>
                      </Box>


                      {/* =================================================
                          SUBMIT
                      ================================================= */}
                      <Button
                          fullWidth
                          variant="contained"
                          endIcon={<ArrowForwardIcon />}
                          sx={{
                              minHeight: 54,

                              bgcolor: "rgb(231,0,69)",

                              color: "#FFFFFF",

                              borderRadius: 1.5,

                              fontSize: 15,

                              fontWeight: 800,

                              textTransform: "none",

                              boxShadow:
                                  "0 10px 25px rgba(231,0,69,.18)",

                              transition:
                                  "all .25s ease",

                              "&:hover": {
                                  bgcolor:
                                      "rgb(205,0,61)",

                                  transform:
                                      "translateY(-2px)",

                                  boxShadow:
                                      "0 14px 30px rgba(231,0,69,.25)",
                              },

                              "& .MuiButton-endIcon": {
                                  transition:
                                      "transform .25s ease",
                              },

                              "&:hover .MuiButton-endIcon": {
                                  transform:
                                      "translateX(4px)",
                              },
                          }}
                      >
                          Submit Registration
                      </Button>

                  </Box>

              </Box>
          </Box>
    </Box>
    </>
    );
};

export default ChannelPartner;