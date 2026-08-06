import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Box, Typography, Card, Button, TextField, MenuItem, Select, FormControl,
  InputLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Chip, IconButton, Checkbox, Tooltip, Menu, MenuItem as MuiMenuItem,
  InputAdornment, Skeleton, Avatar, Stack, Dialog, DialogTitle, DialogContent,
  DialogActions, Grid, Autocomplete, Snackbar, Alert, CircularProgress, FormControlLabel
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SyncIcon from '@mui/icons-material/Sync';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useForm, Controller } from 'react-hook-form';
import api from '../../services/api';
import FormHelperText from "@mui/material/FormHelperText";

import { useFieldArray } from "react-hook-form";
import RemoveIcon from "@mui/icons-material/Remove"
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import ReactQuill from "react-quill";
import JoditEditor from "jodit-react";
import editorConfig from '../../components/config/editorConfig';
import { useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';




export default function ViewProperty() {

    const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    clearErrors,
    formState: { errors },
    } = useForm({
    defaultValues: {
        builder_name: "",
        property_name: "",
        property_type: "",
        property_category: "",
        property_areas: "",
        s_price: "",
        area: "",
        builtup_area: "",
        beds: "",
        baths: "",
        balconies: "",
        parking: "",
        property_description: "",
        address: "",
        latitude: "",
        longitude: "",
        state_id: "",
        city_id: "",
        localities: [],
        contact_number: "",
        email: "",
        slug: "",
        meta_title: "",
        meta_description: "",
        meta_keywords: "",
        rera: "",
        facilities: [],
        land_type: "",
        select_bhk: [],
        commercial_sqft: "",
        maps_url: "",
        property_status: "",
        is_featured: 0,
        is_active: 1,
        is_deleted: 0,
        schema_markup: "",
    },
    });

    const { id } = useParams();

    const { fields, append, remove } = useFieldArray({
    control,
    name: "nearby_locations",
    });

  
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const permissions = user?.role?.permissions || [];

  const location = useLocation();
  const propertyData = location.state.property;
  //   console.log("state data",propertyData);


    useEffect(() => {
    if (!propertyData) return;

    reset({
        ...propertyData,

        // Dropdown IDs
        property_type:
        propertyData.property_type != null
            ? Number(propertyData.property_type)
            : "",

        property_category:
        propertyData.property_category != null
            ? Number(propertyData.property_category)
            : "",

        state_id:
        propertyData.state_id != null
            ? Number(propertyData.state_id)
            : "",

        city_id:
        propertyData.city_id != null
            ? Number(propertyData.city_id)
            : "",

        price_range_id:
        propertyData.price_range_id != null
            ? Number(propertyData.price_range_id)
            : "",

        // Number dropdowns
        beds: propertyData.beds != null ? String(propertyData.beds) : "",
        baths: propertyData.baths != null ? String(propertyData.baths) : "",
        balconies: propertyData.balconies != null ? String(propertyData.balconies) : "",
        parking: propertyData.parking != null ? String(propertyData.parking) : "",

        // Arrays
        localities: propertyData.localities || [],
        facilities: propertyData.facilities || [],
        property_areas: propertyData.property_areas || [],
    });

    setSelectedPropertyType(propertyData.property_type_name || "");

    // Cover Image
    // setCoverImage(
    //   propertyData.property_cover_image_url || null
    // );

    setCoverImage(
        propertyData.property_cover_image
        ? {
            name: propertyData.property_cover_image,
            url: propertyData.property_cover_image_url,
            }
        : null
    );

    // // Multiple Images
    // setPropertyImages(
    //   propertyData.property_image_urls || []
    // );
    setPropertyImages(
        (propertyData.property_image_urls || []).map((url) => ({
        url,
        name: url.split("/").pop(), // Extract filename from URL
        }))
    );

    // PDF
    setBrochure(
        propertyData.property_pdf
        ? {
            name: propertyData.property_pdf,
            url: propertyData.property_pdf_url,
            }
        : null
    );

    }, [propertyData, reset]);

    useEffect(() => {
      if (propertyData?.city_id) {
        fetchLocalities(propertyData.city_id);
      }
    }, [propertyData?.city_id]);
    

    const [isActive, setIsActive] = useState(
    propertyData?.is_active || false
    );


   
  const [leads, setLeads] = useState([]);
  const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [selected, setSelected] = useState([]);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [menuLead, setMenuLead] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editLead, setEditLead] = useState(null);
  const [users, setUsers] = useState([]);


  const [deleteId, setDeleteId] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [filteredLeads, setFilteredLeads] = useState([]);


  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [locality, setLocality] = useState([]);

  const [propertyCategory, setPropertyCategory] = useState([]);
  const [loadingCategory, setLoadingCategory] = useState(false);
  
  const [propertyType, setPropertyType] = useState([]);

  const [loadingPropertyType, setLoadingPropertyType] = useState(false);
  const [error, setError] = useState("");
  const [apiError, setApiError] = useState("");

  const [selectedPropertyType, setSelectedPropertyType] = useState("");
  const [propertyArea, setPropertyArea] = useState([]);

  const [coverImage, setCoverImage] = useState(null);
  const [propertyImages, setPropertyImages] = useState([]);
  const [brochure, setBrochure] = useState(null);

  const [inputValue, setInputValue] = useState("");


  const [amenities, setAmenities] = useState([]);
  const [loadingAmenities, setLoadingAmenities] = useState(false);
  const [priceRange, setPriceRange] = useState([]);
  const [loadingPriceRange, setLoadingPriceRange] = useState(false);



  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
    const checkedIcon = <CheckBoxIcon fontSize="small" />;

  
  const canCreate = permissions.includes('property.create');
  const canEdit = permissions.includes('property.edit');
  const canDelete = permissions.includes('property.delete');
  const canExport = permissions.includes('property.export');

  const isAdmin = user?.role?.slug === 'admin' || user?.role?.slug === 'super-admin';
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });


    const fetchProperties = useCallback(async () => {
        setLoading(true);

        try {
        const params = {
            page: page + 1,
            per_page: rowsPerPage,
        };

        const res = await api.get("/properties", { params });

        setLeads(res.data.data);
        setFilteredLeads(res.data.data);

        // Change this
        setMeta(res.data.pagination);

        } catch (err) {
        console.error(err);
        } finally {
        setLoading(false);
        }
    }, [page, rowsPerPage]);


    useEffect(() => { fetchProperties(); }, [fetchProperties]);
    useEffect(() => { api.get('/users').then(r => setUsers(r.data.data || [])); }, []);


    const fetchAmenities = useCallback(async () => {
        setLoadingAmenities(true);
        setError(null);

        try {
            const res = await api.get('/amenities');

            setAmenities(res.data.data.data || []);

            // console.log(res.data.data.data);
        } catch (e) {
            setError('Failed to fetch data from the server.');
        } finally {
            setLoadingAmenities(false);
        }
    }, []);

    const fetchPriceRange = useCallback(async () => {
        setLoadingPriceRange(true);
        setError(null);

        try {
            const res = await api.get("/price-ranges");

            setPriceRange(res.data.data.data || []);

            // console.log(res.data.data.data);
        } catch (e) {
            setError("Failed to fetch data from the server.");
        } finally {
            setLoadingPriceRange(false);
        }
    }, []);


    const fetchPropertyType = useCallback(async () => {
        setLoadingPropertyType(true);
        setError(null);
        try {
        const [ur, rr] = await Promise.all([api.get('/property-type')]);
        setPropertyType(ur.data.property || []);
        } catch (e) {
        console.error('Failed to load type:', e);
        setError('Failed to fetch data from the server. Please ensure the backend server is running.');
        } finally {
        setLoadingPropertyType(false);
        }
    }, []);


    const fetchCategory = useCallback(async (propertyTypeId = "") => {
        setLoadingCategory(true);

        try {
        const url = propertyTypeId
            ? `/property-category?property_type_id=${propertyTypeId}`
            : "/property-category";

        const res = await api.get(url);

        setPropertyCategory(res.data.property || []);
        } catch (e) {
        console.error(e);
        } finally {
        setLoadingCategory(false);
        }
    }, []);



    const fetchAreas = async (propertyCategoryId = "") => {
    const res = await api.get("/property-areas", {
        params: {
        property_category_id: propertyCategoryId,
        },
    });

    setPropertyArea(res.data.areas || []);
    };


    useEffect(() => {
        fetchPropertyType();
        fetchCategory(); 
        fetchAreas();
        fetchAmenities();
        fetchPriceRange();
    }, []);


    const fetchStates= async () => {
      try {
        setLoading(true);
  
        const [rr, pr] = await Promise.all([
          api.get("/states"),
        ]);
  
        setStates(rr.data.states);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchStates();
    }, []);
  
  
    const fetchCities = async (stateId = "") => {
      try {
        setLoadingCities(true);
  
        const url = stateId
          ? `/cities?state_id=${stateId}`
          : "/cities";
  
        const response = await api.get(url);
  
        setCities(response.data.cities);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingCities(false);
      }
    };
  
    useEffect(() =>{
      fetchCities();
    },[]);

    const fetchLocalities = async (cityId = "") => {
      try {
  
        const url= `/locality?city_id=${cityId}`
  
        const response = await api.get(url);
  
        setLocality(response.data.localities);
        console.log("localities", response.data.localities);
      } catch (e) {
        console.error(e);
      }
    };


    const getLatLongFromAddress = async (address) => {
    try {
        const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`
        );

        const data = await response.json();

        if (data.length > 0) {
        setValue("latitude", data[0].lat);
        setValue("longitude", data[0].lon);
        } else {
        alert("Location not found");
        }
    } catch (err) {
        console.error(err);
    }
    };


    // const handleActivate = async (propertyId) => {
    // try {
    //     await api.patch(`/properties/${propertyId}/status`, {
    //     is_active: true,
    //     });

    //     navigate('/property')

    // } catch (error) {
    //     console.error(error);
    // }
    // };


    const handleActivate = async () => {
    const action = isActive ? "Deactivate" : "Activate";

        const result = await Swal.fire({
            title: `${action} Property?`,
            text: `Are you sure you want to ${action.toLowerCase()} this property?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: isActive ? "#d33" : "#3085d6",
            cancelButtonColor: "#6c757d",
            confirmButtonText: `Yes, ${action}`,
        });

            if (!result.isConfirmed) return;

            try {
                await api.patch(`/properties/${id}/status`, {
                is_active: !isActive,
                });

                setIsActive(!isActive);

                Swal.fire({
                icon: "success",
                title: "Success",
                text: `Property ${action.toLowerCase()}d successfully.`,
                timer: 1500,
                showConfirmButton: false,
                });

                navigate("/property");
            } catch (error) {
                Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "Something went wrong.",
                });
            }
    };



  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>View Property</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          {canCreate && (
            <>
                <Button
                    variant="contained"
                    color='yellow'
                    onClick={() => navigate("/property")}
                >
                  Cancel
                </Button>
                {!isActive && (
                    <Button
                        variant="contained"
                        color="success"
                        onClick={handleActivate}
                    >
                        Activate
                    </Button>
                    )}
           </>
          )}
        </Stack>
      </Box>


     <Card >
        <form id="propertyForm" >
            <Grid container spacing={1}>

            {/* Left Section */}
            <Grid size={{ xs: 12, md: 9 }}>
                <Card variant="outlined" sx={{ p: 3 }}>
                    <Grid container spacing={2}>

                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("builder_name", {
                            required: "Builder Name is mandatory",
                            })}
                            label="Builder Name *"
                            fullWidth
                            error={!!errors.builder_name}
                            helperText={errors.builder_name?.message}
                            slotProps={{
                            input: {
                                readOnly: true,
                            },
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("property_name", {
                            required: "Project Name is mandatory",
                            })}
                            label="Project Name *"
                            fullWidth
                            error={!!errors.property_name}
                            helperText={errors.property_name?.message}
                            slotProps={{
                            input: {
                                readOnly: true,
                            },
                            }}
                        />
                        </Grid>

                        

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            label="Property Type"
                            fullWidth
                            value={
                            propertyType.find((item) => item.id === watch("property_type"))?.name || ""
                            }
                            InputProps={{
                            readOnly: true,
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            label="Property Category"
                            fullWidth
                            value={
                            propertyCategory.find(
                                (item) => item.id === watch("property_category")
                            )?.name || ""
                            }
                            InputProps={{
                            readOnly: true,
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            label="Property Variant"
                            fullWidth
                            value={
                            selectedPropertyType === "Residential"
                                ? propertyArea.find(
                                    (item) => item.name === watch("property_areas")
                                )?.name || ""
                                : watch("property_areas") || ""
                            }
                            InputProps={{
                            readOnly: true,
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            {...register("s_price")}
                            label="Starting Price"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            {...register("area")}
                            label="Carpet Area"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            {...register("builtup_area")}
                            label="Built-up Area"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>

                        
                       <Grid size={{ xs: 12, md: 3 }}>
                        <TextField
                            label="Bedroom"
                            fullWidth
                            value={watch("beds") || ""}
                            slotProps={{
                            input: {
                                readOnly: true,
                            },
                            }}
                        />
                        </Grid>

                        
                        <Grid size={{ xs: 12, md: 3 }}>
                        <TextField
                            label="Bathroom"
                            fullWidth
                            value={watch("baths") || ""}
                            slotProps={{
                            input: {
                                readOnly: true,
                            },
                            }}
                        />
                        </Grid>
                        
                        <Grid size={{ xs: 12, md: 3 }}>
                        <TextField
                            label="Balconies"
                            fullWidth
                            value={watch("balconies") || ""}
                            slotProps={{
                            input: {
                                readOnly: true,
                            },
                            }}
                        />
                        </Grid>
    
                        <Grid size={{ xs: 12, md: 3 }}>
                        <TextField
                            label="Parking"
                            fullWidth
                            value={watch("parking") || ""}
                            slotProps={{
                            input: {
                                readOnly: true,
                            },
                            }}
                        />
                        </Grid>


                        <Grid size={{ xs: 12 }}>
                        <Controller
                            name="property_description"
                            control={control}
                            render={({ field, fieldState: { error } }) => (
                            <>
                                <Typography
                                sx={{
                                    mb: 1,
                                    fontWeight: 500,
                                    color: "text.secondary",
                                }}
                                >
                                Description
                                </Typography>

                                <JoditEditor
                                value={field.value || ""}
                                config={{
                                    ...editorConfig,
                                    readonly: true,
                                    toolbar: false,
                                    statusbar: false,
                                    height: 300,
                                }}
                                />

                                {error && (
                                <Typography color="error" variant="caption">
                                    {error.message}
                                </Typography>
                                )}
                            </>
                            )}
                        />
                        </Grid>


                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("address")}
                            label="Property Address"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>
                    


                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            label="State"
                            fullWidth
                            value={
                            states.find(
                                (item) => item.id === watch("state_id")
                            )?.name || ""
                            }
                            InputProps={{
                            readOnly: true,
                            }}
                        />
                        </Grid>
                
                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            label="City *"
                            fullWidth
                            value={
                            cities.find((city) => city.id === watch("city_id"))?.city || ""
                            }
                            slotProps={{
                            input: {
                                readOnly: true,
                            },
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                label="Area in City"
                                fullWidth
                                value={
                                Array.isArray(watch("localities"))
                                    ? watch("localities")
                                        .map((id) => {
                                        const loc = locality.find(
                                            (item) => Number(item.id) === Number(id)
                                        );
                                        return loc?.name || "";
                                        })
                                        .filter(Boolean)
                                        .join(", ")
                                    : ""
                                }
                                InputProps={{
                                readOnly: true,
                                }}
                            />
                            </Grid>

                        
                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("latitude")}
                            label="Latitude"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("longitude")}
                            label="Longitude"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>


                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("email")}
                            label="Email"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("contact_number")}
                            label="Contect Number"
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                        />
                        </Grid>
                        
                       {fields.map((field, index) => (
                        <Grid size={{ xs: 12, md: 6 }} key={field.id}>
                            <TextField
                            {...register(`nearby_locations.${index}.value`)}
                            label={`Location Advantage ${index + 1}`}
                            fullWidth
                            slotProps={{
                                input: {
                                readOnly: true,
                                },
                            }}
                            />
                        </Grid>
                        ))}

                    </Grid>
                </Card>
            </Grid>

            {/* Right Section */}
            <Grid size={{ xs: 12, md: 3 }}>
                <Card variant="outlined" sx={{ p: 3 }}>

                <Stack spacing={3}>
                    
                    {/* Cover Image */}
                    <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                          Property Cover Image *
                        </Typography>
                        {coverImage && (
                        <Box
                            sx={{
                                position: "relative",
                                width: 90,
                            }}
                        >
                            <Box
                                component="img"
                                src={coverImage.url}
                                alt={coverImage.name}
                                sx={{
                                    width: 90,
                                    height: 90,
                                    objectFit: "cover",
                                    borderRadius: 1,
                                    border: "1px solid #ddd",
                                }}
                            />
                        </Box>
                    )}
                    </Box>

                    <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                          Property Images *
                        </Typography>

                        {propertyImages.length > 0 && (
                          <>
                            <Box
                              sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 1,
                              }}
                            >
                              {propertyImages.map((file, index) => (
                                <Box
                                  key={index}
                                  sx={{
                                    position: "relative",
                                    width: 70,
                                  }}
                                >
                                  <Box
                                    component="img"
                                    // src={URL.createObjectURL(file)}
                                    src={
                                      file instanceof File
                                        ? URL.createObjectURL(file)
                                        : file.url
                                    }
                                    alt={file instanceof File ? file.name : file}
                                    alt={file.name}
                                    sx={{
                                      width: 70,
                                      height: 70,
                                      borderRadius: 1,
                                      border: "1px solid #ddd",
                                      objectFit: "cover",
                                    }}
                                  />
                                </Box>
                              ))}
                            </Box>
                          </>
                        )}

                        
                    </Box>


                    <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                          Property Brochure (PDF) *
                        </Typography>

                        {brochure && (
                            <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                                {brochure instanceof File ? (
                                    brochure.name
                                ) : (
                                    <a
                                        href={brochure.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {brochure.name}
                                    </a>
                                )}
                            </Typography>
                        )}
                    </Box>

                    

                    <TextField
                    label="Price Range"
                    fullWidth
                    value={
                        (() => {
                        const selected = priceRange.find(
                            (item) => item.range_id === watch("price_range_id")
                        );

                        return selected
                            ? `${selected.from_price} to ${selected.to_price}`
                            : "";
                        })()
                    }
                    InputLabelProps={{
                        shrink: true,
                    }}
                    slotProps={{
                        input: {
                        readOnly: true,
                        },
                    }}
                    />


                
                    <TextField
                        label="Amenities"
                        fullWidth
                        multiline
                        value={
                        amenities
                            .filter((item) =>
                            (watch("facilities") || []).map(String).includes(String(item.id))
                            )
                            .map((item) => item.name)
                            .join(", ")
                        }
                        InputLabelProps={{
                        shrink: true,
                        }}
                        slotProps={{
                        input: {
                            readOnly: true,
                        },
                        }}
                        rows={5}
                    />
                 

                </Stack>

                </Card>
            </Grid>

            </Grid>

            <Box
            sx={{
                mt: 3,
                display: "flex",
                justifyContent: "flex-end",
                gap: 2,
                mb: 3,
                mr: 3
            }}
            >
            <Button onClick={() => navigate("/property")}>
                Cancel
            </Button>
            {!isActive && (
                <Button
                    variant="contained"
                    color="success"
                    onClick={handleActivate}
                >
                    Activate
                </Button>
                )}
            </Box>
        </form>
     </Card>

   

      {/* Snackbar Toasts */}
      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={() => setToast(p => ({ ...p, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setToast(p => ({ ...p, open: false }))} 
          severity={toast.severity} 
          variant="filled"
          sx={{ width: '100%' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
