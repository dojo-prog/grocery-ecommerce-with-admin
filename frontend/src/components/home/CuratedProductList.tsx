import { useEffect } from "react";
import useProductStore, {
  type Product,
  type ProductStoreState,
} from "../../stores/product.store";
import ProductCardSmall from "../shared/ProductCardSmall";

interface CuratedProductListType {
  title: string;
  productsState: keyof ProductStoreState;
  fetchFunction: keyof Pick<
    ProductStoreState,
    | "fetchProducts"
    | "fetchFeatured"
    | "fetchTopSellers"
    | "fetchTopRated"
    | "fetchTrending"
    | "fetchRecentlyAdded"
  >;
}

const CuratedProductList = ({
  title,
  productsState,
  fetchFunction,
}: CuratedProductListType) => {
  const productStore = useProductStore();
  const products = productStore[productsState] as Product[];
  const fetchProducts = productStore[fetchFunction];

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="w-full">
      <div className="relative w-full">
        <h2 className="text-xl text-gray-800 mb-4">{title}</h2>
        <div className="absolute -bottom-1 w-20 border border-primary" />
      </div>
      {/* Product List */}
      <div className="w-full space-y-3">
        {products.length === 0 ? (
          <p className="text-sm text-primary">Currently no products found.</p>
        ) : (
          products.map((p) => <ProductCardSmall key={p._id} product={p} />)
        )}
      </div>
    </div>
  );
};

export default CuratedProductList;
