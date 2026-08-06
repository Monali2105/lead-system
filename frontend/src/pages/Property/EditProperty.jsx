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

import { DndContext, closestCenter } from "@dnd-kit/core";

import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import SortableImage from '../../components/common/StorableImage';



export default function EditProperty() {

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

     const PROPERTY_STATUS = [
      { id: 1, name: "Ready to Move" },
      { id: 2, name: "Under Construction" },
    ];

  
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const permissions = user?.role?.permissions || [];

  const location = useLocation();
  const propertyData = location.state.property;
  // console.log("state data",propertyData);


    // using API 

// useEffect(() => {
//   if (!id) return;

//   const fetchProperty = async () => {
//     try {
//       const res = await api.get(`/properties/${id}`);
//       const data = res.data.data;

//       console.log("API Property", data);

//       reset({
//         ...data,

//         // Dropdowns
//         property_type: data.property_type ? Number(data.property_type) : "",
//         property_category: data.property_category ? Number(data.property_category) : "",
//         state_id: data.state_id ? Number(data.state_id) : "",
//         city_id: data.city_id ? Number(data.city_id) : "",
//         price_range_id: data.price_range_id ? Number(data.price_range_id) : "",

//         // Numeric dropdowns
//         beds: data.beds != null ? String(data.beds) : "",
//         baths: data.baths != null ? String(data.baths) : "",
//         balconies: data.balconies != null ? String(data.balconies) : "",
//         parking: data.parking != null ? String(data.parking) : "",

//         // JSON fields
//         localities: data.localities
//           ? JSON.parse(data.localities)
//           : [],

//         facilities: data.facilities
//           ? JSON.parse(data.facilities).map(Number)
//           : [],

//         property_areas: data.property_areas
//           ? JSON.parse(data.property_areas)
//           : [],

//         nearby_locations: data.nearby_locations
//           ? JSON.parse(data.nearby_locations).map(item => ({
//               value: item,
//             }))
//           : [{ value: "" }],

//         // Strings
//         carpet_area: data.carpet_area || "",
//         builtup_area: data.builtup_area || "",
//         property_description: data.property_description || "",
//         address: data.address || "",
//         email: data.email || "",
//         contact_number: data.contact_number || "",
//         slug: data.slug || "",
//         meta_title: data.meta_title || "",
//         meta_description: data.meta_description || "",
//         meta_keywords: data.meta_keywords || "",
//         latitude: data.latitude || "",
//         longitude: data.longitude || "",
//         rera: data.rera || "",
//         s_price: data.s_price || "",
//       });

//       // Required for Property Variant dropdown
//       setSelectedPropertyType(
//         data.property_type === "1" ? "Residential" : "Commercial"
//       );

//       // Load dependent dropdowns
//       if (data.property_type) {
//         await fetchCategory(Number(data.property_type));
//       }

//       if (data.property_category) {
//         await fetchAreas(Number(data.property_category));
//       }

//       if (data.state_id) {
//         await fetchCities(Number(data.state_id));
//       }

//       // Existing uploaded files
//       setCoverImage(data.property_cover_image || null);

//       setPropertyImages(
//         data.property_image
//           ? JSON.parse(data.property_image)
//           : []
//       );

//       setBrochure(data.property_pdf || null);

//     } catch (err) {
//       console.error(err);
//     }
//   };

//   fetchProperty();
// }, [id, reset]);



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

    property_status:
      propertyData.property_status != null
        ? Number(propertyData.property_status)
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


  setCoverImage(
    propertyData.property_cover_image
      ? {
          name: propertyData.property_cover_image,
          url: propertyData.property_cover_image_url,
        }
      : null
  );

  
  setPropertyImages(
    (propertyData.property_image_urls || []).map((url, index) => ({
      id: `existing-${index}`,
      name: url.split("/").pop(),
      url,
      file: null,
      isExisting: true,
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
  //const [loading, setLoading] = useState(false);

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

  const [onSubmitting, setOnSubmitting] = useState(false);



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
        // console.error('Failed to load type:', e);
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


  const handleDragEnd = ({ active, over }) => {
    // console.log("Active:", active.id);
    // console.log("Over:", over?.id);

    if (!over || active.id === over.id) return;

    const oldIndex = propertyImages.findIndex(
      (item) => item.id === active.id
    );

    const newIndex = propertyImages.findIndex(
      (item) => item.id === over.id
    );

    // console.log({ oldIndex, newIndex });

    const updated = arrayMove(propertyImages, oldIndex, newIndex);

    setPropertyImages(updated);

    setValue("property_image", updated, {
      shouldValidate: true,
    });
  };


  const onSubmit = async (data) => {
      // console.log("Inside OnSubmit ")
    try {
      setLoading(true);
      clearErrors();

      setOnSubmitting(true);

      const formData = new FormData();

      // ==========================
      // Basic Details
      // ==========================
      formData.append("builder_name", data.builder_name || "");
      formData.append("property_name", data.property_name || "");
      formData.append("property_type", data.property_type || "");
      formData.append("property_category", data.property_category || "");
      formData.append("property_description", data.property_description || "");
      formData.append("location", data.location || "");
      formData.append("address", data.address || "");
      formData.append("city", data.city || "");
      formData.append("contact_number", data.contact_number || "");
      formData.append("email", data.email || "");

      // ==========================
      // Property Details
      // ==========================
      formData.append("land_type", data.land_type || "");
      formData.append("rera", data.rera || "");
      formData.append("s_price", data.s_price || "");
      formData.append("slug", data.slug || "");

      formData.append("meta_title", data.meta_title || "");
      formData.append("meta_description", data.meta_description || "");
      formData.append("meta_keywords", data.meta_keywords || "");
      formData.append("short_description", data.short_description || "");

      // ==========================
      // Numbers
      // ==========================
      formData.append("beds", data.beds || "");
      formData.append("baths", data.baths || "");
      formData.append("balconies", data.balconies || "");
      formData.append("parking", data.parking || "");

      formData.append("price_range_id", data.price_range_id || "");
      formData.append("creator_id", data.creator_id || "");

      formData.append("area", data.area || "");
      formData.append("builtup_area", data.builtup_area || "");
      formData.append("area", data.area || "");

      // ==========================
      // Location
      // ==========================
      formData.append("state_id", data.state_id || "");
      formData.append("city_id", data.city_id || "");
      formData.append("latitude", data.latitude || "");
      formData.append("longitude", data.longitude || "");

      // ==========================
      // Status
      // ==========================
      formData.append("property_status", data.property_status || "");
      formData.append("is_featured", data.is_featured ? 1 : 0);
      formData.append("is_active", data.is_active ? 1 : 0);

      formData.append("maps_url", data.maps_url || "");
      formData.append("commercial_adv", data.commercial_adv || "");

      // ==========================
      // Localities
      // ==========================
      (data.localities || []).forEach((item) => {
        formData.append("localities[]", item);
      });

      // ==========================
      // Amenities
      // ==========================
      const facilities = Array.isArray(data.facilities)
      ? data.facilities
      : data.facilities
          ? String(data.facilities).split(',')
          : [];

      facilities.forEach(item => {
          formData.append('facilities[]', item.id || item);
      });
      // ==========================
      // Property Areas
      // ==========================
      if (Array.isArray(data.property_areas)) {
        data.property_areas.forEach((item) => {
          formData.append("property_areas[]", item);
        });
      } else if (data.property_areas) {
        formData.append("property_areas[]", data.property_areas);
      }

      // ==========================
      // Nearby Locations
      // ==========================
      (data.nearby_locations || []).forEach((item, index) => {
        formData.append(
          `nearby_locations[${index}][value]`,
          item.value || ""
        );
      });

      // ==========================
      // Schema Markup
      // ==========================
      Object.entries(data.schema_markup || {}).forEach(([key, value]) => {
        formData.append(`schema_markup[${key}]`, value);
      });

      // ==========================
      // Upload only NEW files
      // ==========================
      if (coverImage instanceof File) {
        formData.append("property_cover_image", coverImage);
      }

      if (brochure instanceof File) {
        formData.append("property_pdf", brochure);
      }

      // propertyImages.forEach((img) => {
      //   if (img instanceof File) {
      //     formData.append("property_image[]", img);
      //   }
      // });

      // propertyImages.forEach((img) => {
      //   if (img.file instanceof File) {
      //     formData.append("property_image[]", img.file);
      //   }
      // });

      propertyImages.forEach((img) => {
        if (img.isExisting) {
            formData.append("existing_images[]", img.name);
        } else if (img.file) {
            formData.append("property_image[]", img.file);
        }
    });

      // ==========================
      // Update API
      // ==========================
      const response = await api.post(
        `/properties/${id}?_method=PUT`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setToast({
        open: true,
        severity: "success",
        message: response.data.message,
      });

      setTimeout(() => {
        navigate("/property");
      }, 1200);


    } catch (error) {
      // console.log(error);

      if (error.response?.status === 422) {
        Object.entries(error.response.data.errors).forEach(([key, value]) => {
          setFormError(key, {
            type: "server",
            message: value[0],
          });
        });
      } else {
        setToast({
          open: true,
          severity: "error",
          message: error.response?.data?.message || "Something went wrong",
        });
      }
    } finally {
      setLoading(false);
      setOnSubmitting(false);
    }
  };


  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Update Property</Typography>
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
                <Button
                // type="submit"
                // form="propertyForm"
                onClick={handleSubmit(onSubmit)}
                variant="contained"
                disabled={onSubmitting}
                >
                {onSubmitting ? "Updating" : "Update Property"}
                </Button>
           </>
          )}
        </Stack>
      </Box>


     <Card >
        <form id="propertyForm" onSubmit={handleSubmit(onSubmit)}>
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
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <Controller
                            name="property_type"
                            control={control}
                            defaultValue=""
                            rules={{
                            required: "Property Type is mandatory",
                            }}
                            render={({ field, fieldState: { error } }) => (
                            <Autocomplete
                                options={propertyType}
                                getOptionLabel={(option) => {
                                    return typeof option === "object"
                                        ? option.name || option.city || ""
                                        : String(option ?? "");
                                }}
                                value={propertyType.find((item) => item.id === field.value) || null}
                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                onChange={(_, value) => {
                                field.onChange(value?.id || "");
            
                                setSelectedPropertyType(value?.name || "");
            
                                setValue("property_category_id", "");
                                setValue("area", value?.name === "Residential" ? [] : "");
            
                                if (value?.id) {
                                    fetchCategory(value.id);
                                }
                                }}
                                ListboxProps={{
                                style: {
                                    maxHeight: 250,
                                },
                                }}
                                renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Property Type *"
                                    error={!!error}
                                    helperText={error?.message}
                                />
                                )}
                            />
                            )}
                        />               
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <Controller
                            name="property_category"
                            control={control}
                            defaultValue=""
                            render={({ field, fieldState: { error } }) => (
                                <Autocomplete
                                options={propertyCategory}
                                getOptionLabel={(option) => {
                                    return typeof option === "object"
                                        ? option.name || option.city || ""
                                        : String(option ?? "");
                                }}
                                value={
                                    propertyCategory.find(
                                    (item) => item.id === field.value
                                    ) || null
                                }
                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                onChange={(_, value) => {
                                    field.onChange(value?.id || "");
                
                                    setValue(
                                    "area",
                                    selectedPropertyType === "Residential" ? [] : ""
                                    );
                
                                    if (value?.id) {
                                    fetchAreas(value.id);
                                    }
                                }}
                                ListboxProps={{
                                    style: {
                                    maxHeight: 250,
                                    },
                                }}
                                renderInput={(params) => (
                                    <TextField
                                    {...params}
                                    label="Property Category"
                                    error={!!error}
                                    helperText={error?.message}
                                    />
                                )}
                                />
                            )}
                            />        
                        </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        {selectedPropertyType === "Residential" ? (
                            <Controller
                            name="property_areas"
                            control={control}
                            defaultValue=""
                            rules={{
                                required: "Property Variant is mandatory",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <Autocomplete
                                options={propertyArea}
                                getOptionLabel={(option) => {
                                  return typeof option === "object"
                                      ? option.name || option.city || ""
                                      : String(option ?? "");
                              }}
                                value={
                                    propertyArea.find((item) => item.name === field.value) || null
                                }
                                onChange={(_, value) => {
                                    field.onChange(value?.name || "");
                                }}
                                isOptionEqualToValue={(option, value) =>
                                    option.id === value.id
                                }
                                renderInput={(params) => (
                                    <TextField
                                    {...params}
                                    label="Property Variant *"
                                    error={!!error}
                                    helperText={error?.message}
                                    />
                                )}
                                />
                            )}
                            />
                        ) : (
                            <Controller
                            name="property_areas"
                            control={control}
                            defaultValue=""
                            rules={{
                                required: "Property Variant is mandatory",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <TextField
                                {...field}
                                label="Property Variant *"
                                fullWidth
                                error={!!error}
                                helperText={error?.message}
                                />
                            )}
                            />
                        )}
                        </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            {...register("s_price", {
                            required: "Starting Price is mandatory",
                            pattern: {
                                value: /^[0-9]+$/,
                                message: "Only numeric values are allowed",
                            },
                            })}
                            label="Starting Price *"
                            fullWidth
                            error={!!errors.s_price}
                            helperText={errors.s_price?.message}
                            inputProps={{
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            }}
                            onInput={(e) => {
                            e.target.value = e.target.value.replace(/[^0-9]/g, "");
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            {...register("area", {
                            pattern: {
                                value: /^[0-9]+$/,
                                message: "Only numeric values are allowed",
                            },
                            })}
                            label="Carpet Area"
                            fullWidth
                            error={!!errors.area}
                            helperText={errors.area?.message}
                            inputProps={{ inputMode: "numeric" }}
                            onInput={(e) => {
                            e.target.value = e.target.value.replace(/[^0-9]/g, "");
                            }}
                        />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            {...register("builtup_area", {
                            pattern: {
                                value: /^[0-9]+$/,
                                message: "Only numeric values are allowed",
                            },
                            })}
                            label="Built-up Area"
                            fullWidth
                            error={!!errors.builtup_area}
                            helperText={errors.builtup_area?.message}
                            inputProps={{ inputMode: "numeric" }}
                            onInput={(e) => {
                            e.target.value = e.target.value.replace(/[^0-9]/g, "");
                            }}
                        />
                        </Grid>

                        
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Controller
                            name="beds"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                            <Autocomplete
                                options={["0", "1", "2", "3", "4", "5", "6", "7"]}
                                value={field.value || null}
                                onChange={(_, value) => field.onChange(value || "")}
                                renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Bedroom"
                                    fullWidth
                                />
                                )}
                            />
                            )}
                        />
                        </Grid>

                        
                        <Grid size={{ xs: 12, md: 3 }}>
                        <Controller
                            name="baths"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                            <Autocomplete
                                options={["0", "1", "2", "3", "4", "5"]}
                                value={field.value || null}
                                onChange={(_, value) => field.onChange(value || "")}
                                renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Bathroom"
                                    fullWidth
                                />
                                )}
                            />
                            )}
                        />
                        </Grid>
                        
                        <Grid size={{ xs: 12, md: 3 }}>
                        <Controller
                            name="balconies"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                            <Autocomplete
                                options={["0", "1", "2", "3", "4", "5"]}
                                value={field.value || null}
                                onChange={(_, value) => field.onChange(value || "")}
                                renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Balconies"
                                    fullWidth
                                />
                                )}
                            />
                            )}
                        />
                        </Grid>
    
                        <Grid size={{ xs: 12, md: 3 }}>
                        <Controller
                            name="parking"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                            <Autocomplete
                                options={["0", "1", "2", "3", "4", "5"]}
                                value={field.value || null}
                                onChange={(_, value) => field.onChange(value || "")}
                                renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Parking"
                                    fullWidth
                                />
                                )}
                            />
                            )}
                        />
                        </Grid>

                        {/* <Grid size={{ xs: 12 }}>
                        <TextField
                            {...register("property_description")}
                            label="Description"
                            multiline
                            rows={4}
                            fullWidth
                        />
                        </Grid> */}


                        <Grid size={{ xs: 12 }}>
                        <Controller
                            name="property_description"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                            <>
                                <Typography sx={{ mb: 1, fontWeight: 500 ,  color: "text.secondary"}}>
                                Description
                                </Typography>

                                {/* <ReactQuill
                                theme="snow"
                                value={field.value}
                                onChange={field.onChange}
                                style={{ height: 250, marginBottom: 45 }}
                                /> */}

                                {/* <Box
                                    sx={{
                                    resize: "vertical",
                                    overflow: "auto",
                                    minHeight: 150,
                                    border: "1px solid #ccc",
                                    borderRadius: 1,
                                    }}
                                > */}
                                    {/* <ReactQuill
                                    theme="snow"
                                    value={field.value}
                                    onChange={setValue}
                                    style={{ height: "100%" }}
                                    /> */}
                                    <Controller
                                    name="property_description"
                                    control={control}
                                    defaultValue=""
                                    render={({ field }) => (
                                        <JoditEditor
                                        value={field.value}
                                        config={editorConfig}
                                        onBlur={(content) => field.onChange(content)}
                                        />
                                    )}
                                />
                                {/* </Box> */}

                                {error && (
                                <Typography color="error" variant="caption">
                                    {error.message}
                                </Typography>
                                )}
                            </>
                            )}
                        />
                        </Grid>


                        <Grid size={{ xs: 12 , md:6 }}>
                        <TextField
                            {...register("address")}
                            label="Property Address"
                            fullWidth
                            onBlur={(e) => {
                            getLatLongFromAddress(e.target.value);
                            }}
                        />
                        </Grid>
                    


                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                            name="state_id"
                            control={control}
                            rules={{ required: "State is mandatory" }}
                            render={({ field, fieldState: { error } }) => (
                                <Autocomplete
                                options={states}
                                getOptionLabel={(option) => {
                                    return typeof option === "object"
                                        ? option.name || option.city || ""
                                        : String(option ?? "");
                                }}
                                value={states.find((s) => s.id === field.value) || null}
                                onChange={(_, value) => {
                                    // Update state
                                    field.onChange(value?.id ?? "");
                
                                    // Clear selected city
                                    setValue("city", "");
                
                                    if (value) {
                                    fetchCities(value.id);
                                    } else {
                                    setCities([]); // Clear city list when state is cleared
                                    }
                                }}
                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                ListboxProps={{
                                    style: {
                                    maxHeight: 250,
                                    },
                                }}
                                renderInput={(params) => (
                                    <TextField
                                    {...params}
                                    label="State *"
                                    error={!!error}
                                    helperText={error?.message}
                                    />
                                )}
                                />
                            )}
                            />
                        </Grid>
                
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="city_id"
                                control={control}
                                defaultValue=""
                                rules={{
                                required: "City is mandatory",
                                }}
                                render={({ field, fieldState: { error } }) => (
                                <Autocomplete
                                    options={cities}
                                    getOptionLabel={(option) => option.city || ""}
                                    value={cities.find((c) => c.id === field.value) || null}
                                    // onChange={(_, value) => {
                                    // field.onChange(value?.id || "");
                                    // }}
                                    onChange={(_, value) => {
                                      field.onChange(value?.id || "");

                                      // Clear selected localities
                                      setValue("localities", []);

                                      // Fetch localities for selected city
                                      if (value?.id) {
                                        fetchLocalities(value.id);
                                      } else {
                                        setLocality([]);
                                      }
                                    }}
                                    isOptionEqualToValue={(option, value) => option.id === value.id}
                                    ListboxProps={{
                                    style: {
                                        maxHeight: 250,
                                    },
                                    }}
                                    renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="City *"
                                        error={!!error}
                                        helperText={error?.message}
                                    />
                                    )}
                                />
                                )}
                            />
                        </Grid>

                        {/* <Grid size={{ xs: 12 , md:6 }}>
                        <Controller
                        name="localities"
                        control={control}
                        defaultValue={[]}
                        render={({ field, fieldState: { error } }) => (
                            <Autocomplete
                            multiple
                            freeSolo
                            options={[]}
                            value={field.value || []}
                            onChange={(_, value) => field.onChange(value)}
                            renderTags={(value, getTagProps) =>
                                value.map((option, index) => (
                                <Chip
                                    label={option}
                                    {...getTagProps({ index })}
                                    key={index}
                                />
                                ))
                            }
                            renderInput={(params) => (
                                <TextField
                                {...params}
                                label="Area in City"
                                placeholder="Type area and press Enter"
                                error={!!error}
                                helperText={error?.message}
                                />
                            )}
                            />
                        )}
                        />
                        </Grid> */}

                        <Grid size={{ xs: 12, md: 6 }}>
                          <Controller
                            name="localities"
                            control={control}
                            defaultValue={[]}
                            render={({ field, fieldState: { error } }) => (
                              <Autocomplete
                                multiple
                                options={locality || []}
                                getOptionLabel={(option) => option?.name || ""}
                                isOptionEqualToValue={(option, value) =>
                                  Number(option.id) === Number(value.id)
                                }
                                value={(locality || []).filter((option) =>
                                  (field.value || []).map(Number).includes(Number(option.id))
                                )}
                                onChange={(_, selectedOptions) => {
                                  field.onChange(selectedOptions.map((item) => Number(item.id)));
                                }}
                                renderTags={(tagValue, getTagProps) =>
                                  tagValue.map((option, index) => (
                                    <Chip
                                      key={option.id}
                                      label={option.name}
                                      {...getTagProps({ index })}
                                    />
                                  ))
                                }
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    label="Area in City"
                                    placeholder="Select Localities"
                                    error={!!error}
                                    helperText={error?.message}
                                  />
                                )}
                              />
                            )}
                          />
                        </Grid>
                        

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="latitude"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                    {...field}
                                    label="Latitude"
                                    fullWidth
                                    slotProps={{
                                        input: {
                                        readOnly: true,
                                        },
                                        inputLabel: {
                                        shrink: true,
                                        },
                                    }}
                                    />
                                )}
                                />

                        </Grid>
                    

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="longitude"
                                control={control}
                                render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Longitude"
                                    fullWidth
                                    slotProps={{
                                    input: {
                                        readOnly: true,
                                    },
                                    inputLabel: {
                                        shrink: true,
                                    },
                                    }}
                                />
                                )}
                            />

                        </Grid>

                    

                        <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("email", {
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Please enter a valid email address",
                            },
                            })}
                            label="Email"
                            fullWidth
                            error={!!errors.email}
                            helperText={errors.email?.message}
                        />
                        </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            {...register("contact_number", {
                            validate: (value) =>
                                !value || /^[0-9]{10}$/.test(value) || "Contact Number must be exactly 10 digits",
                            })}
                            label="Contact Number"
                            fullWidth
                            error={!!errors.contact_number}
                            helperText={errors.contact_number?.message}
                            inputProps={{
                            inputMode: "numeric",
                            maxLength: 10,
                            }}
                            onInput={(e) => {
                            e.target.value = e.target.value
                                .replace(/\D/g, "") // Allow only digits
                                .slice(0, 10);      // Limit to 10 digits
                            }}
                        />
                        </Grid>

                    <Grid container spacing={2}>
                        {fields.map((field, index) => (
                            <Grid item xs={12} md={6} key={field.id}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, width: "100%" }}>
                                <TextField
                                {...register(`nearby_locations.${index}.value`)}
                                label={`Location Advantage ${index + 1}`}
                                fullWidth
                                />

                                {index === fields.length - 1 && fields.length < 20 && (
                                <IconButton color="primary" onClick={() => append({ value: "" })}>
                                    <AddIcon />
                                </IconButton>
                                )}

                                {fields.length > 1 && (
                                <IconButton color="error" onClick={() => remove(index)}>
                                    <RemoveIcon />
                                </IconButton>
                                )}
                            </Box>
                            </Grid>
                        ))}
                        </Grid>
                                        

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

                        <TextField
                          type="file"
                          fullWidth
                          inputProps={{
                            accept: ".jpg,.jpeg,.png,.webp",
                          }}
                          error={!!errors.property_cover_image}
                          helperText={
                            errors.property_cover_image?.message ||
                            "Allowed formats: JPG, JPEG, PNG, WEBP. Maximum size: 100 KB."
                          }
                          onChange={(e) => {
                            const file = e.target.files[0];

                            if (!file) return;

                            setCoverImage(file);
                            clearErrors("property_cover_image");
                          }}
                        />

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

                            <Typography
                                variant="caption"
                                sx={{
                                    display: "block",
                                    mt: .5,
                                    width: 90,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {coverImage.name}
                            </Typography>
                        </Box>
                    )}
                      </Box>

                      <Box>
  <Typography variant="subtitle2" sx={{ mb: 1 }}>
    Property Images *
  </Typography>

  <Button
    variant="outlined"
    component="label"
    fullWidth
    sx={{
      justifyContent: "flex-start",
      textTransform: "none",
      py: 1.2,
    }}
  >
    Choose Images

    <input
      hidden
      type="file"
      multiple
      accept=".jpg,.jpeg,.png,.webp"
      onChange={(e) => {
        const selectedFiles = Array.from(e.target.files || []);

        // User clicked Cancel
        if (selectedFiles.length === 0) {
          e.target.value = "";
          return;
        }

        const newImages = selectedFiles.map((file) => ({
          id: `new-${crypto.randomUUID()}`,
          name: file.name,
          file,
          url: URL.createObjectURL(file),
          isExisting: false,
        }));

        const updated = [...propertyImages, ...newImages];

        setPropertyImages(updated);

        setValue("property_image", updated, {
          shouldValidate: true,
        });

        clearErrors("property_image");

        e.target.value = "";
      }}
    />
  </Button>

  <Typography
    variant="caption"
    color={errors.property_image ? "error" : "text.secondary"}
    sx={{ display: "block", mt: 1 }}
  >
    {errors.property_image?.message ||
      "You can upload multiple images (JPG, JPEG, PNG, WEBP)."}
  </Typography>

  {propertyImages.length > 0 && (
    <>
      <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
        Selected Images ({propertyImages.length})
      </Typography>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={propertyImages.map((item) => item.id)}
          strategy={rectSortingStrategy}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            {propertyImages.map((file, index) => (
              <SortableImage
                key={file.id}
                id={file.id}
                file={file}
                index={index}
                propertyImages={propertyImages}
                setPropertyImages={setPropertyImages}
                setValue={setValue}
              />
            ))}
          </Box>
        </SortableContext>
      </DndContext>
    </>
  )}
