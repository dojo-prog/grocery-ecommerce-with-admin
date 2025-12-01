import { Navigate, Route, Routes } from "react-router-dom";
import { Slide, ToastContainer } from "react-toastify";
import CustomerLayout from "./layouts/CustomerLayout";
import HomePage from "./pages/HomePage";
import useAuthStore from "./stores/auth.store";
import { useEffect } from "react";
import ProductsPage from "./pages/ProductsPage";
import CategoryPage from "./pages/CategoryPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import useCartStore from "./stores/cart.store";
import CartPage from "./pages/CartPage";
import PurchaseSuccessPage from "./pages/PurchaseSuccessPage";
import PurchaseCancelPage from "./pages/PurchaseCancelPage";
import useWishlistStore from "./stores/wishlist.store";
import WishlistPage from "./pages/WishlistPage";
import OrdersPage from "./pages/OrdersPage";
import NewProductsPage from "./pages/NewProductsPage";
import HotDeals from "./pages/HotDeals";
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./pages/admin/DashboardPage";
import ProductListPage from "./pages/admin/ProductsPage";
import AdminOrdersPage from "./pages/admin/OrdersPage";
import LoginPage from "./pages/admin/LoginPage";
import LoadingSpinner from "./components/admin/shared/LoadingSpinner";

const App = () => {
  const { verifyUser, verifyingUser, user } = useAuthStore();
  const { fetchUserWishlistItems } = useWishlistStore();
  const { fetchUserCartItems } = useCartStore();

  useEffect(() => {
    verifyUser();
  }, []);

  useEffect(() => {
    if (user) {
      fetchUserWishlistItems();
      fetchUserCartItems();
    }
  }, [user]);

  if (verifyingUser) return <LoadingSpinner />;

  return (
    <>
      <Routes>
        <Route path={"/"} element={<CustomerLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/hot-deals" element={<HotDeals />} />
          <Route path="/new-products" element={<NewProductsPage />} />
          <Route
            path="/wishlist"
            element={user ? <WishlistPage /> : <Navigate to={"/"} />}
          />
          <Route
            path="/cart"
            element={user ? <CartPage /> : <Navigate to={"/"} />}
          />
          <Route
            path="/purchase-success"
            element={user ? <PurchaseSuccessPage /> : <Navigate to={"/"} />}
          />
          <Route
            path="/purchase-cancel"
            element={user ? <PurchaseCancelPage /> : <Navigate to={"/"} />}
          />
          <Route
            path="/orders"
            element={user ? <OrdersPage /> : <Navigate to={"/"} />}
          />
        </Route>

        <Route path="/seller/login" element={<LoginPage />} />

        <Route
          path={"/seller"}
          element={
            user && user.role === "admin" ? (
              <AdminLayout />
            ) : (
              <Navigate to={"/seller/login"} />
            )
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="/seller/product-list" element={<ProductListPage />} />
          <Route path="/seller/orders" element={<AdminOrdersPage />} />
        </Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={1000}
        pauseOnHover
        pauseOnFocusLoss={false}
        transition={Slide}
      />
    </>
  );
};

export default App;
