import { ShoppingCartIcon, StarIcon } from "lucide-react";
import { dummyProducts } from "../../assets/assets";

const FeaturedSection = () => {
  const totalStars = 5;
  const rating = 3.7;
  return (
    <div className="w-full">
      <h2 className="text-3xl font-base text-gray-700 mb-6">
        Featured Products
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
        {dummyProducts.slice(0, 6).map((p) => (
          <div className="w-full border border-gray-200 rounded-md bg-white p-4 space-y-2">
            <img
              src={p.image[0]}
              alt={p.name}
              className="w-full transition-transform duration-150 hover:scale-120 cursor-pointer"
            />

            <div>
              <p className="text-gray-500 text-sm font-thin cursor-pointer">
                {p.category}
              </p>
              <h3 className="text-lg font-medium cursor-pointer">{p.name}</h3>
            </div>

            {/* Rating */}
            <div className="flex items-center">
              <div className="flex mr-2">
                {Array.from({ length: totalStars }).map((_, i) => {
                  const filled = i + 1 <= rating;
                  const partial = rating > i && rating < i + 1 ? rating - i : 0;

                  return (
                    <div key={i} className="relative w-4 h-4">
                      <StarIcon
                        className="text-gray-300 w-4 h-4"
                        strokeWidth={1}
                      />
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

            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary font-medium text-lg">₱{p.price}</p>
              </div>

              <button className="px-4.5 py-2 bg-primary/10 text-primary text-sm inline-flex items-center rounded-sm cursor-pointer">
                <ShoppingCartIcon size={15} className="mr-1" />
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;
