export type PendingInvoiceBarPoint = {
  date: string;
  desktop: number;
};

export const PENDING_INVOICE_BARS: PendingInvoiceBarPoint[] = [
  { date: "2024-04-01", desktop: 222 },
  { date: "2024-04-02", desktop: 97 },
  { date: "2024-04-03", desktop: 167 },
  { date: "2024-04-04", desktop: 242 },
  { date: "2024-04-05", desktop: 373 },
  { date: "2024-04-06", desktop: 301 },
  { date: "2024-04-07", desktop: 245 },
  { date: "2024-04-08", desktop: 409 },
  { date: "2024-04-09", desktop: 59 },
  { date: "2024-04-10", desktop: 261 },
  { date: "2024-04-11", desktop: 327 },
  { date: "2024-04-12", desktop: 292 },
  { date: "2024-04-13", desktop: 342 },
  { date: "2024-04-14", desktop: 137 },
  { date: "2024-04-15", desktop: 120 },
  { date: "2024-04-16", desktop: 138 },
  { date: "2024-04-17", desktop: 446 },
  { date: "2024-04-18", desktop: 364 },
  { date: "2024-04-19", desktop: 243 },
  { date: "2024-04-20", desktop: 89 },
  { date: "2024-04-21", desktop: 137 },
  { date: "2024-04-22", desktop: 224 },
  { date: "2024-04-23", desktop: 138 },
  { date: "2024-04-24", desktop: 387 },
  { date: "2024-04-25", desktop: 215 },
  { date: "2024-04-26", desktop: 75 },
  { date: "2024-04-27", desktop: 383 },
  { date: "2024-04-28", desktop: 122 },
  { date: "2024-04-29", desktop: 315 },
  { date: "2024-04-30", desktop: 454 },
  { date: "2024-05-01", desktop: 165 },
  { date: "2024-05-02", desktop: 293 },
  { date: "2024-05-03", desktop: 247 },
  { date: "2024-05-04", desktop: 385 },
  { date: "2024-05-05", desktop: 481 },
  { date: "2024-05-06", desktop: 498 },
  { date: "2024-05-07", desktop: 388 },
  { date: "2024-05-08", desktop: 149 },
  { date: "2024-05-09", desktop: 227 },
  { date: "2024-05-10", desktop: 293 },
  { date: "2024-05-11", desktop: 335 },
  { date: "2024-05-12", desktop: 197 },
  { date: "2024-05-13", desktop: 197 },
  { date: "2024-05-14", desktop: 448 },
  { date: "2024-05-15", desktop: 473 },
  { date: "2024-05-16", desktop: 338 },
  { date: "2024-05-17", desktop: 499 },
  { date: "2024-05-18", desktop: 315 },
];

export type IncomeSourceItem = {
  name: string;
  amount: number;
  color: string;
};

export const INCOME_SOURCES: IncomeSourceItem[] = [
  { name: "Rental", amount: 35000, color: "var(--primary)" },
  {
    name: "Investments",
    amount: 24000,
    color: "color-mix(in oklab, var(--primary) 75%, transparent)",
  },
  {
    name: "Business",
    amount: 18000,
    color: "color-mix(in oklab, var(--primary) 55%, transparent)",
  },
  {
    name: "Freelance",
    amount: 9000,
    color: "color-mix(in oklab, var(--primary) 38%, transparent)",
  },
  {
    name: "Dividends",
    amount: 4000,
    color: "color-mix(in oklab, var(--primary) 24%, transparent)",
  },
  {
    name: "Royalties",
    amount: 2000,
    color: "color-mix(in oklab, var(--primary) 14%, transparent)",
  },
];

export type MonthlyExpensePoint = {
  month: string;
  expenses: number;
};

export const MONTHLY_EXPENSES: MonthlyExpensePoint[] = [
  { month: "Jun", expenses: 21800 },
  { month: "Jul", expenses: 24300 },
  { month: "Aug", expenses: 22950 },
  { month: "Sep", expenses: 25600 },
  { month: "Oct", expenses: 27990 },
  { month: "Nov", expenses: 26450 },
];

export type SpendingSummaryItem = {
  category: "food" | "grocery" | "shopping" | "transport";
  amount: number;
};

export const SPENDING_SUMMARY: SpendingSummaryItem[] = [
  { category: "food", amount: 12696 },
  { category: "grocery", amount: 8464 },
  { category: "shopping", amount: 3439 },
  { category: "transport", amount: 1851 },
];

export type FinanceTransactionIcon =
  | "user"
  | "shopping-cart"
  | "coffee"
  | "car"
  | "book-open"
  | "briefcase";

export type FinanceTransactionItem = {
  id: number;
  description: string;
  date: string;
  type: "Income" | "Expenses";
  amount: number;
  icon: FinanceTransactionIcon;
};

export const FINANCE_TRANSACTIONS: FinanceTransactionItem[] = [
  {
    id: 1,
    description: "Samantha William",
    date: "Nov 24, 2026 · 10:15 AM",
    type: "Income",
    amount: 1640.26,
    icon: "user",
  },
  {
    id: 2,
    description: "Grocery at Shop",
    date: "Nov 23, 2026 · 6:45 PM",
    type: "Expenses",
    amount: -72.64,
    icon: "shopping-cart",
  },
  {
    id: 3,
    description: "Coffee",
    date: "Nov 22, 2026 · 8:30 AM",
    type: "Expenses",
    amount: -8.65,
    icon: "coffee",
  },
  {
    id: 4,
    description: "Karen Smith",
    date: "Nov 20, 2026 · 3:50 PM",
    type: "Income",
    amount: 842.5,
    icon: "user",
  },
  {
    id: 5,
    description: "Transportation",
    date: "Nov 18, 2026 · 5:20 PM",
    type: "Expenses",
    amount: -18.52,
    icon: "car",
  },
  {
    id: 6,
    description: "Online Course Purchase",
    date: "Nov 15, 2026 · 2:10 PM",
    type: "Expenses",
    amount: -120,
    icon: "book-open",
  },
  {
    id: 7,
    description: "Freelance Project Payment",
    date: "Nov 12, 2026 · 11:00 AM",
    type: "Income",
    amount: 980.75,
    icon: "briefcase",
  },
];

export type WalletCardItem = {
  id: number;
  type: string;
  number: string;
  balance: string;
  brand: "visa" | "mastercard";
};

export const INITIAL_WALLET_CARDS: WalletCardItem[] = [
  {
    id: 1,
    type: "Credit Card",
    number: "5375 **** **** 2368",
    balance: "$5,325.57",
    brand: "visa",
  },
  {
    id: 2,
    type: "Digital Card",
    number: "5375 **** **** 1847",
    balance: "$10,892.43",
    brand: "mastercard",
  },
  {
    id: 3,
    type: "Premium Card",
    number: "4532 **** **** 9876",
    balance: "$2,156.89",
    brand: "visa",
  },
  {
    id: 4,
    type: "Business Card",
    number: "3782 **** **** 5432",
    balance: "$15,743.21",
    brand: "mastercard",
  },
];
