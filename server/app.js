const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const visitRoutes = require("./routes/visitRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");

const adminRoutes = require("./routes/adminRoutes");const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Dwellify API is running",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use(
  "/api/wishlist",
  wishlistRoutes
);
app.use("/api/visits", visitRoutes);
app.use("/api/reviews",reviewRoutes);
app.use("/api/enquiries",enquiryRoutes);
app.use("/api/admin",adminRoutes);

module.exports = app;