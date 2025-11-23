import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import SubHeader from "../components/SubHeader";
import Footer from "../components/shared/Footer";

const CustomerLayout = () => {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <SubHeader />
      <div className="px-6 md:px-16 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <Outlet />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default CustomerLayout;
