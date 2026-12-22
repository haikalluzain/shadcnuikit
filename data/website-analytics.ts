export interface AnalyticsStatItem {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export const ANALYTICS_TOP_STATS: AnalyticsStatItem[] = [
  { label: "Daily active users", value: "3,450", change: "+12.1%", positive: true },
  { label: "Weekly sessions", value: "1,342", change: "-9.8%", positive: false },
  { label: "Avg. session duration", value: "5.2 min", change: "+7.7%", positive: true },
  { label: "Conversion rate", value: "2.8%", change: "+4.3%", positive: true },
];

export const ANALYTICS_EARNING_DAYS = [
  { day: "Mon", sales: 245 },
  { day: "Tue", sales: 210 },
  { day: "Wed", sales: 259 },
  { day: "Thu", sales: 98 },
  { day: "Fri", sales: 140 },
  { day: "Sat", sales: 168 },
  { day: "Sun", sales: 348 },
];

export const ANALYTICS_EARNING_BREAKDOWN = [
  { id: "earnings", label: "Earnings", value: 545.69 },
  { id: "profit", label: "Profit", value: 256.34 },
  { id: "expense", label: "Expense", value: 74.19 },
  { id: "tax", label: "Tax", value: 23.1 },
] as const;

export const ANALYTICS_TICKETS_SERIES = [
  { status: "new", label: "New Tickets", tickets: 40, fill: "var(--color-new)" },
  { status: "open", label: "Open Tickets", tickets: 25, fill: "var(--color-open)" },
];

export const ANALYTICS_WEBSITE_METRICS = [
  { label: "Direct", value: "432" },
  { label: "Organic", value: "216" },
  { label: "Sessions", value: "29%" },
  { label: "Page views", value: "2.3K" },
  { label: "Leads", value: "1.6K" },
  { label: "Conversions", value: "8%" },
];

export const ANALYTICS_DAILY_SALES_SERIES = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 274, mobile: 240 },
];

export const ANALYTICS_COUNTRY_SALES = [
  {
    code: "us",
    country: "United States",
    change: 27.4,
    amount: "$1,999.00",
  },
  {
    code: "br",
    country: "Brazil",
    change: 20.1,
    amount: "$39.00",
  },
  {
    code: "in",
    country: "India",
    change: -5,
    amount: "$299.00",
  },
  {
    code: "au",
    country: "Australia",
    change: 10.9,
    amount: "$99.00",
  },
  {
    code: "fr",
    country: "France",
    change: 2.1,
    amount: "$39.00",
  },
  {
    code: "gr",
    country: "Greece",
    change: -0.1,
    amount: "$30.00",
  },
];

export const ANALYTICS_TOTAL_EARNING_SERIES = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

export const ANALYTICS_CAMPAIGN_STATES = [
  { id: "emails", label: "Emails", count: "1,503", change: -0.3 },
  { id: "opened", label: "Opened", count: "6,043", change: 2.1 },
  { id: "clicked", label: "Clicked", count: "600", change: -2.1 },
  { id: "subscribe", label: "Subscribe", count: "490", change: 8.5 },
  { id: "complaints", label: "Complaints", count: "490", change: 4.5 },
  { id: "unsubscribe", label: "Unsubscribe", count: "1,200", change: -0.5 },
] as const;
