import {
  AppleIcon,
  PackagePlusIcon,
  PhilippinePesoIcon,
  UserIcon,
} from "lucide-react";
import AnalyticTotalCard from "../../components/admin/AnalyticTotalCard";
import formatMoney from "../../utils/formatMoney";
import useAnalyticStore from "../../stores/analytic.store";
import { useEffect } from "react";
import ProductTable from "../../components/admin/DynamicProductTable";
import useProductStore from "../../stores/product.store";

const DashboardPage = () => {
  const { totalsData, fetchAnalytics, fetchingAnalytics } = useAnalyticStore();
  const { products } = useProductStore();

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (fetchingAnalytics) return <p>Loading...</p>;

  const totals = [
    {
      title: "Total Revenue",
      value: formatMoney(totalsData?.totalRevenue || 0),
      Icon: PhilippinePesoIcon,
      color: "#FACC15",
    },
    {
      title: "Total Orders",
      value: totalsData?.totalOrders || 0,
      Icon: PackagePlusIcon,
      color: "#38B2AC",
    },
    {
      title: "Products",
      value: totalsData?.totalProducts || 0,
      Icon: AppleIcon,
      color: "#F56565",
    },
    {
      title: "Customers",
      value: totalsData?.totalUsers || 0,
      Icon: UserIcon,
      color: "#9F7AEA",
    },
  ];

  const topSellers = [...products]
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, 5);

  const slowMoving = [...products]
    .sort((a, b) => a.soldCount - b.soldCount)
    .slice(0, 5);

  return (
    <div className="w-full">
      <h2 className="text-4xl font-semibold">
        Dashboard <span className="text-primary">Overview</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 my-10">
        {totals.map((t) => (
          <AnalyticTotalCard
            key={t.title}
            title={t.title}
            value={t.value}
            Icon={t.Icon}
            color={t.color}
          />
        ))}
      </div>

      <div className="flex space-x-6">
        <div className="w-full">
          <h2 className="text-xl font-medium mb-2">Top 5 Best Sellers</h2>

          <ProductTable
            columns={["product", "price", "sales"]}
            products={topSellers}
          />
        </div>

        <div className="w-full">
          <h2 className="text-xl font-medium mb-2">Slow Moving Products</h2>
          <ProductTable
            columns={["product", "price", "sales"]}
            products={slowMoving}
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
