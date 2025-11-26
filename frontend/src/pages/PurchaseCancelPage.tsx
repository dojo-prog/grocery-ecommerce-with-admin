import { ArrowLeft, XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const PurchaseCancelPage = () => {
  return (
    <div className="h-[calc(100vh-10rem)] flex items-center justify-center px-4">
      <div className="max-w-md w-full border border-gray-200 rounded-lg shadow-xl overflow-hidden relative z-10">
        <div className="p-6 sm:p-8">
          <div className="flex justify-center">
            <XCircle className="text-neutral-700 w-16 h-16 mb-4" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-neutral-700 mb-2">
            Purchase Cancelled
          </h1>
          <p className="text-gray-400 text-center mb-6">
            Your order has been cancelled. No charges have been made.
          </p>
          <div className=" rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-400 text-center">
              If you encountered any issues during the checkout process, please
              don&apos;t hesitate to contact our support team.
            </p>
          </div>
          <div className="space-y-4">
            <Link to={"/"}>
              <button className="w-full bg-neutral-700  hover:bg-neutral-600 text-white font-bold py-2 rounded-lg transition duration-300 flex items-center justify-center cursor-pointer">
                <ArrowLeft className="mr-2" size={18} />
                Return to Shop
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseCancelPage;
