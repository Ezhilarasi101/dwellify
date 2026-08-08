const Property = require("../models/Property");

const createProperty = async (propertyData, userId) => {
  const property = await Property.create({
    ...propertyData,
    owner: userId,
  });

  return property;
};

const getAllProperties = async (filters = {}) => {
  const query = {};

  if (filters.city) {
    query.city = new RegExp(filters.city, "i");
  }

  if (filters.propertyType) {
    query.propertyType = filters.propertyType;
  }

  if (filters.listingType) {
    query.listingType = filters.listingType;
  }

  if (filters.status) {
    query.status = filters.status;
  } else {
    query.status = "published";
  }

  if (filters.minPrice || filters.maxPrice) {
    query.price = {};

    if (filters.minPrice) {
      query.price.$gte = Number(filters.minPrice);
    }

    if (filters.maxPrice) {
      query.price.$lte = Number(filters.maxPrice);
    }
  }

  return Property.find(query)
    .populate("owner", "name email phone")
    .sort({ createdAt: -1 });
};

const getPropertyById = async (propertyId) => {
  return Property.findById(propertyId).populate(
    "owner",
    "name email phone"
  );
};

const getMyProperties = async (userId) => {
  return Property.find({
    owner: userId,
  }).sort({ createdAt: -1 });
};

const updateProperty = async (
  propertyId,
  userId,
  updates
) => {
  const property = await Property.findOne({
    _id: propertyId,
    owner: userId,
  });

  if (!property) {
    throw new Error(
      "Property not found or you are not authorized to update it"
    );
  }

  Object.assign(property, updates);

  return property.save();
};

const deleteProperty = async (propertyId, userId) => {
  const property = await Property.findOneAndDelete({
    _id: propertyId,
    owner: userId,
  });

  if (!property) {
    throw new Error(
      "Property not found or you are not authorized to delete it"
    );
  }

  return property;
};

module.exports = {
  createProperty,
  getAllProperties,
  getPropertyById,
  getMyProperties,
  updateProperty,
  deleteProperty,
};