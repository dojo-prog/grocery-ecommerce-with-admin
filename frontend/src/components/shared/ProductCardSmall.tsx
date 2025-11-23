import { StarIcon } from "lucide-react";

const ProductCardSmall = ({ product: p }: { product: Record<string, any> }) => {
  const rating = 4.2;
  return (
    <div className="w-full flex items-center">
      <div className="w-max bg-gray-100 rounded-lg mr-3">
        <img
          src={p.image[0]}
          alt={p.name}
          className="w-20 max-full object-contain cursor-pointer"
        />
      </div>

      <div className="flex-1">
        <p className="text-sm cursor-pointer">{p.name}</p>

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

        <div className="flex items-center">
          <h3 className="text-primary mr-1">₱{p.price}</h3>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSmall;
