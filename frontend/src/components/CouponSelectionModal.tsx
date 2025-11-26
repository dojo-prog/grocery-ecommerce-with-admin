import { useEffect } from "react";
import useCouponStore from "../stores/coupon.store";
import Modal from "./shared/Modal";
import { TicketPercentIcon } from "lucide-react";

const CouponSelectionModal = ({ onClose }: { onClose: () => void }) => {
  const { fetchUserCoupons, coupons, validateCoupon, validating } =
    useCouponStore();

  useEffect(() => {
    fetchUserCoupons();
  }, []);

  return (
    <Modal title="Select Coupon" onClose={onClose} modalStyles="max-h-[80%]">
      <div className="w-full px-4 space-y-2 mt-6">
        {coupons.length === 0 ? (
          <p className="text-primary">No available coupons.</p>
        ) : (
          coupons.map((c) => {
            const d = new Date(c.expirationDate as Date);
            const formatted =
              String(d.getMonth() + 1).padStart(2, "0") +
              "/" +
              String(d.getDate()).padStart(2, "0") +
              "/" +
              String(d.getFullYear()).slice(-2);

            return (
              <div
                key={c.code}
                className="relative h-30 border-2 border-primary rounded-lg flex transition-transform duration-150 hover:scale-103 hover:-translate-y-1 cursor-pointer"
                onClick={() => validateCoupon(c, onClose)}
              >
                <div className="flex-1 bg-primary p-4">
                  <h2 className="text-4xl font-semibold text-white mb-1 whitespace-nowrap">
                    {c.discountPercentage}% OFF
                  </h2>
                  <p className="text-white mb-2 whitespace-nowrap">{c.code}</p>
                  <p className="text-xs text-white whitespace-nowrap">
                    Expires In: {formatted}
                  </p>
                </div>
                <div className="w-30 flex items-center justify-center">
                  <TicketPercentIcon size={100} className="text-primary" />
                </div>

                {validating.includes(c.code) && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <h2 className="text-5xl text-white font-bold animate-pulse">
                      Validating
                    </h2>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </Modal>
  );
};

export default CouponSelectionModal;
