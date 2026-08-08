import { Star, UserRound } from "lucide-react";

function ReviewCard({ review }) {
  if (!review) {
    return null;
  }

  const rating = Math.max(
    0,
    Math.min(5, Number(review.rating) || 0)
  );

  return (
    <article className="border-t border-slate-100 pt-5 first:border-t-0 first:pt-0">
      <div className="flex items-start justify-between gap-4">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <UserRound size={18} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {review.name || "Anonymous"}
            </h3>

            <p className="mt-0.5 text-xs text-slate-400">
              {review.date || "Recently"}
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-1"
          aria-label={`${rating} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={14}
              strokeWidth={1.8}
              className={
                star <= rating
                  ? "text-slate-900"
                  : "text-slate-300"
              }
              fill={
                star <= rating
                  ? "currentColor"
                  : "none"
              }
            />
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-500">
        {review.comment || "No review comment provided."}
      </p>
    </article>
  );
}

export default ReviewCard;