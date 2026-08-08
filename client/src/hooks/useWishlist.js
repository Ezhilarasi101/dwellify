import {
  useCallback,
  useEffect,
  useState,
} from "react";

import wishlistService from "@/services/wishlistService";

function normalizeProperty(property) {
  if (!property) {
    return null;
  }

  return {
    ...property,

    id:
      property.id ||
      property._id,

    _id:
      property._id ||
      property.id,
  };
}

function useWishlist() {
  const [wishlist, setWishlist] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  /*
   * ==========================================
   * LOAD WISHLIST
   * ==========================================
   */

  const loadWishlist = useCallback(
    async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await wishlistService.getWishlist();

        if (!response.success) {
          throw new Error(
            response.message ||
              "Failed to load wishlist"
          );
        }

        const properties =
          response.data?.wishlist
            ?.properties || [];

        setWishlist(
          properties
            .map(normalizeProperty)
            .filter(Boolean)
        );
      } catch (error) {
        console.error(
          "WISHLIST LOAD ERROR:",
          error
        );

        setError(
          error.response?.data?.message ||
            error.message ||
            "Failed to load wishlist"
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const token =
      localStorage.getItem(
        "dwellify_token"
      );

    if (token) {
      loadWishlist();
    } else {
      setWishlist([]);
      setLoading(false);
    }
  }, [loadWishlist]);

  /*
   * ==========================================
   * CHECK WISHLIST
   * ==========================================
   */

  const isWishlisted = useCallback(
    (propertyId) => {
      return wishlist.some(
        (property) =>
          String(
            property.id ||
              property._id
          ) === String(propertyId)
      );
    },
    [wishlist]
  );

  /*
   * ==========================================
   * ADD
   * ==========================================
   */

  const addToWishlist =
    useCallback(async (property) => {
      try {
        const propertyId =
          property.id ||
          property._id;

        const response =
          await wishlistService.addToWishlist(
            propertyId
          );

        if (!response.success) {
          throw new Error(
            response.message ||
              "Failed to add property"
          );
        }

        const properties =
          response.data?.wishlist
            ?.properties || [];

        setWishlist(
          properties
            .map(normalizeProperty)
            .filter(Boolean)
        );

        return response;
      } catch (error) {
        console.error(
          "ADD WISHLIST ERROR:",
          error
        );

        throw error;
      }
    }, []);

  /*
   * ==========================================
   * REMOVE
   * ==========================================
   */

  const removeFromWishlist =
    useCallback(async (propertyId) => {
      try {
        const response =
          await wishlistService.removeFromWishlist(
            propertyId
          );

        if (!response.success) {
          throw new Error(
            response.message ||
              "Failed to remove property"
          );
        }

        const properties =
          response.data?.wishlist
            ?.properties || [];

        setWishlist(
          properties
            .map(normalizeProperty)
            .filter(Boolean)
        );

        return response;
      } catch (error) {
        console.error(
          "REMOVE WISHLIST ERROR:",
          error
        );

        throw error;
      }
    }, []);

  /*
   * ==========================================
   * TOGGLE
   * ==========================================
   */

  const toggleWishlist =
    useCallback(
      async (property) => {
        const propertyId =
          property.id ||
          property._id;

        if (isWishlisted(propertyId)) {
          return removeFromWishlist(
            propertyId
          );
        }

        return addToWishlist(property);
      },
      [
        isWishlisted,
        addToWishlist,
        removeFromWishlist,
      ]
    );

  /*
   * ==========================================
   * CLEAR
   * ==========================================
   */

  const clearWishlist =
    useCallback(async () => {
      try {
        const response =
          await wishlistService.clearWishlist();

        if (!response.success) {
          throw new Error(
            response.message ||
              "Failed to clear wishlist"
          );
        }

        setWishlist([]);

        return response;
      } catch (error) {
        console.error(
          "CLEAR WISHLIST ERROR:",
          error
        );

        throw error;
      }
    }, []);

  return {
    wishlist,
    wishlistCount: wishlist.length,
    isWishlisted,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
    loading,
    error,
    reloadWishlist: loadWishlist,
  };
}

export default useWishlist;