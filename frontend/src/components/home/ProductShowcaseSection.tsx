import useProductStore from "../../stores/product.store";
import CuratedProductList from "./CuratedProductList";

const ProductShowcaseSection = () => {
  const {
    fetchingTopSellers,
    fetchingTopRated,
    fetchingRecentlyAdded,
    fetchingTrending,
  } = useProductStore();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-15">
      <CuratedProductList
        title={"Top Sells"}
        productsState="topSellers"
        fetchFunction="fetchTopSellers"
        fetchingProducts={fetchingTopSellers}
      />
      <CuratedProductList
        title={"Top Rated"}
        productsState="topRated"
        fetchFunction="fetchTopRated"
        fetchingProducts={fetchingTopRated}
      />

      <CuratedProductList
        title={"Recently Added"}
        productsState="recentlyAdded"
        fetchFunction="fetchRecentlyAdded"
        fetchingProducts={fetchingRecentlyAdded}
      />
      <CuratedProductList
        title={"Trending Items"}
        productsState="trending"
        fetchFunction="fetchTrending"
        fetchingProducts={fetchingTrending}
      />
    </div>
  );
};

export default ProductShowcaseSection;
