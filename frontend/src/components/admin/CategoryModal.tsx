import { Loader2Icon, UploadIcon } from "lucide-react";
import useForm from "../../hooks/useForm";
import CustomInput from "../CustomInput";
import Modal from "../shared/Modal";
import useCategoryStore, { type Category } from "../../stores/category.store";
import { type FormEvent } from "react";

const CategoryModal = ({
  onClose,
  focused,
}: {
  onClose: () => void;
  focused: Category | null;
}) => {
  const { addCategory, updateCategory, loading } = useCategoryStore();
  const { formData, handleChange, handleFileChange } = useForm(
    focused
      ? {
          title: focused.title,
          name: focused.name,
          color: focused.color,
          image: focused.imageUrl,
        }
      : {
          title: "",
          name: "",
          color: "#98eca6",
          image: "",
        }
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (focused) {
      updateCategory(formData, focused, onClose);
    } else {
      addCategory(formData, onClose);
    }
  };

  return (
    <Modal title={focused ? "Edit Category" : "Add Category"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex space-x-2">
          <CustomInput
            label="Title"
            id="title"
            value={formData.title}
            onChange={handleChange}
          />
          <CustomInput
            label="Name"
            id="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="color"
            name="color"
            value={formData.color}
            onChange={handleChange}
            className="w-10 h-10"
          />
          <p className="text-sm">{formData.color}</p>
        </div>

        <div>
          {formData.image !== "" && (
            <div className="w-30 h-30 border border-primary rounded-sm mb-3">
              <img
                src={formData.image}
                alt={"product_image"}
                className="w-full h-full object-contain"
              />
            </div>
          )}
          <div className="flex items-center space-x-2">
            <label
              htmlFor="image-upload"
              className="w-max whitespace-nowrap px-4 py-2 text-sm text-white font-medium bg-primary rounded-sm hover:bg-primary-dull flex items-center cursor-pointer"
            >
              <UploadIcon size={15} className="mr-1" />
              Upload Image
              <input
                type="file"
                id="image-upload"
                name="image"
                accept="image/*"
                readOnly={true}
                onChange={handleFileChange}
                className="hidden text-sm"
              />
            </label>

            {formData.image === "" ? (
              <p className="text-sm text-neutral-400">No image uploaded</p>
            ) : (
              <p className="text-sm text-primary">Image Uploaded</p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end space-x-2 mt-8">
          <button
            type="submit"
            className="w-20 h-8 bg-primary text-sm text-white rounded-sm flex items-center justify-center cursor-pointer"
            disabled={loading}
          >
            {loading ? (
              <Loader2Icon className="h-full animate-spin" />
            ) : focused ? (
              "Save"
            ) : (
              "Add"
            )}
          </button>
          <button
            type="button"
            className="w-20 h-8 bg-neutral-500 text-sm text-white rounded-sm cursor-pointer"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CategoryModal;
