import api from "./api";

const getWishlist = async () => {
  const response =
    await api.get("/wishlist");

  return response.data;
};

const addToWishlist = async (
  propertyId
) => {
  const response = await api.post(
    "/wishlist",
    {
      propertyId,
    }
  );

  return response.data;
};

const removeFromWishlist = async (
  propertyId
) => {
  const response =
    await api.delete(
      `/wishlist/${propertyId}`
    );

  return response.data;
};

const clearWishlist = async () => {
  const response =
    await api.delete("/wishlist");

  return response.data;
};

const wishlistService = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
};

export default wishlistService;