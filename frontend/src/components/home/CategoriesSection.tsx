import { Link } from "react-router-dom";
import { categories } from "../../assets/assets";

const CategoriesSection = () => {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-base text-gray-700 mb-6">
        Explore Categories
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-5">
        {categories.map((c) => (
          <Link to={"/"}>
            <div
              className="h-max px-2 py-4 rounded-lg"
              style={{ backgroundColor: c.bgColor }}
            >
              <img
                src={c.image}
                alt={c.text}
                className="w-full transition-transform hover:scale-120 duration-150 cursor-pointer"
              />
              <p className="text-sm text-center truncate">{c.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoriesSection;
