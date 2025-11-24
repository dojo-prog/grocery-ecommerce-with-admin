import { Link } from "react-router-dom";
import useCategoryStore from "../../stores/category.store";
import { useEffect } from "react";

const CategoriesSection = () => {
  const { categories, fetchCategories } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, []);
  return (
    <div className="w-full">
      <h2 className="text-3xl font-base text-gray-700 mb-6">
        Explore Categories
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-5">
        {categories.map((c) => (
          <Link key={c._id} to={`/category/${c._id}`}>
            <div
              className="h-max px-2 py-4 rounded-lg"
              style={{ backgroundColor: c.color }}
            >
              <img
                src={c.imageUrl}
                alt={c.title}
                className="w-full transition-transform hover:scale-120 duration-150 cursor-pointer"
              />
              <p className="text-sm text-center truncate">{c.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoriesSection;
