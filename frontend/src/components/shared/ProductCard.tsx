import { ShoppingCartIcon } from "lucide-react";
import type { Product } from "../../global";
import useCategoryStore from "../../stores/category.store";
import { Link } from "react-router-dom";
import ProductRating from "./ProductRating";

export interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product: p }: ProductCardProps) => {
  const { categories } = useCategoryStore();
  const category = categories.find((c) => c._id === p.categoryId)?.title ?? "";

  return (
    <div className="w-full border border-gray-200 rounded-md bg-white p-4 space-y-2">
      <Link to={`/products/${p._id}`}>
        <img
          src={p.imageUrl}
          alt={p.name}
          className="w-full transition-transform duration-150 hover:scale-120 cursor-pointer"
        />
      </Link>

      <div>
        <Link to={`/category/${p.categoryId}`}>
          <p className="te/xt-gray-500 text-sm font-thin cursor-pointer truncate">
            {category}
          </p>
        </Link>
        <Link to={`/products/${p._id}`}>
          <h3 className="text-lg font-medium cursor-pointer">{p.name}</h3>
        </Link>
      </div>

      {/* Rating */}
      <ProductRating rating={p.rating} />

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
  );
};

export default ProductCard;