</Box>


                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                          Property Brochure (PDF) *
                        </Typography>

                        {/* <TextField
                            type="file"
                            fullWidth
                            inputProps={{ accept: ".pdf" }}
                            {...brochureRegister}
                            error={!!errors.property_pdf}
                            helperText={
                              errors.property_pdf?.message ||
                              "Upload the property brochure in PDF format."
                            }
                            onChange={(e) => {
                              brochureRegister.onChange(e);

                              setBrochure(e.target.files[0]);

                              setValue("property_pdf", e.target.files, {
                                shouldValidate: true,
                                shouldDirty: true,
                              });

                              clearErrors("property_pdf");
                            }}
                        /> */}

                        <TextField
                        type="file"
                        fullWidth
                        inputProps={{
                            accept:".pdf"
                        }}
                        error={!!errors.property_pdf}
                        helperText={
                            errors.property_pdf?.message ||
                            "Upload PDF maximum size 10 MB"
                        }
                        onChange={(e)=>{

                            const file=e.target.files[0];

                            if(!file) return;

                            setBrochure(file);

                            clearErrors("property_pdf");
                        }}
                    />

                        {/* {brochure && (
                          <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                            Selected: {brochure.name}
                          </Typography>
                        )} */}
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
                    {...register("slug")}
                    label="Slug (URL)"
                    fullWidth
                    />

                    <TextField
                    {...register("meta_title")}
                    label="Meta Title"
                    fullWidth
                    />

                    <TextField
                    {...register("meta_description")}
                    label="Meta Description"
                    multiline
                    rows={3}
                    fullWidth
                    />

                    <TextField
                    {...register("meta_keywords")}
                    label="Meta Keywords"
                    multiline
                    rows={3}
                    fullWidth
                    />

                    <Controller
                        name="price_range_id"
                        control={control}
                        rules={{ required: "Price range is mandatory" }}
                        render={({ field, fieldState: { error } }) => (
                            <Autocomplete
                            options={priceRange}
                            getOptionLabel={(option) =>
                                `${option.from_price} to ${option.to_price}`
                            }
                            value={
                                priceRange.find(
                                (item) => item.range_id === field.value
                                ) || null
                            }
                            onChange={(_, value) => {
                                field.onChange(value?.range_id || null);
                            }}
                            isOptionEqualToValue={(option, value) =>
                                option.range_id === value.range_id
                            }
                            renderInput={(params) => (
                                <TextField
                                {...params}
                                label="Price Range *"
                                error={!!error}
                                helperText={error?.message}
                                />
                            )}
                            />
                        )}
                    />

                    <Controller
                      name="property_status"
                      control={control}
                     
                      render={({ field, fieldState: { error } }) => (
                        <Autocomplete
                          options={PROPERTY_STATUS}
                          getOptionLabel={(option) => option.name}
                          value={
                            PROPERTY_STATUS.find(
                              (item) => Number(item.id) === Number(field.value)
                            ) || null
                          }
                          onChange={(_, value) => {
                            field.onChange(value?.id || "");
                          }}
                          isOptionEqualToValue={(option, value) =>
                            Number(option.id) === Number(value.id)
                          }
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Property Status"
                            />
                          )}
                        />
                      )}
                    />


                    <TextField
                      {...register("rera", {
                        required: "RERA No. is mandatory",
                        pattern: {
                          value: /^[A-Z]\d{11}$/,
                          message: "Please enter proper RERA format (Example: P52100012345)",
                        },
                      })}
                      label="RERA No. *"
                      fullWidth
                      error={!!errors.rera}
                      helperText={
                        errors.rera?.message ||
                        "Please enter proper RERA format (Example: P52100012345)"
                      }
                    />

                    <Controller
                        name="facilities"
                        control={control}
                        defaultValue={[]}
                        rules={{
                            validate: (value) =>
                            value.length > 0 || "Please select at least one amenity",
                        }}
                        render={({ field, fieldState: { error } }) => (
                            <Autocomplete
                            multiple
                            disableCloseOnSelect
                            options={amenities}
                            getOptionLabel={(option) => option.name}
                            // value={amenities.filter((item) =>
                            //     field.value.includes(item.id)
                            // )}
                            value={amenities.filter((item) =>
                              (field.value || []).map(String).includes(String(item.id))
                            )}
                            onChange={(_, value) => {
                                // Save only IDs
                                field.onChange(value.map((item) => item.id));
                            }}
                            isOptionEqualToValue={(option, value) =>
                                option.id === value.id
                            }
                            renderOption={(props, option, { selected }) => (
                                <li {...props}>
                                <Checkbox
                                    icon={icon}
                                    checkedIcon={checkedIcon}
                                    checked={selected}
                                    sx={{ mr: 1 }}
                                />
                                {option.name}
                                </li>
                            )}
                            renderInput={(params) => (
                                <TextField
                                {...params}
                                label="Amenities *"
                                error={!!error}
                                helperText={error?.message}
                                />
                            )}
                            />
                        )}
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
            <Button
                type="submit"
                variant="contained"
                onClick={handleSubmit(onSubmit)}
                disabled={onSubmitting}
                >
                {onSubmitting ? "Updating" : "Update Property"}
            </Button>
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
