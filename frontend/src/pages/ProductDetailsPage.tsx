import { useParams } from "react-router-dom";
import useProductStore from "../stores/product.store";
import ProductRating from "../components/shared/ProductRating";
import formatMoney from "../utils/formatMoney";
import useCategoryStore from "../stores/category.store";
import { HeartIcon, ShieldIcon, TagsIcon } from "lucide-react";
import { assets } from "../assets/assets";
import { useEffect } from "react";
import ProductCardSmall from "../components/shared/ProductCardSmall";

const ProductDetailsPage = () => {
  const {
    product: p,
    fetchProduct,
    categorized,
    fetchProductsByCategory,
  } = useProductStore();
  const { categories } = useCategoryStore();
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) fetchProduct(id);
    if (p) fetchProductsByCategory(p.categoryId);
  }, []);

  const categoryName = categories.find((c) => c._id === p?.categoryId)?.title;

  return (
    <div className="flex mt-4">
      {/* Left Section */}
      <div className="flex-1">
        <div className="flex">
          <div className="w-[40%] px-6">
            <div className="w-full bg-gray-100 rounded-xl">
              <img
                src={p?.imageUrl}
                alt={p?.name}
                className="w-full object-contain cursor-pointer"
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="flex-1">
              <ProductRating rating={p?.rating || 0} />
              <h3 className="text-2xl font-bold my-2">{p?.name}</h3>
              <h2 className="text-5xl font-medium text-primary">
                {formatMoney(p?.price || 0)}{" "}
              </h2>
              <div className="space-y-1 my-5">
                <p>
                  Category:{" "}
                  <span className="text-primary ml-3">
                    {categoryName || ""}
                  </span>
                </p>
                <div className="flex items-center space-x-2">
                  <p>
                    Stock:{" "}
                    <span className="text-primary ml-3">
                      {p?.stockLevel || ""}
                    </span>
                  </p>
                  <p>
                    Sales:{" "}
                    <span className="text-primary ml-3">
                      {p?.soldCount || ""}
                    </span>
                  </p>
                </div>
              </div>
              <p className="text-gray-500 my-5 max-w-70 text-left tracking-wider">
                {p?.description}
              </p>
            </div>
            <div>
              <button className="min-w-70 max-w-70 w-full px-5 py-3 bg-primary text-white font-semibold inline-flex items-center justify-center transition-colors duration-200 hover:bg-primary-dull cursor-pointer mb-3">
                ADD TO CART
              </button>
              <button className="text-sm text-gray-600 font-medium flex items-center hover:text-black cursor-pointer mb-3">
                <HeartIcon size={15} className="mr-2" />
                Add to Wishlist
              </button>

              <div className="mb-1 flex items-center">
                <p className="font-medium">Guaranteed Safe Checkout</p>
                <ShieldIcon size={15} className="ml-1" />
              </div>
              <img
                src={assets.stripe_logo}
                alt="stripe_logo"
                className="w-15 rounded-md"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="max-w-70 w-full">
        {/* Similar Items */}
        <div className="w-full mb-4">
          <div className="relative w-full">
            <h2 className="text-xl text-gray-800 mb-4">Similar Items</h2>
            <div className="absolute -bottom-1 w-20 border border-primary" />
          </div>

          <div className="w-full space-y-2.5">
            {categorized.length === 0 ? (
              <p className="text-sm text-primary">
                Currently no products available.
              </p>
            ) : (
              categorized
                .slice(0, 3)
                .map((p) => <ProductCardSmall key={p._id} product={p} />)
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="w-full aspect-video bg-green-700 rounded-sm flex items-center py-3 px-5">
            <div className="w-[65%] text-white">
              <p className="text-xs">FREE COUPON</p>
              <h2 className="text-3xl font-semibold mt-1">10% off</h2>
              <p className="text-sm">
                Get 10% off coupon for every ₱500 purchase{" "}
              </p>
            </div>
            <div className="w-[35%] flex items-center justify-center">
              <TagsIcon className="text-white" size={100} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
