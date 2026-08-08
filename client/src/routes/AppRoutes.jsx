import { Routes, Route } from "react-router-dom";

import { publicRoutes } from "./PublicRoutes";
import { dashboardRoutes } from "./DashboardRoutes";

import MainLayout from "@/layouts/MainLayout";

function AppRoutes() {
  return (
    <Routes>

      {/* ================================
          PUBLIC WEBSITE
          Navbar + Page + Footer
      ================================= */}

      <Route element={<MainLayout />}>
        {publicRoutes}
      </Route>

      {/* ================================
          DASHBOARDS
      ================================= */}

      {dashboardRoutes}

    </Routes>
  );
}

export default AppRoutes;