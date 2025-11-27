import { useEffect } from "react";
import useProductStore from "../stores/product.store";
import ProductCard from "../components/shared/ProductCard";

const NewProductsPage = () => {
  const { products, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  const newProducts = [...products]
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

      return dateB - dateA;
    })
    .slice(0, 10);

  return (
    <div className="mt-4">
      <div className="relative mb-6">
        <h2 className="text-4xl font-semibold">
          <span className="text-primary">New</span> Arrivals
        </h2>
        <div className="absolute top-full w-20 border border-primary mt-1" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
        {newProducts.length === 0 ? (
          <p className="text-lg text-primary whitespace-nowrap">
            No products currently available
          </p>
        ) : (
          newProducts.map((p) => <ProductCard key={p._id} product={p} />)
        )}
      </div>
    </div>
  );
};

export default NewProductsPage;
