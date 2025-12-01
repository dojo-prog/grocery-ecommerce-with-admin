import { useEffect } from "react";
import useProductStore from "../../stores/product.store";
import ProductCardSmall from "../shared/ProductCardSmall";
import type { CuratedProductListType, Product } from "../../global";
import LoadingSpinner from "../admin/shared/LoadingSpinner";

const CuratedProductList = ({
  title,
  productsState,
  fetchFunction,
  fetchingProducts,
}: CuratedProductListType) => {
  const productStore = useProductStore();
  const products = productStore[productsState] as Product[];
  const fetchProducts = productStore[fetchFunction];

  useEffect(() => {
    fetchProducts();
  }, []);

  if (fetchingProducts) return <LoadingSpinner />;

  return (
    <div className="w-full">
      <div className="relative w-full">
        <h2 className="text-xl text-gray-800 mb-4">{title}</h2>
        <div className="absolute -bottom-1 w-20 border border-primary" />
      </div>
      {/* Product List */}
      <div className="w-full space-y-2.5">
        {products.length === 0 ? (
          <p className="text-sm text-primary">
            Currently no products available.
          </p>
        ) : (
          products.map((p, i) => (
            <ProductCardSmall key={p?._id || i} product={p} />
          ))
        )}
      </div>
    </div>
  );
};

export default CuratedProductList;
