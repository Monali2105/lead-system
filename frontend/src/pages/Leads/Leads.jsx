import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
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

const STATUS_COLORS = {
  new: '#3b82f6', contacted: '#8b5cf6', qualified: '#10b981',
  proposal: '#f59e0b', negotiation: '#f97316', won: '#16a34a', lost: '#dc2626',
};
const PRIORITY_COLORS = { low: '#94a3b8', medium: '#f59e0b', high: '#ef4444' };

const STATUSES = ['new','contacted','qualified','proposal','negotiation','won','lost'];
const PRIORITIES = ['low','medium','high'];
const SOURCES = ['Website','Referral','Cold Call','LinkedIn','Email Campaign','Trade Show','Social Media','Other'];

function LeadFormDialog({ open, onClose, lead, users ,  onSaved,}) {
// const {
//   control,
//   register,
//   handleSubmit,
//   setValue,
//   getValues,
//   reset,
//   setError: setFormError,
//   formState: { errors },
// } = useForm();


const {
  control,
  handleSubmit,
  register,
  setValue,
  getValues,
  setError : setFormError,
  reset,
  formState: { errors },
} = useForm({
  defaultValues: {
    phone: "",
    email: "",
    wp_mobile: "",
  },
});

  const [toast, setToast] = useState({
  open: false,
  message: "",
  severity: "success",
});

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingCities, setLoadingCities] = useState(false);

  const [propertyCategory, setPropertyCategory] = useState([]);
  const [loadingCategory, setLoadingCategory] = useState(false);
  
  const [propertyType, setPropertyType] = useState([]);
  const [loading, setLoading] = useState(false);

  const [loadingPropertyType, setLoadingPropertyType] = useState(false);
  const [error, setError] = useState("");
  const [apiError, setApiError] = useState("");

  const [selectedPropertyType, setSelectedPropertyType] = useState("");
  const [propertyArea, setPropertyArea] = useState([]);

  const [selectedSource, setSelectedSource] = useState("");

  // const [value, setValue] = useState("");
  const [sameAsPhone, setSameAsPhone] = useState(false);

  const [showNewRemark, setShowNewRemark] = useState(false);
  const [bulkSiteDialog, setBulkSiteDialog] = useState(false);
  const [siteIds, setSiteIds] = useState([]);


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
  }, []);


useEffect(() => {
  if (!open) return;

  if (lead) {
    const formattedLead = {
      ...lead,

      follow_up_date: lead.follow_up_date
        ? lead.follow_up_date.substring(0, 16)
        : "",

      state: lead.state ?? lead.state_id ?? "",
      city: lead.city ?? lead.city_id ?? "",

      assigned_user_id: lead.assigned_user_id ?? "",

      property_type_id:
        lead.property_type ??
        lead.property_type_id ??
        "",

      property_category_id:
        lead.property_category ??
        lead.property_category_id ??
        "",

      area: lead.property_areas ?? lead.area ?? [],

      // IMPORTANT: Always keep remark empty in the form
      remark: "",
    };

    reset(formattedLead);

    if (formattedLead.state) {
      fetchCities(formattedLead.state);
    }

    if (formattedLead.property_type_id) {
      fetchCategory(formattedLead.property_type_id);

      const selected = propertyType.find(
        (item) => Number(item.id) === Number(formattedLead.property_type_id)
      );

      setSelectedPropertyType(selected?.name || "");
    }

    if (formattedLead.property_category_id) {
      fetchAreas(formattedLead.property_category_id);
    }
  } else {
    reset({
      status: "new",
      priority: "medium",
      follow_up_date: "",
      remark: "",
    });
  }
}, [open, lead, propertyType]);

// const onSubmit = async (data) => {
//   try {
//     let response;

//     if (lead?.id) {
//       response = await api.put(`/leads/${lead.id}`, data);
//     } else {
//       response = await api.post("/leads", data);
//     }

//     // Success message
//     setToast({
//       open: true,
//       severity: "success",
//       message: response.data.message || "Lead saved successfully.",
//     });

//     onSaved?.();
//     reset();
//     onClose();
//   } 
//  catch (err) {
//   if (err.response?.status === 422) {
//     const errors = err.response.data.errors || {};

