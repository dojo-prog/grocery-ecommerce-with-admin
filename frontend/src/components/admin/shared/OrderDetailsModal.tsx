import { orderStatus } from "../../../constants";
import type { Order } from "../../../stores/order.store";
import formatMoney from "../../../utils/formatMoney";
import Modal from "../../shared/Modal";

const OrderDetailsModal = ({
  onClose,
  order: o,
}: {
  onClose: () => void;
  order: Order | null;
}) => {
  const status = orderStatus.find((os) => os.key == o?.status);

  return (
    <Modal
      title="Order Details"
      onClose={onClose}
      modalStyles="min-w-lg max-h-[80%]"
    >
      <div className="space-y-3">
        <div
          className={`w-max px-5 py-2  border rounded-full text-xs mr-2 capitalize`}
          style={{
            backgroundColor: status?.color10,
            color: status?.color,
            borderColor: status?.color,
          }}
        >
          {status?.key}
        </div>
        <h3 className="text-primary font-medium">
          Customer Name:{" "}
          <span className="text-black font-normal ml-1">{o?.customerName}</span>
        </h3>
        <h3 className="text-primary font-medium">
          Delivery Address:{" "}
          <span className="text-black font-normal ml-1">
            {o?.deliveryAddress}
          </span>
        </h3>
        <div className="border border-gray-300 rounded-lg py-2">
          <table className="w-full">
            <thead className="border-b border-gray-300">
              <tr>
                {["product", "quantity", "unit price", "subtotal"].map((th) => (
                  <td
                    key={th}
                    className="px-4 py-2 uppercase text-xs text-left"
                  >
                    {th}
                  </td>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300">
              {o?.products.map((p) => (
                <tr className="relative">
                  <td className="px-4 py-2 text-left whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="hidden md:block w-10 h-10 bg-primary/10 border border-primary rounded-lg mr-6">
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-full object-contain"
                        />
                      </div>
                      <div>
                        <h2 className="text-xs font-medium">{p.name}</h2>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-xs text-left whitespace-nowrap">
                    x{p.quantity}
                  </td>
                  <td className="px-4 py-2 text-xs text-left whitespace-nowrap">
                    {formatMoney(p.price)}
                  </td>
                  <td className="px-4 py-2 text-xs text-left whitespace-nowrap">
                    {formatMoney(p.price * p.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="w-full py-3 flex items-end justify-end px-6">
            <div className="flex space-x-2">
              <p className="text-xs text-gray-500 text-right">
                + {formatMoney(o!.baseTotal)} (Subtotal)
              </p>
              {o!.couponDiscountPct && (
                <p className="text-xs text-primary text-right">
                  - {formatMoney(o!.baseTotal * (o!.couponDiscountPct / 100))} (
                  {o!.couponDiscountPct}% Coupon)
                </p>
              )}
              <p className="text-xs text-gray-500 text-right">
                + {formatMoney(o!.totalAmount * 0.12)} (VAT)
              </p>
              <h2 className="text-xs text-right">
                Total: {formatMoney(o!.totalAmount)}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default OrderDetailsModal;
