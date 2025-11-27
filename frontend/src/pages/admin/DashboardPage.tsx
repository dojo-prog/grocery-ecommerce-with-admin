import {
  AppleIcon,
  PackagePlusIcon,
  PhilippinePesoIcon,
  UserIcon,
} from "lucide-react";
import AnalyticTotalCard from "../../components/admin/AnalyticTotalCard";
import formatMoney from "../../utils/formatMoney";

const DashboardPage = () => {
  const totals = [
    {
      title: "Total Revenue",
      value: formatMoney(1231231),
      Icon: PhilippinePesoIcon,
      color: "#277FFF",
    },
    {
      title: "Total Orders",
      value: 123,
      Icon: PackagePlusIcon,
      color: "#277FFF",
    },
    {
      title: "Products",
      value: 32,
      Icon: AppleIcon,
      color: "#277FFF",
    },
    {
      title: "Customers",
      value: 15,
      Icon: UserIcon,
      color: "#277FFF",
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
