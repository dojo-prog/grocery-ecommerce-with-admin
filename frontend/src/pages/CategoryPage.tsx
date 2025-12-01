import { useParams } from "react-router-dom";
import useCategoryStore from "../stores/category.store";
import useProductStore from "../stores/product.store";
import { useEffect } from "react";
import ProductCard from "../components/shared/ProductCard";

const CategoryPage = () => {
  const { categories } = useCategoryStore();
  const { categorized, fetchProductsByCategory } = useProductStore();
  const { id } = useParams();

  const category = categories.find((c) => c._id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (category) fetchProductsByCategory(category._id);
  }, [id]);

  return (
    <div className="mt-4">
      <div className="relative mb-8">
        <h2 className="text-4xl font-semibold capitalize">{category?.title}</h2>
        <div className="absolute top-full w-30 border border-primary mt-2" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
        {categorized.length === 0 ? (
          <p></p>
        ) : (
          categorized.map((p) => <ProductCard key={p._id} product={p} />)
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
