import type { LucideIcon } from "lucide-react";

interface ProfileItemProps {
  title: string;
  Icon: LucideIcon;
  onClick: () => void;
}
const ProfileItem = ({ title, Icon, onClick }: ProfileItemProps) => {
  return (
    <button
      className="w-full py-2 text-sm inline-flex items-center justify-center capitalize transition-colors hover:bg-gray-100 truncate cursor-pointer"
      onClick={onClick}
    >
      <Icon size={16} className="mr-2" />
      {title}
    </button>
  );
};

export default ProfileItem;
