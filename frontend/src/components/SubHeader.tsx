import { useLocation, useNavigate } from "react-router-dom";
import { contactNo, subNavItems } from "../constants";
import { LayoutGridIcon, PhoneIcon } from "lucide-react";
import HeaderItem from "./HeaderItem";

const SubHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="h-16 w-screen px-6 md:px-16 lg:px-20 border-">
      <div className="h-full max-w-7xl mx-auto flex items-center justify-between bg-white z-50">
        {/* Browse Button */}
        <button
          className="h-[60%] px-2 bg-primary text-white text-sm inline-flex items-center transition-colors duration-150 hover:bg-primary-dull rounded-sm cursor-pointer"
          onClick={() => navigate("/products")}
        >
          <LayoutGridIcon size={20} className="mr-2" />
          Browse All Products
        </button>

        {/* Nav Items */}
        <div className="flex items-center justify-between space-x-5 sm:space-x-10 md:space-x-12">
          {subNavItems.map((sn) => (
            <HeaderItem
              key={sn.title}
              title={sn.title}
              Icon={sn.icon}
              path={sn.path}
              showBadge={false}
              iconSize={20}
              iconStyles={
                location.pathname == sn.path ? "text-primary" : "text-gray-500"
              }
              textStyles={`text-sm ${
                location.pathname == sn.path ? "text-primary" : "text-gray-500"
              }`}
            />
          ))}
        </div>

        {/* Contact */}
        <div className="hidden lg:flex items-center">
          <div className="flex items-center text-primary mr-3">
            <PhoneIcon size={20} className="mr-1" />
            <p>{contactNo}</p>
          </div>

          <p className="text-black text-sm">24/7 support center</p>
        </div>
      </div>
    </nav>
  );
};

export default SubHeader;
