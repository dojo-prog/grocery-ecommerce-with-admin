import type { Product } from "../../global";
import formatMoney from "../../utils/formatMoney";
import { CircleCheckBigIcon, StarIcon } from "lucide-react";

type ProductTableColumn =
  | "product"
  | "category"
  | "price"
  | "stock level"
  | "sales"
  | "featured"
  | "offered";

interface ProductTableProps {
  columns: ProductTableColumn[];
  products: Product[];
}

const renderBody = (key: string, p: Product) => {
  switch (key) {
    case "product":
      return (
        <td className="px-4 py-2 text-left text-sm whitespace-nowrap">
          <div className="flex items-center">
            <div className="hidden md:block w-15 h-15 bg-primary/10 border border-primary rounded-lg mr-6">
              <img
                src={p.imageUrl}
                alt={p.name}
                className="w-full object-contain"
              />
            </div>
            <div>
              <h2 className="text-sm font-medium">{p.name}</h2>
            </div>
          </div>
        </td>
      );

    case "category":
      return (
        <td className="px-4 py-2 text-left text-sm whitespace-nowrap">
          {p.categoryId}
        </td>
      );

    case "price":
      return (
        <td className="px-4 py-2 text-left text-sm whitespace-nowrap">
          {formatMoney(p.price)}
        </td>
      );

    case "stock level":
      return (
        <td className="px-4 py-2 text-left text-sm whitespace-nowrap">
          {p.stockLevel}
        </td>
      );

    case "sales":
      return (
        <td className="px-4 py-2 text-left text-sm whitespace-nowrap">
          {p.soldCount}
        </td>
      );

    case "featured":
      return (
        <td className="px-4 py-2 text-left text-sm whitespace-nowrap">
          <button
            className={`w-8 h-8 ${
              p.isFeatured
                ? "bg-[#FACC15] text-white"
                : "bg-gray-300 text-gray-600"
            } rounded-full flex items-center justify-center p-1.5 cursor-pointer`}
          >
            <StarIcon />
          </button>
        </td>
      );

    case "offered":
      return (
        <td className="px-4 py-2 text-left text-sm whitespace-nowrap">
          <button
            className={`w-8 h-8 ${
              p.isOffered
                ? "bg-primary text-white"
                : "bg-gray-300 text-gray-600"
            } rounded-full flex items-center justify-center p-1.5 cursor-pointer`}
          >
            <CircleCheckBigIcon />
          </button>
        </td>
      );

    default:
  }
};

const DynamicProductTable = ({ columns, products }: ProductTableProps) => {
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
              <td colSpan={4} className="px-6 py-4">
                <div className="w-full h-10 bg-primary/10 border border-primary rounded-md flex items-center px-5">
                  <p className="text-primary font-medium">No products found.</p>
                </div>
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p._id}>{columns.map((c) => renderBody(c, p))}</tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicProductTable;
