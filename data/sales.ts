export type RevenuePeriod = "daily" | "weekly" | "monthly";

export interface RevenueDatum {
  label: string;
  range: string;
  desktop: number;
  mobile: number;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const SERIES_END_UTC = Date.UTC(2026, 10, 24);

function seededRandom(seed: number): number {
  const raw = 43758.5453 * Math.sin(12.9898 * seed);
  return raw - Math.floor(raw);
}

const RAW_DAILY_SERIES = Array.from({ length: 365 }, (_, idx) => {
  const date = new Date(SERIES_END_UTC - (364 - idx) * 86_400_000);
  const baseline = 220 + 40 * Math.sin(idx / 30) + 0.2 * idx;
  return {
    date,
    desktop: Math.round(baseline + (seededRandom(idx) - 0.5) * 260),
    mobile: Math.round(baseline - 20 + (seededRandom(idx + 500) - 0.5) * 240),
  };
});

function formatMonthDay(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
}

export const SALES_REVENUE_PERIODS: Record<
  RevenuePeriod,
  {
    label: string;
    description: string;
    barSize: number;
    tickInterval: number;
    data: RevenueDatum[];
  }
> = {
  daily: {
    label: "Daily",
    description: "Last 28 days",
    barSize: 12,
    tickInterval: 2,
    data: RAW_DAILY_SERIES.slice(-28).map((point) => ({
      label: formatMonthDay(point.date),
      range: formatMonthDay(point.date),
      desktop: point.desktop,
      mobile: point.mobile,
    })),
  },
  weekly: {
    label: "Weekly",
    description: "Last 12 weeks",
    barSize: 20,
    tickInterval: 0,
    data: Array.from({ length: 12 }, (_, idx) => {
      const weekOffset = 11 - idx;
      const slice = RAW_DAILY_SERIES.slice(
        RAW_DAILY_SERIES.length - (weekOffset + 1) * 7,
        RAW_DAILY_SERIES.length - weekOffset * 7
      );
      return {
        label: formatMonthDay(slice[0]!.date),
        range: `${formatMonthDay(slice[0]!.date)} - ${formatMonthDay(
          slice[slice.length - 1]!.date
        )}`,
        desktop: slice.reduce((sum, item) => sum + item.desktop, 0),
        mobile: slice.reduce((sum, item) => sum + item.mobile, 0),
      };
    }),
  },
  monthly: {
    label: "Monthly",
    description: "Last 12 months",
    barSize: 20,
    tickInterval: 0,
    data: (() => {
      const grouped = new Map<string, RevenueDatum>();
      for (const point of RAW_DAILY_SERIES) {
        const key = `${point.date.getUTCFullYear()}-${point.date.getUTCMonth()}`;
        const label = `${MONTHS[point.date.getUTCMonth()]} ${String(
          point.date.getUTCFullYear()
        ).slice(2)}`;
        const entry = grouped.get(key) ?? {
          label,
          range: label,
          desktop: 0,
          mobile: 0,
        };
        entry.desktop += point.desktop;
        entry.mobile += point.mobile;
        grouped.set(key, entry);
      }
      return [...grouped.values()].slice(-12);
    })(),
  },
};

export interface SalesKpiItem {
  id: string;
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export const SALES_KPI_ITEMS: SalesKpiItem[] = [
  {
    id: "balance",
    label: "Total Balance",
    value: "$103,045",
    change: "+3.6%",
    positive: true,
  },
  {
    id: "income",
    label: "Total Income",
    value: "$78,000",
    change: "+2.5%",
    positive: true,
  },
  {
    id: "expense",
    label: "Total Expense",
    value: "$15,010",
    change: "-6.0%",
    positive: false,
  },
  {
    id: "tax",
    label: "Total Sales Tax",
    value: "$9,090",
    change: "+5.0%",
    positive: true,
  },
];

export interface CustomerOrderPoint {
  month: string;
  orders: number;
}

export const SALES_CUSTOMER_ORDERS: CustomerOrderPoint[] = [
  { month: "May", orders: 1420 },
  { month: "Jun", orders: 1310 },
  { month: "Jul", orders: 1580 },
  { month: "Aug", orders: 1890 },
  { month: "Sep", orders: 1720 },
  { month: "Oct", orders: 2345 },
  { month: "Nov", orders: 2010 },
  { month: "Dec", orders: 2480 },
];

export interface CountrySalesMarker {
  code: string;
  name: string;
  sales: number;
  lng: number;
  lat: number;
  top?: boolean;
}

export const SALES_COUNTRY_MARKERS: CountrySalesMarker[] = [
  { code: "US", name: "United States", sales: 1245680, lng: -98, lat: 39, top: true },
  { code: "BR", name: "Brazil", sales: 684320, lng: -51, lat: -10, top: true },
  { code: "FI", name: "Finland", sales: 312450, lng: 26, lat: 64, top: true },
  { code: "BD", name: "Bangladesh", sales: 158970, lng: 90, lat: 23.7, top: true },
  { code: "FR", name: "France", sales: 248120, lng: 2.2, lat: 46.2 },
  { code: "IN", name: "India", sales: 192400, lng: 78.9, lat: 20.6 },
];

export interface SalesProductRankItem {
  id: number;
  image: string;
  name: string;
  sold: number;
}

export const SALES_BEST_SELLING_PRODUCTS: SalesProductRankItem[] = [
  { id: 1, image: "/images/products/01.jpeg", name: "Sports Shoes", sold: 316 },
  { id: 2, image: "/images/products/02.jpeg", name: "Black T-Shirt", sold: 274 },
  { id: 3, image: "/images/products/03.jpeg", name: "Jeans", sold: 195 },
  { id: 4, image: "/images/products/04.jpeg", name: "Red Sneakers", sold: 402 },
  { id: 5, image: "/images/products/05.jpeg", name: "Red Scarf", sold: 280 },
  { id: 6, image: "/images/products/06.jpeg", name: "Kitchen Accessory", sold: 150 },
  {
    id: 7,
    image: "/images/products/07.jpeg",
    name: "Urban Electric City Bike",
    sold: 132,
  },
  { id: 8, image: "/images/products/01.jpeg", name: "Relaxed Fit Hoodie", sold: 118 },
  {
    id: 9,
    image: "/images/products/02.jpeg",
    name: "Premium Cotton T-Shirt",
    sold: 104,
  },
];

export type TrackOrderStatusType =
  | "new-order"
  | "in-progress"
  | "on-hold"
  | "completed"
  | "return";

export interface TrackOrderRecord {
  id: string;
  customerName: string;
  items: number;
  amount: number;
  paymentMethod: string;
  status: TrackOrderStatusType;
}

export const TRACK_ORDER_SUMMARY = [
  { label: "New Order", value: "43", change: "0.5%", positive: true, progress: 44 },
  { label: "On Progress", value: "12", change: "0.3%", positive: false, progress: 12 },
  { label: "Completed", value: "40", change: "0.5%", positive: true, progress: 41 },
  { label: "Return", value: "2", change: "0.5%", positive: false, progress: 2 },
] as const;

export const TRACK_ORDER_ROWS: TrackOrderRecord[] = [
  {
    id: "1083",
    customerName: "Marvin Dekidis",
    items: 2,
    amount: 34.5,
    paymentMethod: "E-Wallet",
    status: "new-order",
  },
  {
    id: "1082",
    customerName: "Carter Lipshitz",
    items: 6,
    amount: 60.5,
    paymentMethod: "Bank Transfer",
    status: "in-progress",
  },
  {
    id: "1081",
    customerName: "Addison Philips",
    items: 3,
    amount: 47.5,
    paymentMethod: "E-Wallet",
    status: "new-order",
  },
  {
    id: "1079",
    customerName: "Craig Siphron",
    items: 15,
    amount: 89.8,
    paymentMethod: "Bank Transfer",
    status: "on-hold",
  },
  {
    id: "1078",
    customerName: "Emma Johnson",
    items: 4,
    amount: 120.75,
    paymentMethod: "Credit Card",
    status: "completed",
  },
  {
    id: "1077",
    customerName: "Michael Smith",
    items: 8,
    amount: 210.5,
    paymentMethod: "PayPal",
    status: "completed",
  },
  {
    id: "1076",
    customerName: "Sarah Williams",
    items: 1,
    amount: 25.99,
    paymentMethod: "E-Wallet",
    status: "in-progress",
  },
  {
    id: "1075",
    customerName: "James Brown",
    items: 3,
    amount: 78.45,
    paymentMethod: "Bank Transfer",
    status: "return",
  },
  {
    id: "1074",
    customerName: "David Miller",
    items: 5,
    amount: 145.2,
    paymentMethod: "Credit Card",
    status: "new-order",
  },
  {
    id: "1073",
    customerName: "Jennifer Davis",
    items: 2,
    amount: 67.8,
    paymentMethod: "PayPal",
    status: "in-progress",
  },
  {
    id: "1072",
    customerName: "Robert Wilson",
    items: 7,
    amount: 198.35,
    paymentMethod: "Bank Transfer",
    status: "completed",
  },
  {
    id: "1071",
    customerName: "Lisa Anderson",
    items: 4,
    amount: 112.9,
    paymentMethod: "E-Wallet",
    status: "on-hold",
  },
  {
    id: "1070",
    customerName: "Thomas Taylor",
    items: 9,
    amount: 245.75,
    paymentMethod: "Credit Card",
    status: "new-order",
  },
  {
    id: "1069",
    customerName: "Patricia Moore",
    items: 3,
    amount: 87.6,
    paymentMethod: "Bank Transfer",
    status: "return",
  },
  {
    id: "1068",
    customerName: "Christopher White",
    items: 6,
    amount: 156.4,
    paymentMethod: "PayPal",
    status: "completed",
  },
  {
    id: "1067",
    customerName: "Elizabeth Harris",
    items: 2,
    amount: 54.25,
    paymentMethod: "E-Wallet",
    status: "in-progress",
  },
];
