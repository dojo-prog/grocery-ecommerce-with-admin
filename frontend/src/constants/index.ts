import {
  FlameIcon,
  HeadsetIcon,
  HeartIcon,
  HouseIcon,
  MegaphoneIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  TagsIcon,
  TruckIcon,
} from "lucide-react";

export const navItems = [
  { title: "Wishlist", icon: HeartIcon, path: "/" },
  { title: "My Cart", icon: ShoppingCartIcon, path: "/" },
];

export const subNavItems = [
  { title: "Home", icon: HouseIcon, path: "/" },
  { title: "Hot Deals", icon: FlameIcon, path: "/hot-deals" },
  { title: "New Products", icon: MegaphoneIcon, path: "/new-products" },
];

export const valuePropositions = [
  {
    icon: TagsIcon,
    title: "Best Prices & Deals",
    description: "Don't miss out daily amazing deals and prices",
  },
  {
    icon: TruckIcon,
    title: "Free delivery",
    description: "Do purchase over ₱3000 and get free delivery anywhere",
  },
  {
    icon: ShieldCheckIcon,
    title: "Hygienic Handling",
    description: "Items packed with strict hygiene for your peace of mind.",
  },
  {
    icon: HeadsetIcon,
    title: "24/7 Customer Support",
    description: "Need help? Our friendly support team is a message away.",
  },
];

export const contactNo = "5421-8888";
