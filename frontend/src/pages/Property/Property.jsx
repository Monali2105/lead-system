import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Box, Typography, Card, Button, TextField, MenuItem, Select, FormControl,
  InputLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Chip, IconButton, Checkbox, Tooltip, Menu, MenuItem as MuiMenuItem,
  InputAdornment, Skeleton, Avatar, Stack, Dialog, DialogTitle, DialogContent,
  DialogActions, Grid, Autocomplete, Snackbar, Alert, CircularProgress, FormControlLabel, CardContent,
  FormGroup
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
import Swal from "sweetalert2";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import VerifiedIcon from "@mui/icons-material/Verified";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CategoryIcon from "@mui/icons-material/Category";


const STATUS_COLORS = {
  new: '#3b82f6', contacted: '#8b5cf6', qualified: '#10b981',
  proposal: '#f59e0b', negotiation: '#f97316', won: '#16a34a', lost: '#dc2626',
};
const PRIORITY_COLORS = { low: '#94a3b8', medium: '#f59e0b', high: '#ef4444' };

const STATUSES = ['new','contacted','qualified','proposal','negotiation','won','lost'];
const PRIORITIES = ['low','medium','high'];
const SOURCES = ['Website','Referral','Cold Call','LinkedIn','Email Campaign','Trade Show','Social Media','Other'];