//    Object.entries(errors).forEach(([field, messages]) => {
//   console.log(field, messages[0]);

//   setError(field, {
//     type: "server",
//     message: messages[0],
//     shouldFocus: true,
//   });
// });
//     setToast({
//       open: true,
//       severity: "error",
//       message: err.response.data.message,
//     });

//     return;
//   }

//   setToast({
//     open: true,
//     severity: "error",
//     message: "Something went wrong.",
//   });
// }
// };


const onSubmit = async (data) => {
  try {
    let response;

    if (lead?.id) {
      response = await api.put(`/leads/${lead.id}`, data);
    } else {
      response = await api.post("/leads", data);
    }

    // Success
    setToast({
      open: true,
      severity: "success",
      message: response.data.message || "Lead saved successfully.",
    });

    reset();
    onSaved?.();
    onClose();

  } catch (err) {
    console.error(err);

    if (err.response?.status === 422) {
      const validationErrors = err.response.data.errors || {};

      // Set server-side validation errors
      Object.entries(validationErrors).forEach(([field, messages]) => {
        setFormError(field, {
          type: "server",
          message: messages[0],
        });
      });

      // Show toast
      setToast({
        open: true,
        severity: "error",
        message: err.response.data.message || "Validation failed.",
      });

      return;
    }

    setToast({
      open: true,
      severity: "error",
      message: err.response?.data?.message || "Something went wrong.",
    });
  }
};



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


  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle fontWeight={700}>{lead?.id ? 'Edit Lead' : 'Create New Lead'}</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent dividers>
          <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              {...register('name', {
                required: 'Full Name is mandatory',
              })}
              label="Full Name *"
              fullWidth
              error={!!errors.name}
              helperText={errors.name?.message}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              {...register('company')}
              label="Company"
              fullWidth
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              {...register('email', {
                required: 'Email is mandatory',
              })}
              label="Email *"
              type="email"
              fullWidth
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Controller
              name="phone"
              control={control}
              defaultValue=""
              rules={{
                required: "Phone number is mandatory",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Mobile number must be exactly 10 digits",
                },
              }}
              // render={({ field, fieldState: { error } }) => (
              //   <TextField
              //     {...field}
              //     label="Mobile No. *"
              //     fullWidth
              //     error={!!error}
              //     helperText={error?.message}
              //     inputProps={{
              //       maxLength: 10,
              //       inputMode: "numeric",
              //     }}
              //     onChange={(e) => {
              //       // Allow only numbers and maximum 10 digits
              //       const value = e.target.value.replace(/\D/g, "").slice(0, 10);

              //       field.onChange(value);

              //       if (sameAsPhone) {
              //         setValue("wp_mobile", value);
              //       }
              //     }}
              //   />
              // )}
              render={({ field }) => (
              <TextField
                  {...field}
                  label="Mobile No. *"
                  fullWidth
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                  inputProps={{
                      maxLength: 10,
                      inputMode: "numeric",
                  }}
                  onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                      field.onChange(value);

                      if (sameAsPhone) {
                          setValue("wp_mobile", value);
                      }
                  }}
              />
          )}
            />
          </Grid>
          
          <Grid size={{ xs: 12, md: 3 }}>
            <Controller
              name="wp_mobile"
              control={control}
              defaultValue=""
              rules={{
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "WhatsApp number must be exactly 10 digits",
                },
              }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  label="WhatsApp Mobile No."
                  fullWidth
                  disabled={sameAsPhone}
                  error={!!error}
                  helperText={error?.message}
                  inputProps={{
                    maxLength: 10,
                    inputMode: "numeric",
                  }}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                    field.onChange(value);
                  }}
                />
              )}
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={sameAsPhone}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setSameAsPhone(checked);

                    if (checked) {
                      const phone = getValues("phone");
                      setValue("wp_mobile", phone, {
                        shouldValidate: true,
                        shouldDirty: true,
                      });
                    } else {
                      setValue("wp_mobile", "", {
                        shouldValidate: true,
                        shouldDirty: true,
                      });
                    }
                  }}
                />
              }
              label="Same as Phone"
            />
          </Grid>


          <Grid size={{ xs: 12, md: 3 }}>
            <Controller
              name="state"
              control={control}
              rules={{ required: "State is mandatory" }}
              render={({ field, fieldState: { error } }) => (
                <Autocomplete
                  options={states}
                  getOptionLabel={(option) => option.name || ""}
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

          <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                name="city"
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
                    onChange={(_, value) => {
                      field.onChange(value?.id || "");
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


            <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                name="status"
                control={control}
                defaultValue=""
                rules={{
                  required: "Status is mandatory",
                }}
                render={({ field, fieldState: { error } }) => (
                  <FormControl fullWidth error={!!error}>
                    <InputLabel>Status *</InputLabel>

                    <Select
                      {...field}
                      label="Status *"
                      value={field.value || ""}
                    >
                      {STATUSES.map((s) => (
                        <MenuItem key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </MenuItem>
                      ))}
                    </Select>

                    <FormHelperText>{error?.message}</FormHelperText>
                  </FormControl>
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                name="priority"
                control={control}
                defaultValue=""
                rules={{
                  required: "Priority is mandatory",
                }}
                render={({ field, fieldState: { error } }) => (
                  <FormControl fullWidth error={!!error}>
                    <InputLabel>Priority *</InputLabel>

                    <Select
                      {...field}
                      label="Priority *"
                      value={field.value || ""}
                    >
                      {PRIORITIES.map((p) => (
                        <MenuItem key={p} value={p}>
                          {p.charAt(0).toUpperCase() + p.slice(1)}
                        </MenuItem>
                      ))}
                    </Select>

                    <FormHelperText>{error?.message}</FormHelperText>
                  </FormControl>
                )}
              />
            </Grid>
            {/* <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                name="lead_source"
                control={control}
                defaultValue={null}
                render={({ field }) => (
                  <Autocomplete
                    options={SOURCES}
                    value={field.value || null}
                    onChange={(_, value) => field.onChange(value)}
                    ListboxProps={{
                      style: {
                        maxHeight: 250,
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Lead Source"
                      />
                    )}
                  />
                )}
              />
            </Grid> */}

            <Grid size={{ xs: 12, md: 3 }}>
                <Controller
                  name="lead_source"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <Autocomplete
                      options={SOURCES}
                      value={field.value || null}
                      onChange={(_, value) => {
                        field.onChange(value);
                        setSelectedSource(value || "");
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Lead Source"
                        />
                      )}
                    />
                  )}
                />
              </Grid>

              {selectedSource === "Other" && (
                <Grid size={{ xs: 12, md: 3 }}>
                  <Controller
                    name="other_source"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Other Source is mandatory",
                    }}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        {...field}
                        label="Other Source *"
                        fullWidth
                        error={!!error}
                        helperText={error?.message}
                      />
                    )}
                  />
                </Grid>
              )}
                          
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                name="assigned_user_id"
                control={control}
                defaultValue={null}
                render={({ field }) => (
                  <Autocomplete
                    options={users}
                    loading={users.length === 0}
                    getOptionLabel={(option) => option.name || ""}
                    value={users.find((u) => u.id === field.value) || null}
                    onChange={(_, value) => {
                      field.onChange(value?.id ?? null);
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
                        label="Assign To"
                      />
                    )}
                  />
                )}
              />
            </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Controller
              name="budget"
              control={control}
              defaultValue=""
              rules={{
                required: "Budget Range is mandatory",
              }}
              render={({ field, fieldState: { error } }) => (
                <Autocomplete
                  options={[
                    "50 LPA - 1 Cr",
                    "1 Cr - 2 Cr",
                    "2 Cr - 3 Cr",
                    "3 Cr - 4 Cr",
                    "4 Cr - 5 Cr",
                    "Above 5 Cr",
                  ]}
                  value={field.value || null}
                  onChange={(_, value) => {
                    field.onChange(value || "");
                  }}
                  ListboxProps={{
                    style: {
                      maxHeight: 250,
                    },
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Budget Range *"
                      error={!!error}
                      helperText={error?.message}
                    />
                  )}
                />
              )}
            />
          </Grid>
            
            
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              {...register("follow_up_date", )}
              label="Follow-up Date "
              type="datetime-local"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              // error={!!errors.follow_up_date}
              // helperText={errors.follow_up_date?.message}
            />
          </Grid>
                    
            <Grid size={{ xs: 12, md: 3 }} >
              <TextField
                {...register('time_period')}
                label="Expected Purchase Date"
                fullWidth
                placeholder="e.g. 3 Months"
              />
            </Grid>

            
          <Grid size={{ xs: 12, md: 3 }}>
            <Controller
              // name="property_type_id"
              name="property_type"
              control={control}
              defaultValue=""
              rules={{
                required: "Property Type is mandatory",
              }}
              render={({ field, fieldState: { error } }) => (
                <Autocomplete
                  options={propertyType}
                  getOptionLabel={(option) => option.name || ""}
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

                  
          <Grid size={{ xs: 12, md: 3 }}>
            <Controller
              // name="property_category_id"
              name="property_category"
              control={control}
              defaultValue=""
              // rules={{
              //   required: "Property Category is mandatory",
              // }}
              render={({ field, fieldState: { error } }) => (
                <Autocomplete
                  options={propertyCategory}
                  getOptionLabel={(option) => option.name || ""}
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

                    
          <Grid size={{ xs: 12, md: 3 }}>
            {selectedPropertyType === "Residential" ? (
              <Controller
                // name="area"
                name="property_areas"
                control={control}
                defaultValue={[]}
                rules={{
                  validate: (value) =>
                    value?.length > 0 || "Property Variant is mandatory",
                }}
                render={({ field, fieldState: { error } }) => (
                  <Autocomplete
                    multiple
                    options={propertyArea}
                    getOptionLabel={(option) => option.name || ""}
                    value={propertyArea.filter((item) =>
                      (field.value || []).includes(item.name)
                    )}
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
                    onChange={(_, value) => {
                      field.onChange(value.map((item) => item.name));
                    }}
                    ListboxProps={{
                      style: {
                        maxHeight: 100,
                      },
                    }}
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
              // <Controller
              //   // name="area"
              //   name='property_areas'
              //   control={control}
              //   defaultValue=""
              //   rules={{
              //     required: "Area is mandatory",
              //   }}
              //   render={({ field, fieldState: { error } }) => (
              //     <TextField
              //       {...field}
              //       value={typeof field.value === "string" ? field.value : ""}
              //       label="Area (Sq. Ft.) *"
              //       fullWidth
              //       error={!!error}
              //       helperText={error?.message}
              //     />
              //   )}
              // />
             <Controller
                name="property_areas"
                control={control}
                defaultValue={[]}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    value={field.value?.[0] || ""}
                    onChange={(e) => field.onChange([e.target.value])}
                    label="Area (Sq. Ft.) *"
                    fullWidth
                    error={!!error}
                    helperText={error?.message}
                  />
                )}
              />
            )}
          </Grid>


            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                {...register('preferred_location')}
                label="Preferred Location"
                fullWidth
                multiline
                rows={2}
              />
            </Grid>

            <Grid size={{ xs: 12, md:3 }}>
              {lead?.id && (
                <>
                  <TextField
                    label="Previous Remark"
                    value={
                      Array.isArray(lead?.remark)
                        ? lead.remark
                            .map(
                              (item) =>
                                `${item.remark}`
                            )
                            .join("\n")
                        : ""
                    }
                    fullWidth
                    multiline
                    rows={2}
                    InputProps={{
                      readOnly: true,
                    }}
                  />

                  <IconButton
                    color="primary"
                    onClick={() => setShowNewRemark(true)}
                  >
                    <AddIcon />
                  </IconButton>
                </>
              )}

              {(!lead?.id || showNewRemark) && (
                <TextField
                  {...register("remark")}
                  label={lead?.id ? "New Remark" : "Remark"}
                  fullWidth
                  multiline
                  rows={2}
                />
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">{lead?.id ? 'Update Lead' : 'Create Lead'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default function Leads() {
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const permissions = user?.role?.permissions || [];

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
  const [bulkStatusDialog, setBulkStatusDialog] = useState(false);
  const [bulkStatus, setBulkStatus] = useState('');

  const [deleteId, setDeleteId] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [filteredLeads, setFilteredLeads] = useState([]);

  const [deleteBulkId, setDeleteBulkId] = useState([]);
  const [deleteBulkOpen, setDeleteBulkOpen] = useState(false);

  const [bulkSiteDialog, setBulkSiteDialog] = useState(false);
  const [siteIds, setSiteIds] = useState([]);
  const [bulkSiteStatus, setBulkSiteStatus] = useState("");

  const canCreate = permissions.includes('leads.create');
  const canEdit = permissions.includes('leads.edit');
  const canDelete = permissions.includes('leads.delete');
  const canExport = permissions.includes('leads.export');

  const isAdmin = user?.role?.slug === 'admin' || user?.role?.slug === 'super-admin';
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const handleSyncSheet = async () => {
    setSyncing(true);
    try {
      const res = await api.post('/google-sheet/sync');
      if (res.data.success) {
        setToast({ open: true, message: res.data.message, severity: 'success' });
        fetchLeads();
      } else {
        setToast({ open: true, message: res.data.message || 'Sync failed.', severity: 'error' });
      }
    } catch (err) {
      setToast({ open: true, message: err.response?.data?.message || 'Sync request failed.', severity: 'error' });
    } finally {
      setSyncing(false);
    }
  };

  const [csvImporting, setCsvImporting] = useState(false);
  const [importAnchor, setImportAnchor] = useState(null);
  const handleImportMenuOpen = (e) => setImportAnchor(e.currentTarget);
  const handleImportMenuClose = () => setImportAnchor(null);

  const handleImportCsv = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    setCsvImporting(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/leads/import-csv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setToast({ open: true, message: res.data.message, severity: 'success' });
        fetchLeads();
      } else {
        setToast({ open: true, message: res.data.message || 'Import failed.', severity: 'error' });
      }
    } catch (err) {
      setToast({ open: true, message: err.response?.data?.message || 'Import failed.', severity: 'error' });
    } finally {
      setCsvImporting(false);
    }
  };

  const [roles, setRoles] = useState([]);
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const [rr, pr] = await Promise.all([
        api.get("/users"),
      ]);

      setRoles(rr.data.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // const fetchLeads = useCallback(async () => {
  //   setLoading(true);

  //   try {
  //     const params = {
  //       page: page + 1,
  //       per_page: rowsPerPage,
  //       assigned_user_id: filters.assigned_user_id || undefined,
  //     };

  //     const res = await api.get("/leads", { params });

  //     setLeads(res.data.data);
  //     setFilteredLeads(res.data.data); // Store original data
  //     setMeta(res.data.meta);
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [page, rowsPerPage]);

  const fetchLeads = useCallback(async () => {
  setLoading(true);

  try {
    const params = {
      page: page + 1,
      per_page: rowsPerPage,
      assigned_user_id: filters.assigned_user_id || undefined,
    };

    const res = await api.get("/leads", { params });

    setLeads(res.data.data);
    setFilteredLeads(res.data.data);
    setMeta(res.data.meta);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
}, [page, rowsPerPage, filters.assigned_user_id]);


  useEffect(() => { fetchLeads(); }, [fetchLeads]);
  useEffect(() => { api.get('/users').then(r => setUsers(r.data.data || [])); }, []);


const filterLeads = (value, assigned = filters.assigned) => {
  setSearch(value);

  const keyword = value.toLowerCase();

  let result = [...leads];

  // Assigned Filter
  if (assigned === "assigned") {
    result = result.filter(
      (lead) => lead.assigned_user_id !== null && lead.assigned_user_id !== ""
    );
  } else if (assigned === "unassigned") {
    result = result.filter(
      (lead) => lead.assigned_user_id === null || lead.assigned_user_id === ""
    );
  }

  // Search Filter
  if (keyword.trim()) {
    result = result.filter(
      (lead) =>
        lead.name?.toLowerCase().includes(keyword) ||
        lead.email?.toLowerCase().includes(keyword) ||
        lead.phone?.includes(keyword) ||
        lead.company?.toLowerCase().includes(keyword) ||
        lead.status?.toLowerCase().includes(keyword) ||
        lead.priority?.toLowerCase().includes(keyword) ||
        lead.lead_source?.toLowerCase().includes(keyword) ||
        lead.assigned_user?.name?.toLowerCase().includes(keyword) ||
        lead.site_visit?.toLowerCase().includes(keyword)
    );
  }

  setFilteredLeads(result);
};


  const handleDeleteClick = (row) => {
    console.log("Delete Data", row)
    setDeleteId(row);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    try {
        await api.delete(`/leads/${deleteId.id}`);
  
        setToast({
          open: true,
          message: 'Lead deleted successfully!',
          severity: 'success',
        });
  
        setDeleteOpen(false);
        setDeleteId(null);
       
        setMenuAnchor(null);
        fetchLeads();
      } catch (e) {
        console.error(e);
  
        setToast({
          open: true,
          message: 'Failed to delete lead.',
          severity: 'error',
        });
  
        setDeleteOpen(false);
      }
  };

  const handleBulkDeleteClick = (row) => {
    console.log("Delete Data", row)
    setDeleteBulkId(row);
    setDeleteBulkOpen(true);
  };



  const handleBulkDelete = async () => {
    try {
        await api.post('/leads/bulk-delete', { ids: selected });
  
        setToast({
          open: true,
          message: 'Leads deleted successfully!',
          severity: 'success',
        });
  
        setDeleteBulkOpen(false);
        setDeleteBulkId(null);
        setSelected([]);
       
        setMenuAnchor(null);
        fetchLeads();
      } catch (e) {
        console.error(e);
  
        setToast({
          open: true,
          message: 'Failed to delete lead.',
          severity: 'error',
        });
  
        setDeletBulkeOpen(false);
      }
  };

  const handleBulkStatus = async () => {
    await api.post('/leads/bulk-status', { ids: selected, status: bulkStatus });
    setSelected([]);
    setBulkStatusDialog(false);
    fetchLeads();
  };

  const handleBulkSite = async () => {
    try {
      await api.post('/leads/bulk-site-visit', {
        ids: selected,
        site_visit: bulkSiteStatus,
      });

      setSelected([]);
      setBulkSiteStatus('');
      setBulkSiteDialog(false);

      fetchLeads();
    } catch (error) {
      console.error(error);
    }
  };

  const handleExport = async () => {
    const res = await api.get('/leads/export/csv', { responseType: 'blob' });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement('a');
    a.href = url; a.download = 'leads.csv'; a.click();
  };

  const toggleSelect = (id) => setSelected(p => p.includes(id) ? p.filter(i => i !== id) : [...p, id]);
  const toggleAll = () => setSelected(selected.length === leads.length ? [] : leads.map(l => l.id));

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Leads</Typography>
          <Typography variant="body2" color="text.secondary">Manage your lead pipeline</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          {canExport && <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={handleExport}>Export CSV</Button>}
          {canCreate && (
            <>
              <Button
                variant="outlined"
                onClick={handleImportMenuOpen}
                endIcon={<KeyboardArrowDownIcon />}
                startIcon={(syncing || csvImporting) ? <CircularProgress size={20} /> : <UploadFileIcon />}
                disabled={syncing || csvImporting}
              >
                {(syncing || csvImporting) ? 'Processing...' : 'Import Leads'}
              </Button>
              <Menu
                anchorEl={importAnchor}
                open={Boolean(importAnchor)}
                onClose={handleImportMenuClose}
                slotProps={{
                  paper: {
                    elevation: 2,
                    sx: { minWidth: 180, mt: 0.5 }
                  }
                }}
              >
                <MenuItem component="label" sx={{ cursor: 'pointer' }}>
                  <UploadFileIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  Upload CSV File
                  <input type="file" accept=".csv" hidden onChange={(e) => { handleImportCsv(e); handleImportMenuClose(); }} />
                </MenuItem>
                {isAdmin && (
                  <MenuItem onClick={() => { handleSyncSheet(); handleImportMenuClose(); }}>
                    <SyncIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    Sync Google Sheet
                  </MenuItem>
                )}
              </Menu>
            </>
          )}
          {canCreate && <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditLead(null); setFormOpen(true); }}>Add Lead</Button>}
        </Stack>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 2 }}>
        <Box sx={{ p: 2, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField
            size="small"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => filterLeads(e.target.value)}
            sx={{ minWidth: 240 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
                  </InputAdornment>
                ),
              },
            }}
          />
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Assigned To</InputLabel>

            <Select
              value={filters.assigned_user_id || ""}
              label="Assigned To"
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  assigned_user_id: e.target.value,
                }))
              }
            >
              <MenuItem value="">All</MenuItem>

              {roles.map((role) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 130 }}>
            <InputLabel>Status</InputLabel>
            <Select value={filters.status || ''} label="Status" onChange={e => setFilters(p => ({ ...p, status: e.target.value }))}>
              <MenuItem value="">All</MenuItem>
              {STATUSES.map(s => <MenuItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Priority *</InputLabel>
            <Select value={filters.priority || ''} label="Priority *" onChange={e => setFilters(p => ({ ...p, priority: e.target.value }))}>
              <MenuItem value="">All</MenuItem>
              {PRIORITIES.map(p => <MenuItem key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</MenuItem>)}
            </Select>
          </FormControl>
           <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Assign To</InputLabel>

              <Select
                value={filters.assigned}
                label="Assignment"
                onChange={(e) => {
                  const value = e.target.value;

                  setFilters((prev) => ({
                    ...prev,
                    assigned: value,
                  }));

                  filterLeads(search, value);
                }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="assigned">Assigned</MenuItem>
                <MenuItem value="unassigned">Unassigned</MenuItem>
              </Select>
            </FormControl>
          
          {selected.length > 0 && (
            <Stack direction="row" spacing={1} sx={{ ml: 'auto' }}>
              <Button size="small" variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={handleBulkDeleteClick}>Delete ({selected.length})</Button>
              <Button size="small" variant="outlined" onClick={() => setBulkStatusDialog(true)}>Update Status ({selected.length})</Button>
              <Button size="small" variant="outlined" onClick={() => setBulkSiteDialog(true)}>Site Visit ({selected.length})</Button>
            </Stack>
          )}
        </Box>
      </Card>

      {/* Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox"><Checkbox indeterminate={selected.length > 0 && selected.length < leads.length} checked={leads.length > 0 && selected.length === leads.length} onChange={toggleAll} /></TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Mobile No.</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Score</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Site Visit</TableCell>
                <TableCell>Assigned To</TableCell>
                <TableCell>Created</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? Array.from({ length: 8 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 10 }).map((_, j) => <TableCell key={j}><Skeleton /></TableCell>)}
                </TableRow>
              )) : filteredLeads.map((lead) => (
                <TableRow key={lead.id} hover selected={selected.includes(lead.id)}
                  sx={{ '&:last-child td': { border: 0 }, cursor: 'pointer' }}
                  onClick={() => navigate(`/leads/${lead.id}`)}
                >
                  <TableCell padding="checkbox" onClick={e => { e.stopPropagation(); toggleSelect(lead.id); }}>
                    <Checkbox checked={selected.includes(lead.id)} />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: '#eff6ff', color: '#2563eb', fontSize: '0.8rem', fontWeight: 700 }}>{lead.name?.[0]}</Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{lead.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{lead.email}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell><Typography variant="body2">{lead.phone || '—'}</Typography></TableCell>
                  <TableCell>
                    <Chip label={lead.status} size="small"
                      sx={{ bgcolor: `${STATUS_COLORS[lead.status]}15`, color: STATUS_COLORS[lead.status], fontWeight: 600, fontSize: '0.7rem' }} />
                  </TableCell>
                  <TableCell>
                    <Chip label={lead.priority} size="small"
                      sx={{ bgcolor: `${PRIORITY_COLORS[lead.priority]}15`, color: PRIORITY_COLORS[lead.priority], fontWeight: 600, fontSize: '0.7rem' }} />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={`${lead.lead_score}%`} 
                      size="small"
                      sx={{ 
                        bgcolor: lead.lead_score >= 70 ? '#e8f5e9' : lead.lead_score >= 40 ? '#fffde7' : '#ffebee', 
                        color: lead.lead_score >= 70 ? '#2e7d32' : lead.lead_score >= 40 ? '#fbc02d' : '#c62828', 
                        fontWeight: 700, 
                        fontSize: '0.7rem' 
                      }} 
                    />
                  </TableCell>
                  <TableCell><Typography variant="body2">{lead.lead_source || '—'}</Typography></TableCell>
                  <TableCell> <Typography variant="body2">
                    {lead.site_visit
                      ? lead.site_visit.charAt(0).toUpperCase() + lead.site_visit.slice(1).toLowerCase()
                      : '—'}
                  </Typography>
                  </TableCell>
                  <TableCell><Typography variant="body2">{lead.assigned_user?.name || '—'}</Typography></TableCell>
                  <TableCell><Typography variant="body2">{new Date(lead.created_at).toLocaleDateString()}</Typography></TableCell>
                  <TableCell align="right" onClick={e => e.stopPropagation()}>
                    <IconButton size="small" onClick={(e) => { setMenuAnchor(e.currentTarget); setMenuLead(lead); }}>
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={meta.total || 0}
          page={page}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={e => { setRowsPerPage(+e.target.value); setPage(0); }}
          rowsPerPageOptions={[10, 15, 25, 50]}
        />
      </Card>

      {/* Row menu */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
        <MuiMenuItem onClick={() => { navigate(`/leads/${menuLead?.id}`); setMenuAnchor(null); }}>
          <VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View Details
        </MuiMenuItem>
        {canEdit && <MuiMenuItem onClick={() => { setEditLead(menuLead); setFormOpen(true); setMenuAnchor(null); }}>
          <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit
        </MuiMenuItem>}
        {canDelete && <MuiMenuItem sx={{ color: '#ef4444' }} onClick={() => handleDeleteClick(menuLead)}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
        </MuiMenuItem>}
      </Menu>

      {/* Bulk status dialog */}
      <Dialog open={bulkStatusDialog} onClose={() => setBulkStatusDialog(false)}>
        <DialogTitle>Update Status for {selected.length} leads</DialogTitle>
          <DialogContent>
          <FormControl fullWidth sx={{ mt: 1 }}>
            <Select value={bulkStatus} label="New Status" onChange={e => setBulkStatus(e.target.value)}>
              {STATUSES.map(s => <MenuItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</MenuItem>)}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBulkStatusDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleBulkStatus} disabled={!bulkStatus}>Apply</Button>
        </DialogActions>
      </Dialog>


       {/* Bulk Site Visit Dialog */}
        <Dialog open={bulkSiteDialog} onClose={() => setBulkSiteDialog(false)}>
          <DialogTitle>
            Update Site Visit for {selected.length} Leads
          </DialogTitle>

          <DialogContent>
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Site Visit</InputLabel>
              <Select
                value={bulkSiteStatus}
                label="Site Visit"
                onChange={(e) => setBulkSiteStatus(e.target.value)}
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </FormControl>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setBulkSiteDialog(false)}>
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={handleBulkSite}
              disabled={!bulkSiteStatus}
            >
              Apply
            </Button>
          </DialogActions>
        </Dialog>


      {/* Delete Modal */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle fontWeight={700}>
                Delete Lead
        </DialogTitle>
      
        <DialogContent dividers>
                <Typography>
                  Are you sure you want to delete <strong>{deleteId?.name}</strong> lead?
                </Typography>
        </DialogContent>
      
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => {
              setDeleteOpen(false);
              setDeleteId(null);
            }}
          >
           Cancel
          </Button>
      
          <Button
             color="error"
             variant="contained"
             onClick={handleDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Bulk Delete */}
      <Dialog
        open={deleteBulkOpen}
        onClose={() => setDeleteBulkOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle fontWeight={700}>
          Delete Leads
        </DialogTitle>
      
        <DialogContent dividers>
            <Typography>
              Are you sure you want to delete <strong>{selected.length}</strong> leads?
            </Typography>
        </DialogContent>
      
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => {
              setDeleteBulkOpen(false);
              setDeleteBulkId(null);
            }}
          >
           Cancel
          </Button>
      
          <Button
             color="error"
             variant="contained"
             onClick={handleBulkDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Lead Form */}
      <LeadFormDialog open={formOpen} onClose={() => setFormOpen(false)} lead={editLead} users={users} onSaved={fetchLeads} />
 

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
