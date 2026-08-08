const express = require("express");

const {
  create,
  getAll,
  getOne,
  getMine,
  update,
  remove,
} = require("../controllers/propertyController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Seller's properties
router.get("/seller/my-properties", protect, getMine);

// Public property listing
router.get("/", getAll);

// Public property details
router.get("/:id", getOne);

// Create property
router.post("/", protect, create);

// Update property
router.put("/:id", protect, update);

// Delete property
router.delete("/:id", protect, remove);

module.exports = router;