import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import SubHeader from "../components/SubHeader";

const CustomerLayout = () => {
  return (
    <div>
      <Header />
      <SubHeader />
      <div className="max-w-7xl px-6 md:px-16 lg:px-20">
        <Outlet />
      </div>
    </div>
  );
};

export default CustomerLayout;
