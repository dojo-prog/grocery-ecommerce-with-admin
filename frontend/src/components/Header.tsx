import {
  ChevronDownIcon,
  HeartIcon,
  LogOutIcon,
  PackageIcon,
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ProfileItem from "./ProfileItems";
import { useState, type ChangeEvent } from "react";
import AuthModal from "./AuthModal";
import useAuthStore from "../stores/auth.store";
import useCartStore from "../stores/cart.store";
import HeaderItem from "./HeaderItem";
import useWishlistStore from "../stores/wishlist.store";
import useCategoryStore from "../stores/category.store";
import useProductStore from "../stores/product.store";

const Header = () => {
  const { user, logout } = useAuthStore();
  const { wishlistItems } = useWishlistStore();
  const { cartItems } = useCartStore();
  const { categories } = useCategoryStore();
  const { search, setSearch } = useProductStore();
  const [showProfileItems, setShowProfileItems] = useState<boolean>(false);
  const [authModalVisible, setAuthModalVisible] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleCategorySelection = (e: ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    if (value === "") {
      navigate("/products");
    } else {
      navigate(`/category/${value}`);
    }
  };

  const handleSearch = () => {
    if (search !== "") navigate("/products");
  };

  return (
    <nav className="h-16 w-screen px-6 md:px-16 lg:px-20 border-b border-gray-300">
      <div className="h-full max-w-7xl mx-auto flex items-center justify-between bg-white z-50">
        <Link to={"/"} className="mr-10">
          <h2 className="text-2xl font-bold text-primary">LOGO</h2>
        </Link>

        <div className="flex items-center space-x-8">
          {/* Search Bar */}
          <div className="w-full hidden lg:flex items-center h-9 bg-gray-100">
            <select
              name="category"
              id="category"
              className="h-full px-1 text-sm focus:outline-none mr-2"
              onChange={handleCategorySelection}
            >
              <option value={""}>All Categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>

            <div className="w-1px h-[30%] border-l border-gray-400"></div>

            <input
              type="text"
              placeholder="Search for items"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-60 flex-1 h-full px-2 text-sm text-gray-800 focus:outline-none"
            />
            <button
              className="w-12 h-full bg-primary text-white flex items-center justify-center hover:bg-primary-dull transition-colors duration-150 cursor-pointer"
              onClick={handleSearch}
            >
              <SearchIcon size={22} />
            </button>
          </div>

          {/* Nav Items */}
          <HeaderItem
            title={"Wishlist"}
            Icon={HeartIcon}
            path="/wishlist"
            badgeValue={wishlistItems.length || 0}
            textStyles="text-sm"
          />
          <HeaderItem
            title={"My Cart"}
            Icon={ShoppingCartIcon}
            path="/cart"
            badgeValue={cartItems.length || 0}
            textStyles="text-sm"
          />

          {/* Profile */}
          {user ? (
            <div
              className="relative flex items-center space-x-1.5 cursor-pointer"
              onClick={() => setShowProfileItems(!showProfileItems)}
            >
              <div className="h-9 aspect-square rounded-full bg-primary flex items-center justify-center text-white">
                <UserIcon size={22} />
              </div>
              <p className="hidden sm:block text-sm font-medium text-gray-500 whitespace-nowrap select-none ">
                {user.fname} {user.lname}
              </p>
              <ChevronDownIcon size={16} />

              <div
                className={`${
                  !showProfileItems && "hidden"
                } absolute top-full right-3 w-40 bg-white border border-gray-300 rounded-lg mt-2 z-100`}
              >
                <ProfileItem
                  title="Logout"
                  Icon={LogOutIcon}
                  onClick={logout}
                />
                <ProfileItem
                  title="My Orders"
                  Icon={PackageIcon}
                  onClick={() => {
                    navigate("/orders");
                  }}
                />
              </div>
            </div>
          ) : (
            <button
              className="w-full bg-primary px-6 py-1.5 text-white whitespace-nowrap rounded-sm transition-colors duration-150 hover:bg-primary-dull cursor-pointer"
              onClick={() => setAuthModalVisible(true)}
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      {authModalVisible && (
        <AuthModal onClose={() => setAuthModalVisible(false)} />
      )}
    </nav>
  );
};

export default Header;
