import { StarIcon } from "lucide-react";

const ProductRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center">
      <div className="flex mr-2">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= rating;
          const partial = rating > i && rating < i + 1 ? rating - i : 0;

          return (
            <div key={i} className="relative w-4 h-4">
              <StarIcon className="text-gray-300 w-4 h-4" strokeWidth={1} />
              {(filled || partial > 0) && (
                <div
                  className="absolute top-0 left-0 overflow-hidden h-full"
                  style={{
                    width: filled ? "100%" : `${partial * 90}%`,
                  }}
                >
                  <StarIcon
                    className="text-yellow-400 w-4 h-4"
                    fill="#facc15"
                    strokeWidth={1}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="text-gray-400 text-sm">{`(${rating})`}</p>
    </div>
  );
};

export default ProductRating;
