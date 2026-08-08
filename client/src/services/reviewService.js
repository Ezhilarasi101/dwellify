import api from "./api";

const createReview = async (reviewData) => {
  const response = await api.post(
    "/reviews",
    reviewData
  );

  return response.data;
};

const getPropertyReviews = async (propertyId) => {
  const response = await api.get(
    `/reviews/property/${propertyId}`
  );

  return response.data;
};

const getMyReviews = async () => {
  const response = await api.get(
    "/reviews/my-reviews"
  );

  return response.data;
};

const updateReview = async (id, reviewData) => {
  const response = await api.put(
    `/reviews/${id}`,
    reviewData
  );

  return response.data;
};

const deleteReview = async (id) => {
  const response = await api.delete(
    `/reviews/${id}`
  );

  return response.data;
};

const reviewService = {
  createReview,
  getPropertyReviews,
  getMyReviews,
  updateReview,
  deleteReview,
};

export default reviewService;