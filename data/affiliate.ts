export const TODAY = "2026-11-24";
export const START = "2026-06-01";
export const LINK_DOMAIN = "go.tobyb.link";
export const PAYOUT_MINIMUM = 50;

export const number = new Intl.NumberFormat("en-US");
export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
export const money0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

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

export type ChannelKey =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "blog"
  | "newsletter";

export type CampaignStatus =
  | "joined"
  | "available"
  | "pending-approval"
  | "paused";

export type ConversionStatus = "pending" | "approved" | "paid" | "rejected";

export type LinkStatus = "active" | "paused";

export type PeriodKey = "today" | "week" | "month";

export interface DateRange {
  from: string;
  to: string;
}

export interface Campaign {
  id: string;
  brand: string;
  name: string;
  category: string;
  commission:
    | { type: "percent"; rate: number }
    | { type: "fixed"; amount: number };
  cookieDays: number;
  aov: [number, number];
  cr: number;
  status: CampaignStatus;
  recurring?: boolean;
  description: string;
  products: string[];
}

export interface AffiliateLink {
  id: string;
  campaignId: string;
  slug: string;
  destination: string;
  channel: ChannelKey;
  label: string;
  created: string;
  status: LinkStatus;
  base: number;
}

export interface DailyLinkStat {
  date: string;
  linkId: string;
  clicks: number;
}

export interface Conversion {
  id: string;
  date: string;
  time: string;
  linkId: string;
  campaignId: string;
  product: string;
  orderValue: number;
  commission: number;
  country: string;
  newCustomer: boolean;
  status: ConversionStatus;
}

export interface PayoutMethod {
  id: string;
  type: "PayPal" | "Bank transfer";
  label: string;
  detail: string;
}

export interface Payout {
  id: string;
  date: string;
  amount: number;
  conversions: number;
  methodId: string;
  status: "paid" | "processing" | "failed";
  period: string;
}

export const channels: Record<ChannelKey, { label: string; color: string }> = {
  instagram: { label: "Instagram", color: "var(--chart-1)" },
  tiktok: { label: "TikTok", color: "var(--chart-2)" },
  youtube: { label: "YouTube", color: "var(--chart-3)" },
  blog: { label: "Blog", color: "var(--chart-4)" },
  newsletter: { label: "Newsletter", color: "var(--chart-5)" },
};

export const conversionStatusMeta: Record<
  ConversionStatus,
  { label: string; dot: string }
> = {
  pending: { label: "Pending", dot: "bg-amber-500" },
  approved: { label: "Approved", dot: "bg-primary" },
  paid: { label: "Paid", dot: "bg-emerald-500" },
  rejected: { label: "Refunded", dot: "bg-rose-500" },
};

export const payoutMethods: PayoutMethod[] = [
  {
    id: "pm1",
    type: "PayPal",
    label: "PayPal",
    detail: "hello@tobybelhome.com",
  },
  {
    id: "pm2",
    type: "Bank transfer",
    label: "Chase checking",
    detail: "Account ending 4821",
  },
];

