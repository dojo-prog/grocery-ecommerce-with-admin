import { Loader2Icon, UploadIcon } from "lucide-react";
import type { Product } from "../../global";
import useForm from "../../hooks/useForm";
import useCategoryStore from "../../stores/category.store";
import useProductStore from "../../stores/product.store";
import CustomInput from "../CustomInput";
import Modal from "../shared/Modal";
import type { FormEvent } from "react";

interface ProductModalProps {
  onClose: () => void;
  focused: Product | null;
}

const ProductModal = ({ onClose, focused }: ProductModalProps) => {
  const { categories } = useCategoryStore();
  const { loading, addProduct, updateProduct } = useProductStore();
  const { formData, handleChange, handleFileChange } = useForm(
    focused
      ? {
          name: focused.name,
          description: focused.description,
          categoryId: focused.categoryId,
          price: focused.price,
          stockLevel: focused.stockLevel,
          image: focused.imageUrl,
        }
      : {
          name: "",
          description: "",
          categoryId: "",
          price: 0,
          stockLevel: 0,
          image: "",
        }
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (focused) {
      updateProduct(formData, focused, onClose);
    } else {
      addProduct(formData, onClose);
    }
  };

  return (
    <Modal
      title={focused ? "Edit Product" : "Add Product"}
      onClose={onClose}
      modalStyles="min-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex space-x-3">
          <div className="w-full">
            <CustomInput
              label="Name"
              id="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="w-full">
            <label
              htmlFor={"categoryId"}
              className={`block w-max text-xs text-gray-800 mb-1`}
            >
              Category
            </label>
            <select
              name="categoryId"
              id="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className={`w-full px-4 py-1.5 text-sm border border-gray-300 focus:outline-0 focus:ring-2 focus:ring-primary rounded-sm`}
            >
              <option value={""} disabled>
                Select Category
              </option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label
            htmlFor={"description"}
            className={`block w-max text-xs text-gray-800 mb-1`}
          >
            Description
          </label>
          <textarea
            placeholder={"Enter description here"}
            id={"description"}
            name={"description"}
            value={formData.description}
            onChange={handleChange}
            required
            className={`w-full h-20 px-4 py-1.5 text-sm border border-gray-300 focus:outline-0 focus:ring-2 focus:ring-primary rounded-sm`}
          />
        </div>
        <div className="flex space-x-3">
          <CustomInput
            label="Price"
            type="number"
            id="price"
            value={formData.price == 0 ? "" : formData.price}
            onChange={handleChange}
          />
          <CustomInput
            label="Stock Level"
            type="number"
            id="stockLevel"
            value={formData.stockLevel == 0 ? "" : formData.stockLevel}
            onChange={handleChange}
          />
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

export default ProductModal;
