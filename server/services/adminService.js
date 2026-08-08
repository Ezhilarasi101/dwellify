const User = require("../models/User");
const Property = require("../models/Property");
const Enquiry = require("../models/Enquiry");
const Visit = require("../models/Visit");

const getDashboardStats = async () => {
  const [
    totalUsers,
    totalBuyers,
    totalSellers,
    totalProperties,
    totalEnquiries,
    totalVisits,
    activeUsers,
    publishedProperties,
  ] = await Promise.all([
    User.countDocuments(),

    User.countDocuments({
      role: "buyer",
    }),

    User.countDocuments({
      role: "seller",
    }),

    Property.countDocuments(),

    Enquiry.countDocuments(),

    Visit.countDocuments(),

    User.countDocuments({
      isActive: true,
    }),

    Property.countDocuments({
      status: "published",
    }),
  ]);

  return {
    totalUsers,
    totalBuyers,
    totalSellers,
    totalProperties,
    totalEnquiries,
    totalVisits,
    activeUsers,
    publishedProperties,
  };
};

const getUsers = async () => {
  return User.find()
    .select("-password")
    .sort({
      createdAt: -1,
    });
};

const getSellers = async () => {
  return User.find({
    role: "seller",
  })
    .select("-password")
    .sort({
      createdAt: -1,
    });
};

const getProperties = async () => {
  return Property.find()
    .populate(
      "owner",
      "name email phone"
    )
    .sort({
      createdAt: -1,
    });
};

const getVisits = async () => {
  return Visit.find()
    .populate(
      "property",
      "title city state price"
    )
    .populate(
      "buyer",
      "name email phone"
    )
    .populate(
      "seller",
      "name email phone"
    )
    .sort({
      createdAt: -1,
    });
};

const getEnquiries = async () => {
  return Enquiry.find()
    .populate(
      "property",
      "title city state price"
    )
    .populate(
      "buyer",
      "name email phone"
    )
    .populate(
      "seller",
      "name email phone"
    )
    .sort({
      createdAt: -1,
    });
};

const updateUserStatus = async (
  userId,
  isActive
) => {
  const user =
    await User.findById(userId);

  if (!user) {
    throw new Error(
      "User not found"
    );
  }

  if (user.role === "admin") {
    throw new Error(
      "Admin account cannot be deactivated"
    );
  }

  user.isActive = Boolean(isActive);

  await user.save();

  return User.findById(userId)
    .select("-password");
};

const deleteUser = async (
  userId
) => {
  const user =
    await User.findById(userId);

  if (!user) {
    throw new Error(
      "User not found"
    );
  }

  if (user.role === "admin") {
    throw new Error(
      "Admin account cannot be deleted"
    );
  }

  await User.findByIdAndDelete(
    userId
  );

  return true;
};

const deleteProperty = async (
  propertyId
) => {
  const property =
    await Property.findById(
      propertyId
    );

  if (!property) {
    throw new Error(
      "Property not found"
    );
  }

  await Property.findByIdAndDelete(
    propertyId
  );

  return true;
};

module.exports = {
  getDashboardStats,
  getUsers,
  getSellers,
  getProperties,
  getVisits,
  getEnquiries,
  updateUserStatus,
  deleteUser,
  deleteProperty,
};