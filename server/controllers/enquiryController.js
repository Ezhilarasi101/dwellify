const {
  createEnquiry,
  getSellerEnquiries,
  getMyEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} = require("../services/enquiryService");

const create = async (
  req,
  res
) => {
  try {
    const enquiry =
      await createEnquiry(
        req.body,
        req.user._id
      );

    res.status(201).json({
      success: true,
      message:
        "Enquiry sent successfully",
      data: {
        enquiry,
      },
    });
  } catch (error) {
    console.error(
      "CREATE ENQUIRY ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getSeller = async (
  req,
  res
) => {
  try {
    const enquiries =
      await getSellerEnquiries(
        req.user._id
      );

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: {
        enquiries,
      },
    });
  } catch (error) {
    console.error(
      "GET SELLER ENQUIRIES ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMine = async (
  req,
  res
) => {
  try {
    const enquiries =
      await getMyEnquiries(
        req.user._id
      );

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: {
        enquiries,
      },
    });
  } catch (error) {
    console.error(
      "GET MY ENQUIRIES ERROR:",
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
    const enquiry =
      await updateEnquiryStatus(
        req.params.id,
        req.user._id,
        req.body.status
      );

    res.status(200).json({
      success: true,
      message:
        "Enquiry status updated successfully",
      data: {
        enquiry,
      },
    });
  } catch (error) {
    console.error(
      "UPDATE ENQUIRY STATUS ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const remove = async (
  req,
  res
) => {
  try {
    await deleteEnquiry(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message:
        "Enquiry deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE ENQUIRY ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  create,
  getSeller,
  getMine,
  updateStatus,
  remove,
};