export default function Property() {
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

  const [selectedCard, setSelectedCard] = useState("total");
  const [vetifiyProperties, setVerifyProperties] = useState([]);
  const [pendingProperties, setPendingProperties] = useState([]);

  

  const [totalCount, setTotalCount] = useState(0);
const [verifiedCount, setVerifiedCount] = useState(0);
const [pendingCount, setPendingCount] = useState(0);

  const canCreate = permissions.includes('leads.create');
  const canEdit = permissions.includes('leads.edit');
  const canDelete = permissions.includes('leads.delete');
  const canExport = permissions.includes('leads.export');

  const isAdmin = user?.role?.slug === 'admin' || user?.role?.slug === 'super-admin';
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });


  const [csvImporting, setCsvImporting] = useState(false);
  const [importAnchor, setImportAnchor] = useState(null);
  const handleImportMenuOpen = (e) => setImportAnchor(e.currentTarget);
  const handleImportMenuClose = () => setImportAnchor(null);



  const [categoryDialog, setCategoryDialog] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const [categoryData, setCategoryData] = useState({
    is_premium: false,
    is_new: false,
    is_ready_to_move: false,
    is_for_sale: false,
    is_rented: false,
    is_closed: false,
  });


  const [counts, setCounts] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });

  const fetchCounts = async () => {
    try {
      const res = await api.get("/properties/counts");
      setCounts(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCounts();
  }, []);


  // const fetchProperties = useCallback(async () => {
  //   setLoading(true);

  //   try {
  //     const params = {
  //       page: page + 1,
  //       per_page: rowsPerPage,
  //     };

  //     const res = await api.get("/properties", { params });

  //     setLeads(res.data.data);
  //     setFilteredLeads(res.data.data);

  //     // Change this
  //     setMeta(res.data.pagination);

  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [page, rowsPerPage]);

  //   const fetchVerifiedProperties = async () => {
  //   setLoading(true);

  //   try {
  //     const res = await api.get("/properties/active", {
  //       params: {
  //         page: page + 1,
  //         per_page: rowsPerPage,
  //       },
  //     });

  //     setVerifyProperties(res.data.data);
  //     setFilteredLeads(res.data.data);
  //     setMeta(res.data.pagination);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => { fetchProperties(); }, [fetchProperties]);

  const fetchProperties = useCallback(async () => {
  setLoading(true);

  try {
    const res = await api.get("/properties", {
      params: {
        page: page + 1,
        per_page: rowsPerPage,
      },
    });

    // Used only for card counts
    setLeads(res.data.data || []);

    // Used by table
    setFilteredLeads(res.data.data || []);

    setMeta(res.data.pagination || {});
    setTotalCount(res.data.pagination.total);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
  }, [page, rowsPerPage]);

  const fetchVerifiedProperties = async () => {
    setLoading(true);

    try {
      const res = await api.get("/active-properties", {
        params: {
          page: page + 1,
          per_page: rowsPerPage,
        },
      });

      setFilteredLeads(res.data.data || []);

      setMeta(res.data.pagination || {});

      setVerifiedCount(res.data.pagination.total);
    } catch (err) {
      console.error(err);

      setFilteredLeads([]);
    } finally {
      setLoading(false);
    }
  };


  const fetchPendingProperties = async () => {
    setLoading(true);

    try {
      const res = await api.get("/pending-properties", {
        params: {
          page: page + 1,
          per_page: rowsPerPage,
        },
      });

      setFilteredLeads(res.data.data || []);

      setMeta(res.data.pagination || {});
      setPendingCount(res.data.pagination.total);
    } catch (err) {
      console.error(err);

      setFilteredLeads([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);



    const handleCardClick = (type) => {
      setSelectedCard(type);

      if (type === "total") {
        fetchProperties();
      }

      if (type === "verified") {
        fetchVerifiedProperties();
      }

      if (type === "pending") {
        fetchPendingProperties();
      }
    };



  const filterLeads = (value, assigned = filters.assigned) => {
    setSearch(value);

    const keyword = value.toLowerCase();

    // let result = [...leads];
    let result = [...filteredLeads];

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
    result = result.filter((lead) =>
      lead.property_name?.toLowerCase().includes(keyword) ||
      lead.builder_name?.toLowerCase().includes(keyword) ||
      lead.property_category_name?.toLowerCase().includes(keyword) ||
      lead.property_type_name?.toLowerCase().includes(keyword) ||
      lead.address?.toLowerCase().includes(keyword) ||
      lead.location?.toLowerCase().includes(keyword) ||
      lead.city_name?.toLowerCase().includes(keyword) ||
      lead.state_name?.toLowerCase().includes(keyword) ||
      lead.email?.toLowerCase().includes(keyword) ||
      lead.contact_number?.includes(keyword) ||
      lead.rera?.toLowerCase().includes(keyword) ||
      lead.land_type?.toLowerCase().includes(keyword) ||
      lead.slug?.toLowerCase().includes(keyword) ||
      lead.meta_title?.toLowerCase().includes(keyword) ||
      lead.meta_description?.toLowerCase().includes(keyword) ||
      lead.meta_keywords?.toLowerCase().includes(keyword) ||
      lead.short_description?.toLowerCase().includes(keyword) ||
      lead.area?.toString().includes(keyword) ||
      lead.builtup_area?.toString().includes(keyword) ||
      lead.from_price?.toString().includes(keyword) ||
      lead.to_price?.toString().includes(keyword) ||
      lead.s_price?.toString().includes(keyword) ||
      lead.beds?.toString().includes(keyword) ||
      lead.baths?.toString().includes(keyword) ||
      lead.balconies?.toString().includes(keyword) ||
      lead.parking?.toString().includes(keyword) ||
      (lead.localities || []).join(", ").toLowerCase().includes(keyword) ||
      (lead.property_areas || []).join(", ").toLowerCase().includes(keyword) ||
      (lead.facilities || []).join(", ").toLowerCase().includes(keyword) ||
      (lead.nearby_locations || [])
        .map((item) => item.value || item)
        .join(", ")
        .toLowerCase()
        .includes(keyword) ||
      String(lead.is_featured).toLowerCase().includes(keyword) ||
      String(lead.property_status).toLowerCase().includes(keyword)
    );
  }

    setFilteredLeads(result);
  };



  const handleEdit = (property) => {
    navigate(`/edit-property/${property.property_id}`, {
      state: { property }
    });
  };

  const handleView = (property) =>{
    navigate(`/view-property/${property.property_id}`, {
      state : { property }
    })
  }


  const handleFeaturedChange = async (lead) => {
    const checked = !lead.is_featured;

    const result = await Swal.fire({
      title: "Updating Status",
      text: `Do you want to ${checked ? "mark" : "remove"} this property as Featured?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      allowOutsideClick: false,
    });

    if (!result.isConfirmed) {
      return; // User cancelled, no API call
    }

    try {
      await api.patch(`/properties/${lead.property_id}/featured`, {
        is_featured: checked,
      });

      await Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Featured status updated successfully.",
        timer: 1500,
        showConfirmButton: false,
      });

      fetchProperties();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: error.response?.data?.message || "Something went wrong.",
      });
    }
  };


  const handleStatusChange = async (lead) => {
    const action = lead.is_active ? "Deactivate" : "Activate";

    const result = await Swal.fire({
      title: `${action} Property?`,
      text: `Are you sure you want to ${action.toLowerCase()} this property?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: lead.is_active ? "#d33" : "#3085d6",
      cancelButtonColor: "#6c757d",
      confirmButtonText: `Yes, ${action}`,
    });

    if (!result.isConfirmed) return;

    try {
      await api.patch(`/properties/${lead.property_id}/status`, {
        is_active: !lead.is_active,
      });

      Swal.fire({
        icon: "success",
        title: "Success",
        text: `Property ${action.toLowerCase()}d successfully.`,
        timer: 1500,
        showConfirmButton: false,
      });

      // Refresh current listing
      handleCardClick(selectedCard);
      fetchCounts();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Something went wrong.",
      });
    }
  };


  const handleChangeCategory = (property) => {
    setSelectedProperty(property);

    setCategoryData({
      is_premium: Boolean(property.is_premium),
      is_new: Boolean(property.is_new),
      is_ready_to_move: Boolean(property.is_ready_to_move),
      is_for_sale: Boolean(property.is_for_sale),
      is_rented: Boolean(property.is_rented),
      is_closed: Boolean(property.is_closed),
    });

    setCategoryDialog(true);
  };

  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;

    setCategoryData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };


  const handleSaveCategory = async () => {
  try {
    const response = await api.post("/change-status-properties", {
      property_id: selectedProperty.property_id,
      ...categoryData,
    });

    setToast({
      open: true,
      severity: "success",
      message: response.data.message,
    });

    setCategoryDialog(false);
    fetchProperties();

  } catch (error) {
    console.error(error);

    setToast({
      open: true,
      severity: "error",
      message:
        error.response?.data?.message || error.message || "Something went wrong.",
    });
  }
};



  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Property</Typography>
          <Typography variant="body2" color="text.secondary">Manage your propery pipeline</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <TextField
            size="small"
            placeholder="Search property..."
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
          {canCreate && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate("/add-Property")}
            >
              Add Property
            </Button>
          )}
        </Stack>
      </Box>

      {/* Filters */}
      <Grid container spacing={3} sx={{ mb: 1 }}>      
          <Grid item xs={12} md={4}>
            <Card
               onClick={() => handleCardClick("total")}
              sx={{
                cursor: "pointer",
                borderRadius: 2,
                boxShadow: selectedCard === "total" ? 4 : 1,
                border:
                  selectedCard === "total"
                    ? "2px solid #1976d2"
                    : "1px solid #e0e0e0",
                transition: "0.2s",
              }}
            >
              <CardContent
                  sx={{
                    p: 1.5,
                    "&:last-child": {
                      pb: 1,
                    },
                  }}
                >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: "#E8F1FF",
                        color: "#2563EB",
                        width: 50,
                        height: 50,
                      }}
                    >
                      <HomeWorkIcon />
                    </Avatar>

                    <Typography variant="" fontWeight={500}>
                      Total Properties
                    </Typography>

                    <Typography variant="h6" fontWeight={700} color="primary" >
                      {counts.total || totalCount}
                    </Typography>
                  </Box>

                  
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
               onClick={() => handleCardClick("verified")}
              sx={{
                cursor: "pointer",
                borderRadius: 2,
                boxShadow: selectedCard === "verified" ? 4 : 1,
                border:
                  selectedCard === "verified"
                    ? "2px solid #2e7d32"
                    : "1px solid #e0e0e0",
                transition: "0.2s",
              }}
            >
                <CardContent
                  sx={{
                    p: 1.5,
                    "&:last-child": {
                      pb: 1,
                    },
                  }}
                >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: "#EAF8EF",
                        color: "#16A34A",
                        width: 50,
                        height: 50,
                      }}
                    >
                      <VerifiedIcon />
                    </Avatar>

                    <Typography variant="" fontWeight={500}>
                      Verified Properties
                    </Typography>

                    <Typography variant="h6" fontWeight={700} color="success.main">
                      {counts.active || verifiedCount}
                    </Typography>
                  </Box>

                 
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
               onClick={() => handleCardClick("pending")}
              sx={{
                cursor: "pointer",
                borderRadius: 2,
                boxShadow: selectedCard === "pending" ? 4 : 1,
                border:
                  selectedCard === "pending"
                    ? "2px solid #ed6c02"
                    : "1px solid #e0e0e0",
                transition: "0.2s",
              }}
            >
               <CardContent
                  sx={{
                    p: 1.5,
                    "&:last-child": {
                      pb: 1,
                    },
                  }}
                >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: "#FFF4E5",
                        color: "#F59E0B",
                        width: 50,
                        height: 50,
                      }}
                    >
                      <PendingActionsIcon />
                    </Avatar>

                    <Typography variant="" fontWeight={500}>
                      Pending Verification
                    </Typography>
 
                      
                    <Typography variant="h6" fontWeight={700} color="warning.main">
                      {counts.inactive || pendingCount}
                    </Typography>
                  </Box>

                </Box>
              </CardContent>
            </Card>
          </Grid>  
      </Grid>


      {/* Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow> 
                <TableCell>Title</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Builder</TableCell>
                <TableCell>Property Varient</TableCell>
                <TableCell>Address</TableCell>
                <TableCell>Featured</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
          
            <TableBody>
            {loading ? (
              Array.from({ length: 9 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 9 }).map((_, j) => (
                    <TableCell key={j}>
                      <Skeleton />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => (
                <TableRow
                  key={lead.property_id}
                  hover
                  sx={{
                    cursor: "pointer",
                  }}
                  onClick={() => navigate(`/property/${lead.property_id}`)}
                >
                  <TableCell>
                    <Typography fontWeight={600}>
                      {lead.property_name || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>{lead.property_category_name || "-"}</TableCell>

                  <TableCell>{lead.builder_name || "-"}</TableCell>

                  <TableCell>
                    {Array.isArray(lead.property_areas)
                      ? lead.property_areas.join(", ")
                      : lead.property_areas || "-"}
                  </TableCell>

                  <TableCell>{lead.address || "-"}</TableCell>

                  <TableCell
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Checkbox
                      checked={Boolean(lead.is_featured)}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleFeaturedChange(lead);
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    {lead.from_price} to {lead.to_price}
                  </TableCell>

                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      color={lead.is_active ? "success" : "error"}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusChange(lead);
                      }}
                    >
                      {lead.is_active ? "Active" : "Inactive"}
                    </Button>
                  </TableCell>

                  <TableCell
                    align="right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <IconButton
                      onClick={(e) => {
                        setMenuAnchor(e.currentTarget);
                        setMenuLead(lead);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 8 }}>
                  <Typography variant="h6" color="text.secondary">
                    {selectedCard === "verified"
                      ? "No verified properties found."
                      : selectedCard === "pending"
                      ? "No pending properties found."
                      : "No properties found."}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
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
        <MuiMenuItem onClick={() => handleView(menuLead)}>
          <VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View Details
        </MuiMenuItem>

        {canEdit && <MuiMenuItem onClick={() => handleEdit(menuLead)}>
          <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit
        </MuiMenuItem>}

        <MuiMenuItem onClick={() => handleChangeCategory(menuLead)}>
          <CategoryIcon fontSize="small" sx={{ mr: 1 }} /> Change Category
        </MuiMenuItem>
      </Menu>

      <Dialog
        open={categoryDialog}
        onClose={() => setCategoryDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Change Property Category</DialogTitle>

        <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={categoryData.is_premium}
                  onChange={handleCheckboxChange}
                  name="is_premium"
                />
              }
              label="Premium Property"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={categoryData.is_new}
                  onChange={handleCheckboxChange}
                  name="is_new"
                />
              }
              label="New Launch"
            />
          </Grid>

          {/* <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={categoryData.is_ready_to_move}
                  onChange={handleCheckboxChange}
                  name="is_ready_to_move"
                />
              }
              label="Ready to Move"
            />
          </Grid> */}

          <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={categoryData.is_for_sale}
                  onChange={handleCheckboxChange}
                  name="is_for_sale"
                />
              }
              label="For Sale"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={categoryData.is_rented}
                  onChange={handleCheckboxChange}
                  name="is_rented"
                />
              }
              label="Rented"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={categoryData.is_closed}
                  onChange={handleCheckboxChange}
                  name="is_closed"
                />
              }
              label="Closed"
            />
          </Grid>
        </Grid>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setCategoryDialog(false)}
            color="inherit"
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSaveCategory}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

  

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
