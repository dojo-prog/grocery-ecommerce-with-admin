import CuratedProductList from "./CuratedProductList";

const ProductShowcaseSection = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-15">
      <CuratedProductList title={"Top Sells"} />
      <CuratedProductList title={"Top Rated"} />
      <CuratedProductList title={"Trending Items"} />
      <CuratedProductList title={"Recently Added"} />
    </div>
  );
};

export default ProductShowcaseSection;
