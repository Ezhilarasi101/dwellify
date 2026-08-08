import { Route } from "react-router-dom";

import BuyerDashboard from "@/pages/buyer/Dashboard";
import Wishlist from "@/pages/buyer/Wishlist";
import MyVisits from "@/pages/buyer/MyVisits";
import MyReviews from "@/pages/buyer/MyReviews";
import Profile from "@/pages/buyer/Profile";

import SellerDashboard from "@/pages/seller/Dashboard";
import MyProperties from "@/pages/seller/MyProperties";
import AddProperty from "@/pages/seller/AddProperty";
import EditProperty from "@/pages/seller/EditProperty";

import SellerVisits from "@/pages/seller/VisitRequests";
import Enquiries from "@/pages/seller/Enquiries";
import AdminDashboard from "@/pages/admin/Dashboard";
import Users from "@/pages/admin/Users";
import Sellers from "@/pages/admin/Sellers";
import Properties from "@/pages/admin/Properties";
import Visits from "@/pages/admin/Visits";
import AdminEnquiries from "@/pages/admin/Enquiries";
import ProtectedRoute from "@/routes/ProtectedRoute";

export const dashboardRoutes = (
  <>
    {/* =========================
        BUYER ROUTES
    ========================== */}
<Route element={<ProtectedRoute allowedRoles={["buyer"]} />}></Route>
    <Route
      path="/dashboard"
      element={<BuyerDashboard />}
    />

    <Route
      path="/dashboard/wishlist"
      element={<Wishlist />}
    />

    <Route
      path="/dashboard/visits"
      element={<MyVisits />}
    />

    <Route
      path="/dashboard/reviews"
      element={<MyReviews />}
    />

    <Route
      path="/dashboard/profile"
      element={<Profile />}
    />

    {/* =========================
        SELLER ROUTES
    ========================== */}
<Route element={<ProtectedRoute allowedRoles={["seller"]} />}>

  <Route
    path="/seller/dashboard"
    element={<SellerDashboard />}
  />

  <Route
    path="/seller/properties"
    element={<MyProperties />}
  />

  <Route
    path="/seller/properties/add"
    element={<AddProperty />}
  />

  <Route
    path="/seller/properties/:id/edit"
    element={<EditProperty />}
  />

  <Route
    path="/seller/enquiries"
    element={<Enquiries />}
  />

  <Route
    path="/seller/visits"
    element={<SellerVisits />}
  />

</Route>
<Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>
<Route
  path="/admin/users"
  element={<Users />}
/>
<Route
  path="/admin/sellers"
  element={<Sellers />}
/>
<Route
  path="/admin/properties"
  element={<Properties />}
/>
<Route
  path="/admin/visits"
  element={<Visits />}
/>
<Route
  path="/admin/enquiries"
  element={<AdminEnquiries />}
/>
  </>
);

export default dashboardRoutes;