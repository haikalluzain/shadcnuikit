export interface EcommerceKpiStat {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: "dollar" | "repeat" | "users" | "trending";
}

export const ECOMMERCE_KPI_STATS: EcommerceKpiStat[] = [
  {
    title: "Revenue",
    value: "$15,231.89",
    change: "+65%",
    positive: true,
    icon: "dollar",
  },
  {
    title: "MRR",
    value: "$34.1K",
    change: "+6.1%",
    positive: true,
    icon: "repeat",
  },
  {
    title: "Active Users",
    value: "500.1K",
    change: "+19.2%",
    positive: true,
    icon: "users",
  },
  {
    title: "User Growth",
    value: "11.3%",
    change: "-1.2%",
    positive: false,
    icon: "trending",
  },
];

export const ECOMMERCE_REVENUE_SERIES = [
  { month: "Jan", desktop: 190, mobile: 180 },
  { month: "Feb", desktop: 250, mobile: 200 },
  { month: "Mar", desktop: 240, mobile: 120 },
  { month: "Apr", desktop: 120, mobile: 190 },
  { month: "May", desktop: 110, mobile: 130 },
  { month: "Jun", desktop: 250, mobile: 140 },
];

export const ECOMMERCE_RETURN_RATE_SERIES = [
  { month: "Jan", returning: 186, new: 80 },
  { month: "Feb", returning: 305, new: 200 },
  { month: "Mar", returning: 237, new: 120 },
  { month: "Apr", returning: 473, new: 190 },
  { month: "May", returning: 409, new: 130 },
  { month: "Jun", returning: 514, new: 140 },
  { month: "Jul", returning: 237, new: 120 },
  { month: "Aug", returning: 473, new: 190 },
  { month: "Sep", returning: 409, new: 130 },
  { month: "Oct", returning: 514, new: 300 },
  { month: "Nov", returning: 390, new: 240 },
  { month: "Dec", returning: 700, new: 460 },
];

export interface SalesLocationItem {
  country: string;
  percentage: number;
  value: number;
  change: number;
}

export const ECOMMERCE_SALES_BY_LOCATION: SalesLocationItem[] = [
  { country: "Canada", percentage: 85, value: 1275000, change: 5.2 },
  { country: "Greenland", percentage: 80, value: 1200000, change: 7.8 },
  { country: "Russia", percentage: 63, value: 945000, change: -2.1 },
  { country: "China", percentage: 60, value: 900000, change: 3.4 },
  { country: "Australia", percentage: 45, value: 675000, change: 1.2 },
  { country: "Greece", percentage: 40, value: 475000, change: 1 },
  { country: "Germany", percentage: 30, value: 410000, change: 2.4 },
  { country: "Brazil", percentage: 26, value: 360000, change: -0.8 },
];

export type VisitSourceKey = "direct" | "social" | "email" | "referrals" | "other";

export interface VisitSourceItem {
  source: VisitSourceKey;
  visitors: number;
  fill: string;
}

export const ECOMMERCE_VISIT_SOURCES: VisitSourceItem[] = [
  { source: "direct", visitors: 287, fill: "var(--color-direct)" },
  { source: "social", visitors: 275, fill: "var(--color-social)" },
  { source: "email", visitors: 200, fill: "var(--color-email)" },
  { source: "referrals", visitors: 190, fill: "var(--color-referrals)" },
  { source: "other", visitors: 173, fill: "var(--color-other)" },
];

export const ECOMMERCE_REVIEW_BREAKDOWN = [
  { stars: 5, count: 4000 },
  { stars: 4, count: 2100 },
  { stars: 3, count: 800 },
  { stars: 2, count: 631 },
  { stars: 1, count: 344 },
];

export type RecentOrderStatus = "paid" | "success" | "processing" | "failed";

export interface RecentOrderRecord {
  id: number;
  customer: {
    name: string;
    image: string;
  };
  product: {
    name: string;
  };
  amount: number;
  status: RecentOrderStatus;
}

const LOCAL_AVATARS = [
  "/avatars/toby.jpg",
  "/avatars/jackson.jpg",
  "/avatars/hally.jpg",
  "/avatars/sofia.jpg",
];

