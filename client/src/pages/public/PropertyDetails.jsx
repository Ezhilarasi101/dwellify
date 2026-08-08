import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  Heart,
  Home,
  MapPin,
  Maximize,
  MessageCircle,
  Phone,
  Share2,
  Star,
  Clock,
  X,
  Loader2,
} from "lucide-react";

import { motion } from "framer-motion";

import EMICalculator from "@/components/property/EMICalculator";
import RatingStars from "@/components/property/RatingStars";
import ReviewCard from "@/components/property/ReviewCard";
import ReviewForm from "@/components/forms/ReviewForm";

import propertyService from "@/services/propertyService";
import visitService from "@/services/visitService";
import reviewService from "@/services/reviewService";
import EnquiryForm from "@/components/forms/EnquiryForm";

import { ROUTES } from "@/constants/routes";
/* =========================================================
   HELPERS
========================================================= */

const formatPropertyType = (type) => {
  const types = {
    apartment: "Apartment",
    villa: "Villa",
    house: "Independent House",
    plot: "Plot",
    commercial: "Commercial",
  };

  return types[type] || type || "Property";
};

const formatListingType = (listingType) => {
  if (listingType === "sale") {
    return "For Sale";
  }

  if (listingType === "rent") {
    return "For Rent";
  }

  return listingType || "";
};

const formatPrice = (price, listingType) => {
  const numericPrice = Number(price || 0);

  if (listingType === "rent") {
    return `₹${numericPrice.toLocaleString("en-IN")}/month`;
  }

  if (numericPrice >= 10000000) {
    return `₹${(numericPrice / 10000000).toFixed(2)} Cr`;
  }

  if (numericPrice >= 100000) {
    return `₹${(numericPrice / 100000).toFixed(2)} L`;
  }

  return `₹${numericPrice.toLocaleString("en-IN")}`;
};



/* =========================================================
   COMPONENT
========================================================= */

function PropertyDetails() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedImage, setSelectedImage] = useState(0);

  const [isWishlisted, setIsWishlisted] = useState(false);

  /* Contact modal */
  const [showContactForm, setShowContactForm] =
    useState(false);

  /* Visit modal */
  const [showVisitModal, setShowVisitModal] =
    useState(false);

  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");
  const [visitMessage, setVisitMessage] =
    useState("");

  const [visitLoading, setVisitLoading] =
    useState(false);

  const [visitError, setVisitError] = useState("");
  const [visitSuccess, setVisitSuccess] =
    useState("");

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] =
  useState(true);

  /* =========================================================
     LOAD PROPERTY
  ========================================================= */

  const loadProperty = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await propertyService.getProperty(id);

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to load property"
        );
      }

      const propertyData =
        response.data?.property;

      if (!propertyData) {
        throw new Error("Property not found");
      }

      setProperty(propertyData);
      setSelectedImage(0);
    } catch (error) {
      console.error(
        "PROPERTY DETAILS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load property"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadProperty();
    }
  }, [id]);

  const loadReviews = async () => {
  if (!id) {
    return;
  }

  try {
    setReviewsLoading(true);

    const response =
      await reviewService.getPropertyReviews(id);

    if (!response.success) {
      throw new Error(
        response.message ||
          "Failed to load reviews"
      );
    }

    setReviews(
      response.data?.reviews || []
    );
  } catch (error) {
    console.error(
      "PROPERTY REVIEWS ERROR:",
      error
    );
  } finally {
    setReviewsLoading(false);
  }
};

