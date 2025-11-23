import type { ChangeEvent } from "react";

interface CustomInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  id: string;
  value: string | number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  labelStyles?: string;
  inputStyles?: string;
}

const CustomInput = ({
  label,
  type = "text",
  placeholder = "Type here",
  id,
  value,
  onChange,
  required = true,
  disabled = false,
  hidden = false,
  labelStyles,
  inputStyles,
}: CustomInputProps) => {
  return (
    <div className={`${hidden && "hidden"}`}>
      <label
        htmlFor={id}
        className={`block w-max text-xs text-gray-800 mb-1 ${labelStyles}`}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-1.5 text-sm border border-gray-300 focus:outline-0 focus:ring-2 focus:ring-primary rounded-sm ${inputStyles}`}
        required={required}
        disabled={disabled}
      />
    </div>
  );
};

export default CustomInput;
