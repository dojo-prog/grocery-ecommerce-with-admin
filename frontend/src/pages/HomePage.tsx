import BannerSection from "../components/home/BannerSection.tsx";
import CategoriesSection from "../components/home/CategoriesSection.tsx";
import FeaturedSection from "../components/home/FeaturedSection.tsx";
import ProductShowcaseSection from "../components/home/ProductShowcaseSection.tsx";
import ValuePropositionsSection from "../components/home/ValuePropositionsSection.tsx";

const HomePage = () => {
  return (
    <div className="w-full space-y-16 mb-30">
      <BannerSection />
      <CategoriesSection />
      <FeaturedSection />
      <ProductShowcaseSection />
      <ValuePropositionsSection />
    </div>
  );
};

export default HomePage;
