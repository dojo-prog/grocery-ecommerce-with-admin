import { useState, type ChangeEvent } from "react";

const useForm = (initialValues: Record<any, any>) => {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => setFormData(initialValues);

  return {
    formData,
    handleChange,
    resetForm,
  };
};

export default useForm;
