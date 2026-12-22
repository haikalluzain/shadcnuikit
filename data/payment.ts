export interface PaymentBalance {
  id: string;
  name: string;
  flag: string;
  amount: string;
  currency: string;
  caption: string;
}

export interface RecentPaymentItem {
  id: string;
  description: string;
  status: string;
  date: string;
  amountFormatted: string;
  direction: "in" | "out";
}

export interface ExchangeRatePoint {
  date: string;
  rate: number;
}

export interface CurrencyOption {
  value: string;
  label: string;
  flag: string;
  usdMultiplier: number;
}

export type TransactionStatus = "completed" | "pending" | "failed";
export type TransactionType = "payment" | "withdrawal";

export interface PaymentTransaction {
  id: number;
  date: string;
  description: string;
  status: TransactionStatus;
  amount: number;
  type: TransactionType;
}

export const PAYMENT_TOTAL_FUNDS = "1,740.30 USD";

export const PAYMENT_BALANCES: PaymentBalance[] = [
  {
    id: "usd",
    name: "US Dollar",
    flag: "🇺🇸",
    amount: "1,240.30",
    currency: "USD",
    caption: "Available to withdraw",
  },
  {
    id: "eur",
    name: "Euro",
    flag: "🇪🇺",
    amount: "500.00",
    currency: "EUR",
    caption: "Available to withdraw",
  },
  {
    id: "gbp",
    name: "British Pound",
    flag: "🇬🇧",
    amount: "0.00",
    currency: "GBP",
    caption: "No funds yet",
  },
];

export const RECENT_PAYMENT_TRANSACTIONS: RecentPaymentItem[] = [
  {
    id: "6",
    description: "Withdrawal to JP Morgan Chase (1133)",
    status: "Completed",
    date: "20 Aug 2025",
    amountFormatted: "-3,420.00 USD",
    direction: "out",
  },
  {
    id: "7",
    description: "Payment from Stripe",
    status: "Completed",
    date: "18 Aug 2025",
    amountFormatted: "+2,345.75 USD",
    direction: "in",
  },
  {
    id: "1",
    description: "Withdrawal to JP Morgan Chase (0440)",
    status: "Completed",
    date: "16 Aug 2025",
    amountFormatted: "-1,275.79 USD",
    direction: "out",
  },
  {
    id: "2",
    description: "Withdrawal to Citibank (2290)",
    status: "Completed",
    date: "5 Aug 2025",
    amountFormatted: "-202.99 USD",
    direction: "out",
  },
  {
    id: "3",
    description: "Withdrawal to Bank of America (3311)",
    status: "Completed",
    date: "5 Aug 2025",
    amountFormatted: "-1,272.30 USD",
    direction: "out",
  },
  {
    id: "4",
    description: "Payment from Paddle",
    status: "Completed",
    date: "4 Aug 2025",
    amountFormatted: "+5,651.56 USD",
    direction: "in",
  },
  {
    id: "5",
    description: "Withdrawal to HSBC (5522)",
    status: "Completed",
    date: "4 Aug 2025",
    amountFormatted: "-1,679.35 USD",
    direction: "out",
  },
];

export const EXCHANGE_CURRENCIES: CurrencyOption[] = [
  { value: "eur", label: "EUR", flag: "🇪🇺", usdMultiplier: 1.0912 },
  { value: "usd", label: "USD", flag: "🇺🇸", usdMultiplier: 1.0 },
  { value: "gbp", label: "GBP", flag: "🇬🇧", usdMultiplier: 1.274 },
  { value: "jpy", label: "JPY", flag: "🇯🇵", usdMultiplier: 0.0066 },
  { value: "cad", label: "CAD", flag: "🇨🇦", usdMultiplier: 0.728 },
  { value: "aud", label: "AUD", flag: "🇦🇺", usdMultiplier: 0.659 },
];

