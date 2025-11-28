import { useLocation, useNavigate } from "react-router-dom";
import { adminSidebarTabs } from "../../constants";

const Sidebar = () => {
  const location = useLocation();
  const path = location.pathname;
  const navigate = useNavigate();

  return (
    <aside className="hidden lg:block bg-white fixed left-0 top-16 bottom-0 w-60 min-h-[calc(100vh-4rem)] py-5 border-r border-gray-300 z-50">
      <div className="w-full">
        {adminSidebarTabs.map((t) => (
          <button
            key={t.path}
            onClick={() => navigate(t.path)}
            className={`w-full ${
              path === t.path
                ? "bg-primary/10 border-r-6 border-primary"
                : "bg-white hover:bg-gray-100"
            }  px-4 py-3 flex items-center transition-colors duration-150 cursor-pointer`}
          >
            <t.icon size={20} className="mr-2" />
            {t.title}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
