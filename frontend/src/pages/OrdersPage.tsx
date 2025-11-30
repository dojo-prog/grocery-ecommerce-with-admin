import { useEffect } from "react";
import useOrderStore from "../stores/order.store";
import formatMoney from "../utils/formatMoney";

const OrdersPage = () => {
  const { orders, fetchUserOrders, fetchingUserOrders } = useOrderStore();

  useEffect(() => {
    fetchUserOrders();
  }, []);

  if (fetchingUserOrders) return <p>Loading...</p>;

  const orderStatus = [
    {
      key: "processing",
      description: "Your order is being reviewed and confirmed",
      color: "#FACC15",
      color10: "#FACC151A",
    },
    {
      key: "packing",
      description: "Your items are being carefully packed",
      color: "#38B2AC",
      color10: "#38B2AC1A",
    },
    {
      key: "shipped",
      description: "Your order is on its way to you",
      color: "#F56565",
      color10: "#F565651A",
    },
    {
      key: "delivered",
      description: "Your order has arrived successfully",
      color: "#9F7AEA",
      color10: "#9F7AEA1A",
    },
  ];

  return (
    <div className="mt-4">
      <div className="relative mb-8">
        <h2 className="text-4xl font-semibold">
          <span className="text-primary">My</span> Orders
        </h2>
        <div className="absolute top-full w-30 border border-primary mt-2" />
      </div>

      <div className="space-y-4">
        {orders.map((o) => {
          const status = orderStatus.find((os) => os.key == o.status);
          return (
            <div
              key={o._id}
              className="max-w-3xl mx-auto border border-gray-300 rounded-lg overflow-hidden"
            >
              <div className="w-full h-12 bg-primary/20 flex items-center justify-between px-6">
                <p className="text-xs">ORDER ID: {o._id}</p>
              </div>

              <table className="w-full">
                <thead className="divide-y divide-gray-200">
                  <tr>
                    {["product", "quantity", "unit price", "subtotal"].map(
                      (th) => (
                        <td
                          key={th}
                          className="px-6 py-2 uppercase text-xs text-left"
                        >
                          {th}
                        </td>
                      )
                    )}
                  </tr>
                </thead>
                <>
                  {o.products.map((p) => (
                    <tr className="relative">
                      <td className="px-6 py-1 text-left whitespace-nowrap">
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
                      <td className="px-6 py-1 text-left whitespace-nowrap">
                        x{p.quantity}
                      </td>
                      <td className="px-6 py-1 text-left whitespace-nowrap">
                        {formatMoney(p.price)}
                      </td>
                      <td className="px-6 py-1 text-left whitespace-nowrap">
                        {formatMoney(p.price * p.quantity)}
                      </td>
                    </tr>
                  ))}
                </>
              </table>

              <div className="w-full py-3 flex items-end justify-between px-6">
                <div className="flex items-center">
                  <div
                    className={`px-6 py-1  border rounded-full text-sm mr-2 capitalize`}
                    style={{
                      backgroundColor: status?.color10,
                      color: status?.color,
                      borderColor: status?.color,
                    }}
                  >
                    {status?.key}
                  </div>
                  <p className="text-sm">{status?.description}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 text-right">
                    + {formatMoney(o.baseTotal)} (Subtotal)
                  </p>
                  {o.couponDiscountPct && (
                    <p className="text-xs text-primary text-right">
                      - {formatMoney(o.baseTotal * (o.couponDiscountPct / 100))}{" "}
                      ({o.couponDiscountPct}% Coupon)
                    </p>
                  )}
                  <p className="text-xs text-gray-500 text-right">
                    + {formatMoney(o.totalAmount * 0.12)} (VAT)
                  </p>
                  <h2 className="text-lg mt-2">
                    Total: {formatMoney(o.totalAmount)}
                  </h2>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrdersPage;
