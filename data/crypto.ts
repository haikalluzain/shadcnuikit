export type CryptoRangeKey = "1M" | "2M" | "6M" | "Max";

export interface CryptoHistoryPoint {
  date: string;
  value: number;
}

export interface CryptoWallet {
  id: string;
  name: string;
  amount: string;
  symbol: string;
  icon: string;
}

export interface TradableCoin {
  name: string;
  shortName: string;
  icon: string;
  usdPrice: number;
}

export interface CryptoActivityItem {
  id: string;
  coin: string;
  action: "Buy" | "Sell" | "Send";
  timestamp: string;
  amount: string;
  symbol: string;
  usdValue: string;
  icon: string;
}

export interface PortfolioRangeStat {
  label: string;
  value: number;
}

export const CRYPTO_CURRENT_VALUE = 46200;
export const CRYPTO_COST_BASIS = 38950;

export const CRYPTO_RANGES: Array<{ value: CryptoRangeKey; days: number }> = [
  { value: "1M", days: 30 },
  { value: "2M", days: 60 },
  { value: "6M", days: 182 },
  { value: "Max", days: 365 },
];

const SHORT_MONTHS = [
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
];

const ANCHOR_UTC_MS = Date.UTC(2026, 10, 24);

const GENERATED_HISTORY: CryptoHistoryPoint[] = (() => {
  let seed = 2024;
  const rand = () => {
    seed = (1664525 * seed + 0x3c6ef35f) % 0x100000000;
    return seed / 0x100000000;
  };
  const raw: number[] = [];
  let level = 21000;
  for (let i = 0; i < 365; i++) {
    const shock = rand() < 0.06 ? (rand() - 0.4) * 0.12 : 0;
    level *= 1.0014 + (rand() - 0.5) * 0.03 + shock;
    raw.push(level);
  }
  const scale = CRYPTO_CURRENT_VALUE / raw[raw.length - 1];
  return raw.map((val, idx) => {
    const dt = new Date(ANCHOR_UTC_MS - (364 - idx) * 86400000);
    return {
      date: `${SHORT_MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}`,
      value: idx === 364 ? CRYPTO_CURRENT_VALUE : Math.round(val * scale),
    };
  });
})();

export function getCryptoHistory(range: CryptoRangeKey): CryptoHistoryPoint[] {
  const days = CRYPTO_RANGES.find((r) => r.value === range)?.days ?? 30;
  return GENERATED_HISTORY.slice(-days);
}

export function getCryptoChangePct(range: CryptoRangeKey): number {
  const slice = getCryptoHistory(range);
  const start = slice[0]?.value ?? CRYPTO_CURRENT_VALUE;
  return ((CRYPTO_CURRENT_VALUE - start) / start) * 100;
}

export const DIGITAL_WALLETS: CryptoWallet[] = [
  {
    id: "btc",
    name: "Bitcoin Wallet",
    amount: "4.434953",
    symbol: "BTC",
    icon: "bitcoin",
  },
  {
    id: "eth",
    name: "Ethereum Wallet",
    amount: "4.434953",
    symbol: "ETH",
    icon: "ethereum",
  },
  {
    id: "avax",
    name: "Avalanche Wallet",
    amount: "3.434953",
    symbol: "AVAX",
    icon: "avalanche",
  },
  {
    id: "sol",
    name: "Solana Wallet",
    amount: "12.508400",
    symbol: "SOL",
    icon: "solana",
  },
  {
    id: "usdt",
    name: "Tether Wallet",
    amount: "2,500.00",
    symbol: "USDT",
    icon: "tether",
  },
];

export const TRADABLE_COINS: TradableCoin[] = [
  { name: "Bitcoin", shortName: "BTC", icon: "bitcoin", usdPrice: 46200 },
  { name: "Avalanche", shortName: "AVAX", icon: "avalanche", usdPrice: 34.7 },
  { name: "Ethereum", shortName: "ETH", icon: "ethereum", usdPrice: 3049.92 },
  { name: "Solana", shortName: "SOL", icon: "solana", usdPrice: 185.4 },
  { name: "Tether", shortName: "USDT", icon: "tether", usdPrice: 1 },
  { name: "XRP", shortName: "XRP", icon: "xrp", usdPrice: 2.15 },
  { name: "Dogecoin", shortName: "DOGE", icon: "dogecoin", usdPrice: 0.157 },
];

export const CRYPTO_RECENT_ACTIVITIES: CryptoActivityItem[] = [
  {
    id: "eth-buy",
    coin: "Ethereum",
    action: "Buy",
    timestamp: "Nov 28, 2024 · 11:34 PM",
    amount: "1.2500",
    symbol: "ETH",
    usdValue: "$3,812.40",
    icon: "ethereum",
  },
  {
    id: "btc-buy",
    coin: "Bitcoin",
    action: "Buy",
    timestamp: "Nov 12, 2024 · 11:34 PM",
    amount: "0.0842",
    symbol: "BTC",
    usdValue: "$3,980.93",
    icon: "bitcoin",
  },
  {
    id: "usdt-buy",
    coin: "Tether",
    action: "Buy",
    timestamp: "Nov 12, 2024 · 09:15 AM",
    amount: "2,500.00",
    symbol: "USDT",
    usdValue: "$2,500.00",
    icon: "tether",
  },
  {
    id: "doge-sell",
    coin: "Dogecoin",
    action: "Sell",
    timestamp: "Nov 10, 2024 · 11:34 PM",
    amount: "12,500",
    symbol: "DOGE",
    usdValue: "$1,962.50",
    icon: "dogecoin",
  },
  {
    id: "avax-send",
    coin: "Avalanche",
    action: "Send",
    timestamp: "Oct 22, 2024 · 04:10 PM",
    amount: "35.00",
    symbol: "AVAX",
    usdValue: "$1,214.50",
    icon: "avalanche",
  },
  {
    id: "ton-sell",
    coin: "Toncoin",
    action: "Sell",
    timestamp: "Sep 04, 2024 · 11:34 PM",
    amount: "420.00",
    symbol: "TON",
    usdValue: "$2,184.00",
    icon: "toncoin",
  },
];

export const PORTFOLIO_RANGE_STATS: Record<
  CryptoRangeKey,
  PortfolioRangeStat[]
> = {
  "1M": [
    { label: "In", value: 6250 },
    { label: "Out", value: 3810 },
    { label: "Income", value: 42 },
    { label: "Expenses", value: 18 },
    { label: "Trading fees", value: 36 },
    { label: "Realised gains", value: 1240 },
  ],
  "2M": [
    { label: "In", value: 11400 },
    { label: "Out", value: 7920 },
    { label: "Income", value: 85 },
    { label: "Expenses", value: 31 },
    { label: "Trading fees", value: 74 },
    { label: "Realised gains", value: 2610 },
  ],
  "6M": [
    { label: "In", value: 28900 },
    { label: "Out", value: 19350 },
    { label: "Income", value: 260 },
    { label: "Expenses", value: 94 },
    { label: "Trading fees", value: 212 },
    { label: "Realised gains", value: 6480 },
  ],
  Max: [
    { label: "In", value: 62556 },
    { label: "Out", value: 41039 },
    { label: "Income", value: 512 },
    { label: "Expenses", value: 188 },
    { label: "Trading fees", value: 431 },
    { label: "Realised gains", value: 11688 },
  ],
};
