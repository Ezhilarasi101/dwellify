import { useState } from "react";
import {
  Loader2,
  Send,
} from "lucide-react";

import enquiryService from "@/services/enquiryService";

const EnquiryForm = ({
  propertyId,
  onSuccess,
}) => {
  const [formData, setFormData] =
    useState({
      subject: "Property Enquiry",
      message: "",
      phone: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!propertyId) {
      setError(
        "Property information is missing."
      );
      return;
    }

    if (!formData.message.trim()) {
      setError(
        "Please enter your enquiry."
      );
      return;
    }

    try {
      setLoading(true);

      const response =
        await enquiryService.createEnquiry(
          {
            propertyId,
            subject:
              formData.subject,
            message:
              formData.message.trim(),
            phone:
              formData.phone.trim(),
          }
        );

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to send enquiry"
        );
      }

      setSuccess(
        "Your enquiry has been sent to the seller."
      );

      setFormData({
        subject:
          "Property Enquiry",
        message: "",
        phone: "",
      });

      if (onSuccess) {
        onSuccess(
          response.data?.enquiry
        );
      }
    } catch (error) {
      console.error(
        "CREATE ENQUIRY ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to send enquiry"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Subject
        </label>

        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Phone
        </label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Your phone number"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Message
        </label>

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          maxLength={2000}
          required
          placeholder="I'm interested in this property. Please provide more details..."
          className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {formData.message.length}/2000
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {success}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2
              size={17}
              className="animate-spin"
            />
            Sending...
          </>
        ) : (
          <>
            <Send size={17} />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
};

export default EnquiryForm;