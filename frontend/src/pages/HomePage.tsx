import BannerSection from "../components/home/BannerSection.tsx";
import CategoriesSection from "../components/home/CategoriesSection.tsx";

const HomePage = () => {
  return (
    <div className="w-full space-y-16 mb-30">
      <BannerSection />
      <CategoriesSection />
    </div>
  );
};

export default HomePage;
