import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import api from "../../../services/api"; // your axios instance

const PropertyDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [property, setProperty] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const res = await api.get(`/properties/${id}`);
      setProperty(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 5 }}>
        Loading...
      </Container>
    );
  }

  if (!property) {
    return (
      <Container sx={{ py: 5 }}>
        Property Not Found
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>

      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Back
      </Button>

      <Grid container spacing={4}>

        <Grid item xs={12} md={7}>

          <Paper
            elevation={0}
            sx={{
              overflow: "hidden",
              borderRadius: 4,
            }}
          >
            <Box
              component="img"
              src={property.property_cover_image_url}
              sx={{
                width: "100%",
                height: 500,
                objectFit: "cover",
              }}
            />
          </Paper>

        </Grid>

        <Grid item xs={12} md={5}>

          <Typography
            variant="h4"
            fontWeight={800}
          >
            {property.property_name}
          </Typography>

          <Typography
            variant="h5"
            color="error"
            fontWeight={700}
            sx={{ mt: 2 }}
          >
            ₹{Number(property.s_price).toLocaleString("en-IN")}
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            sx={{ mt: 2 }}
          >
            {property.is_premium && (
              <Chip
                label="Premium"
                color="error"
              />
            )}

            {property.is_new && (
              <Chip
                label="New Launch"
                color="warning"
              />
            )}
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{ mt: 3 }}
          >
            <LocationOnOutlinedIcon />
            <Typography>
              {property.location || property.address}
            </Typography>
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Stack spacing={2}>

            <Stack direction="row" spacing={1}>
              <SquareFootOutlinedIcon />
              <Typography>
                {property.area} Sq.ft
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <ApartmentOutlinedIcon />
              <Typography>
                {property.property_type?.name}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <HomeWorkOutlinedIcon />
              <Typography>
                {property.builder_name}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <CurrencyRupeeIcon />
              <Typography>
                {property.price_range}
              </Typography>
            </Stack>

          </Stack>

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 4,
              height: 52,
              borderRadius: 3,
            }}
          >
            Contact Builder
          </Button>

        </Grid>

      </Grid>

      <Paper
        sx={{
          mt: 5,
          p: 4,
          borderRadius: 4,
        }}
      >

        <Typography
          variant="h5"
          fontWeight={700}
          mb={2}
        >
          Description
        </Typography>

        <Typography color="text.secondary">
          {property.property_details}
        </Typography>

      </Paper>

    </Container>
  );
};

export default PropertyDetails;