const RAW_FX_POINTS: Array<{ date: string; desktop: number; mobile: number }> = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-02", desktop: 97, mobile: 180 },
  { date: "2024-04-03", desktop: 167, mobile: 120 },
  { date: "2024-04-04", desktop: 242, mobile: 260 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
  { date: "2024-04-06", desktop: 301, mobile: 340 },
  { date: "2024-04-07", desktop: 245, mobile: 180 },
  { date: "2024-04-08", desktop: 409, mobile: 320 },
  { date: "2024-04-09", desktop: 59, mobile: 110 },
  { date: "2024-04-10", desktop: 261, mobile: 190 },
  { date: "2024-04-11", desktop: 327, mobile: 350 },
  { date: "2024-04-12", desktop: 292, mobile: 210 },
  { date: "2024-04-13", desktop: 342, mobile: 380 },
  { date: "2024-04-14", desktop: 137, mobile: 220 },
  { date: "2024-04-15", desktop: 120, mobile: 170 },
  { date: "2024-04-16", desktop: 138, mobile: 190 },
  { date: "2024-04-17", desktop: 446, mobile: 360 },
  { date: "2024-04-18", desktop: 364, mobile: 410 },
  { date: "2024-04-19", desktop: 243, mobile: 180 },
  { date: "2024-04-20", desktop: 89, mobile: 150 },
  { date: "2024-04-21", desktop: 137, mobile: 200 },
  { date: "2024-04-22", desktop: 224, mobile: 170 },
  { date: "2024-04-23", desktop: 138, mobile: 230 },
  { date: "2024-04-24", desktop: 387, mobile: 290 },
  { date: "2024-04-25", desktop: 215, mobile: 250 },
  { date: "2024-04-26", desktop: 75, mobile: 130 },
  { date: "2024-04-27", desktop: 383, mobile: 420 },
  { date: "2024-04-28", desktop: 122, mobile: 180 },
  { date: "2024-04-29", desktop: 315, mobile: 240 },
  { date: "2024-04-30", desktop: 454, mobile: 380 },
  { date: "2024-05-01", desktop: 165, mobile: 220 },
  { date: "2024-05-02", desktop: 293, mobile: 310 },
  { date: "2024-05-03", desktop: 247, mobile: 190 },
  { date: "2024-05-04", desktop: 385, mobile: 420 },
  { date: "2024-05-05", desktop: 481, mobile: 390 },
  { date: "2024-05-06", desktop: 498, mobile: 520 },
  { date: "2024-05-07", desktop: 388, mobile: 300 },
  { date: "2024-05-08", desktop: 149, mobile: 210 },
  { date: "2024-05-09", desktop: 227, mobile: 180 },
  { date: "2024-05-10", desktop: 293, mobile: 330 },
  { date: "2024-05-11", desktop: 335, mobile: 270 },
  { date: "2024-05-12", desktop: 197, mobile: 240 },
  { date: "2024-05-13", desktop: 197, mobile: 160 },
  { date: "2024-05-14", desktop: 448, mobile: 490 },
  { date: "2024-05-15", desktop: 473, mobile: 380 },
  { date: "2024-05-16", desktop: 338, mobile: 400 },
  { date: "2024-05-17", desktop: 499, mobile: 420 },
  { date: "2024-05-18", desktop: 315, mobile: 350 },
  { date: "2024-05-19", desktop: 235, mobile: 180 },
  { date: "2024-05-20", desktop: 177, mobile: 230 },
  { date: "2024-05-21", desktop: 82, mobile: 140 },
  { date: "2024-05-22", desktop: 81, mobile: 120 },
  { date: "2024-05-23", desktop: 252, mobile: 290 },
  { date: "2024-05-24", desktop: 294, mobile: 220 },
  { date: "2024-05-25", desktop: 201, mobile: 250 },
  { date: "2024-05-26", desktop: 213, mobile: 170 },
  { date: "2024-05-27", desktop: 420, mobile: 460 },
  { date: "2024-05-28", desktop: 233, mobile: 190 },
  { date: "2024-05-29", desktop: 78, mobile: 130 },
  { date: "2024-05-30", desktop: 340, mobile: 280 },
  { date: "2024-05-31", desktop: 178, mobile: 230 },
  { date: "2024-06-01", desktop: 178, mobile: 200 },
  { date: "2024-06-02", desktop: 470, mobile: 410 },
  { date: "2024-06-03", desktop: 103, mobile: 160 },
  { date: "2024-06-04", desktop: 439, mobile: 380 },
  { date: "2024-06-05", desktop: 88, mobile: 140 },
  { date: "2024-06-06", desktop: 294, mobile: 250 },
  { date: "2024-06-07", desktop: 323, mobile: 370 },
  { date: "2024-06-08", desktop: 385, mobile: 320 },
  { date: "2024-06-09", desktop: 438, mobile: 480 },
  { date: "2024-06-10", desktop: 155, mobile: 200 },
  { date: "2024-06-11", desktop: 92, mobile: 150 },
  { date: "2024-06-12", desktop: 492, mobile: 420 },
  { date: "2024-06-13", desktop: 81, mobile: 130 },
  { date: "2024-06-14", desktop: 426, mobile: 380 },
  { date: "2024-06-15", desktop: 307, mobile: 350 },
  { date: "2024-06-16", desktop: 371, mobile: 310 },
  { date: "2024-06-17", desktop: 475, mobile: 520 },
  { date: "2024-06-18", desktop: 107, mobile: 170 },
  { date: "2024-06-19", desktop: 341, mobile: 290 },
  { date: "2024-06-20", desktop: 408, mobile: 450 },
  { date: "2024-06-21", desktop: 169, mobile: 210 },
  { date: "2024-06-22", desktop: 317, mobile: 270 },
  { date: "2024-06-23", desktop: 480, mobile: 530 },
  { date: "2024-06-24", desktop: 132, mobile: 180 },
  { date: "2024-06-25", desktop: 141, mobile: 190 },
  { date: "2024-06-26", desktop: 434, mobile: 380 },
  { date: "2024-06-27", desktop: 448, mobile: 490 },
  { date: "2024-06-28", desktop: 149, mobile: 200 },
  { date: "2024-06-29", desktop: 103, mobile: 160 },
  { date: "2024-06-30", desktop: 446, mobile: 400 },
];

