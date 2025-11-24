import CuratedProductList from "./CuratedProductList";

const ProductShowcaseSection = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-15">
      <CuratedProductList
        title={"Top Sells"}
        productsState="topSellers"
        fetchFunction="fetchTopSellers"
      />
      <CuratedProductList
        title={"Top Rated"}
        productsState="topRated"
        fetchFunction="fetchTopRated"
      />

      <CuratedProductList
        title={"Recently Added"}
        productsState="recentlyAdded"
        fetchFunction="fetchRecentlyAdded"
      />
      <CuratedProductList
        title={"Trending Items"}
        productsState="trending"
        fetchFunction="fetchTrending"
      />
    </div>
  );
};

export default ProductShowcaseSection;
