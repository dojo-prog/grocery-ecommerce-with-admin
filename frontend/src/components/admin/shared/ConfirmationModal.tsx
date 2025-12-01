import { FileExclamationPointIcon, Loader2Icon } from "lucide-react";
import Modal from "../../shared/Modal";
import useCategoryStore from "../../../stores/category.store";
import useProductStore from "../../../stores/product.store";
import useOrderStore from "../../../stores/order.store";

const ConfirmationModal = ({
  onClose,
  item,
  itemType,
  operationType,
  isLoading,
}: {
  onClose: () => void;
  item: Record<string, any>;
  itemType: "product" | "category" | "order";
  operationType: "delete" | "update";
  isLoading: boolean;
}) => {
  const { deleteCategory } = useCategoryStore();
  const { deleteProduct } = useProductStore();
  const { elevateOrderStatus } = useOrderStore();
  const handleConfirmation = async () => {
    if (itemType === "category") {
      switch (operationType) {
        case "delete":
          await deleteCategory(item._id);
          break;

        default:
          break;
      }
    }
    if (itemType === "product") {
      switch (operationType) {
        case "delete":
          await deleteProduct(item._id);
          break;

        default:
          break;
      }
    }
    if (itemType === "order") {
      switch (operationType) {
        case "update":
          await elevateOrderStatus(item);
          break;

        default:
          break;
      }
    }
    onClose();
  };

  const titles = {
    delete: "Deletion",
    update: "Update",
  };

  return (
    <Modal
      title={`Confirm ${titles[operationType]}`}
      onClose={onClose}
      modalStyles="max-w-xs"
    >
      <div
        className={`bg-primary/20 ${
          operationType == "delete" && "bg-red-500/20"
        } flex items-start justify-start p-4 rounded-md`}
      >
        <div className="mr-2">
          <FileExclamationPointIcon
            size={18}
            className={`text-primary ${
              operationType == "delete" && "text-red-500"
            }`}
          />
        </div>
        <div className="flex-1">
          <p
            className={`w-full text-sm text-primary ${
              operationType == "delete" && "text-red-500"
            }`}
          >
            Warning: You are about to{" "}
            <span className="uppercase text-black font-medium">
              {operationType}
            </span>{" "}
            <span className="text-black font-medium capitalize">
              {item.name} {itemType}
            </span>
            .
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          className="px-4 h-8 bg-neutral-600 text-white rounded-sm transition-colors duration-150 hover:bg-neutral-700 cursor-pointer"
          onClick={onClose}
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          className="px-4 h-8 bg-primary text-white rounded-sm transition-colors duration-150 hover:bg-primary-dull cursor-pointer"
          onClick={handleConfirmation}
        >
          {isLoading ? (
            <Loader2Icon className="h-full animate-spin" />
          ) : (
            "Confirm"
          )}
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
