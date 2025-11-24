import { assets } from "../../assets/assets";

const BannerSection = () => {
  return (
    <div className="relative w-full">
      <img
        src={assets.main_banner_bg}
        alt="main_banner"
        className="hidden md:block w-full rounded-lg"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="main_banner_sm"
        className="md:hidden w-full rounded-lg"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-end md:flex-row md:items-center md:justify-start px-10 pb-10 sm:pb-40 md:px-0 md:pb-0 md:pl-20">
        <div className="w-full md:max-w-[50%] text-center md:text-start space-y-6">
          <h2 className="text-5xl sm:text-7xl md:text-4xl lg:text-5.5xl xl:text-7xl font-semibold">
            Fresh Picks. Fast Delivery. Fair Prices.
          </h2>
          <p className="text-gray-500">
            Save up to 50% off on your first order
          </p>
          <div className="hidden lg:block w-full h-10">
            <input
              type="text"
              placeholder="Enter your email address"
              className="h-full w-[50%] bg-white px-5 py-2 text-sm focus:outline-none"
            />
            <button className="h-10 px-3 bg-primary text-white text-center transition-colors duration-150 hover:bg-primary-dull cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;
