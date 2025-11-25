import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface HeaderItemProps {
  title: string;
  Icon: LucideIcon;
  path: string;
  badgeValue?: number;
  iconSize?: number;
  showBadge?: boolean;
  containerStyles?: string;
  iconStyles?: string;
  textStyles?: string;
}

const HeaderItem = ({
  title,
  Icon,
  path,
  badgeValue = 0,
  iconSize = 26,
  showBadge = true,
  containerStyles,
  iconStyles,
  textStyles,
}: HeaderItemProps) => {
  return (
    <div>
      <Link key={title} to={path} className="flex items-center space-x-1 group">
        <div className={`relative ${containerStyles}`}>
          <div
            className={`text-gray-500 group-hover:text-black mr-1 ${iconStyles}`}
          >
            <Icon size={iconSize} />
          </div>

          {showBadge && (
            <div
              className={`absolute -top-1 -right-1 bg-primary w-4.5 h-4.5 border-2 border-white rounded-full flex items-center justify-center`}
            >
              <p className="text-[10px] text-white font-semibold">
                {badgeValue}
              </p>
            </div>
          )}
        </div>
        <p
          className={`hidden sm:block text-gray-500 group-hover:text-black whitespace-nowrap ${textStyles}`}
        >
          {title}
        </p>
      </Link>
    </div>
  );
};

export default HeaderItem;
