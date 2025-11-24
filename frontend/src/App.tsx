import { Route, Routes } from "react-router-dom";
import { Slide, ToastContainer } from "react-toastify";
import CustomerLayout from "./layouts/CustomerLayout";
import HomePage from "./pages/HomePage";
import useAuthStore from "./stores/auth.store";
import { useEffect } from "react";

const App = () => {
  const { user, verifyUser, verifyingUser } = useAuthStore();

  useEffect(() => {
    verifyUser();
  }, []);

  if (verifyingUser) return <p>Loading...</p>;

  return (
    <>
      <Routes>
        <Route path={"/"} element={<CustomerLayout />}>
          <Route index element={<HomePage />} />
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