export const BASE_EXCHANGE_RATE_SERIES: ExchangeRatePoint[] =
  RAW_FX_POINTS.reduce<ExchangeRatePoint[]>((acc, item) => {
    const prev = acc.length ? acc[acc.length - 1].rate : 1.1;
    const next = prev + (item.desktop - item.mobile) / 20000;
    acc.push({ date: item.date, rate: Number(next.toFixed(4)) });
    return acc;
  }, []);

export const LATEST_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 1,
    date: "2026-08-19",
    description: "Payment from Stripe",
    status: "completed",
    amount: 2345.75,
    type: "payment",
  },
  {
    id: 2,
    date: "2026-08-16",
    description: "Withdrawal to JP Morgan Chase (0440)",
    status: "completed",
    amount: -1275.79,
    type: "withdrawal",
  },
  {
    id: 3,
    date: "2026-08-14",
    description: "Payment from Paddle",
    status: "completed",
    amount: 5651.56,
    type: "payment",
  },
  {
    id: 4,
    date: "2026-08-12",
    description: "Withdrawal to Bank of America (3311)",
    status: "pending",
    amount: -1272.3,
    type: "withdrawal",
  },
  {
    id: 5,
    date: "2026-08-09",
    description: "Payment from Shopify Payouts",
    status: "completed",
    amount: 1820.4,
    type: "payment",
  },
  {
    id: 6,
    date: "2026-08-07",
    description: "Withdrawal to HSBC (5522)",
    status: "completed",
    amount: -1679.35,
    type: "withdrawal",
  },
  {
    id: 7,
    date: "2026-08-05",
    description: "Withdrawal to Citibank (2290)",
    status: "failed",
    amount: -202.99,
    type: "withdrawal",
  },
  {
    id: 8,
    date: "2026-08-03",
    description: "Payment from PayPal",
    status: "completed",
    amount: 980.25,
    type: "payment",
  },
  {
    id: 9,
    date: "2026-07-31",
    description: "Withdrawal to JP Morgan Chase (1133)",
    status: "completed",
    amount: -3420,
    type: "withdrawal",
  },
  {
    id: 10,
    date: "2026-07-29",
    description: "Payment from Lemon Squeezy",
    status: "pending",
    amount: 1145.9,
    type: "payment",
  },
  {
    id: 11,
    date: "2026-07-27",
    description: "Withdrawal to Wells Fargo (7810)",
    status: "completed",
    amount: -540,
    type: "withdrawal",
  },
  {
    id: 12,
    date: "2026-07-25",
    description: "Payment from Gumroad",
    status: "completed",
    amount: 312.6,
    type: "payment",
  },
];

export const UPCOMING_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 101,
    date: "2026-08-24",
    description: "Scheduled withdrawal to JP Morgan Chase (0440)",
    status: "pending",
    amount: -2150,
    type: "withdrawal",
  },
  {
    id: 102,
    date: "2026-08-28",
    description: "Expected payout from Paddle",
    status: "pending",
    amount: 4980.1,
    type: "payment",
  },
  {
    id: 103,
    date: "2026-09-01",
    description: "Scheduled withdrawal to HSBC (5522)",
    status: "pending",
    amount: -900,
    type: "withdrawal",
  },
];
