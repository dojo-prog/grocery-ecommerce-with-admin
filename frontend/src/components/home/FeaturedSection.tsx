import { ShoppingCartIcon, StarIcon } from "lucide-react";
import useProductStore from "../../stores/product.store";
import { useEffect } from "react";
import ProductCard from "../shared/ProductCard";

const FeaturedSection = () => {
  const { featured, fetchFeatured } = useProductStore();

  useEffect(() => {
    fetchFeatured();
  }, []);

  return (
    <div className="w-full">
      <h2 className="text-3xl font-base text-gray-700 mb-6">
        Featured Products
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
        {featured.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;
