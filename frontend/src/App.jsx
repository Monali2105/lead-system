import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Leads from './pages/Leads/Leads';
import LeadDetails from './pages/LeadDetails/LeadDetails';
import Followups from './pages/Followups/Followups';
import Reports from './pages/Reports/Reports';
import Users from './pages/Users/Users';
import Roles from './pages/Roles/Roles';
import Notifications from './pages/Notifications/Notifications';
import Settings from './pages/Settings/Settings';
import { fetchNotifications } from './redux/slices/notificationSlice';
import PropertyCategory from './pages/Master/PropertyCategory';
import PropertyArea from './pages/Master/PropertyArea';
import Amenities from './pages/Master/Amenities';
import PriceRange from './pages/Master/PriceRange';
import Property from './pages/Property/Property';
import AddProperty from './pages/Property/AddProperty';
import "react-quill/dist/quill.snow.css";
import EditProperty from './pages/Property/EditProperty';
import ViewProperty from './pages/Property/ViewProperty';
import  Home  from './pages/Website/Home';
import WebsiteLayout from './components/layout/WebsiteLayout';
import FeaturedProperties from './pages/Website/Properties/FeaturedProperties';
import Allproperties from './pages/Website/Properties/Allproperties';
import PremiumProperties from './pages/Website/Properties/PremiumProperties';
import About from './pages/Website/About';
import Services from './pages/Website/Services';
import Contact from './pages/Website/Contact';
import PropertyDetails from './pages/Website/Properties/PropertyDetails';
import Career from './pages/Website/Carrer';
import Blog from './pages/Website/Blog';
import ChannelPartner from './pages/Website/ChannelPartner';

import PropertyCategory from './pages/Master/PropertyCategory';
import PropertyArea from './pages/Master/PropertyArea';
import Amenities from './pages/Master/Amenities';
import PriceRange from './pages/Master/PriceRange';
import Property from './pages/Property/Property';
import AddProperty from './pages/Property/AddProperty';
import "react-quill/dist/quill.snow.css";
import EditProperty from './pages/Property/EditProperty';
import ViewProperty from './pages/Property/ViewProperty';
import  Home  from './pages/Website/Home';
import WebsiteLayout from './components/layout/WebsiteLayout';
import FeaturedProperties from './pages/Website/Properties/FeaturedProperties';
import Allproperties from './pages/Website/Properties/Allproperties';
import PremiumProperties from './pages/Website/Properties/PremiumProperties';
import About from './pages/Website/About';
import Services from './pages/Website/Services';
import Contact from './pages/Website/Contact';
import PropertyDetails from './pages/Website/Properties/PropertyDetails';


export default function App() {
  const dispatch = useDispatch();
  const { token } = useSelector(s => s.auth);

  // Poll notifications every 30 seconds when logged in
  useEffect(() => {
    if (!token) return;
    dispatch(fetchNotifications());
    const interval = setInterval(() => dispatch(fetchNotifications()), 30000);
    return () => clearInterval(interval);
  }, [token]);

  return (
    <Routes>
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path='/all-properties' element={<Allproperties/>}/>
          <Route path="/featured-properties" element={<FeaturedProperties/>} />
          <Route path='/premium-properties' element={<PremiumProperties/>}/>
          <Route path='/property-details/:id' element={<PropertyDetails/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/services' element={<Services/>}/>
          <Route path='/blogs' element={<Blog/>}/>
          <Route path='/channel-Partner' element={<ChannelPartner/>}/>
          <Route path='/career' element={<Career/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Route>


      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/leads" element={<ProtectedRoute permission="leads.view"><Leads /></ProtectedRoute>} />
      <Route path="/leads/:id" element={<ProtectedRoute permission="leads.view"><LeadDetails /></ProtectedRoute>} />
      <Route path="/followups" element={<ProtectedRoute permission="followups.view"><Followups /></ProtectedRoute>} />
      <Route path="/property" element={<ProtectedRoute permission="property.view"><Property/></ProtectedRoute>}/>
      <Route path='/add-Property' element={<ProtectedRoute permission="property.create"><AddProperty/></ProtectedRoute>}/>
      <Route path='/edit-property/:id' element={<ProtectedRoute permission="property.edit"><EditProperty/></ProtectedRoute>}/>
      <Route path='/view-property/:id' element={<ProtectedRoute permission="property.view"><ViewProperty/></ProtectedRoute>}/>
      <Route path="/reports" element={<ProtectedRoute permission="reports.view"><Reports /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute permission="users.view"><Users /></ProtectedRoute>} />
      <Route path="/roles" element={<ProtectedRoute permission="roles.view"><Roles /></ProtectedRoute>} />

      <Route path='/masters/property-type' element={<ProtectedRoute><PropertyCategory/></ProtectedRoute>}/>
      <Route path='/masters/property-areas' element={<ProtectedRoute><PropertyArea/></ProtectedRoute>}/>
      <Route path='/masters/amenities' element={<ProtectedRoute><Amenities/></ProtectedRoute>}/>
      <Route path='/masters/price-range' element={<ProtectedRoute><PriceRange/></ProtectedRoute>}/>

      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

     
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
