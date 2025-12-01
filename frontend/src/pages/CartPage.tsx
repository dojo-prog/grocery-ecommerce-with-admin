import { useEffect, useState } from "react";
import useCartStore from "../stores/cart.store";
import formatMoney from "../utils/formatMoney";
import {
  Loader2Icon,
  MoveRightIcon,
  TicketPercentIcon,
  TrashIcon,
} from "lucide-react";
import CouponSelectionModal from "../components/CouponSelectionModal";
import useCouponStore from "../stores/coupon.store";
import usePaymentStore from "../stores/payment.store";
import { useNavigate } from "react-router-dom";
import AddressModal from "../components/AddressModal";
import useAddressStore from "../stores/address.store";
import LoadingSpinner from "../components/admin/shared/LoadingSpinner";

const CartPage = () => {
  const { fetchUserCartItems, fetchingUserCartItems } = useCartStore();

  useEffect(() => {
    fetchUserCartItems();
  }, []);

  if (fetchingUserCartItems) return <LoadingSpinner />;

  return (
    <div className="mt-4">
      <div className="relative mb-6">
        <h2 className="text-4xl font-semibold">
          <span className="text-primary">My</span> Shopping Cart
        </h2>
        <div className="absolute top-full w-30 border border-primary mt-2" />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <CartTable />
        <OrderSummary />
      </div>
    </div>
  );
};

