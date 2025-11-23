import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import SubHeader from "../components/SubHeader";

const CustomerLayout = () => {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <SubHeader />
      <div className="px-6 md:px-16 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default CustomerLayout;
