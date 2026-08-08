const express = require("express");

const {
  create,
  getForProperty,
  getMine,
  update,
  remove,
} = require("../controllers/reviewController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router =
  express.Router();

/*
  Get reviews for a property
  Public
*/
router.get(
  "/property/:propertyId",
  getForProperty
);

/*
  Get logged-in buyer's reviews
*/
router.get(
  "/my-reviews",
  protect,
  getMine
);

/*
  Create review
*/
router.post(
  "/",
  protect,
  create
);

/*
  Update own review
*/
router.put(
  "/:id",
  protect,
  update
);

/*
  Delete own review
*/
router.delete(
  "/:id",
  protect,
  remove
);

module.exports = router;