export interface AiStatCardItem {
  name: string;
  description: string;
  value: string;
  target?: string;
  ratio: number;
  color: string;
}

export interface TokenConsumptionDay {
  day: number;
  input: number;
  output: number;
}

export type TimeRangeKey = "All" | "7d" | "1m" | "6m" | "1y";

export interface AdditionalTokensPoint {
  label: string;
  tokens: number;
}

export interface AiModelInfo {
  name: string;
  slug: string;
}

export interface CountryRequestItem {
  name: string;
  code: string;
  requests: number;
}

export interface CostBreakdownItem {
  model: "gpt4" | "claude" | "gemini" | "other";
  label: string;
  cost: number;
  fill: string;
  color: string;
}

export interface TokenUsageDay {
  date: string;
  tokens: number;
}

export interface ModelComparisonItem {
  name: string;
  usage: number;
  benchmark: number;
}

export interface MemberUsageRow {
  id: string;
  name: string;
  avatar: string;
  role: string;
  requests: number;
  tokens: number;
  cost: number;
  change: number;
}

export const AI_STAT_CARDS: AiStatCardItem[] = [
  {
    name: "Volume",
    description: "Total Tokens Generated",
    value: "2,450,230",
    target: "5,000,000",
    ratio: 0.490046,
    color: "bg-green-500",
  },
  {
    name: "Activity",
    description: "Total Interactions",
    value: "14,302",
    target: "18,000",
    ratio: 14302 / 18000,
    color: "bg-amber-500",
  },
  {
    name: "Cost",
    description: "Estimated Cost",
    value: "$245.80",
    ratio: 0.28,
    color: "bg-green-500",
  },
  {
    name: "Efficiency",
    description: "Cache Hit Rate",
    value: "68.4%",
    target: "80% goal",
    ratio: 0.684,
    color: "bg-blue-500",
  },
];

export const DAILY_TOKEN_CONSUMPTION: TokenConsumptionDay[] = [
  { day: 1, input: 528400, output: 248300 },
  { day: 2, input: 421600, output: 198100 },
  { day: 3, input: 598200, output: 281200 },
  { day: 4, input: 1224800, output: 575700 },
  { day: 5, input: 662300, output: 311300 },
  { day: 6, input: 512400, output: 240800 },
  { day: 7, input: 545900, output: 256600 },
  { day: 8, input: 701200, output: 329600 },
  { day: 9, input: 1318500, output: 619700 },
  { day: 10, input: 588600, output: 276700 },
  { day: 11, input: 618400, output: 290700 },
  { day: 12, input: 508900, output: 239200 },
  { day: 13, input: 724100, output: 340300 },
  { day: 14, input: 648200, output: 304700 },
  { day: 15, input: 671800, output: 315700 },
  { day: 16, input: 688400, output: 323500 },
  { day: 17, input: 742600, output: 349000 },
  { day: 18, input: 1742630, output: 823211 },
  { day: 19, input: 512800, output: 241000 },
  { day: 20, input: 498300, output: 234200 },
  { day: 21, input: 1264400, output: 594200 },
  { day: 22, input: 758200, output: 356400 },
  { day: 23, input: 642100, output: 301800 },
  { day: 24, input: 588400, output: 276500 },
  { day: 25, input: 542700, output: 255100 },
  { day: 26, input: 712300, output: 334800 },
  { day: 27, input: 1198600, output: 563300 },
  { day: 28, input: 704800, output: 331300 },
  { day: 29, input: 598100, output: 281100 },
  { day: 30, input: 478600, output: 224900 },
];

export const TOKEN_CONSUMPTION_MONTHS = [
  "Jan 2026",
  "Feb 2026",
  "Mar 2026",
  "Apr 2026",
  "May 2026",
];

export const TIME_RANGES: TimeRangeKey[] = ["All", "7d", "1m", "6m", "1y"];

export const ADDITIONAL_TOKENS_SERIES: Record<
  TimeRangeKey,
  AdditionalTokensPoint[]
