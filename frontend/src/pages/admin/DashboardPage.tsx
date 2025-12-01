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
import useProductStore from "../../stores/product.store";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import DynamicProductTable from "../../components/admin/DynamicProductTable";
import LoadingSpinner from "../../components/admin/shared/LoadingSpinner";

const DashboardPage = () => {
  const { totalsData, fetchAnalytics, fetchingAnalytics } = useAnalyticStore();
  const { products } = useProductStore();

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (fetchingAnalytics) return <LoadingSpinner />;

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

      <div className="flex space-x-6 mb-4">
        <div className="w-full">
          <h2 className="text-xl font-medium mb-2">Top 5 Best Sellers</h2>
          <DynamicProductTable
            columns={["product", "price", "sales"]}
            products={topSellers}
          />
        </div>

        <div className="w-full">
          <h2 className="text-xl font-medium mb-2">Slow Moving Products</h2>
          <DynamicProductTable
            columns={["product", "price", "sales"]}
            products={slowMoving}
          />
        </div>
      </div>

      <DailySalesChart />
    </div>
  );
};

const DailySalesChart = () => {
  const dailySalesDummyData = [
    { date: "2025-01-01", sales: 12, revenue: 240 },
    { date: "2025-01-02", sales: 18, revenue: 310 },
    { date: "2025-01-03", sales: 25, revenue: 480 },
    { date: "2025-01-04", sales: 14, revenue: 220 },
    { date: "2025-01-05", sales: 30, revenue: 650 },
    { date: "2025-01-06", sales: 22, revenue: 410 },
    { date: "2025-01-07", sales: 27, revenue: 520 },
  ];

  return (
    <div className="border border-gray-200 rounded-lg p-6 shadow-lg">
      <h2 className="text-lg font-medium mb-4">
        Daily Sales <span className="text-primary">Data Chart</span>{" "}
        <span className="text-sm ml-1">(Past 7 Days)</span>
      </h2>
      <ResponsiveContainer width={"100%"} height={400}>
        <LineChart data={dailySalesDummyData}>
          <CartesianGrid
            strokeDasharray={"3 3"}
            vertical={true}
            horizontal={true}
          />
          <XAxis dataKey={"date"} stroke="#D1D5DB" />
          <YAxis yAxisId={"left"} stroke="#D1D5DB" />
          <YAxis yAxisId={"right"} orientation="right" stroke="#D1D5DB" />
          <Tooltip />
          <Legend />
          <Line
            yAxisId={"left"}
            type={"monotone"}
            dataKey={"sales"}
            stroke="#10B981"
            name="Sales"
          />
          <Line
            yAxisId={"right"}
            type={"monotone"}
            dataKey={"revenue"}
            stroke="#3B82F6"
            name="Revenue"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DashboardPage;
