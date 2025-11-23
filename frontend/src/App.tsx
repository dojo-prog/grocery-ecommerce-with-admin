import { Route, Routes } from "react-router-dom";
import CustomerLayout from "./layouts/CustomerLayout";
import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <>
      <Routes>
        <Route path={"/"} element={<CustomerLayout />}>
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
