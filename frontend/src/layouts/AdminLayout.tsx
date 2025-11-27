import { Outlet } from "react-router-dom";
import Header from "../components/admin/Header";
import Sidebar from "../components/admin/Sidebar";

const AdminLayout = () => {
  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 py-5 px-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
