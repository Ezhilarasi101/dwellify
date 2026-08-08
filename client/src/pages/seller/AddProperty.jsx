import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

import PropertyForm from "@/components/forms/PropertyForm";
import propertyService from "@/services/propertyService";

const AddProperty = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response =
        await propertyService.createProperty(formData);

      if (!response.success) {
        throw new Error(
          response.message || "Failed to create property"
        );
      }

      setSuccess("Property created successfully!");

      setTimeout(() => {
        navigate("/seller/properties");
      }, 1000);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to create property"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
        <Link
          to="/seller/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            Add a property
          </h1>

          <p className="mt-2 text-slate-500">
            Add your property details and publish your listing.
          </p>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        <div className="mt-8">
          <PropertyForm
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Publish Property"
          />
        </div>
      </div>
    </div>
  );
};

export default AddProperty;