> = {
  All: [
    { label: "2020", tokens: 42000 },
    { label: "2021", tokens: 182400 },
    { label: "2022", tokens: 316800 },
    { label: "2023", tokens: 524600 },
    { label: "2024", tokens: 782300 },
    { label: "2025", tokens: 1124500 },
  ],
  "7d": [
    { label: "Mon", tokens: 8200 },
    { label: "Tue", tokens: 124600 },
    { label: "Wed", tokens: 302400 },
    { label: "Thu", tokens: 368200 },
    { label: "Fri", tokens: 341800 },
    { label: "Sat", tokens: 284600 },
    { label: "Sun", tokens: 648900 },
  ],
  "1m": [
    { label: "Week 1", tokens: 214800 },
    { label: "Week 2", tokens: 342600 },
    { label: "Week 3", tokens: 296400 },
    { label: "Week 4", tokens: 458200 },
  ],
  "6m": [
    { label: "Apr", tokens: 182400 },
    { label: "May", tokens: 264800 },
    { label: "Jun", tokens: 412600 },
    { label: "Jul", tokens: 354200 },
    { label: "Aug", tokens: 521800 },
    { label: "Sep", tokens: 642400 },
  ],
  "1y": [
    { label: "Jan", tokens: 92400 },
    { label: "Feb", tokens: 143800 },
    { label: "Mar", tokens: 212600 },
    { label: "Apr", tokens: 184200 },
    { label: "May", tokens: 263400 },
    { label: "Jun", tokens: 318600 },
    { label: "Jul", tokens: 412800 },
    { label: "Aug", tokens: 384200 },
    { label: "Sep", tokens: 524600 },
    { label: "Oct", tokens: 612400 },
    { label: "Nov", tokens: 568200 },
    { label: "Dec", tokens: 724800 },
  ],
};

export const ADDITIONAL_TOKENS_COST: Record<TimeRangeKey, string> = {
  All: "1.2K$",
  "7d": "23$",
  "1m": "68$",
  "6m": "142$",
  "1y": "297$",
};

export const AI_MODELS: AiModelInfo[] = [
  { name: "GPT-4o", slug: "openai" },
  { name: "Claude 3.5", slug: "claude" },
  { name: "Llama 3", slug: "ollama" },
  { name: "Gemini Pro", slug: "googlegemini" },
  { name: "DeepSeek", slug: "deepseek" },
  { name: "Grok", slug: "x" },
  { name: "Mistral", slug: "mistralai" },
  { name: "Perplexity", slug: "perplexity" },
  { name: "Qwen", slug: "alibabacloud" },
];

export const USAGE_BY_MODEL_SERIES: Record<TimeRangeKey, number[]> = {
  All: [18200, 46800, 21300, 33600, 15400, 9800, 28700, 8600, 19800],
  "7d": [9200, 26400, 11600, 18400, 9100, 5200, 18100, 5100, 11400],
  "1m": [11800, 31200, 13900, 22800, 10600, 6400, 20500, 6800, 13100],
  "6m": [15600, 39400, 17800, 28900, 13200, 8100, 24600, 7900, 16700],
  "1y": [17400, 43600, 19600, 31800, 14500, 9200, 27100, 8300, 18400],
};

export const USAGE_BY_MODEL_AVG: Record<TimeRangeKey, string> = {
  All: "22.5K",
  "7d": "5.42K",
  "1m": "8.9K",
  "6m": "16.2K",
  "1y": "19.9K",
};

export const USAGE_BY_MODEL_COST: Record<TimeRangeKey, string> = {
  All: "412$",
  "7d": "23$",
  "1m": "76$",
  "6m": "218$",
  "1y": "364$",
};

export const COUNTRY_REQUESTS: CountryRequestItem[] = [
  { name: "Australia", code: "AU", requests: 5459 },
  { name: "United States", code: "US", requests: 4863 },
  { name: "Philippines", code: "PH", requests: 4592 },
  { name: "United Kingdom", code: "GB", requests: 3952 },
  { name: "Netherlands", code: "NL", requests: 963 },
];

