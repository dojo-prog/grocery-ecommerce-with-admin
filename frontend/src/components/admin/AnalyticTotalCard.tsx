import { type LucideIcon } from "lucide-react";

interface AnalyticTotalCardProps {
  title: string;
  value: number | string;
  Icon: LucideIcon;
  color: string;
}

const AnalyticTotalCard = ({
  title,
  value,
  Icon,
  color,
}: AnalyticTotalCardProps) => {
  return (
    <div className="max-w-xs min-h-30 border border-gray-200 rounded-lg shadow-md bg-white flex transition-transform duration-200 hover:scale-103 hover:-translate-y-2">
      <div className="w-full h-full m-auto flex items-center justify-between p-4">
        <div className="flex-1 min-w-0 space-y-1">
          <p className="text-gray-500 capitalize">{title}</p>
          <h2 className="text-3xl font-semibold truncate w-full whitespace-nowrap overflow-hidden">
            {value}
          </h2>
        </div>
        <div className="w-15 h-15">
          <div
            className={`h-full aspect-square rounded-full flex items-center justify-center`}
            style={{ backgroundColor: color }}
          >
            <Icon className="text-white h-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticTotalCard;
