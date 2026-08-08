import { Heart } from "lucide-react";

function WishlistButton({
  property,
  isWishlisted = false,
  onToggle,
  size = 18,
}) {
  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (onToggle) {
      onToggle(property);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={
        isWishlisted
          ? "Remove from wishlist"
          : "Add to wishlist"
      }
      className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
        isWishlisted
          ? "bg-white text-red-500 shadow-md"
          : "bg-white/90 text-slate-700 hover:bg-white hover:text-red-500 hover:shadow-md"
      }`}
    >
      <Heart
        size={size}
        strokeWidth={1.8}
        fill={isWishlisted ? "currentColor" : "none"}
      />
    </button>
  );
}

export default WishlistButton;