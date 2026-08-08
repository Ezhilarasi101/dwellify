import { Heart, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function PropertyCard({
  property,
  isWishlisted = false,
  onWishlist,
}) {
  if (!property) {
    return null;
  }

  // IMPORTANT:
  // MongoDB _id must be preferred over any frontend id.
  const propertyId = property._id || property.id;

  const title =
    property.title || "Beautiful Property";

  const location =
    property.location ||
    [property.city, property.state]
      .filter(Boolean)
      .join(", ") ||
    "Chennai, Tamil Nadu";

  const price = property.price ?? 0;

  const type =
    property.type ||
    property.propertyType ||
    "Apartment";

  const listingType =
    property.listingType === "rent"
      ? "For Rent"
      : property.listingType === "sale"
      ? "For Sale"
      : property.listingType || "For Sale";

  const bedrooms = property.bedrooms ?? 0;

  const bathrooms = property.bathrooms ?? 0;

  const area = property.area ?? 0;

  const propertyImage =
    property.image ||
    property.images?.[0] ||
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80";

  const formattedPrice =
    typeof price === "number"
      ? `₹${price.toLocaleString("en-IN")}`
      : price;

  const handleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (onWishlist) {
      onWishlist(property);
    }
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      {/* ======================================
          IMAGE
      ======================================= */}

      <div className="relative h-64 overflow-hidden bg-slate-100">
        <Link
          to={`/properties/${propertyId}`}
          className="block h-full w-full"
        >
          <img
            src={propertyImage}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* IMAGE OVERLAY */}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          {/* Listing Type */}

          <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
            {listingType}
          </span>

          {/* Wishlist */}

          <button
            type="button"
            onClick={handleWishlist}
            aria-label={
              isWishlisted
                ? "Remove from wishlist"
                : "Add to wishlist"
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-sm backdrop-blur-sm transition-all duration-200 ${
              isWishlisted
                ? "text-red-500"
                : "text-slate-700 hover:text-red-500"
            }`}
          >
            <Heart
              size={19}
              strokeWidth={1.8}
              fill={
                isWishlisted
                  ? "currentColor"
                  : "none"
              }
            />
          </button>
        </div>

        {/* Property Type */}

        <div className="absolute bottom-4 left-4">
          <span className="rounded-lg bg-slate-950/85 px-3 py-1.5 text-xs font-medium capitalize text-white backdrop-blur-sm">
            {type}
          </span>
        </div>
      </div>

      {/* ======================================
          CONTENT
      ======================================= */}

      <div className="p-5">
        {/* Title */}

        <Link
          to={`/properties/${propertyId}`}
        >
          <h3 className="line-clamp-1 text-lg font-bold text-slate-900 transition-colors group-hover:text-slate-700">
            {title}
          </h3>
        </Link>

        {/* Location */}

        <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin
            size={15}
            strokeWidth={1.8}
          />

          <span className="line-clamp-1">
            {location}
          </span>
        </div>

        {/* Price */}

        <div className="mt-5">
          <span className="text-2xl font-bold tracking-tight text-slate-950">
            {formattedPrice}
          </span>

          {listingType === "For Rent" && (
            <span className="ml-1 text-sm text-slate-400">
              / month
            </span>
          )}
        </div>

        {/* Features */}

        <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-4 text-sm text-slate-500">
          <span>
            <strong className="font-semibold text-slate-800">
              {bedrooms}
            </strong>{" "}
            Beds
          </span>

          <span className="h-4 w-px bg-slate-200" />

          <span>
            <strong className="font-semibold text-slate-800">
              {bathrooms}
            </strong>{" "}
            Baths
          </span>

          <span className="h-4 w-px bg-slate-200" />

          <span>
            <strong className="font-semibold text-slate-800">
              {area}
            </strong>{" "}
            sq.ft
          </span>
        </div>

        {/* View Details */}

        <Link
          to={`/properties/${propertyId}`}
          className="mt-5 flex w-full items-center justify-center rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800"
        >
          View Details
        </Link>
      </div>
    </motion.article>
  );
}

export default PropertyCard;