useEffect(() => {
  if (id) {
    loadReviews();
  }
}, [id]);
  /* =========================================================
     EMI
  ========================================================= */

  const emiPropertyPrice = useMemo(() => {
    if (!property) {
      return 0;
    }

    return Number(property.price || 0);
  }, [property]);

  /* =========================================================
     SCHEDULE VISIT
  ========================================================= */

  const openVisitModal = () => {
    setVisitError("");
    setVisitSuccess("");

    setVisitDate("");
    setVisitTime("");
    setVisitMessage("");

    setShowVisitModal(true);
  };

  const closeVisitModal = () => {
    if (visitLoading) {
      return;
    }

    setShowVisitModal(false);
    setVisitError("");
    setVisitSuccess("");
  };

  const handleScheduleVisit = async (event) => {
    event.preventDefault();

    setVisitError("");
    setVisitSuccess("");

    if (!visitDate) {
      setVisitError(
        "Please select a visit date."
      );
      return;
    }

    if (!visitTime) {
      setVisitError(
        "Please select a preferred time."
      );
      return;
    }

    try {
      setVisitLoading(true);

      const response =
        await visitService.createVisit({
          propertyId: property._id,
          visitDate,
          visitTime,
          message: visitMessage,
        });

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to schedule visit"
        );
      }

      setVisitSuccess(
        "Visit request submitted successfully!"
      );

      setVisitDate("");
      setVisitTime("");
      setVisitMessage("");

      setTimeout(() => {
        setShowVisitModal(false);
        setVisitSuccess("");
      }, 1500);
    } catch (error) {
      console.error(
        "SCHEDULE VISIT ERROR:",
        error
      );

      setVisitError(
        error.response?.data?.message ||
          error.message ||
          "Failed to schedule visit"
      );
    } finally {
      setVisitLoading(false);
    }
  };

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />

          <p className="mt-4 text-sm text-slate-500">
            Loading property...
          </p>
        </div>
      </div>
    );
  }

  /* =========================================================
     ERROR
  ========================================================= */

  if (error || !property) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto flex min-h-screen max-w-2xl items-center justify-center px-5">
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              <Home
                size={24}
                className="text-red-500"
              />
            </div>

            <h1 className="mt-5 text-2xl font-bold text-slate-950">
              Property not found
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {error ||
                "The property you are looking for could not be found."}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={loadProperty}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Try Again
              </button>

              <Link
                to={ROUTES.PROPERTIES}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft size={16} />
                Back to properties
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     NORMALIZE DATA
  ========================================================= */

  const listingType = formatListingType(
    property.listingType
  );

  const propertyType = formatPropertyType(
    property.propertyType
  );

  const images =
    property.images?.length > 0
      ? property.images
      : [];

  const fallbackImage =
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85";

  const galleryImages =
    images.length > 0
      ? images
      : [fallbackImage];

  const currentImage =
    galleryImages[selectedImage] ||
    galleryImages[0];

  const reviewCount = reviews.length;

