import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ChevronDown,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { motion } from "framer-motion";

import PropertyGrid from "@/components/property/PropertyGrid";
import useWishlist from "@/hooks/useWishlist";
import propertyService from "@/services/propertyService";

const PROPERTY_TYPES = [
  "All",
  "Apartment",
  "Villa",
  "Independent House",
  "Plot",
  "Commercial",
];

const LISTING_TYPES = ["All", "Buy", "Rent"];

const SORT_OPTIONS = [
  {
    value: "newest",
    label: "Newest",
  },
  {
    value: "price-low",
    label: "Price: Low to High",
  },
  {
    value: "price-high",
    label: "Price: High to Low",
  },
];

const formatPropertyType = (type) => {
  const types = {
    apartment: "Apartment",
    villa: "Villa",
    house: "Independent House",
    plot: "Plot",
    commercial: "Commercial",
  };

  return types[type] || type || "";
};

const Properties = () => {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const {
    isWishlisted,
    toggleWishlist,
  } = useWishlist();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [searchText, setSearchText] = useState(
    searchParams.get("search") || ""
  );

  const [locationText, setLocationText] =
    useState(
      searchParams.get("location") || ""
    );

  const [filters, setFilters] = useState({
    listingType:
      searchParams.get("listingType") || "All",

    propertyType:
      searchParams.get("propertyType") || "All",

    minPrice:
      searchParams.get("minPrice") || "",

    maxPrice:
      searchParams.get("maxPrice") || "",

    bedrooms:
      searchParams.get("bedrooms") || "All",
  });

  const [sortBy, setSortBy] = useState(
    searchParams.get("sort") || "newest"
  );

  const [showFilters, setShowFilters] =
    useState(false);

  // ==========================================
  // LOAD PROPERTIES
  // ==========================================

  const loadProperties = async () => {
    try {
      setLoading(true);
      setApiError("");

      const response =
        await propertyService.getProperties();

      console.log(
        "PROPERTIES API RESPONSE:",
        response
      );

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to load properties"
        );
      }

      const backendProperties =
        response.data?.properties || [];

      setProperties(backendProperties);
    } catch (error) {
      console.error(
        "PROPERTIES LOAD ERROR:",
        error
      );

      setApiError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load properties"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  // ==========================================
  // FILTER PROPERTIES
  // ==========================================

  const filteredProperties = useMemo(() => {
    const search =
      searchText.trim().toLowerCase();

    const location =
      locationText.trim().toLowerCase();

    const filtered = properties.filter(
      (property) => {
        const title =
          property.title?.toLowerCase() || "";

        const city =
          property.city?.toLowerCase() || "";

        const state =
          property.state?.toLowerCase() || "";

        const address =
          property.address?.toLowerCase() || "";

        const description =
          property.description?.toLowerCase() ||
          "";

        const propertyType =
          formatPropertyType(
            property.propertyType
          ).toLowerCase();

        // Search
        const matchesSearch =
          !search ||
          title.includes(search) ||
          city.includes(search) ||
          state.includes(search) ||
          address.includes(search) ||
          description.includes(search) ||
          propertyType.includes(search);

        // Location
        const matchesLocation =
          !location ||
          city.includes(location) ||
          state.includes(location) ||
          address.includes(location);

        // Listing type
        const matchesListingType =
          filters.listingType === "All" ||
          (filters.listingType === "Buy"
            ? property.listingType === "sale"
            : property.listingType === "rent");

        // Property type
        const matchesPropertyType =
          filters.propertyType === "All" ||
          formatPropertyType(
            property.propertyType
          ) === filters.propertyType;

        // Minimum price
        const matchesMinPrice =
          !filters.minPrice ||
          Number(property.price) >=
            Number(filters.minPrice);

        // Maximum price
        const matchesMaxPrice =
          !filters.maxPrice ||
          Number(property.price) <=
            Number(filters.maxPrice);

        // Bedrooms
        const matchesBedrooms =
          filters.bedrooms === "All" ||
          Number(property.bedrooms) >=
            Number(filters.bedrooms);

        return (
          matchesSearch &&
          matchesLocation &&
          matchesListingType &&
          matchesPropertyType &&
          matchesMinPrice &&
          matchesMaxPrice &&
          matchesBedrooms
        );
      }
    );

    // Sorting
    return [...filtered].sort((a, b) => {
      if (sortBy === "price-low") {
        return (
          Number(a.price || 0) -
          Number(b.price || 0)
        );
      }

      if (sortBy === "price-high") {
        return (
          Number(b.price || 0) -
          Number(a.price || 0)
        );
      }

      return (
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
      );
    });
  }, [
    properties,
    searchText,
    locationText,
    filters,
    sortBy,
  ]);

  // ==========================================
  // PREPARE DATA FOR PROPERTY GRID
  // ==========================================

  const propertiesForGrid = useMemo(() => {
    return filteredProperties.map(
      (property) => {
        /*
         * IMPORTANT
         *
         * Keep BOTH _id and id.
         *
         * _id = actual MongoDB ID
         * id  = frontend compatibility
         */

        const mongoId =
          property._id || property.id;

        return {
          // IMPORTANT: preserve MongoDB ID
          _id: mongoId,

          // Also provide id for wishlist/frontend
          id: mongoId,

          title:
            property.title ||
            "Beautiful Property",

          description:
            property.description || "",

          location:
            [
              property.city,
              property.state,
            ]
              .filter(Boolean)
              .join(", ") ||
            "Chennai, Tamil Nadu",

          address:
            property.address || "",

          city:
            property.city || "",

          state:
            property.state || "",

          pincode:
            property.pincode || "",

          price:
            property.price || 0,

          propertyType:
            property.propertyType || "",

          type:
            formatPropertyType(
              property.propertyType
            ),

          listingType:
            property.listingType === "sale"
              ? "For Sale"
              : property.listingType ===
                "rent"
              ? "For Rent"
              : property.listingType ||
                "For Sale",

          bedrooms:
            property.bedrooms ?? 0,

          bathrooms:
            property.bathrooms ?? 0,

          area:
            property.area ?? 0,

          images:
            property.images || [],

          image:
            property.images?.[0] || "",

          amenities:
            property.amenities || [],

          status:
            property.status || "published",

          views:
            property.views || 0,

          isFeatured:
            property.isFeatured || false,

          createdAt:
            property.createdAt,

          updatedAt:
            property.updatedAt,

          isWishlisted:
            isWishlisted(mongoId),
        };
      }
    );
  }, [
    filteredProperties,
    isWishlisted,
  ]);

  // ==========================================
  // UPDATE URL
  // ==========================================

  const updateUrl = (
    nextFilters = filters,
    nextSearch = searchText,
    nextLocation = locationText,
    nextSort = sortBy
  ) => {
    const params =
      new URLSearchParams();

    if (nextSearch.trim()) {
      params.set(
        "search",
        nextSearch.trim()
      );
    }

    if (nextLocation.trim()) {
      params.set(
        "location",
        nextLocation.trim()
      );
    }

    if (
      nextFilters.listingType !== "All"
    ) {
      params.set(
        "listingType",
        nextFilters.listingType
      );
    }

    if (
      nextFilters.propertyType !== "All"
    ) {
      params.set(
        "propertyType",
        nextFilters.propertyType
      );
    }

    if (nextFilters.minPrice) {
      params.set(
        "minPrice",
        nextFilters.minPrice
      );
    }

    if (nextFilters.maxPrice) {
      params.set(
        "maxPrice",
        nextFilters.maxPrice
      );
    }

    if (
      nextFilters.bedrooms !== "All"
    ) {
      params.set(
        "bedrooms",
        nextFilters.bedrooms
      );
    }

    if (nextSort !== "newest") {
      params.set("sort", nextSort);
    }

    setSearchParams(params);
  };

  // ==========================================
  // HANDLERS
  // ==========================================

  const handleSearch = (event) => {
    event.preventDefault();

    updateUrl(
      filters,
      searchText,
      locationText,
      sortBy
    );
  };

  const handleFilterChange = (
    name,
    value
  ) => {
    const nextFilters = {
      ...filters,
      [name]: value,
    };

    setFilters(nextFilters);

    updateUrl(
      nextFilters,
      searchText,
      locationText,
      sortBy
    );
  };

  const handleSortChange = (value) => {
    setSortBy(value);

    updateUrl(
      filters,
      searchText,
      locationText,
      value
    );
  };

  const resetFilters = () => {
    const defaultFilters = {
      listingType: "All",
      propertyType: "All",
      minPrice: "",
      maxPrice: "",
      bedrooms: "All",
    };

    setSearchText("");
    setLocationText("");
    setFilters(defaultFilters);
    setSortBy("newest");

    setSearchParams({});
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ======================================
          PAGE HEADER
      ======================================= */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
              Dwellify Properties
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Find a place you'll love
            </h1>

            <p className="mt-3 text-slate-500">
              Discover properties listed by
              sellers on Dwellify.
            </p>
          </div>

          {/* SEARCH */}

          <form
            onSubmit={handleSearch}
            className="mt-8 grid gap-3 md:grid-cols-[1fr_1fr_auto]"
          >
            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchText}
                onChange={(event) =>
                  setSearchText(
                    event.target.value
                  )
                }
                placeholder="Search properties..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div className="relative">
              <MapPin
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={locationText}
                onChange={(event) =>
                  setLocationText(
                    event.target.value
                  )
                }
                placeholder="City, state or location"
                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* ======================================
          CONTENT
      ======================================= */}

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">

        {/* Mobile filter button */}

        <div className="mb-5 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() =>
              setShowFilters(true)
            }
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
          >
            <SlidersHorizontal
              size={17}
            />

            Filters
          </button>

          <span className="text-sm text-slate-500">
            {loading
              ? "Loading..."
              : `${filteredProperties.length} properties`}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">

          {/* ==================================
              DESKTOP FILTERS
          =================================== */}

          <aside className="hidden lg:block">
            <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-5">

              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">
                  Filters
                </h2>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  <RotateCcw
                    size={13}
                  />

                  Reset
                </button>
              </div>

              {/* Listing type */}

              <div className="mt-6">
                <label className="text-sm font-semibold text-slate-800">
                  Listing Type
                </label>

                <div className="mt-3 space-y-2">
                  {LISTING_TYPES.map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          handleFilterChange(
                            "listingType",
                            type
                          )
                        }
                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                          filters.listingType ===
                          type
                            ? "bg-slate-900 font-semibold text-white"
                            : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        {type}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Property type */}

              <div className="mt-6">
                <label className="text-sm font-semibold text-slate-800">
                  Property Type
                </label>

                <select
                  value={
                    filters.propertyType
                  }
                  onChange={(event) =>
                    handleFilterChange(
                      "propertyType",
                      event.target.value
                    )
                  }
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-900"
                >
                  {PROPERTY_TYPES.map(
                    (type) => (
                      <option
                        key={type}
                        value={type}
                      >
                        {type}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Price */}

              <div className="mt-6">
                <label className="text-sm font-semibold text-slate-800">
                  Price Range
                </label>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min="0"
                    value={
                      filters.minPrice
                    }
                    onChange={(event) =>
                      handleFilterChange(
                        "minPrice",
                        event.target.value
                      )
                    }
                    placeholder="Min"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-900"
                  />

                  <input
                    type="number"
                    min="0"
                    value={
                      filters.maxPrice
                    }
                    onChange={(event) =>
                      handleFilterChange(
                        "maxPrice",
                        event.target.value
                      )
                    }
                    placeholder="Max"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              {/* Bedrooms */}

              <div className="mt-6">
                <label className="text-sm font-semibold text-slate-800">
                  Bedrooms
                </label>

                <select
                  value={
                    filters.bedrooms
                  }
                  onChange={(event) =>
                    handleFilterChange(
                      "bedrooms",
                      event.target.value
                    )
                  }
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-900"
                >
                  <option value="All">
                    Any
                  </option>

                  <option value="1">
                    1+ Bedrooms
                  </option>

                  <option value="2">
                    2+ Bedrooms
                  </option>

                  <option value="3">
                    3+ Bedrooms
                  </option>

                  <option value="4">
                    4+ Bedrooms
                  </option>

                  <option value="5">
                    5+ Bedrooms
                  </option>
                </select>
              </div>
            </div>
          </aside>

          {/* ==================================
              PROPERTY RESULTS
          =================================== */}

          <section>

            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Available Properties
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {loading
                    ? "Loading properties..."
                    : `${filteredProperties.length} ${
                        filteredProperties.length ===
                        1
                          ? "property"
                          : "properties"
                      } found`}
                </p>
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(event) =>
                    handleSortChange(
                      event.target.value
                    )
                  }
                  className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-slate-700 outline-none focus:border-slate-900"
                >
                  {SORT_OPTIONS.map(
                    (option) => (
                      <option
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    )
                  )}
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>

            {/* Loading */}

            {loading && (
              <div className="flex min-h-[350px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
                <div className="text-center">
                  <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />

                  <p className="mt-4 text-sm text-slate-500">
                    Loading properties...
                  </p>
                </div>
              </div>
            )}

            {/* Error */}

            {!loading &&
              apiError && (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-14 text-center">
                  <h3 className="text-lg font-semibold text-red-900">
                    Unable to load properties
                  </h3>

                  <p className="mt-2 text-sm text-red-600">
                    {apiError}
                  </p>

                  <button
                    type="button"
                    onClick={
                      loadProperties
                    }
                    className="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Try Again
                  </button>
                </div>
              )}

            {/* Empty */}

            {!loading &&
              !apiError &&
              filteredProperties.length ===
                0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                    <Search
                      size={24}
                      className="text-slate-400"
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    No properties found
                  </h3>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                    Try changing your
                    search or filters to
                    find more properties.
                  </p>

                  <button
                    type="button"
                    onClick={
                      resetFilters
                    }
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
                  >
                    <RotateCcw
                      size={16}
                    />

                    Reset Filters
                  </button>
                </div>
              )}

            {/* Results */}

            {!loading &&
              !apiError &&
              filteredProperties.length >
                0 && (
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                >
                  <PropertyGrid
                    properties={
                      propertiesForGrid
                    }
                    onWishlist={
                      toggleWishlist
                    }
                  />
                </motion.div>
              )}
          </section>
        </div>
      </main>

      {/* ======================================
          MOBILE FILTER DRAWER
      ======================================= */}

      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">

          <div
            className="absolute inset-0 bg-black/40"
            onClick={() =>
              setShowFilters(false)
            }
          />

          <motion.div
            initial={{
              x: "-100%",
            }}
            animate={{
              x: 0,
            }}
            exit={{
              x: "-100%",
            }}
            className="absolute left-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-xl"
          >

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Filters
              </h2>

              <button
                type="button"
                onClick={() =>
                  setShowFilters(false)
                }
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Listing type */}

            <div className="mt-7">
              <label className="text-sm font-semibold text-slate-800">
                Listing Type
              </label>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {LISTING_TYPES.map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() =>
                        handleFilterChange(
                          "listingType",
                          type
                        )
                      }
                      className={`rounded-xl px-3 py-2.5 text-sm font-medium ${
                        filters.listingType ===
                        type
                          ? "bg-slate-900 text-white"
                          : "border border-slate-200 text-slate-600"
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Property type */}

            <div className="mt-6">
              <label className="text-sm font-semibold text-slate-800">
                Property Type
              </label>

              <select
                value={
                  filters.propertyType
                }
                onChange={(event) =>
                  handleFilterChange(
                    "propertyType",
                    event.target.value
                  )
                }
                className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm"
              >
                {PROPERTY_TYPES.map(
                  (type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Price */}

            <div className="mt-6">
              <label className="text-sm font-semibold text-slate-800">
                Price Range
              </label>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  value={
                    filters.minPrice
                  }
                  onChange={(event) =>
                    handleFilterChange(
                      "minPrice",
                      event.target.value
                    )
                  }
                  placeholder="Min"
                  className="rounded-xl border border-slate-200 px-3 py-3 text-sm"
                />

                <input
                  type="number"
                  min="0"
                  value={
                    filters.maxPrice
                  }
                  onChange={(event) =>
                    handleFilterChange(
                      "maxPrice",
                      event.target.value
                    )
                  }
                  placeholder="Max"
                  className="rounded-xl border border-slate-200 px-3 py-3 text-sm"
                />
              </div>
            </div>

            {/* Bedrooms */}

            <div className="mt-6">
              <label className="text-sm font-semibold text-slate-800">
                Bedrooms
              </label>

              <select
                value={
                  filters.bedrooms
                }
                onChange={(event) =>
                  handleFilterChange(
                    "bedrooms",
                    event.target.value
                  )
                }
                className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm"
              >
                <option value="All">
                  Any
                </option>

                <option value="1">
                  1+ Bedrooms
                </option>

                <option value="2">
                  2+ Bedrooms
                </option>

                <option value="3">
                  3+ Bedrooms
                </option>

                <option value="4">
                  4+ Bedrooms
                </option>

                <option value="5">
                  5+ Bedrooms
                </option>
              </select>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
              >
                <RotateCcw
                  size={16}
                />

                Reset
              </button>

              <button
                type="button"
                onClick={() =>
                  setShowFilters(false)
                }
                className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
              >
                Show Results
              </button>

            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Properties;