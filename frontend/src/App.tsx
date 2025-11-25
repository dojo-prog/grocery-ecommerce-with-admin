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

const App = () => {
  const { verifyUser, verifyingUser, user } = useAuthStore();
  const { fetchUserCartItems, cartItems } = useCartStore();

  useEffect(() => {
    verifyUser();
  }, []);

  useEffect(() => {
    if (user) fetchUserCartItems();
  }, [user]);

  console.log(cartItems);

  if (verifyingUser) return <p>Loading...</p>;

  return (
    <>
      <Routes>
        <Route path={"/"} element={<CustomerLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route
            path="/cart"
            element={user ? <CartPage /> : <Navigate to={"/"} />}
          />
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