const rating =
  reviewCount > 0
    ? (
        reviews.reduce(
          (sum, review) =>
            sum + Number(review.rating || 0),
          0
        ) / reviewCount
      ).toFixed(1)
    : "0.0";

  const sellerName =
    property.owner?.name ||
    property.owner?.email ||
    "Property Seller";

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          TOP BAR
      ====================================================== */}

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-4 sm:px-6 lg:px-8">
          <Link
            to={ROUTES.PROPERTIES}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-950"
          >
            <ArrowLeft size={17} />
            Back to properties
          </Link>
        </div>
      </div>

      {/* =====================================================
          IMAGE GALLERY
      ====================================================== */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-5 sm:px-6 lg:px-8">

          <div className="grid gap-2 overflow-hidden rounded-2xl lg:grid-cols-[2fr_1fr]">

            {/* Main image */}

            <div className="relative min-h-[300px] overflow-hidden bg-slate-100 sm:min-h-[500px]">

              <motion.img
                key={selectedImage}
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={currentImage}
                alt={property.title}
                className="h-full w-full object-cover"
              />

              {/* Listing badge */}

              <div className="absolute left-4 top-4 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                {listingType}
              </div>

              {/* Actions */}

              <div className="absolute right-4 top-4 flex gap-2">

                <button
                  type="button"
                  onClick={() =>
                    setIsWishlisted(
                      (current) => !current
                    )
                  }
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition ${
                    isWishlisted
                      ? "text-red-500"
                      : "text-slate-700"
                  }`}
                  aria-label={
                    isWishlisted
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                >
                  <Heart
                    size={19}
                    fill={
                      isWishlisted
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      navigator.share
                    ) {
                      navigator.share({
                        title:
                          property.title,
                        text:
                          `Check out ${property.title} on Dwellify`,
                        url:
                          window.location.href,
                      });
                    }
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg"
                  aria-label="Share property"
                >
                  <Share2 size={18} />
                </button>

              </div>
            </div>

            {/* Thumbnail gallery */}

            <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">

              {galleryImages.map(
                (image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() =>
                      setSelectedImage(
                        index
                      )
                    }
                    className={`relative min-h-[110px] overflow-hidden rounded-xl lg:min-h-0 ${
                      selectedImage === index
                        ? "ring-2 ring-slate-950 ring-offset-2"
                        : ""
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${property.title} ${
                        index + 1
                      }`}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />

                    {selectedImage !==
                      index && (
                      <div className="absolute inset-0 bg-slate-950/10 transition hover:bg-transparent" />
                    )}
                  </button>
                )
              )}

            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          PROPERTY INFORMATION
      ====================================================== */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-6 lg:px-8">

          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">

            {/* Main information */}

            <div>

              {/* Title + price */}

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">

                <div>

                  <p className="text-sm font-medium text-slate-400">
                    {propertyType}
                  </p>

                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                    {property.title}
                  </h1>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={17} />

                    <span>
                      {property.address
                        ? `${property.address}, `
                        : ""}
                      {property.city}
                      {property.state
                        ? `, ${property.state}`
                        : ""}
                      {property.pincode
                        ? ` - ${property.pincode}`
                        : ""}
                    </span>
                  </div>

                </div>

                <div className="sm:text-right">

                  <p className="text-3xl font-bold tracking-tight text-slate-950">
                    {formatPrice(
                      property.price,
                      property.listingType
                    )}
                  </p>

                  {property.listingType ===
                    "sale" && (
                    <p className="mt-1 text-xs text-slate-400">
                      Listed property value
                    </p>
                  )}

                </div>

              </div>

              {/* Features */}

              <div className="mt-8 grid grid-cols-2 divide-x divide-y overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-y-0">

                <div className="p-5">
                  <BedDouble
                    size={19}
                    className="text-slate-400"
                  />

                  <p className="mt-3 text-lg font-bold text-slate-950">
                    {property.bedrooms ||
                      0}
                  </p>

                  <p className="text-xs text-slate-500">
                    Bedrooms
                  </p>
                </div>

                <div className="p-5">
                  <Bath
                    size={19}
                    className="text-slate-400"
                  />

                  <p className="mt-3 text-lg font-bold text-slate-950">
                    {property.bathrooms ||
                      0}
                  </p>

                  <p className="text-xs text-slate-500">
                    Bathrooms
                  </p>
                </div>

                <div className="p-5">
                  <Maximize
                    size={19}
                    className="text-slate-400"
                  />

                  <p className="mt-3 text-lg font-bold text-slate-950">
                    {Number(
                      property.area || 0
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </p>

                  <p className="text-xs text-slate-500">
                    Sq. Ft.
                  </p>
                </div>

                <div className="p-5">
                  <Home
                    size={19}
                    className="text-slate-400"
                  />

                  <p className="mt-3 text-lg font-bold text-slate-950">
                    {propertyType}
                  </p>

                  <p className="text-xs text-slate-500">
                    Property
                  </p>
                </div>

              </div>

              {/* Description */}

              <div className="mt-10">
                <h2 className="text-xl font-bold text-slate-950">
                  About this property
                </h2>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-500">
                  {property.description ||
                    "No description has been provided for this property."}
                </p>
              </div>

              {/* Location */}

              <div className="mt-10">
                <h2 className="text-xl font-bold text-slate-950">
                  Location
                </h2>

                <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                  <div className="flex items-start gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                      <MapPin
                        size={19}
                        className="text-slate-700"
                      />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-900">
                        {property.city},{" "}
                        {property.state}
                      </p>

                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {property.address}

                        {property.pincode
                          ? `, ${property.pincode}`
                          : ""}
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              {/* Amenities */}

              <div className="mt-10">
                <h2 className="text-xl font-bold text-slate-950">
                  Amenities
                </h2>

                {property.amenities?.length >
                0 ? (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                    {property.amenities.map(
                      (amenity) => (
                        <div
                          key={amenity}
                          className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3"
                        >
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-slate-700">
                            <Check
                              size={15}
                            />
                          </div>

                          <span className="text-sm text-slate-700">
                            {amenity}
                          </span>
                        </div>
                      )
                    )}

                  </div>
                ) : (
                  <p className="mt-4 text-sm text-slate-500">
                    No amenities have been listed for
                    this property.
                  </p>
                )}
              </div>

              {/* Reviews */}

<div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">

  {/* Rating Header */}

  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

    <div>

      <h2 className="text-xl font-bold text-slate-950">
        Ratings & reviews
      </h2>

      <div className="mt-3 flex items-center gap-3">

        <span className="text-3xl font-bold text-slate-950">
          {rating}
        </span>

        <div>

          <RatingStars
            rating={Number(rating)}
          />

          <p className="mt-1 text-xs text-slate-500">
            Based on {reviewCount}{" "}
            {reviewCount === 1
              ? "review"
              : "reviews"}
          </p>

        </div>

      </div>

    </div>

  </div>

  {/* Write Review */}

  <div className="mt-6">

    <ReviewForm
      propertyId={property._id}
      onSuccess={(newReview) => {

        if (newReview) {
          setReviews((current) => [
            newReview,
            ...current,
          ]);
        } else {
          loadReviews();
        }

      }}
    />

  </div>

  {/* Reviews List */}

  <div className="mt-8">

    {reviewsLoading ? (

      <div className="flex items-center justify-center py-10">

        <Loader2
          size={22}
          className="animate-spin text-slate-400"
        />

        <span className="ml-2 text-sm text-slate-500">
          Loading reviews...
        </span>

      </div>

    ) : reviews.length === 0 ? (

      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">

        <p className="text-sm text-slate-500">
          No reviews yet.
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Be the first person to review this property.
        </p>

      </div>

    ) : (

      <div className="space-y-4">

        {reviews.map((review) => (

          <ReviewCard
            key={review._id}
            review={{
              ...review,
              name:
                review.buyer?.name ||
                "Anonymous",
              date: review.createdAt
                ? new Date(
                    review.createdAt
                  ).toLocaleDateString(
                    "en-IN"
                  )
                : "Recently",
            }}
          />

        ))}

      </div>

    )}

  </div>

</div>

              {/* EMI */}

              {property.listingType ===
                "sale" && (
                <div className="mt-10">
                  <EMICalculator
                    propertyPrice={
                      emiPropertyPrice
                    }
                  />
                </div>
              )}

            </div>

            {/* =================================================
                CONTACT CARD
            ================================================== */}

            <aside>

              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white">
                    <Home size={21} />
                  </div>

                  <div>
                    <p className="font-bold text-slate-950">
                      {sellerName}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Property seller
                    </p>
                  </div>

                </div>

                <div className="mt-5 flex items-center gap-2">

                  <Star
                    size={15}
                    fill="currentColor"
                    className="text-slate-900"
                  />

                  <span className="text-sm font-semibold text-slate-900">
                    {rating}
                  </span>

                  <span className="text-xs text-slate-400">
                    Seller rating
                  </span>

                </div>

                <div className="mt-6 space-y-3">

                  {/* Contact */}

                  <button
                    type="button"
                    onClick={() =>
                      setShowContactForm(
                        true
                      )
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <MessageCircle
                      size={17}
                    />
                    Contact seller
                  </button>

                  {/* SCHEDULE VISIT */}

                  <button
                    type="button"
                    onClick={openVisitModal}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <CalendarDays
                      size={17}
                    />
                    Schedule a visit
                  </button>

                  {/* Phone */}

                  <button
                    type="button"
                    onClick={() =>
                      setShowContactForm(
                        true
                      )
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <Phone size={17} />
                    Contact seller
                  </button>

                </div>

                <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                  Never send money before verifying the
                  property and seller.
                </p>

              </div>

            </aside>

          </div>

        </div>
      </section>

      {/* =====================================================
          CONTACT MODAL
      ====================================================== */}

      {showContactForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5">

          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={() =>
              setShowContactForm(false)
            }
          />

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >

            <button
              type="button"
              onClick={() =>
                setShowContactForm(false)
              }
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600"
            >
              <X size={18} />
            </button>

            <h2 className="text-xl font-bold text-slate-950">
              Contact seller
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Send an enquiry about this property. The
              seller will be able to contact you.
            </p>

            <div className="mt-6">
  <EnquiryForm
    propertyId={property._id}
    onSuccess={() => {
      setTimeout(() => {
        setShowContactForm(false);
      }, 1200);
    }}
  />
</div>

          </motion.div>

        </div>
      )}

      {/* =====================================================
          SCHEDULE VISIT MODAL
      ====================================================== */}

      {showVisitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

          {/* Backdrop */}

          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={closeVisitModal}
          />

          {/* Modal */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >

            {/* Header */}

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Property visit
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  Schedule a Visit
                </h2>

                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  Choose a convenient date and time
                  to visit this property.
                </p>
              </div>

              <button
                type="button"
                onClick={closeVisitModal}
                disabled={visitLoading}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
                aria-label="Close"
              >
                <X size={20} />
              </button>

            </div>

            {/* Form */}

            <form
              onSubmit={handleScheduleVisit}
              className="space-y-5 p-6"
            >

              {/* Property summary */}

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">

                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                  <img
                    src={currentImage}
                    alt={property.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {property.title}
                  </p>

                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={13} />
                    {property.city},{" "}
                    {property.state}
                  </p>
                </div>

              </div>

              {/* Error */}

              {visitError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {visitError}
                </div>
              )}

              {/* Success */}

              {visitSuccess && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  {visitSuccess}
                </div>
              )}

              {/* Date */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Visit Date
                </label>

                <div className="relative">

                  <CalendarDays
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="date"
                    value={visitDate}
                    min={
                      new Date()
                        .toISOString()
                        .split("T")[0]
                    }
                    onChange={(event) =>
                      setVisitDate(
                        event.target.value
                      )
                    }
                    required
                    className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                  />

                </div>
              </div>

              {/* Time */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Preferred Time
                </label>

                <div className="relative">

                  <Clock
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="time"
                    value={visitTime}
                    onChange={(event) =>
                      setVisitTime(
                        event.target.value
                      )
                    }
                    required
                    className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                  />

                </div>
              </div>

              {/* Message */}

              <div>
                <div className="mb-2 flex items-center justify-between">

                  <label className="text-sm font-semibold text-slate-700">
                    Message
                  </label>

                  <span className="text-xs text-slate-400">
                    Optional
                  </span>

                </div>

                <textarea
                  value={visitMessage}
                  onChange={(event) =>
                    setVisitMessage(
                      event.target.value
                    )
                  }
                  rows={4}
                  maxLength={500}
                  placeholder="Anything you'd like the seller to know?"
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                />

                <p className="mt-1 text-right text-xs text-slate-400">
                  {visitMessage.length}/500
                </p>
              </div>

              {/* Actions */}

              <div className="flex gap-3 border-t border-slate-100 pt-5">

                <button
                  type="button"
                  onClick={closeVisitModal}
                  disabled={visitLoading}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={visitLoading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {visitLoading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <CalendarDays
                        size={17}
                      />
                      Request Visit
                    </>
                  )}
                </button>

              </div>

            </form>
          </motion.div>

        </div>
      )}

    </div>
  );
}

export default PropertyDetails;