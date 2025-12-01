import { useEffect } from "react";
import useWishlistStore from "../stores/wishlist.store";
import formatMoney from "../utils/formatMoney";
import { MoveRightIcon, XIcon } from "lucide-react";
import useCartStore from "../stores/cart.store";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/admin/shared/LoadingSpinner";

const WishlistPage = () => {
  const {
    wishlistItems,
    fetchUserWishlistItems,
    fetchingWishlistItems,
    removeFromWishlist,
  } = useWishlistStore();
  const { addToCart } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserWishlistItems();
  }, []);

  const handleAddToCart = async (productId: string) => {
    await Promise.allSettled([
      removeFromWishlist(productId),
      addToCart(productId),
    ]);
  };

  if (fetchingWishlistItems) return <LoadingSpinner />;

  return (
    <div className="mt-4">
      <div className="relative mb-8">
        <h2 className="text-4xl font-semibold">
          <span className="text-primary">My</span> Wishlist
        </h2>
        <div className="absolute top-full w-30 border border-primary mt-2" />
      </div>

      <div className="max-w-4xl mx-auto space-y-3">
        <div className=" w-full border border-gray-300 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="divide-y divide-gray-300">
              <tr>
                {["product", "price", "stock status"].map((th) => (
                  <th
                    key={th}
                    className="px-10 py-3 uppercase text-left text-sm"
                  >
                    {th}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {wishlistItems.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-10 py-4">
                    <div className="w-full h-10 bg-primary/10 border border-primary rounded-md flex items-center px-5">
                      <p className="text-primary font-medium">
                        Empty Wishlist.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                wishlistItems.map((wi) => (
                  <tr className="relative">
                    <td className="px-10 py-4 text-left whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="hidden md:block w-20 h-20 bg-primary/10 border border-primary rounded-lg mr-6">
                          <img
                            src={wi.imageUrl}
                            alt={wi.name}
                            className="w-full object-contain"
                          />
                        </div>
                        <div>
                          <h2 className="font-medium">{wi.name}</h2>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-4 text-left whitespace-nowrap">
                      {formatMoney(wi.price)}
                    </td>
                    <td className="px-10 py-4 text-left whitespace-nowrap">
                      {wi.stockLevel > 0 ? (
                        <div className="w-max bg-primary/20 px-2 py-1 text-primary text-sm rounded-sm capitalize">
                          In Stock
                        </div>
                      ) : (
                        <div className="w-max bg-red-500/20 px-2 py-1 text-red-500 text-sm rounded-sm capitalize">
                          Out of Stock
                        </div>
                      )}
                    </td>
                    <td className="px-10 py-4 text-center whitespace-nowrap ">
                      <div className="flex items-center space-x-3">
                        <button
                          className={`${
                            wi.stockLevel > 0
                              ? "bg-primary hover:bg-primary-dull text-white"
                              : "bg-gray-200 hover:bg-gray-300 text-gray-400"
                          } px-5 py-2 text-sm rounded-full transition-color duration-150 cursor-pointer`}
                          onClick={() => handleAddToCart(wi._id)}
                          disabled={wi.stockLevel <= 0}
                        >
                          Add to Cart
                        </button>
                        <button
                          className="h-5 w-5 p-1 flex items-center justify-center border border-gray-400 rounded-full text-gray-500 cursor-pointer"
                          onClick={() => removeFromWishlist(wi._id)}
                        >
                          <XIcon className="h-full" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <button
          className="w-max text-primary flex items-center group hover:text-primary-dull cursor-pointer"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
          <MoveRightIcon
            size={15}
            className="ml-2 transition-transform duration-150 group-hover:translate-x-1"
          />
        </button>
      </div>
    </div>
  );
};

export default WishlistPage;
