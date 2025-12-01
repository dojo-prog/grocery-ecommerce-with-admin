import { useEffect, useMemo } from "react";
import ProductCard from "../components/shared/ProductCard";
import useProductStore from "../stores/product.store";

const ProductsPage = () => {
  const { products, fetchProducts, search } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = useMemo(() => {
    let items = products.filter((p) => p.isOffered);

    if (search !== "") {
      items = items.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return items;
  }, [products, search]);

  return (
    <div className="mt-4">
      <div className="relative mb-6">
        <h2 className="text-4xl font-semibold">
          <span className="text-primary">Product</span> List
        </h2>
        <div className="absolute top-full w-20 border border-primary mt-1" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
        {products.length === 0 ? (
          <p className="text-lg text-primary whitespace-nowrap">
            No products currently available
          </p>
        ) : (
          filtered.map((p) => <ProductCard key={p._id} product={p} />)
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
