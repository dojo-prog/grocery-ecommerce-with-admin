import { useEffect, useState } from "react";
import DynamicProductTable from "../../components/admin/DynamicProductTable";
import useProductStore from "../../stores/product.store";
import useCategoryStore, { type Category } from "../../stores/category.store";
import CustomInput from "../../components/CustomInput";
import useSearch from "../../hooks/useSearch";
import { PencilIcon, SquarePlus, TrashIcon } from "lucide-react";
import CategoryModal from "../../components/admin/CategoryModal";
import ConfirmationModal from "../../components/admin/shared/ConfirmationModal";
import ProductModal from "../../components/admin/ProductModal";

const CategoryList = () => {
  const { categories, fetchCategories, loading } = useCategoryStore();
  const { searchQuery, queriedItems, handleChange } = useSearch(
    categories,
    "title"
  );
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [deletionModalVisible, setDeletionModalVisible] =
    useState<boolean>(false);
  const [focused, setFocused] = useState<Category | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="w-full">
      <h2 className="text-4xl font-semibold mb-5">
        Category <span className="text-primary">List</span>
      </h2>

      <div className="flex items-center justify-between my-5">
        <CustomInput
          label="Search Category"
          placeholder="Enter category name"
          id="categorySearchs"
          value={searchQuery}
          onChange={handleChange}
        />
        <button
          className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-sm flex items-center hover:bg-primary-dull duration-200 cursor-pointer"
          onClick={() => setModalVisible(true)}
        >
          <SquarePlus size={16} className="mr-1" />
          Add Category
        </button>
      </div>

      <div className="w-full border border-gray-300 rounded-lg my-5">
        <table className="w-full">
          <thead className="border-b border-gray-300">
            <tr>
              {["category", "id", "name", "color", "actions"].map((th) => (
                <td className="px-15 py-4 uppercase text-xs text-left">{th}</td>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300">
            {queriedItems.length === 0 ? (
              <tr>
                <td colSpan={20} className="px-6 py-4">
                  <div className="w-full h-10 bg-primary/10 border border-primary rounded-md flex items-center px-5">
                    <p className="text-primary font-medium">
                      No categories found.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              queriedItems.map((c) => (
                <tr>
                  <td className="px-15 py-2">
                    <div className="flex items-center">
                      <div className="hidden md:block w-15 h-15 bg-primary/10 border border-primary rounded-lg mr-6">
                        <img
                          src={c.imageUrl}
                          alt={c.title}
                          className="w-full object-contain"
                        />
                      </div>
                      <div>
                        <h2 className="text-sm font-medium">{c.title}</h2>
                      </div>
                    </div>
                  </td>
                  <td className="px-15 py-2">
                    <p className="text-xs text-gray-500">{c._id}</p>
                  </td>
                  <td className="px-15 py-2">
                    <p className="text-xs text-gray-500">{c.name}</p>
                  </td>
                  <td className="px-15 py-2">
                    <div
                      className="w-10 h-10 border-2 border-gray-300  rounded-2xl"
                      style={{ backgroundColor: c.color }}
                    />
                  </td>
                  <td className="px-15 py-2">
                    <div className="flex items-center space-x-4">
                      <button
                        className="text-blue-500 hover:opacity-60 cursor-pointer"
                        onClick={() => {
                          setFocused(c);
                          setModalVisible(true);
                        }}
                      >
                        <PencilIcon size={15} />
                      </button>
                      <button
                        className="text-red-500 hover:opacity-60 cursor-pointer"
                        onClick={() => {
                          setFocused(c);
                          setDeletionModalVisible(true);
                        }}
                      >
                        <TrashIcon size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalVisible && (
        <CategoryModal
          onClose={() => {
            setFocused(null);
            setModalVisible(false);
          }}
          focused={focused}
        />
      )}
      {deletionModalVisible && (
        <ConfirmationModal
          onClose={() => {
            setFocused(null);
            setDeletionModalVisible(false);
          }}
          item={focused!}
          itemType="category"
          operationType="delete"
          isLoading={loading}
        />
      )}
    </div>
  );
};

const ProductList = () => {
  const { products, focused, setFocused, fetchProducts, loading } =
    useProductStore();
  const { fetchCategories } = useCategoryStore();
  const {
    searchQuery: productQuery,
    handleChange,
    queriedItems: queriedProducts,
  } = useSearch(products, "name");
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [deletionModalVisible, setDeletionModalVisible] =
    useState<boolean>(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  return (
    <div className="w-full">
      <h2 className="text-4xl font-semibold mb-5">
        Product <span className="text-primary">List</span>
      </h2>

      <div>
        <div className="flex items-end justify-between">
          <CustomInput
            label="Search Products"
            placeholder="Enter product name"
            id="productSearc"
            value={productQuery}
            onChange={handleChange}
          />
          <button
            className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-sm flex items-center hover:bg-primary-dull duration-200 cursor-pointer"
            onClick={() => setModalVisible(true)}
          >
            <SquarePlus size={16} className="mr-1" />
            Add Product
          </button>
        </div>
      </div>

      <div className="my-5">
        <DynamicProductTable
          columns={[
            "product",
            "id",
            "category",
            "price",
            "stock level",
            "sales",
            "featured",
            "offered",
            "actions",
          ]}
          products={queriedProducts}
          setModalVisible={setModalVisible}
          setDeletionModalVisible={setDeletionModalVisible}
        />
      </div>

      {modalVisible && (
        <ProductModal
          onClose={() => {
            setFocused(null);
            setModalVisible(false);
          }}
          focused={focused}
        />
      )}
      {deletionModalVisible && (
        <ConfirmationModal
          item={focused!}
          itemType="product"
          isLoading={loading}
          operationType="delete"
          onClose={() => setDeletionModalVisible(false)}
        />
      )}
    </div>
  );
};

const ProductsPage = () => {
  return (
    <div className="space-y-10">
      <CategoryList />
      <ProductList />
    </div>
  );
};

export default ProductsPage;
