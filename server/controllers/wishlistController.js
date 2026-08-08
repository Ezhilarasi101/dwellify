const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = require("../services/wishlistService");

const get = async (req, res) => {
  try {
    const wishlist = await getWishlist(
      req.user._id
    );

    res.status(200).json({
      success: true,
      data: {
        wishlist,
      },
    });
  } catch (error) {
    console.error(
      "GET WISHLIST ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const add = async (req, res) => {
  try {
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({
        success: false,
        message: "Property ID is required",
      });
    }

    const wishlist =
      await addToWishlist(
        req.user._id,
        propertyId
      );

    res.status(200).json({
      success: true,
      message:
        "Property added to wishlist",
      data: {
        wishlist,
      },
    });
  } catch (error) {
    console.error(
      "ADD WISHLIST ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    const { propertyId } = req.params;

    const wishlist =
      await removeFromWishlist(
        req.user._id,
        propertyId
      );

    res.status(200).json({
      success: true,
      message:
        "Property removed from wishlist",
      data: {
        wishlist,
      },
    });
  } catch (error) {
    console.error(
      "REMOVE WISHLIST ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const clear = async (req, res) => {
  try {
    await clearWishlist(req.user._id);

    res.status(200).json({
      success: true,
      message: "Wishlist cleared",
    });
  } catch (error) {
    console.error(
      "CLEAR WISHLIST ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  get,
  add,
  remove,
  clear,
};