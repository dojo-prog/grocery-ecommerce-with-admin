import { Loader2Icon } from "lucide-react";
import CustomInput from "../../components/CustomInput";
import useForm from "../../hooks/useForm";
import useAuthStore from "../../stores/auth.store";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const { adminSignIn, loading } = useAuthStore();
  const { formData, handleChange } = useForm({
    email: "",
    password: "",
  });
  const { email, password } = formData;
  const navigate = useNavigate();

  const handleSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    await adminSignIn({ email, password });
    navigate("/seller");
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-linear-to-t from-primary to-white">
      <div className="min-w-sm bg-white border border-gray-200 p-4 rounded-lg shadow">
        <h2 className="text-2xl text-center font-medium mb-4">
          Admin <span className="text-primary">Login</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <CustomInput
            label="Email"
            id="email"
            value={formData.email}
            onChange={handleChange}
          />
          <CustomInput
            label="Password"
            type="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="mt-5 w-full bg-primary text-white h-10 rounded transition-color duration-15 hover:bg-primary-dull flex items-center justify-center cursor-pointer"
          >
            {loading ? (
              <Loader2Icon className="h-full animate-spin" />
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
