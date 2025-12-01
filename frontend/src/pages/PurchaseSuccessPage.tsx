import { ArrowRight, CheckCircle, HandHeart } from "lucide-react";
import Confetti from "react-confetti";
import { Link } from "react-router-dom";
import usePaymentStore from "../stores/payment.store";
import { useEffect, useRef } from "react";
import LoadingSpinner from "../components/admin/shared/LoadingSpinner";

const PurchaseSuccessPage = () => {
  const { checkoutSuccess, processing } = usePaymentStore();
  const sessionId = new URLSearchParams(window.location.search).get(
    "session_id"
  );
  const invokedRef = useRef(false);

  useEffect(() => {
    if (!sessionId) return;
    const alreadyProcessed = localStorage.getItem(`checkout-${sessionId}`);

    if (!alreadyProcessed && !invokedRef.current) {
      checkoutSuccess(sessionId);
      localStorage.setItem(`checkout-${sessionId}`, "true");
      invokedRef.current = true;

      setTimeout(() => {
        localStorage.removeItem(`checkout-${sessionId}`);
      }, 24 * 60 * 60 * 1000);
    }
  }, [sessionId]);

  if (processing) return <LoadingSpinner />;

  return (
    <div className="h-[calc(100vh-15rem)] flex items-center justify-center overflow-x-hidden">
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        gravity={2}
        numberOfPieces={200}
        recycle={false}
        style={{ zIndex: 99, position: "fixed", top: 0, left: 0 }}
      />

      <div className="max-w-md w-full border border-gray-200 rounded-lg shadow-xl shadow-primary overflow-hidden relative z-10">
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle className="text-primary w-16 h-16 mb-4" />
            <h1 className="text-2xl sm:text-3xl font-bold text-center text-primary mb-2">
              Purchase Successful
            </h1>
          </div>
          <p className="text-gray-400 text-center-mb-2">
            Thank you for your order. We're processing it now.
          </p>
          <p className="text-primary text-center text-sm mb-6">
            Check your email for order details and updates.
          </p>
          <div className=" rounded-lg p-4 mb-6">
            {/* <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Order number</span>
              <span className="text-sm font-semibold text-primary">#12345</span>
            </div> */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Estimated delivery</span>
              <span className="text-sm font-semibold text-primary">
                3-5 business days
              </span>
            </div>
          </div>
          <div className="space-y-4">
            <button
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4
                   rounded-lg transition duration-300 flex items-center justify-center"
            >
              <HandHeart className="mr-2" size={18} />
              Thanks for trusting us!
            </button>
            <Link to={"/"}>
              <button
                className="w-max mx-auto text-primary font-bold py-2 px-4 
                  rounded-lg transition duration-300 flex items-center justify-center"
              >
                Continue Shopping
                <ArrowRight className="ml-2" size={18} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseSuccessPage;
