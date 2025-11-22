import { Route, Routes } from "react-router-dom";
import CustomerLayout from "./layouts/CustomerLayout";

const App = () => {
  return (
    <>
      <Routes>
        <Route path={"/"} element={<CustomerLayout />}></Route>
      </Routes>
    </>
  );
};

export default App;
