const Wishlist = require("../models/Wishlist");
const Property = require("../models/Property");

const getWishlist = async (userId) => {
  let wishlist = await Wishlist.findOne({
    user: userId,
  }).populate("properties");

  if (!wishlist) {
    wishlist = await Wishlist.create({
      user: userId,
      properties: [],
    });
  }

  return wishlist;
};

const addToWishlist = async (
  userId,
  propertyId
) => {
  const property =
    await Property.findById(propertyId);

  if (!property) {
    throw new Error("Property not found");
  }

  let wishlist = await Wishlist.findOne({
    user: userId,
  });

  if (!wishlist) {
    wishlist = await Wishlist.create({
      user: userId,
      properties: [propertyId],
    });
  } else {
    const alreadyExists =
      wishlist.properties.some(
        (id) =>
          String(id) === String(propertyId)
      );

    if (!alreadyExists) {
      wishlist.properties.push(propertyId);
      await wishlist.save();
    }
  }

  return Wishlist.findById(wishlist._id).populate(
    "properties"
  );
};

const removeFromWishlist = async (
  userId,
  propertyId
) => {
  const wishlist =
    await Wishlist.findOne({
      user: userId,
    });

  if (!wishlist) {
    throw new Error("Wishlist not found");
  }

  wishlist.properties =
    wishlist.properties.filter(
      (id) =>
        String(id) !== String(propertyId)
    );

  await wishlist.save();

  return Wishlist.findById(wishlist._id).populate(
    "properties"
  );
};

const clearWishlist = async (userId) => {
  const wishlist =
    await Wishlist.findOne({
      user: userId,
    });

  if (!wishlist) {
    return null;
  }

  wishlist.properties = [];

  await wishlist.save();

  return wishlist;
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
};