export const ECOMMERCE_RECENT_ORDERS: RecentOrderRecord[] = [
  { id: 1023, customer: { name: "Theodore Bell", image: LOCAL_AVATARS[0]! }, product: { name: "Tire Doodad" }, amount: 300, status: "processing" },
  { id: 2045, customer: { name: "Amelia Grant", image: LOCAL_AVATARS[2]! }, product: { name: "Engine Kit" }, amount: 450, status: "paid" },
  { id: 3067, customer: { name: "Eleanor Ward", image: LOCAL_AVATARS[3]! }, product: { name: "Brake Pad" }, amount: 200, status: "success" },
  { id: 4089, customer: { name: "Henry Carter", image: LOCAL_AVATARS[1]! }, product: { name: "Fuel Pump" }, amount: 500, status: "processing" },
  { id: 5102, customer: { name: "Olivia Harris", image: LOCAL_AVATARS[2]! }, product: { name: "Steering Wheel" }, amount: 350, status: "failed" },
  { id: 6123, customer: { name: "James Robinson", image: LOCAL_AVATARS[0]! }, product: { name: "Air Filter" }, amount: 180, status: "paid" },
  { id: 7145, customer: { name: "Sophia Martinez", image: LOCAL_AVATARS[3]! }, product: { name: "Oil Filter" }, amount: 220, status: "success" },
  { id: 8167, customer: { name: "Liam Thompson", image: LOCAL_AVATARS[1]! }, product: { name: "Radiator Cap" }, amount: 290, status: "processing" },
  { id: 9189, customer: { name: "Emma Wilson", image: LOCAL_AVATARS[2]! }, product: { name: "Spark Plug" }, amount: 150, status: "success" },
  { id: 10211, customer: { name: "Noah Davis", image: LOCAL_AVATARS[0]! }, product: { name: "Transmission Fluid" }, amount: 120, status: "paid" },
  { id: 11233, customer: { name: "Ava Johnson", image: LOCAL_AVATARS[3]! }, product: { name: "Battery Terminal" }, amount: 85, status: "processing" },
  { id: 12255, customer: { name: "William Brown", image: LOCAL_AVATARS[1]! }, product: { name: "Alternator" }, amount: 420, status: "failed" },
  { id: 13277, customer: { name: "Charlotte Miller", image: LOCAL_AVATARS[2]! }, product: { name: "Timing Belt" }, amount: 380, status: "success" },
  { id: 14299, customer: { name: "Benjamin Taylor", image: LOCAL_AVATARS[0]! }, product: { name: "Shock Absorber" }, amount: 550, status: "processing" },
  { id: 15321, customer: { name: "Mia Anderson", image: LOCAL_AVATARS[3]! }, product: { name: "Windshield Wiper" }, amount: 95, status: "paid" },
  { id: 16343, customer: { name: "Elijah Thomas", image: LOCAL_AVATARS[1]! }, product: { name: "Headlight Assembly" }, amount: 320, status: "success" },
];

export interface BestSellingProductRecord {
  id: number;
  image: string;
  name: string;
  price: number;
  sold: number;
  sales: number;
}

export const ECOMMERCE_BEST_SELLING_PRODUCTS: BestSellingProductRecord[] = [
  { id: 1, image: "/images/products/01.jpeg", name: "Sports Shoes", price: 316, sold: 316, sales: 10 },
  { id: 2, image: "/images/products/02.jpeg", name: "Black T-Shirt", price: 274, sold: 274, sales: 20 },
  { id: 3, image: "/images/products/03.jpeg", name: "Jeans", price: 195, sold: 195, sales: 15 },
  { id: 4, image: "/images/products/04.jpeg", name: "Red Sneakers", price: 402, sold: 402, sales: 40 },
  { id: 5, image: "/images/products/05.jpeg", name: "Red Scarf", price: 280, sold: 280, sales: 37 },
  { id: 6, image: "/images/products/06.jpeg", name: "Kitchen Accessory", price: 150, sold: 150, sales: 18 },
  { id: 7, image: "/images/products/07.jpeg", name: "Bicycle", price: 316, sold: 316, sales: 25 },
  { id: 8, image: "/images/products/01.jpeg", name: "Sports Shoes", price: 290, sold: 290, sales: 12 },
];
