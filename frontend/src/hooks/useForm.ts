import { useState, type ChangeEvent } from "react";

const useForm = (initialValues: Record<any, any>) => {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, [name]: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => setFormData(initialValues);

  return {
    formData,
    handleChange,
    handleFileChange,
    resetForm,
  };
};

export default useForm;
