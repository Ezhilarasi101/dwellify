const express = require("express");

const {
  dashboard,
  users,
  sellers,
  properties,
  visits,
  enquiries,
  updateStatus,
  removeUser,
  removeProperty,
} = require("../controllers/adminController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router =
  express.Router();

router.use(
  protect,
  adminOnly
);

router.get(
  "/dashboard",
  dashboard
);

router.get(
  "/users",
  users
);

router.get(
  "/sellers",
  sellers
);

router.get(
  "/properties",
  properties
);

router.get(
  "/visits",
  visits
);

router.get(
  "/enquiries",
  enquiries
);

router.patch(
  "/users/:id/status",
  updateStatus
);

router.delete(
  "/users/:id",
  removeUser
);

router.delete(
  "/properties/:id",
  removeProperty
);

module.exports = router;