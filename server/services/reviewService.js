const Review = require("../models/Review");
const Property = require("../models/Property");

const createReview = async (
  reviewData,
  buyerId
) => {
  const {
    propertyId,
    rating,
    comment,
  } = reviewData;

  if (!propertyId) {
    throw new Error(
      "Property is required"
    );
  }

  const property =
    await Property.findById(propertyId);

  if (!property) {
    throw new Error(
      "Property not found"
    );
  }

  const existingReview =
    await Review.findOne({
      property: propertyId,
      buyer: buyerId,
    });

  if (existingReview) {
    throw new Error(
      "You have already reviewed this property"
    );
  }

  const review =
    await Review.create({
      property: propertyId,
      buyer: buyerId,
      rating,
      comment,
    });

  return Review.findById(review._id)
    .populate(
      "buyer",
      "name email phone"
    )
    .populate(
      "property",
      "title city state images"
    );
};

const getPropertyReviews = async (
  propertyId
) => {
  return Review.find({
    property: propertyId,
  })
    .populate(
      "buyer",
      "name"
    )
    .sort({
      createdAt: -1,
    });
};

const getMyReviews = async (
  buyerId
) => {
  return Review.find({
    buyer: buyerId,
  })
    .populate(
      "property",
      "title city state images"
    )
    .sort({
      createdAt: -1,
    });
};

const updateReview = async (
  reviewId,
  buyerId,
  reviewData
) => {
  const review =
    await Review.findOne({
      _id: reviewId,
      buyer: buyerId,
    });

  if (!review) {
    throw new Error(
      "Review not found"
    );
  }

  if (
    reviewData.rating !== undefined
  ) {
    review.rating =
      reviewData.rating;
  }

  if (
    reviewData.comment !== undefined
  ) {
    review.comment =
      reviewData.comment;
  }

  await review.save();

  return Review.findById(review._id)
    .populate(
      "buyer",
      "name email"
    )
    .populate(
      "property",
      "title city state images"
    );
};

const deleteReview = async (
  reviewId,
  buyerId
) => {
  const review =
    await Review.findOneAndDelete({
      _id: reviewId,
      buyer: buyerId,
    });

  if (!review) {
    throw new Error(
      "Review not found"
    );
  }

  return review;
};

module.exports = {
  createReview,
  getPropertyReviews,
  getMyReviews,
  updateReview,
  deleteReview,
};