const CartTable = () => {
  const { cartItems, removeFromCart, removing, updateQuantity, updatingQty } =
    useCartStore();
  const [updating, setUpdating] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(0);
  const navigate = useNavigate();

  const handleUpdateQty = async (id: string) => {
    await updateQuantity(id, quantity);
    setUpdating(null);
    setQuantity(0);
  };

  return (
    <div className="flex-1 overflow-hidden space-y-4">
      <div className="w-full h-max border border-gray-300 rounded-lg">
        <table className="w-full">
          <thead className="border-b border-gray-300">
            <tr>
              {["product", "price", "subtotal"].map((h) => (
                <th key={h} className="uppercase text-sm px-6 py-4 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300">
            {cartItems.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4">
                  <div className="w-full h-10 bg-primary/10 border border-primary rounded-md flex items-center px-5">
                    <p className="text-primary font-medium">Empty Cart.</p>
                  </div>
                </td>
              </tr>
            ) : (
              cartItems.map((ci) => (
                <tr className="relative">
                  <td className="px-6 py-4 text-left whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="hidden md:block w-20 h-20 bg-primary/10 border border-primary rounded-lg mr-6">
                        <img
                          src={ci?.imageUrl}
                          alt={ci?.name}
                          className="w-full object-contain"
                        />
                      </div>
                      <div>
                        <h2 className="font-medium">{ci?.name}</h2>
                        <div className="flex space-x-3">
                          {updating === ci?._id ? (
                            <input
                              type="number"
                              value={quantity == 0 ? "" : quantity}
                              onChange={(e) =>
                                setQuantity(Number(e.target.value))
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter") handleUpdateQty(ci?._id);
                              }}
                              className="w-15 border rounded-sm text-center "
                              required
                            />
                          ) : (
                            <p>Qty: {ci?.quantity}</p>
                          )}
                          {updating === ci?._id ? (
                            <>
                              <button
                                className="text-sm text-primary hover:text-primary-dull cursor-pointer"
                                onClick={() => handleUpdateQty(ci?._id)}
                                disabled={quantity == 0}
                              >
                                {updatingQty.includes(ci?._id) ? (
                                  <Loader2Icon
                                    size={15}
                                    className="animate-spin"
                                  />
                                ) : (
                                  "Save"
                                )}
                              </button>
                              <button
                                className="text-sm text-primary hover:text-primary-dull cursor-pointer"
                                onClick={() => setUpdating("")}
                                disabled={updatingQty.includes(ci?._id)}
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              className="text-sm text-primary hover:text-primary-dull cursor-pointer"
                              onClick={() => {
                                setQuantity(ci?.quantity);
                                setUpdating(ci?._id);
                              }}
                            >
                              Update
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-left whitespace-nowrap">
                    <p>{formatMoney(ci?.price || 0)}</p>
                  </td>
                  <td className="px-6 py-4 text-left whitespace-nowrap">
                    <p>{formatMoney(ci?.price * ci?.quantity || 0)}</p>
                  </td>
                  <td className="px-2 py-4 text-left whitespace-nowrap">
                    <button
                      className=" text-red-500 hover:text-red-700 cursor-pointer"
                      onClick={() => removeFromCart(ci?._id)}
                    >
                      {removing.includes(ci?._id) ? (
                        <Loader2Icon size={20} className="animate-spin" />
                      ) : (
                        <TrashIcon size={20} />
                      )}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <button
        className="w-max text-primary flex items-center group hover:text-primary-dull cursor-pointer"
        onClick={() => navigate("/products")}
      >
        Continue Shopping
        <MoveRightIcon
          size={15}
          className="ml-2 transition-transform duration-150 group-hover:translate-x-1"
        />
      </button>
    </div>
  );
};

const OrderSummary = () => {
  const { cartItems } = useCartStore();
  const { selectedCoupon, removeCoupon } = useCouponStore();
  const { selectedAddress } = useAddressStore();
  const { createCheckoutSession } = usePaymentStore();
  const [couponSelectionOpen, setCouponSelectionOpen] =
    useState<boolean>(false);
  const [addressSelectionOpen, setAddressSelectionOpen] =
    useState<boolean>(false);

  const subtotal = cartItems.reduce(
    (sum, ci) => sum + ci?.price * ci?.quantity,
    0
  );
  const couponValue = selectedCoupon
    ? subtotal * (selectedCoupon.discountPercentage / 100)
    : 0;
  const subtotalMinusCoupon = subtotal - couponValue;
  const vatValue = subtotalMinusCoupon * 0.12;
  const total = subtotalMinusCoupon + vatValue;

  const summaryLineItems = [
    { key: "subtotal", value: formatMoney(subtotal) },
    { key: "shipping", value: "Free" },
    selectedCoupon && { key: "coupon", value: `- ${formatMoney(couponValue)}` },
    { key: "VAT (12%)", value: `+ ${formatMoney(vatValue)}` },
  ];

  return (
    <div className="flex flex-row lg:flex-col gap-4">
      {/* Address Section */}
      <div className="w-80 h-max px-4 py-6 border border-gray-300 rounded-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Address Selection</h2>
          <button
            className="w-max h-8 text-primary text-sm rounded-full transition-colors duration-200 hover:text-primary-dull cursor-pointer"
            onClick={() => setAddressSelectionOpen(true)}
          >
            Select Address
          </button>
        </div>
        {selectedAddress && (
          <div className=" w-full p-4 border border-gray-200 shadow-sm shadow-primary  rounded-sm cursor-pointer mt-1">
            <p className="text-xs">
              {selectedAddress.streetAdd}, {selectedAddress.barangay},
            </p>
            <p className="text-xs">{selectedAddress.city},</p>
            <p className="text-xs">{selectedAddress.province},</p>
            <p className="text-xs">{selectedAddress.region}</p>
          </div>
        )}
      </div>

      {/* Cart Total Section */}
      <div className="w-80 h-max px-4 py-6 border border-gray-300 rounded-lg">
        <h2 className="text-lg font-medium mb-4">Cart Total</h2>
        <div className="space-y-4">
          {summaryLineItems
            .filter((li) => li)
            .map((li) => (
              <div key={li!.key} className="flex items-center justify-between">
                <p className="text-sm text-gray-500 capitalize">{li!.key}</p>
                <p className="text-sm">{li!.value}</p>
              </div>
            ))}
          <div className="flex items-center justify-between">
            <p className=" text-gray-500 capitalize">Total</p>
            <p>{formatMoney(total)}</p>
          </div>
        </div>
        <button
          className="w-full h-10 bg-primary text-white font-medium rounded-full transition-colors duration-200 hover:bg-primary-dull mt-6 cursor-pointer"
          onClick={() => {
            console.log(cartItems);
            createCheckoutSession(cartItems);
          }}
        >
          Proceed to Checkout
        </button>
      </div>

      {/* Coupon Section */}
      <div className="w-80 h-max px-4 py-6 border border-gray-300 rounded-lg">
        <h2 className="text-lg font-medium mb-2">Coupon</h2>
        {selectedCoupon ? (
          <div
            key={selectedCoupon.code}
            className=" h-30 border-2 border-primary rounded-lg flex cursor-pointer"
          >
            <div className="flex-1 bg-primary p-4">
              <h2 className="text-4xl font-semibold text-white mb-1 whitespace-nowrap">
                {selectedCoupon.discountPercentage}% OFF
              </h2>
              <p className="text-white mb-2 whitespace-nowrap">
                {selectedCoupon.code}
              </p>
            </div>
            <div className="w-30 flex items-center justify-center">
              <TicketPercentIcon size={100} className="text-primary" />
            </div>
          </div>
        ) : (
          <p className="text-primary">No coupon applied.</p>
        )}
        {selectedCoupon ? (
          <button
            className="w-full h-10 bg-neutral-700 text-white font-medium rounded-full transition-colors duration-200 hover:bg-neutral-800 mt-6 cursor-pointer"
            onClick={removeCoupon}
          >
            Remove Coupon
          </button>
        ) : (
          <button
            className="w-full h-10 bg-neutral-700 text-white font-medium rounded-full transition-colors duration-200 hover:bg-neutral-800 mt-6 cursor-pointer"
            onClick={() => setCouponSelectionOpen(true)}
          >
            Select Coupon
          </button>
        )}
      </div>

      {couponSelectionOpen && (
        <CouponSelectionModal onClose={() => setCouponSelectionOpen(false)} />
      )}

      {addressSelectionOpen && (
        <AddressModal onClose={() => setAddressSelectionOpen(false)} />
      )}
    </div>
  );
};

export default CartPage;
