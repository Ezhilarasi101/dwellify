import { Route } from "react-router-dom";

import Home from "@/pages/public/Home";
import About from "@/pages/public/About";
import Properties from "@/pages/public/Properties";
import PropertyDetails from "@/pages/public/PropertyDetails";
import Contact from "@/pages/public/Contact";
import Login from "@/pages/public/Login";
import Register from "@/pages/public/Register";
import NotFound from "@/pages/public/NotFound";

export const publicRoutes = (
  <>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/properties" element={<Properties />} />
    <Route
      path="/properties/:id"
      element={<PropertyDetails />}
    />
    <Route path="/contact" element={<Contact />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="*" element={<NotFound />} />
  </>
);

export default publicRoutes;