const express = require("express");

const {
  get,
  add,
  remove,
  clear,
} = require("../controllers/wishlistController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", get);

router.post("/", add);

router.delete(
  "/:propertyId",
  remove
);

router.delete("/", clear);

module.exports = router;