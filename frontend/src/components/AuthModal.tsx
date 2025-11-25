import { useState, type FormEvent } from "react";
import useForm from "../hooks/useForm";
import CustomInput from "./CustomInput";
import { Loader2Icon } from "lucide-react";
import useAuthStore from "../stores/auth.store";
import type { AuthModalProps } from "../global";
import Modal from "./shared/Modal";

const AuthModal = ({ onClose }: AuthModalProps) => {
  const { signUp, signIn, loading } = useAuthStore();
  const { formData, handleChange, resetForm } = useForm({
    fname: "",
    lname: "",
    email: "",
    password: "",
    cpassword: "",
  });
  const { fname, lname, email, password, cpassword } = formData;
  const [authType, setAuthType] = useState<string>("sign-in");

  const toggleAuthType = () => {
    if (authType === "sign-in") setAuthType("sign-up");
    if (authType === "sign-up") setAuthType("sign-in");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (authType === "sign-in") signIn({ email, password }, onClose);
    if (authType === "sign-up")
      signUp({ fname, lname, email, password, cpassword }, onClose);
  };

  return (
    <Modal
      title={authType === "sign-in" ? "Sign In" : "Sign Up"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="w-full flex space-x-3">
          <CustomInput
            label="First Name"
            id="fname"
            value={formData.fname}
            onChange={handleChange}
            disabled={authType === "sign-in"}
            hidden={authType === "sign-in"}
          />
          <CustomInput
            label="Last Name"
            id="lname"
            value={formData.lname}
            onChange={handleChange}
            disabled={authType === "sign-in"}
            hidden={authType === "sign-in"}
          />
        </div>
        <CustomInput
          label="Email"
          type="email"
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
        <CustomInput
          label="Confirm Password"
          type="password"
          id="cpassword"
          value={formData.cpassword}
          onChange={handleChange}
          disabled={authType === "sign-in"}
          hidden={authType === "sign-in"}
        />

        <p
          className="text-xs text-end text-primary hover:text-primary-dull cursor-pointer"
          onClick={resetForm}
        >
          Reset Form
        </p>

        <button
          type="submit"
          className="w-full py-1.5 bg-primary text-white inline-flex items-center justify-center rounded-sm transition-colors duration-150 hover:bg-primary-dull cursor-pointer"
          disabled={loading}
        >
          {loading ? (
            <Loader2Icon className="h-full animate-spin" />
          ) : (
            <span>Sign {authType === "sign-in" ? "Up" : "In"}</span>
          )}
        </button>

        <p className="text-center text-sm text-gray-800 my-2 select-none">
          {authType === "sign-in"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <span
            className="text-primary cursor-pointer"
            onClick={toggleAuthType}
          >
            Sign {authType === "sign-in" ? "Up" : "In"}
          </span>
        </p>
      </form>
    </Modal>
  );
};

export default AuthModal;
