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

const DashboardPage = () => {
  const { totalsData, fetchAnalytics, fetchingAnalytics } = useAnalyticStore();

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

  return (
    <div className="w-full">
      <h2 className="text-4xl font-semibold">
        Dashboard <span className="text-primary">Overview</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 my-5">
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
    </div>
  );
};

export default DashboardPage;