export const COST_BREAKDOWN: CostBreakdownItem[] = [
  {
    model: "gpt4",
    label: "GPT-4",
    cost: 51.96,
    fill: "var(--color-gpt4)",
    color: "var(--chart-primary)",
  },
  {
    model: "claude",
    label: "Claude 3 Opus",
    cost: 27.68,
    fill: "var(--color-claude)",
    color: "color-mix(in oklab, var(--chart-primary) 60%, transparent)",
  },
  {
    model: "gemini",
    label: "Gemini 1.5 Pro",
    cost: 15.97,
    fill: "var(--color-gemini)",
    color: "color-mix(in oklab, var(--chart-primary) 35%, transparent)",
  },
  {
    model: "other",
    label: "Other/Unclassified",
    cost: 2.0,
    fill: "var(--color-other)",
    color: "color-mix(in oklab, var(--chart-primary) 15%, transparent)",
  },
];

export const DAILY_TOKEN_USAGE: TokenUsageDay[] = [
  { date: "Aug 1", tokens: 23400 },
  { date: "Aug 2", tokens: 17100 },
  { date: "Aug 3", tokens: 11200 },
  { date: "Aug 4", tokens: 18800 },
  { date: "Aug 5", tokens: 16400 },
  { date: "Aug 6", tokens: 8200 },
  { date: "Aug 7", tokens: 17300 },
  { date: "Aug 8", tokens: 21400 },
  { date: "Aug 9", tokens: 9400 },
  { date: "Aug 10", tokens: 14200 },
  { date: "Aug 11", tokens: 4800 },
  { date: "Aug 12", tokens: 17600 },
  { date: "Aug 13", tokens: 13800 },
  { date: "Aug 14", tokens: 16600 },
  { date: "Aug 15", tokens: 12400 },
  { date: "Aug 16", tokens: 19100 },
  { date: "Aug 17", tokens: 8800 },
  { date: "Aug 18", tokens: 15600 },
  { date: "Aug 19", tokens: 11000 },
  { date: "Aug 20", tokens: 6400 },
  { date: "Aug 21", tokens: 14400 },
  { date: "Aug 22", tokens: 17800 },
  { date: "Aug 23", tokens: 16200 },
  { date: "Aug 24", tokens: 22800 },
  { date: "Aug 25", tokens: 17400 },
];

export const MODEL_USAGE_COMPARISON: ModelComparisonItem[] = [
  { name: "GPT-4o", usage: 45, benchmark: 75 },
  { name: "Deep research", usage: 37, benchmark: 55 },
  { name: "Claude 3.5", usage: 58, benchmark: 71 },
  { name: "Gemini 1.5 Pro", usage: 24, benchmark: 30 },
];

export const MEMBER_USAGE_ROWS: MemberUsageRow[] = [
  {
    id: "1",
    name: "Maya Chen",
    avatar: "/avatars/hally.jpg",
    role: "Product designer",
    requests: 2984,
    tokens: 4320000,
    cost: 1284.2,
    change: 18.2,
  },
  {
    id: "2",
    name: "Noah Williams",
    avatar: "/avatars/toby.jpg",
    role: "ML engineer",
    requests: 3420,
    tokens: 5180000,
    cost: 1732.8,
    change: 9.4,
  },
  {
    id: "3",
    name: "Sophia Bennett",
    avatar: "/avatars/sofia.jpg",
    role: "Product manager",
    requests: 1846,
    tokens: 2110000,
    cost: 693.5,
    change: -4.1,
  },
  {
    id: "4",
    name: "Liam Ortiz",
    avatar: "/avatars/jackson.jpg",
    role: "Backend engineer",
    requests: 2204,
    tokens: 3060000,
    cost: 988.1,
    change: 12.6,
  },
  {
    id: "5",
    name: "Elena Petrova",
    avatar: "/avatars/hally.jpg",
    role: "Growth lead",
    requests: 1128,
    tokens: 1480000,
    cost: 472.7,
    change: 6.3,
  },
];

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
