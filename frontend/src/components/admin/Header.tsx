import useAuthStore from "../../stores/auth.store";

const Header = () => {
  const { user, logout } = useAuthStore();

  return (
    <div className="sticky top-0 left-0 right-0 h-16 bg-white shadow px-6 md:px-16 lg:px-20 z-100">
      <div className="w-full h-full flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-primary">
            Admin Dashboard
          </h2>
        </div>
        <div className="flex items-center space-x-4">
          <p className="text-gray-700 font-medium">
            Hi! {user?.fname} {user?.lname}
          </p>
          <button
            className="px-5 py-1 text-xs text-gray-700 border border-gray-700 rounded-full cursor-pointer"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
