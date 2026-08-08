const {
  createReview,
  getPropertyReviews,
  getMyReviews,
  updateReview,
  deleteReview,
} = require("../services/reviewService");

const create = async (
  req,
  res
) => {
  try {
    const review =
      await createReview(
        req.body,
        req.user._id
      );

    res.status(201).json({
      success: true,
      message:
        "Review submitted successfully",
      data: {
        review,
      },
    });
  } catch (error) {
    console.error(
      "CREATE REVIEW ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getForProperty = async (
  req,
  res
) => {
  try {
    const reviews =
      await getPropertyReviews(
        req.params.propertyId
      );

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: {
        reviews,
      },
    });
  } catch (error) {
    console.error(
      "GET PROPERTY REVIEWS ERROR:",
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
    const reviews =
      await getMyReviews(
        req.user._id
      );

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: {
        reviews,
      },
    });
  } catch (error) {
    console.error(
      "GET MY REVIEWS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const update = async (
  req,
  res
) => {
  try {
    const review =
      await updateReview(
        req.params.id,
        req.user._id,
        req.body
      );

    res.status(200).json({
      success: true,
      message:
        "Review updated successfully",
      data: {
        review,
      },
    });
  } catch (error) {
    console.error(
      "UPDATE REVIEW ERROR:",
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
    await deleteReview(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message:
        "Review deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE REVIEW ERROR:",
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
  getForProperty,
  getMine,
  update,
  remove,
};