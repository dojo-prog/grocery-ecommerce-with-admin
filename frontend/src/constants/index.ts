import {
  BoxesIcon,
  ClockCheckIcon,
  FlameIcon,
  HeadsetIcon,
  HouseIcon,
  LayoutDashboardIcon,
  LayoutListIcon,
  MailIcon,
  MapPinHouseIcon,
  MegaphoneIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TagsIcon,
  TruckIcon,
} from "lucide-react";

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
    description: "Items guaranteed to be packed with strict hygiene.",
  },
  {
    icon: HeadsetIcon,
    title: "24/7 Customer Support",
    description: "Need help? We're a message away.",
  },
];

export const footerMainValues = [
  { key: "Address", value: "1234 Malapit Lang To St.", icon: MapPinHouseIcon },
  { key: "Call Us", value: "5421-8888", icon: PhoneIcon },
  { key: "Email", value: "dojo@email.com", icon: MailIcon },
  {
    key: "Work hours",
    value: "6:00 - 20:00, Monday - Saturday",
    icon: ClockCheckIcon,
  },
];

export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { text: "Home", url: "#" },
      { text: "Best Sellers", url: "#" },
      { text: "Offers & Deals", url: "#" },
      { text: "Contact Us", url: "#" },
      { text: "FAQs", url: "#" },
    ],
  },
  {
    title: "Need help?",
    links: [
      { text: "Delivery Information", url: "#" },
      { text: "Return & Refund Policy", url: "#" },
      { text: "Payment Methods", url: "#" },
      { text: "Track your Order", url: "#" },
      { text: "Contact Us", url: "#" },
    ],
  },
  {
    title: "Follow Us",
    links: [
      { text: "Instagram", url: "#" },
      { text: "Twitter", url: "#" },
      { text: "Facebook", url: "#" },
      { text: "YouTube", url: "#" },
    ],
  },
];

export const adminSidebarTabs = [
  { title: "Dashboard", icon: LayoutDashboardIcon, path: "/seller" },
  { title: "Product List", icon: LayoutListIcon, path: "/seller/product-list" },
  { title: "Orders", icon: BoxesIcon, path: "/seller/orders" },
];

export const contactNo = "5421-8888";

export const orderStatus = [
  {
    key: "processing",
    description: "Your order is being reviewed and confirmed",
    color: "#FACC15",
    color10: "#FACC151A",
  },
  {
    key: "packing",
    description: "Your items are being carefully packed",
    color: "#38B2AC",
    color10: "#38B2AC1A",
  },
  {
    key: "shipped",
    description: "Your order is on its way to you",
    color: "#F56565",
    color10: "#F565651A",
  },
  {
    key: "delivered",
    description: "Your order has arrived successfully",
    color: "#9F7AEA",
    color10: "#9F7AEA1A",
  },
];
