import { useState } from "react";
import { Loader2, Star } from "lucide-react";

function ReviewForm({
  propertyId,
  onSuccess,
}) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] =
    useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a review.");
      return;
    }

    if (!propertyId) {
      setError("Property information is missing.");
      return;
    }

    try {
      setLoading(true);

      const { default: reviewService } =
        await import(
          "@/services/reviewService"
        );

      const response =
        await reviewService.createReview({
          propertyId,
          rating,
          comment: comment.trim(),
        });

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to submit review"
        );
      }

      setRating(0);
      setHoverRating(0);
      setComment("");

      if (onSuccess) {
        onSuccess(
          response.data?.review
        );
      }
    } catch (error) {
      console.error(
        "CREATE REVIEW ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to submit review"
      );
    } finally {
      setLoading(false);
    }
  };

  const activeRating =
    hoverRating || rating;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6"
    >
      <h2 className="text-lg font-bold text-slate-950">
        Write a Review
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Share your experience with this property.
      </p>

      {/* Rating */}

      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-800">
          Your rating
        </p>

        <div className="mt-3 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map(
            (star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() =>
                  setHoverRating(star)
                }
                onMouseLeave={() =>
                  setHoverRating(0)
                }
                onClick={() =>
                  setRating(star)
                }
                aria-label={`Rate ${star} out of 5`}
                className="rounded-md p-1 transition hover:bg-slate-100"
              >
                <Star
                  size={24}
                  className={
                    star <= activeRating
                      ? "text-slate-900"
                      : "text-slate-300"
                  }
                  fill={
                    star <= activeRating
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>
            )
          )}

          {rating > 0 && (
            <span className="ml-2 text-sm text-slate-500">
              {rating}/5
            </span>
          )}
        </div>
      </div>

      {/* Comment */}

      <div className="mt-6">
        <label
          htmlFor="review-comment"
          className="text-sm font-semibold text-slate-800"
        >
          Your review
        </label>

        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          rows={5}
          maxLength={1000}
          placeholder="What did you like about this property?"
          className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {comment.length}/1000
        </p>
      </div>

      {/* Error */}

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Submit */}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2
              size={17}
              className="animate-spin"
            />
            Submitting...
          </>
        ) : (
          "Submit Review"
        )}
      </button>
    </form>
  );
}

export default ReviewForm;