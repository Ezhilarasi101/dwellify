import { useEffect, useState } from "react";
import {
  Star,
  MessageSquare,
  Loader2,
  Trash2,
} from "lucide-react";

import reviewService from "@/services/reviewService";

function MyReviews() {
  const [reviews, setReviews] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await reviewService.getMyReviews();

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
        "MY REVIEWS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load reviews"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleDelete = async (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this review?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await reviewService.deleteReview(
        id
      );

      setReviews((current) =>
        current.filter(
          (review) =>
            review._id !== id
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to delete review"
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500">
          <Loader2
            size={21}
            className="animate-spin"
          />
          Loading your reviews...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Buyer dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            My Reviews
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage the reviews and ratings you've submitted.
          </p>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {reviews.length === 0 ? (

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <MessageSquare
                size={25}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-6 text-xl font-bold text-slate-950">
              No reviews yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Reviews you submit for properties
              will appear here.
            </p>

          </div>

        ) : (

          <div className="space-y-5">

            {reviews.map((review) => {

              const property =
                review.property || {};

              return (
                <div
                  key={review._id}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >

                  <div className="flex flex-col justify-between gap-4 sm:flex-row">

                    <div>
                      <h2 className="font-bold text-slate-950">
                        {property.title ||
                          "Property"}
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        {property.city || ""}
                        {property.state
                          ? `, ${property.state}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">

                      <Star
                        size={17}
                        fill="currentColor"
                        className="text-slate-900"
                      />

                      <span className="font-semibold text-slate-900">
                        {review.rating}/5
                      </span>

                    </div>

                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    {review.comment}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

                    <p className="text-xs text-slate-400">
                      {review.createdAt
                        ? new Date(
                            review.createdAt
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "Recently"}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(
                          review._id
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

        )}

      </main>
    </div>
  );
}

export default MyReviews;