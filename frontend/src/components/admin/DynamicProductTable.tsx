import type { Dispatch, SetStateAction } from "react";
import type { Product } from "../../global";
import useCategoryStore from "../../stores/category.store";
import useProductStore from "../../stores/product.store";
import formatMoney from "../../utils/formatMoney";
import {
  CircleCheckBigIcon,
  Loader2,
  PencilIcon,
  StarIcon,
  TrashIcon,
} from "lucide-react";

type ProductTableColumn =
  | "product"
  | "id"
  | "category"
  | "price"
  | "stock level"
  | "sales"
  | "featured"
  | "offered"
  | "actions";

interface ProductTableProps {
  columns: ProductTableColumn[];
  products: Product[];
  setModalVisible?: Dispatch<SetStateAction<boolean>>;
  setDeletionModalVisible?: Dispatch<SetStateAction<boolean>>;
}

const DynamicProductTable = ({
  columns,
  products,
  setModalVisible,
  setDeletionModalVisible,
}: ProductTableProps) => {
  const { categories } = useCategoryStore();
  const {
    setFocused,
    toggleFeatured,
    toggleOffered,
    togglingFeatured,
    togglingOffered,
  } = useProductStore();

  const renderBody = (key: string, p: Product) => {
    const categoryName =
      categories.find((c) => c._id === p.categoryId)?.title || "Uncategoriezed";

    switch (key) {
      case "product":
        return (
          <div className="flex items-center">
            <div className="hidden md:block w-15 h-15 bg-primary/10 border border-primary rounded-lg mr-6">
              <img
                src={p.imageUrl}
                alt={p.name}
                className="w-full object-contain"
              />
            </div>
            <div>
              <h2 className="text-sm font-medium text-black">{p.name}</h2>
            </div>
          </div>
        );

      case "id":
        return <div>{p._id}</div>;

      case "category":
        return <div>{categoryName}</div>;

      case "price":
        return <div>{formatMoney(p.price)}</div>;

      case "stock level":
        return <div>{p.stockLevel}</div>;

      case "sales":
        return <div>{p.soldCount}</div>;

      case "featured":
        return (
          <button
            className={`w-8 h-8 ${
              p.isFeatured
                ? "bg-[#FACC15] text-white"
                : "bg-gray-300 text-gray-600"
            } rounded-full flex items-center justify-center p-1.5 cursor-pointer`}
            onClick={() => toggleFeatured(p._id)}
          >
            {togglingFeatured.includes(p._id) ? (
              <Loader2 className="animate-spin" />
            ) : (
              <StarIcon />
            )}
          </button>
        );

      case "offered":
        return (
          <button
            className={`w-8 h-8 ${
              p.isOffered
                ? "bg-primary text-white"
                : "bg-gray-300 text-gray-600"
            } rounded-full flex items-center justify-center p-1.5 cursor-pointer`}
            onClick={() => toggleOffered(p._id)}
          >
            {togglingOffered.includes(p._id) ? (
              <Loader2 className="animate-spin" />
            ) : (
              <CircleCheckBigIcon />
            )}
          </button>
        );

      case "actions":
        return (
          <div className="flex items-center space-x-4">
            <button
              className="text-blue-500 hover:opacity-60 cursor-pointer"
              onClick={() => {
                setFocused(p);
                setModalVisible!(true);
              }}
            >
              <PencilIcon size={15} />
            </button>
            <button
              className="text-red-500 hover:opacity-60 cursor-pointer"
              onClick={() => {
                setFocused(p);
                setDeletionModalVisible!(true);
              }}
            >
              <TrashIcon size={15} />
            </button>
          </div>
        );

      default:
    }
  };

  return (
    <div className="w-full border border-gray-300 rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="border-b border-gray-300">
          <tr>
            {columns.map((th) => (
              <td
                key={th}
                className="px-4 py-4 uppercase text-left text-xs whitespace-nowrap"
              >
                {th}
              </td>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-300">
          {products.length === 0 ? (
            <tr>
              <td colSpan={20} className="px-6 py-4">
                <div className="w-full h-10 bg-primary/10 border border-primary rounded-md flex items-center px-5">
                  <p className="text-primary font-medium">No products found.</p>
                </div>
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p._id}>
                {columns.map((c) => (
                  <td
                    key={c}
                    className="px-4 py-2 text-left text-xs text-gray-500 whitespace-nowrap"
                  >
                    {renderBody(c, p)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicProductTable;
