import { useEffect, useState } from "react";
import useOrderStore, { type Order } from "../../stores/order.store";
import { orderStatus } from "../../constants";
import OrderDetailsModal from "../../components/admin/shared/OrderDetailsModal";
import ConfirmationModal from "../../components/admin/shared/ConfirmationModal";

const AdminOrdersPage = () => {
  const { allOrders, fetchAllOrders, loading } = useOrderStore();
  const [detailsModalVisible, setDetailsModalVisible] =
    useState<boolean>(false);
  const [confirmationModalVisible, setConfirmationModalVisible] =
    useState<boolean>(false);
  const [focused, setFocused] = useState<Order | null>(null);

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="w-full">
      <h2 className="text-4xl font-semibold mb-5">
        Orders <span className="text-primary">List</span>
      </h2>

      <div className="border border-gray-300 rounded-lg my-5 overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-gray-300">
            <tr>
              {[
                "order",
                "customer",
                "order id",
                "timestamp",
                "status",
                "actions",
              ].map((th) => (
                <th key={th} className="px-6 py-4 uppercase text-xs text-left">
                  {th}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allOrders.length === 0 ? (
              <tr>
                <td colSpan={20} className="px-6 py-4">
                  <div className="w-full h-10 bg-primary/10 border border-primary rounded-md flex items-center px-5">
                    <p className="text-primary font-medium">No orders found.</p>
                  </div>
                </td>
              </tr>
            ) : (
              allOrders.map((o) => {
                const date = o.createdAt
                  ? new Date(o.createdAt).toLocaleString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    })
                  : "";
                const status = orderStatus.find((os) => os.key == o.status);

                return (
                  <tr key={o._id}>
                    <td className="px-6 py-3 whitespace-nowrap text-left">
                      <div className="relative w-15  h-15 bg-gray-200 rounded-md">
                        <div className="absolute -top-1 -left-1 w-15 h-15 bg-primary/50 border border-primary rounded">
                          <img
                            src={o.products[0].imageUrl}
                            alt="product_img"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-left text-sm">
                      {o.customerName}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-left text-sm">
                      {o._id}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-left text-sm">
                      {date}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-left text-sm">
                      <button
                        className={`w-max px-5 py-1  border rounded-full text-xs mr-2 capitalize cursor-pointer   `}
                        style={{
                          backgroundColor: status?.color10,
                          color: status?.color,
                          borderColor: status?.color,
                        }}
                        onClick={() => {
                          setFocused(o);
                          setConfirmationModalVisible(true);
                        }}
                      >
                        {status?.key}
                      </button>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-left text-sm">
                      <button
                        className="w-max bg-primary text-white text-xs px-2 py-1 hover:bg-primary-dull rounded-sm cursor-pointer"
                        onClick={() => {
                          setFocused(o);
                          setDetailsModalVisible(true);
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {detailsModalVisible && (
        <OrderDetailsModal
          onClose={() => {
            setFocused(null);
            setDetailsModalVisible(false);
          }}
          order={focused}
        />
      )}

      {confirmationModalVisible && focused && (
        <ConfirmationModal
          item={focused}
          itemType="order"
          operationType="update"
          isLoading={loading}
          onClose={() => {
            setFocused(null);
            setConfirmationModalVisible(false);
          }}
        />
      )}
    </div>
  );
};

export default AdminOrdersPage;
