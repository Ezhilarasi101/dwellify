const express = require("express");

const {
  create,
  getMine,
  getSellerRequests,
  updateStatus,
  cancel,
} = require("../controllers/visitController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Buyer
router.post("/", protect, create);

router.get(
  "/my-visits",
  protect,
  getMine
);

router.patch(
  "/:id/cancel",
  protect,
  cancel
);

// Seller
router.get(
  "/seller/requests",
  protect,
  getSellerRequests
);

router.patch(
  "/:id/status",
  protect,
  updateStatus
);

module.exports = router;