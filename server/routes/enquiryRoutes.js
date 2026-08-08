const express = require("express");

const {
  create,
  getSeller,
  getMine,
  updateStatus,
  remove,
} = require("../controllers/enquiryController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router =
  express.Router();

router.post(
  "/",
  protect,
  create
);

router.get(
  "/seller",
  protect,
  getSeller
);

router.get(
  "/my-enquiries",
  protect,
  getMine
);

router.patch(
  "/:id/status",
  protect,
  updateStatus
);

router.delete(
  "/:id",
  protect,
  remove
);

module.exports = router;