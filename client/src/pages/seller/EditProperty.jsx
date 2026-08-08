import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import PropertyForm from "@/components/forms/PropertyForm";
import propertyService from "@/services/propertyService";

const EditProperty = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);

  const [loadingProperty, setLoadingProperty] =
    useState(true);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  /*
   * ==========================================
   * LOAD EXISTING PROPERTY
   * ==========================================
   */

  const loadProperty = async () => {
    try {
      setLoadingProperty(true);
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
    } catch (error) {
      console.error(
        "EDIT PROPERTY LOAD ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load property"
      );
    } finally {
      setLoadingProperty(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadProperty();
    }
  }, [id]);

  /*
   * ==========================================
   * UPDATE PROPERTY
   * ==========================================
   */

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response =
        await propertyService.updateProperty(
          id,
          formData
        );

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to update property"
        );
      }

      setSuccess(
        "Property updated successfully!"
      );

      /*
       * Give the user a moment to see
       * the success message.
       */

      setTimeout(() => {
        navigate("/seller/properties");
      }, 1000);
    } catch (error) {
      console.error(
        "UPDATE PROPERTY ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to update property"
      );
    } finally {
      setLoading(false);
    }
  };

  /*
   * ==========================================
   * LOADING PROPERTY
   * ==========================================
   */

  if (loadingProperty) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-5">
          <div className="text-center">
            <Loader2
              size={32}
              className="mx-auto animate-spin text-slate-400"
            />

            <p className="mt-4 text-sm text-slate-500">
              Loading property...
            </p>
          </div>
        </div>
      </div>
    );
  }

  /*
   * ==========================================
   * ERROR / NOT FOUND
   * ==========================================
   */

  if (!property) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto flex min-h-[60vh] max-w-2xl items-center justify-center px-5">
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center">

            <h1 className="text-2xl font-bold text-slate-950">
              Unable to edit property
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {error ||
                "The property could not be found."}
            </p>

            <Link
              to="/seller/properties"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <ArrowLeft size={16} />
              Back to My Properties
            </Link>

          </div>
        </div>
      </div>
    );
  }

  /*
   * ==========================================
   * CONVERT MONGODB DATA TO FORM DATA
   * ==========================================
   */

  const initialData = {
    title: property.title || "",

    description:
      property.description || "",

    listingType:
      property.listingType || "sale",

    propertyType:
      property.propertyType || "apartment",

    price:
      property.price ?? "",

    bedrooms:
      property.bedrooms ?? 0,

    bathrooms:
      property.bathrooms ?? 0,

    area:
      property.area ?? "",

    address:
      property.address || "",

    city:
      property.city || "",

    state:
      property.state || "",

    pincode:
      property.pincode || "",

    images:
      property.images || [],

    amenities:
      property.amenities || [],

    status:
      property.status || "published",
  };

  /*
   * ==========================================
   * RENDER
   * ==========================================
   */

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 lg:px-8">

        {/* ======================================
            BACK BUTTON
        ======================================= */}

        <Link
          to="/seller/properties"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-950"
        >
          <ArrowLeft size={17} />
          Back to My Properties
        </Link>

        {/* ======================================
            HEADER
        ======================================= */}

        <div className="mt-8">

          <p className="text-sm font-medium text-slate-500">
            Seller Portal
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
            Edit Property
          </h1>

          <p className="mt-2 text-slate-500">
            Update the details of your property listing.
          </p>

        </div>

        {/* ======================================
            ERROR
        ======================================= */}

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* ======================================
            SUCCESS
        ======================================= */}

        {success && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        {/* ======================================
            PROPERTY FORM
        ======================================= */}

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">

          <PropertyForm
            initialData={initialData}
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Save Changes"
          />

        </div>

      </div>

    </div>
  );
};

export default EditProperty;