export function dayLabel(iso: string): string {
  return `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
}

export function diffDays(from: string, to: string): number {
  return Math.round(
    (new Date(`${to}T12:00:00Z`).getTime() -
      new Date(`${from}T12:00:00Z`).getTime()) /
      864e5
  );
}

export function shiftDays(iso: string, delta: number): string {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + delta);
  return date.toISOString().slice(0, 10);
}

function buildDates(from: string, to: string): string[] {
  const out: string[] = [];
  const cursor = new Date(`${from}T12:00:00Z`);
  const end = new Date(`${to}T12:00:00Z`);
  while (cursor <= end) {
    out.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return out;
}

const ALL_DATES = buildDates(START, TODAY);

// Deterministic mulberry32 PRNG matching upstream seed for 1:1 figures
let seed = 0x1352904;
function rand(): number {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 0x100000000;
}

function between(min: number, max: number): number {
  return min + rand() * (max - min);
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

export const campaigns: Campaign[] = [
  {
    id: "northwind-audio",
    brand: "Northwind Audio",
    name: "Holiday headphones",
    category: "Audio",
    commission: { type: "percent", rate: 0.08 },
    cookieDays: 30,
    aov: [129, 349],
    cr: 0.031,
    status: "joined",
    description:
      "Wireless headphones and earbuds. 8% on every order, extra 2% on Black Friday week.",
    products: [
      "Aria ANC Headphones",
      "Pulse Earbuds",
      "Studio Monitor Kit",
      "Aria Travel Case",
    ],
  },
  {
    id: "lumen-skincare",
    brand: "Lumen Skincare",
    name: "Glow routine",
    category: "Beauty",
    commission: { type: "percent", rate: 0.15 },
    cookieDays: 14,
    aov: [38, 96],
    cr: 0.052,
    status: "joined",
    description:
      "Clean skincare sets. High conversion with short-form video.",
    products: [
      "Glow Serum",
      "Daily Routine Set",
      "Night Repair Cream",
      "SPF 50 Fluid",
    ],
  },
  {
    id: "trailhead",
    brand: "Trailhead Outdoor",
    name: "Winter gear",
    category: "Outdoor",
    commission: { type: "percent", rate: 0.1 },
    cookieDays: 45,
    aov: [89, 420],
    cr: 0.022,
    status: "joined",
    description:
      "Jackets, packs and camp gear. Long cookie window suits reviews and guides.",
    products: [
      "Summit Down Jacket",
      "Ridge 32L Pack",
      "Thermal Base Layer",
      "Camp Stove",
    ],
  },
  {
    id: "pixelforge",
    brand: "PixelForge",
    name: "Pro plan referrals",
    category: "Software",
    commission: { type: "fixed", amount: 45 },
    cookieDays: 60,
    aov: [144, 144],
    cr: 0.018,
    status: "joined",
    recurring: true,
    description:
      "Design software for creators. $45 per new Pro subscription.",
    products: ["PixelForge Pro (annual)"],
  },
  {
    id: "bloom-coffee",
    brand: "Bloom Coffee",
    name: "Subscribe and save",
    category: "Coffee",
    commission: { type: "percent", rate: 0.12 },
    cookieDays: 30,
    aov: [24, 62],
    cr: 0.046,
    status: "joined",
    description: "Specialty coffee subscriptions with a free first bag.",
    products: ["Starter Bundle", "Monthly Subscription", "Pour Over Kit"],
  },
  {
    id: "arcade-fitness",
    brand: "Arcade Fitness",
    name: "Home gym launch",
    category: "Fitness",
    commission: { type: "percent", rate: 0.09 },
    cookieDays: 30,
    aov: [59, 899],
    cr: 0.016,
    status: "available",
    description:
      "Smart dumbbells and connected bikes. New program, launching this week.",
    products: ["Smart Dumbbells", "Studio Bike"],
  },
  {
    id: "nestwell",
    brand: "Nestwell Home",
    name: "Cozy season",
    category: "Home",
    commission: { type: "percent", rate: 0.07 },
    cookieDays: 30,
    aov: [45, 260],
    cr: 0.028,
    status: "available",
    description: "Bedding and throws. Strong gift season demand.",
    products: ["Linen Duvet Set", "Wool Throw"],
  },
  {
    id: "threadline",
    brand: "Threadline",
    name: "Capsule wardrobe",
    category: "Fashion",
    commission: { type: "percent", rate: 0.11 },
    cookieDays: 7,
    aov: [55, 180],
    cr: 0.034,
    status: "pending-approval",
    description:
      "Everyday basics in organic cotton. Applications reviewed within 2 days.",
    products: ["Organic Tee Pack", "Merino Sweater"],
  },
  {
    id: "voltride",
    brand: "Voltride",
    name: "E-bike referral",
    category: "Outdoor",
    commission: { type: "fixed", amount: 120 },
    cookieDays: 90,
    aov: [1899, 2799],
    cr: 0.004,
    status: "paused",
    description: "Commuter e-bikes. Paused by the brand until January restock.",
    products: ["City E-bike"],
  },
];

export const campaignById = (id: string): Campaign =>
  campaigns.find((c) => c.id === id) ?? campaigns[0];

export const linksSeed: AffiliateLink[] = [
  {
    id: "l1",
    campaignId: "northwind-audio",
    slug: "aria-review",
    destination: "northwindaudio.com/aria",
    channel: "youtube",
    label: "Aria ANC review video",
    created: "2026-06-03",
    status: "active",
    base: 210,
  },
  {
    id: "l2",
    campaignId: "northwind-audio",
    slug: "bf-audio",
    destination: "northwindaudio.com/black-friday",
    channel: "instagram",
    label: "Black Friday story",
    created: "2026-11-16",
    status: "active",
    base: 260,
  },
  {
    id: "l3",
    campaignId: "lumen-skincare",
    slug: "glow",
    destination: "lumenskin.co/routine",
    channel: "tiktok",
    label: "Morning routine TikTok",
    created: "2026-06-12",
    status: "active",
    base: 340,
  },
  {
    id: "l4",
    campaignId: "lumen-skincare",
    slug: "spf",
    destination: "lumenskin.co/spf50",
    channel: "instagram",
    label: "SPF reel",
    created: "2026-09-05",
    status: "paused",
    base: 120,
  },
  {
    id: "l5",
    campaignId: "trailhead",
    slug: "winter-kit",
    destination: "trailhead.com/winter",
    channel: "blog",
    label: "Winter hiking kit guide",
    created: "2026-10-02",
    status: "active",
    base: 150,
  },
  {
    id: "l6",
    campaignId: "trailhead",
    slug: "ridge32",
    destination: "trailhead.com/ridge-32",
    channel: "youtube",
    label: "Ridge 32 pack test",
    created: "2026-07-20",
    status: "active",
    base: 95,
  },
  {
    id: "l7",
    campaignId: "pixelforge",
    slug: "pixelforge",
    destination: "pixelforge.app/pro",
    channel: "newsletter",
    label: "Tools I use newsletter",
    created: "2026-06-01",
    status: "active",
    base: 140,
  },
  {
    id: "l8",
    campaignId: "pixelforge",
    slug: "pf-tutorial",
    destination: "pixelforge.app/pro?ref=yt",
    channel: "youtube",
    label: "Editing tutorial",
    created: "2026-09-18",
    status: "active",
    base: 110,
  },
  {
    id: "l9",
    campaignId: "bloom-coffee",
    slug: "bloom",
    destination: "bloomcoffee.com/subscribe",
    channel: "instagram",
    label: "Bio link",
    created: "2026-06-01",
    status: "active",
    base: 120,
  },
  {
    id: "l10",
    campaignId: "bloom-coffee",
    slug: "pourover",
    destination: "bloomcoffee.com/pour-over-kit",
    channel: "blog",
    label: "Pour over guide",
    created: "2026-10-21",
    status: "active",
    base: 70,
  },
];

export const linkById = (id: string): AffiliateLink | undefined =>
  linksSeed.find((l) => l.id === id);

export const linkUrl = (link: { slug: string }): string =>
  `https://${LINK_DOMAIN}/${link.slug}`;

function seasonality(iso: string): number {
  const dowFactor = [0.82, 1.04, 1.06, 1.02, 1, 0.94, 0.86][
    new Date(`${iso}T12:00:00Z`).getUTCDay()
  ];
  const growth = 0.7 + diffDays(START, iso) / 300;
  const promo = iso >= "2026-11-20" ? 1.45 : iso >= "2026-11-10" ? 1.15 : 1;
  return dowFactor * growth * promo;
}

export const dailyLinkStats: DailyLinkStat[] = [];
for (const date of ALL_DATES) {
  for (const link of linksSeed) {
    if (date < link.created || (link.status === "paused" && date >= "2026-11-01")) {
      continue;
    }
    const dayScale = date === TODAY ? 0.42 : 1;
    const clicks = Math.max(
      0,
      Math.round(0.17 * link.base * seasonality(date) * between(0.7, 1.3) * dayScale)
    );
    dailyLinkStats.push({ date, linkId: link.id, clicks });
  }
}

const COUNTRIES = ["US", "US", "US", "CA", "UK", "DE", "AU", "NL", "FR"] as const;

type RawConversion = Omit<Conversion, "id" | "status">;
const rawConversions: RawConversion[] = [];

for (const row of dailyLinkStats) {
  const link = linksSeed.find((l) => l.id === row.linkId)!;
  const campaign = campaignById(link.campaignId);
  const expected = row.clicks * campaign.cr;
  let count = Math.floor(expected);
  if (rand() < expected - count) count += 1;

  for (let i = 0; i < count; i += 1) {
    const orderValue = Math.round(100 * between(campaign.aov[0], campaign.aov[1])) / 100;
    const commission =
      campaign.commission.type === "percent"
        ? Math.round(orderValue * campaign.commission.rate * 100) / 100
        : campaign.commission.amount;
    const hour =
      row.date === TODAY ? Math.floor(between(0, 10)) : Math.floor(between(7, 24));
    const minute = Math.floor(between(0, 60));
    rawConversions.push({
      date: row.date,
      time: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
      linkId: link.id,
      campaignId: campaign.id,
      product: pick(campaign.products),
      orderValue,
      commission,
      country: pick(COUNTRIES),
      newCustomer: rand() < 0.72,
    });
  }
}

rawConversions.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

export const payoutRuns = [
  "2026-08-01",
  "2026-09-01",
  "2026-10-01",
  "2026-11-01",
];

export const conversions: Conversion[] = rawConversions.map((conv, index) => {
  const age = diffDays(conv.date, TODAY);
  let status: ConversionStatus;
  if (rand() < 0.045 && age >= 3) {
    status = "rejected";
  } else if (age < 30) {
    status = "pending";
  } else {
    const unlockDate = shiftDays(conv.date, 30);
    status = payoutRuns.some((run) => run > unlockDate) ? "paid" : "approved";
  }
  return {
    ...conv,
    id: `CV-${String(10000 + index)}`,
    status,
  };
});

export const payouts: Payout[] = payoutRuns
  .map((runDate, index) => {
    const prevRun = index === 0 ? null : payoutRuns[index - 1];
    const items = conversions.filter((conv) => {
      if (conv.status !== "paid") return false;
      const unlockDate = shiftDays(conv.date, 30);
      return unlockDate < runDate && (!prevRun || unlockDate >= prevRun);
    });
    return {
      id: `PO-${runDate.replace(/-/g, "")}`,
      date: runDate,
      amount: Math.round(100 * items.reduce((s, c) => s + c.commission, 0)) / 100,
      conversions: items.length,
      methodId: runDate < "2026-09-15" ? "pm2" : "pm1",
      status: "paid" as const,
      period: items.length
        ? `${dayLabel(items[0].date)} to ${dayLabel(items[items.length - 1].date)}`
        : "",
    };
  })
  .filter((p) => p.amount > 0)
  .reverse();

const sumCommission = (items: Conversion[]): number =>
  Math.round(100 * items.reduce((s, c) => s + c.commission, 0)) / 100;

export const balance = {
  available: sumCommission(conversions.filter((c) => c.status === "approved")),
  pending: sumCommission(conversions.filter((c) => c.status === "pending")),
  lifetimePaid: sumCommission(conversions.filter((c) => c.status === "paid")),
};

export function clicksIn(range: DateRange, linkIds?: string[]): number {
  return dailyLinkStats
    .filter(
      (s) =>
        s.date >= range.from &&
        s.date <= range.to &&
        (!linkIds || linkIds.includes(s.linkId))
    )
    .reduce((sum, s) => sum + s.clicks, 0);
}

export function conversionsIn(
  range: DateRange,
  linkIds?: string[]
): Conversion[] {
  return conversions.filter(
    (c) =>
      c.date >= range.from &&
      c.date <= range.to &&
      (!linkIds || linkIds.includes(c.linkId))
  );
}

export const earned = (items: Conversion[]): number =>
  sumCommission(items.filter((c) => c.status !== "rejected"));

export const sales = (items: Conversion[]): number =>
  Math.round(
    100 *
      items
        .filter((c) => c.status !== "rejected")
        .reduce((sum, c) => sum + c.orderValue, 0)
  ) / 100;

export function campaignStats(
  campaignId: string,
  range: DateRange = { from: START, to: TODAY }
) {
  const linkIds = linksSeed
    .filter((l) => l.campaignId === campaignId)
    .map((l) => l.id);
  const clicks = clicksIn(range, linkIds);
  const convs = conversionsIn(range, linkIds);
  const valid = convs.filter((c) => c.status !== "rejected");
  const commission = earned(convs);
  return {
    links: linkIds.length,
    clicks,
    conversions: valid.length,
    rate: clicks ? valid.length / clicks : 0,
    commission,
    epc: clicks ? commission / clicks : 0,
  };
}

export function linkStats(
  linkId: string,
  range: DateRange = { from: START, to: TODAY }
) {
  const clicks = clicksIn(range, [linkId]);
  const convs = conversionsIn(range, [linkId]);
  const valid = convs.filter((c) => c.status !== "rejected");
  const commission = earned(convs);
  return {
    clicks,
    conversions: valid.length,
    rate: clicks ? valid.length / clicks : 0,
    sales: sales(convs),
    commission,
    epc: clicks ? commission / clicks : 0,
  };
}

export function dailySeries(range: DateRange) {
  return ALL_DATES.filter((d) => d >= range.from && d <= range.to).map(
    (date) => {
      const convs = conversions.filter((c) => c.date === date);
      return {
        date,
        label: dayLabel(date),
        clicks: dailyLinkStats
          .filter((s) => s.date === date)
          .reduce((sum, s) => sum + s.clicks, 0),
        conversions: convs.filter((c) => c.status !== "rejected").length,
        commission: earned(convs),
      };
    }
  );
}

export const commissionLabel = (campaign: Campaign): string =>
  campaign.commission.type === "percent"
    ? `${Math.round(campaign.commission.rate * 100)}%`
    : `${money0.format(campaign.commission.amount)} flat`;

export const percent = (value: number, digits = 1): string =>
  `${(Math.round(value * 10 ** (digits + 2)) / 10 ** digits).toFixed(digits)}%`;

export function periodRanges(period: PeriodKey): {
  current: DateRange;
  previous: DateRange;
  label: string;
  compare: string;
} {
  if (period === "today") {
    return {
      current: { from: TODAY, to: TODAY },
      previous: { from: shiftDays(TODAY, -1), to: shiftDays(TODAY, -1) },
      label: "Today",
      compare: "vs yesterday",
    };
  }
  if (period === "week") {
    return {
      current: { from: shiftDays(TODAY, -6), to: TODAY },
      previous: { from: shiftDays(TODAY, -13), to: shiftDays(TODAY, -7) },
      label: "Last 7 days",
      compare: "vs previous 7 days",
    };
  }
  return {
    current: { from: "2026-11-01", to: TODAY },
    previous: { from: "2026-10-01", to: "2026-10-24" },
    label: "This month",
    compare: "vs same days last month",
  };
}
