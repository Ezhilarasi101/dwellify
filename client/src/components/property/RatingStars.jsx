import { Star } from "lucide-react";

function RatingStars({ rating = 0, size = 16 }) {
  const normalizedRating = Math.max(
    0,
    Math.min(5, Number(rating) || 0)
  );

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rating ${normalizedRating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercentage = Math.max(
          0,
          Math.min(100, (normalizedRating - star + 1) * 100)
        );

        return (
          <span
            key={star}
            className="relative inline-flex"
            style={{
              width: size,
              height: size,
            }}
          >
            {/* Empty star */}
            <Star
              size={size}
              strokeWidth={1.8}
              className="absolute inset-0 text-slate-300"
            />

            {/* Filled portion */}
            {fillPercentage > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{
                  width: `${fillPercentage}%`,
                }}
              >
                <Star
                  size={size}
                  strokeWidth={1.8}
                  className="text-slate-900"
                  fill="currentColor"
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default RatingStars;