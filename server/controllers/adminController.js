const {
  getDashboardStats,
  getUsers,
  getSellers,
  getProperties,
  getVisits,
  getEnquiries,
  updateUserStatus,
  deleteUser,
  deleteProperty,
} = require("../services/adminService");

const dashboard = async (
  req,
  res
) => {
  try {
    const stats =
      await getDashboardStats();

    res.status(200).json({
      success: true,
      data: {
        stats,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN DASHBOARD ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const users = async (
  req,
  res
) => {
  try {
    const users =
      await getUsers();

    res.status(200).json({
      success: true,
      count: users.length,
      data: {
        users,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN USERS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const sellers = async (
  req,
  res
) => {
  try {
    const sellers =
      await getSellers();

    res.status(200).json({
      success: true,
      count: sellers.length,
      data: {
        sellers,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN SELLERS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const properties = async (
  req,
  res
) => {
  try {
    const properties =
      await getProperties();

    res.status(200).json({
      success: true,
      count: properties.length,
      data: {
        properties,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN PROPERTIES ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const visits = async (
  req,
  res
) => {
  try {
    const visits =
      await getVisits();

    res.status(200).json({
      success: true,
      count: visits.length,
      data: {
        visits,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN VISITS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const enquiries = async (
  req,
  res
) => {
  try {
    const enquiries =
      await getEnquiries();

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: {
        enquiries,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN ENQUIRIES ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateStatus = async (
  req,
  res
) => {
  try {
    const user =
      await updateUserStatus(
        req.params.id,
        req.body.isActive
      );

    res.status(200).json({
      success: true,
      message:
        "User status updated successfully",
      data: {
        user,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN USER STATUS ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const removeUser = async (
  req,
  res
) => {
  try {
    await deleteUser(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "User deleted successfully",
    });
  } catch (error) {
    console.error(
      "ADMIN DELETE USER ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const removeProperty = async (
  req,
  res
) => {
  try {
    await deleteProperty(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "Property deleted successfully",
    });
  } catch (error) {
    console.error(
      "ADMIN DELETE PROPERTY ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  dashboard,
  users,
  sellers,
  properties,
  visits,
  enquiries,
  updateStatus,
  removeUser,
  removeProperty,
};