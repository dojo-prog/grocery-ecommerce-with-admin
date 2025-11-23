import { dummyProducts } from "../../assets/assets";
import ProductCardSmall from "../shared/ProductCardSmall";

interface CuratedProductListType {
  title: string;
}

const CuratedProductList = ({ title }: CuratedProductListType) => {
  return (
    <div className="w-full">
      <div className="relative w-full">
        <h2 className="text-xl text-gray-800 mb-4">{title}</h2>
        <div className="absolute -bottom-1 w-20 border border-primary" />
      </div>
      {/* Product List */}
      <div className="w-full space-y-3">
        {dummyProducts.slice(0, 3).map((p) => (
          <ProductCardSmall key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default CuratedProductList;
