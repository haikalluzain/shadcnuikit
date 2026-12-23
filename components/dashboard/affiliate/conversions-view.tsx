"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Copy,
  Download,
  Eye,
  MoreHorizontal,
  ReceiptText,
  Search,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import {
  START,
  TODAY,
  campaignById,
  channels,
  commissionLabel,
  conversionStatusMeta,
  conversions,
  dayLabel,
  earned,
  linkById,
  linkUrl,
  money,
  money0,
  number,
  percent,
  sales,
  shiftDays,
  type Conversion,
  type ConversionStatus,
  type DateRange,
} from "@/data/affiliate";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ConversionStatusLabel,
  Delta,
} from "@/components/dashboard/affiliate/affiliate-primitives";

const RANGE_TABS = [
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
  { value: "90d", label: "90d" },
  { value: "all", label: "All" },
] as const;

type RangeKey = (typeof RANGE_TABS)[number]["value"];

const RANGE_DAYS: Record<Exclude<RangeKey, "all">, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
};

const COUNTRY_NAMES: Record<string, string> = {
  US: "United States",
  CA: "Canada",
  UK: "United Kingdom",
  DE: "Germany",
  AU: "Australia",
  NL: "Netherlands",
  FR: "France",
};

const countryName = (code: string) => COUNTRY_NAMES[code] ?? code;
const orderTimestamp = (c: Conversion) => `${dayLabel(c.date)}, ${c.time}`;
const fullDate = (iso: string) => `${dayLabel(iso)}, ${iso.slice(0, 4)}`;

function inRange(conv: Conversion, range: DateRange): boolean {
  return conv.date >= range.from && conv.date <= range.to;
}

function escapeCsvCell(value: unknown): string {
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const CHART_CONFIG = {
  commission: {
    label: "Commission",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

interface Bucket {
  key: string;
  label: string;
  tip: string;
  orders: number;
  commission: number;
}

function CommissionChartCard({
  items,
  range,
  weekly,
  label,
}: {
  items: Conversion[];
  range: DateRange;
  weekly: boolean;
  label: string;
}) {
  const buckets = React.useMemo(() => {
    const out: Bucket[] = [];
    const lookup = new Map<string, Bucket>();
    const step = weekly ? 7 : 1;

    for (let cursor = range.from; cursor <= range.to; cursor = shiftDays(cursor, step)) {
      const end = weekly ? shiftDays(cursor, 6) : cursor;
      const clampedEnd = end > range.to ? range.to : end;
      const bucket: Bucket = {
        key: cursor,
        label: dayLabel(cursor),
        tip: weekly
          ? `${dayLabel(cursor)} to ${dayLabel(clampedEnd)}`
          : dayLabel(cursor),
        orders: 0,
        commission: 0,
      };
      out.push(bucket);
      for (let d = cursor; d <= clampedEnd; d = shiftDays(d, 1)) {
        lookup.set(d, bucket);
      }
    }

    for (const conv of items) {
      if (conv.status === "rejected") continue;
      const bucket = lookup.get(conv.date);
      if (bucket) {
        bucket.orders += 1;
        bucket.commission += conv.commission;
      }
    }

    for (const bucket of out) {
      bucket.commission = Math.round(bucket.commission * 100) / 100;
    }

    return out;
  }, [items, range, weekly]);

  const total = buckets.reduce((sum, b) => sum + b.commission, 0);
  const best = buckets.reduce<Bucket | null>(
    (top, b) => (!top || b.commission > top.commission ? b : top),
    null
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Commission by {weekly ? "week" : "day"}</CardTitle>
        <CardDescription>
          Earned commission, excluding refunded orders. {label}.
        </CardDescription>
        <CardAction className="text-end">
          <p className="font-display text-xl tabular-nums">
            {money.format(total)}
          </p>
          {best && best.commission > 0 && (
            <p className="text-muted-foreground text-xs">
              Best {weekly ? "week of" : "day"} {best.label},{" "}
              {money.format(best.commission)}
            </p>
          )}
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={CHART_CONFIG}
          className="aspect-auto h-56 w-full"
        >
          <BarChart accessibilityLayer data={buckets} margin={{ left: 0, right: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
              interval="preserveStartEnd"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={4}
              width={48}
              tickFormatter={(value) => money0.format(Number(value))}
            />
            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.6 }}
              content={({ active, payload }) => {
                const row = active
                  ? (payload?.[0]?.payload as Bucket | undefined)
                  : undefined;
                if (!row) return null;
                return (
                  <div className="bg-background grid min-w-36 gap-1 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl">
                    <p className="font-medium">{row.tip}</p>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-muted-foreground flex items-center gap-1.5">
                        <span className="bg-primary size-2 rounded-[2px]" />
                        Commission
                      </span>
                      <span className="font-medium tabular-nums">
                        {money.format(row.commission)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-muted-foreground ps-3.5">
                        Orders
                      </span>
                      <span className="font-medium tabular-nums">
                        {number.format(row.orders)}
                      </span>
                    </div>
                  </div>
                );
              }}
            />
            <Bar
              dataKey="commission"
              fill="var(--primary)"
              radius={3}
              maxBarSize={28}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

function summarize(items: Conversion[]) {
  const valid = items.filter((c) => c.status !== "rejected");
  const commission = earned(items);
  return {
    orders: valid.length,
    sales: sales(items),
    commission,
    avg: valid.length ? commission / valid.length : 0,
    refundRate: items.length ? (items.length - valid.length) / items.length : 0,
  };
}

function RefundDelta({
  current,
  previous,
  suffix,
}: {
  current: number;
  previous: number | null;
  suffix: string;
}) {
  if (previous === null) {
    return <span className="text-muted-foreground">{suffix}</span>;
  }
  const pts = Math.round((current - previous) * 1000) / 10;
  return (
    <span className="text-muted-foreground">
      <span
        className={cn(
          "font-medium",
          pts <= 0
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-rose-600 dark:text-rose-400"
        )}
      >
        {pts > 0 ? "+" : ""}
        {pts.toFixed(1)} pts
      </span>{" "}
      {suffix}
    </span>
  );
}

function ConversionsSummaryStrip({
  current,
  previous,
  compare,
}: {
  current: Conversion[];
  previous: Conversion[] | null;
  compare: string;
}) {
  const now = summarize(current);
  const prev = previous ? summarize(previous) : null;

  const cards = [
    {
      label: "Orders",
      value: number.format(now.orders),
      note: (
        <Delta
          current={now.orders}
          previous={prev?.orders ?? 0}
          suffix={compare}
        />
      ),
    },
    {
      label: "Sales",
      value: money.format(now.sales),
      note: (
        <Delta
          current={now.sales}
          previous={prev?.sales ?? 0}
          suffix={compare}
        />
      ),
    },
    {
      label: "Commission earned",
      value: money.format(now.commission),
      note: (
        <Delta
          current={now.commission}
          previous={prev?.commission ?? 0}
          suffix={compare}
        />
      ),
    },
    {
      label: "Avg commission per order",
      value: money.format(now.avg),
      note: (
        <Delta
          current={now.avg}
          previous={prev?.avg ?? 0}
          suffix={compare}
        />
      ),
    },
    {
      label: "Refund rate",
      value: percent(now.refundRate),
      note: (
        <RefundDelta
          current={now.refundRate}
          previous={prev && previous?.length ? prev.refundRate : null}
          suffix={compare}
        />
      ),
    },
  ];

  return (
    <Card className="overflow-hidden py-0">
      <div className="bg-border grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((card, idx) => (
          <div
            key={card.label}
            className={cn(
              "bg-card space-y-1 p-4",
              idx === cards.length - 1 && "col-span-2 lg:col-span-1"
            )}
          >
            <p className="text-muted-foreground truncate text-xs">
              {card.label}
            </p>
            <p className="font-display text-2xl tabular-nums">{card.value}</p>
            <p className="truncate text-xs">{card.note}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function SheetSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 border-b p-4 last:border-b-0">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function DefinitionGrid({
  items,
}: {
  items: { label: string; value: React.ReactNode }[];
}) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="text-muted-foreground text-xs">{item.label}</dt>
          <dd className="truncate tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function buildTimeline(conv: Conversion) {
  const placed = {
    title: "Order placed",
    date: conv.date,
    detail: `Tracked at ${conv.time} through your link`,
    done: true,
  };
  if (conv.status === "rejected") {
    return [
      placed,
      {
        title: "Order refunded",
        date: null,
        detail: "The customer returned the order inside the return window",
        done: true,
      },
      {
        title: "Commission reversed",
        date: null,
        detail: "This order no longer counts toward your earnings",
        done: true,
      },
    ];
  }
  const unlockDate = shiftDays(conv.date, 30);
  const year = Number(unlockDate.slice(0, 4));
  const month = Number(unlockDate.slice(5, 7));
  const payoutDate = `${month === 12 ? year + 1 : year}-${String(
    month === 12 ? 1 : month + 1
  ).padStart(2, "0")}-01`;
  const unlocked = unlockDate <= TODAY;

  return [
    placed,
    {
      title: "Return window ends",
      date: unlockDate,
      detail: "30 days after the order",
      done: unlocked,
    },
    {
      title: "Approved",
      date: unlockDate,
      detail: unlocked
        ? "Commission locked in"
        : "Locks in once the window closes",
      done: conv.status === "approved" || conv.status === "paid",
    },
    {
      title: "Paid",
      date: payoutDate,
      detail:
        conv.status === "paid"
          ? "Included in this payout run"
          : "Next payout run after approval",
      done: conv.status === "paid",
    },
  ];
}

function ConversionDetailSheet({
  conversion,
  open,
  onOpenChange,
  onCopy,
}: {
  conversion: Conversion | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCopy: (id: string) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        {conversion ? (
          <ConversionSheetBody conversion={conversion} onCopy={onCopy} />
        ) : (
          <SheetHeader>
            <SheetTitle>Conversion</SheetTitle>
            <SheetDescription>
              This conversion could not be found.
            </SheetDescription>
          </SheetHeader>
        )}
      </SheetContent>
    </Sheet>
  );
}

function ConversionSheetBody({
  conversion,
  onCopy,
}: {
  conversion: Conversion;
  onCopy: (id: string) => void;
}) {
  const campaign = campaignById(conversion.campaignId);
  const link = linkById(conversion.linkId);
  const timeline = buildTimeline(conversion);
  const refunded = conversion.status === "rejected";

  return (
    <>
      <SheetHeader className="border-b pe-12">
        <SheetTitle className="font-semibold tabular-nums">
          {conversion.id}
        </SheetTitle>
        <SheetDescription render={<div />}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <ConversionStatusLabel status={conversion.status} />
            <span>Placed {orderTimestamp(conversion)}</span>
          </div>
        </SheetDescription>
      </SheetHeader>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <SheetSection title="Order">
          <div className="bg-muted/40 flex items-center justify-between gap-3 rounded-lg border p-3">
            <div className="min-w-0">
              <p className="truncate font-medium">{conversion.product}</p>
              <p className="text-muted-foreground truncate text-xs">
                {campaign.brand} · {campaign.name}
              </p>
            </div>
            <div className="shrink-0 text-end">
              <p
                className={cn(
                  "font-display text-xl tabular-nums",
                  refunded && "text-muted-foreground line-through"
                )}
              >
                {money.format(conversion.commission)}
              </p>
              <p className="text-muted-foreground text-xs">
                {refunded ? "Reversed" : "Commission"}
              </p>
            </div>
          </div>

          <DefinitionGrid
            items={[
              {
                label: "Order value",
                value: money.format(conversion.orderValue),
              },
              {
                label: "Commission rate",
                value: commissionLabel(campaign),
              },
              {
                label: "Customer",
                value: conversion.newCustomer
                  ? "New customer"
                  : "Returning customer",
              },
              {
                label: "Country",
                value: countryName(conversion.country),
              },
              {
                label: "Date",
                value: fullDate(conversion.date),
              },
              {
                label: "Time",
                value: conversion.time,
              },
            ]}
          />
        </SheetSection>

        <SheetSection title="Link">
          {link ? (
            <DefinitionGrid
              items={[
                { label: "Link", value: `/${link.slug}` },
                { label: "Channel", value: channels[link.channel].label },
                {
                  label: "URL",
                  value: (
                    <span className="text-muted-foreground text-xs">
                      {linkUrl(link)}
                    </span>
                  ),
                },
                { label: "Placement", value: link.label },
              ]}
            />
          ) : (
            <p className="text-muted-foreground text-xs">
              This link has been removed.
            </p>
          )}
        </SheetSection>

        <SheetSection title="Status">
          <ol className="relative">
            {timeline.map((step, idx) => {
              const last = idx === timeline.length - 1;
              return (
                <li key={step.title} className="relative flex gap-3 pb-4 last:pb-0">
                  {!last && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-4 bottom-0 left-[5px] w-px",
                        step.done && timeline[idx + 1]?.done
                          ? "bg-foreground/30"
                          : "bg-border"
                      )}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative mt-1 size-[11px] shrink-0 rounded-full border-2",
                      step.done
                        ? "border-foreground bg-foreground"
                        : "border-border bg-background"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p
                        className={cn(
                          "font-medium",
                          !step.done && "text-muted-foreground"
                        )}
                      >
                        {step.title}
                        <span className="sr-only">
                          {step.done ? " (done)" : " (upcoming)"}
                        </span>
                      </p>
                      {step.date && (
                        <time
                          dateTime={step.date}
                          className="text-muted-foreground shrink-0 text-xs tabular-nums"
                        >
                          {fullDate(step.date)}
                        </time>
                      )}
                    </div>
                    <p className="text-muted-foreground text-xs">
                      {step.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </SheetSection>

        <SheetSection title="Commission rule">
          <p className="text-muted-foreground text-xs leading-relaxed">
            Commissions stay Pending during a 30-day return window after the
            order. Once the window closes they become Approved, and approved
            commissions are paid on the 1st of the following month. If the order
            is refunded, the commission is reversed and does not count toward
            your earnings.
          </p>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {campaign.brand} pays {commissionLabel(campaign)} per order with a{" "}
            {campaign.cookieDays}-day cookie window.
          </p>
        </SheetSection>
      </div>

      <SheetFooter className="border-t">
        <Button variant="outline" onClick={() => onCopy(conversion.id)}>
          <Copy />
          Copy order ID
        </Button>
      </SheetFooter>
    </>
  );
}

type SortKey = "date" | "orderValue" | "commission";
type SortState = { key: SortKey; dir: "asc" | "desc" };

function SortHeader({
  label,
  column,
  sort,
  onSort,
  align = "start",
}: {
  label: string;
  column: SortKey;
  sort: SortState;
  onSort: (column: SortKey) => void;
  align?: "start" | "end";
}) {
  const active = sort.key === column;
  const Icon = active
    ? sort.dir === "asc"
      ? ArrowUp
      : ArrowDown
    : ArrowUpDown;
  return (
    <th
      className={cn(
        "px-4 py-1 font-medium",
        align === "end" ? "text-end" : "text-start"
      )}
      aria-sort={
        active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"
      }
    >
      <button
        type="button"
        onClick={() => onSort(column)}
        className={cn(
          "hover:text-foreground focus-visible:ring-ring/50 -mx-1 inline-flex items-center gap-1 rounded px-1 py-1 outline-none focus-visible:ring-2",
          active && "text-foreground"
        )}
      >
        {label}
        <Icon className="size-3" />
      </button>
    </th>
  );
}

const STATUS_ITEMS = [
  { value: "all", label: "All statuses" },
  ...(Object.keys(conversionStatusMeta) as ConversionStatus[]).map((key) => ({
    value: key,
    label: conversionStatusMeta[key].label,
  })),
];

const CAMPAIGN_FILTER_ITEMS = [
  { value: "all", label: "All campaigns" },
  ...Array.from(new Set(conversions.map((c) => c.campaignId))).map((id) => ({
    value: id,
    label: campaignById(id).brand,
  })),
];

const PAGE_SIZES = [20, 50, 100];
const PAGE_SIZE_ITEMS = PAGE_SIZES.map((size) => ({
  value: String(size),
  label: String(size),
}));

const SEARCH_INDEX = new Map(
  conversions.map((c) => {
    const campaign = campaignById(c.campaignId);
    return [
      c.id,
      [c.id, c.product, campaign.brand, c.country, countryName(c.country)]
        .join(" ")
        .toLowerCase(),
    ];
  })
);

export function ConversionsView() {
  const [rangeKey, setRangeKey] = React.useState<RangeKey>("30d");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [campaignFilter, setCampaignFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState<SortState>({
    key: "date",
    dir: "desc",
  });
  const [pageSize, setPageSize] = React.useState(20);
  const [page, setPage] = React.useState(0);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const rangeInfo = React.useMemo(() => {
    if (rangeKey === "all") {
      return {
        currentRange: { from: START, to: TODAY },
        previousRange: null as DateRange | null,
        compare: `since ${dayLabel(START)}`,
        label: "All time",
      };
    }
    const days = RANGE_DAYS[rangeKey];
    return {
      currentRange: { from: shiftDays(TODAY, -(days - 1)), to: TODAY },
      previousRange: {
        from: shiftDays(TODAY, -(days * 2 - 1)),
        to: shiftDays(TODAY, -days),
      } as DateRange,
      compare: `vs previous ${days} days`,
      label: `Last ${days} days`,
    };
  }, [rangeKey]);

  const currentScope = React.useMemo(
    () =>
      conversions.filter(
        (c) =>
          inRange(c, rangeInfo.currentRange) &&
          (campaignFilter === "all" || c.campaignId === campaignFilter)
      ),
    [rangeInfo.currentRange, campaignFilter]
  );

  const previousScope = React.useMemo(() => {
    const prev = rangeInfo.previousRange;
    if (!prev) return null;
    return conversions.filter(
      (c) =>
        inRange(c, prev) &&
        (campaignFilter === "all" || c.campaignId === campaignFilter)
    );
  }, [rangeInfo.previousRange, campaignFilter]);

  const filtered = React.useMemo(() => {
    const term = query.trim().toLowerCase();
    return currentScope.filter(
      (c) =>
        (statusFilter === "all" || c.status === statusFilter) &&
        (!term || (SEARCH_INDEX.get(c.id) ?? "").includes(term))
    );
  }, [currentScope, statusFilter, query]);

  const sorted = React.useMemo(() => {
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) =>
      sort.key === "date"
        ? (a.date + a.time).localeCompare(b.date + b.time) * dir
        : ((a[sort.key] - b[sort.key]) ||
            (a.date + a.time).localeCompare(b.date + b.time)) *
          dir
    );
  }, [filtered, sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = React.useMemo(
    () => sorted.slice(safePage * pageSize, safePage * pageSize + pageSize),
    [sorted, safePage, pageSize]
  );
  const startRow = sorted.length ? safePage * pageSize + 1 : 0;
  const endRow = Math.min(sorted.length, (safePage + 1) * pageSize);

  const selected = selectedId
    ? (conversions.find((c) => c.id === selectedId) ?? null)
    : null;

  const copyId = (id: string) => {
    if (!navigator.clipboard?.writeText) {
      toast.error("Clipboard is not available in this browser");
      return;
    }
    navigator.clipboard.writeText(id).then(
      () => toast.success("Order ID copied", { description: id }),
      () => toast.error("Could not copy the order ID")
    );
  };

  const handleExport = () => {
    if (!sorted.length) {
      toast.error("No conversions to export");
      return;
    }
    const header = [
      "Order",
      "Date",
      "Time",
      "Product",
      "Brand",
      "Campaign",
      "Link",
      "Channel",
      "Country",
      "Customer",
      "Order value (USD)",
      "Commission (USD)",
      "Status",
    ];
    const body = sorted.map((c) => {
      const campaign = campaignById(c.campaignId);
      const link = linkById(c.linkId);
      return [
        c.id,
        c.date,
        c.time,
        c.product,
        campaign.brand,
        campaign.name,
        link?.slug ?? "",
        link ? channels[link.channel].label : "",
        c.country,
        c.newCustomer ? "New" : "Returning",
        c.orderValue.toFixed(2),
        c.commission.toFixed(2),
        conversionStatusMeta[c.status].label,
      ]
        .map(escapeCsvCell)
        .join(",");
    });
    const csv = [header.map(escapeCsvCell).join(","), ...body].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `conversions-${rangeKey}-${TODAY}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${number.format(sorted.length)} conversions`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Conversions</h1>
          <p className="text-muted-foreground text-sm">
            Every order from your links, with the commission it earned and where
            it is in the payout cycle.
          </p>
        </div>
        <Button variant="outline" onClick={handleExport}>
          <Download />
          Export CSV
        </Button>
      </div>

      <ConversionsSummaryStrip
        current={currentScope}
        previous={previousScope}
        compare={rangeInfo.compare}
      />

      <CommissionChartCard
        items={currentScope}
        range={rangeInfo.currentRange}
        weekly={rangeKey === "all"}
        label={rangeInfo.label}
      />

      <Card className="gap-0 pb-0">
        <CardHeader className="gap-y-4 pb-4">
          <div className="space-y-0.5">
            <CardTitle>Orders</CardTitle>
            <CardDescription>
              Commissions stay Pending for 30 days while orders can be returned,
              then become Approved and are paid on the 1st of the month.
              Refunded orders are reversed.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Tabs
              value={rangeKey}
              onValueChange={(value) => {
                setRangeKey(value as RangeKey);
                setPage(0);
              }}
            >
              <TabsList aria-label="Date range">
                {RANGE_TABS.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <Select
              items={STATUS_ITEMS}
              value={statusFilter}
              onValueChange={(value) => {
                if (!value) return;
                setStatusFilter(value);
                setPage(0);
              }}
            >
              <SelectTrigger
                className="w-36"
                aria-label="Filter by status"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {STATUS_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select
              items={CAMPAIGN_FILTER_ITEMS}
              value={campaignFilter}
              onValueChange={(value) => {
                if (!value) return;
                setCampaignFilter(value);
                setPage(0);
              }}
            >
              <SelectTrigger
                className="w-44"
                aria-label="Filter by campaign"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {CAMPAIGN_FILTER_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <InputGroup className="w-full sm:ms-auto sm:w-64">
              <InputGroupInput
                type="search"
                placeholder="Search order, product or country"
                aria-label="Search conversions"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
              />
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
            </InputGroup>
          </div>
        </CardHeader>

        {pageRows.length ? (
          <div className="overflow-x-auto border-t">
            <table className="w-full min-w-[1040px] text-sm">
              <thead className="bg-muted/40 text-muted-foreground text-xs">
                <tr className="border-b">
                  <SortHeader
                    label="Order"
                    column="date"
                    sort={sort}
                    onSort={(col) => {
                      setSort((prev) =>
                        prev.key === col
                          ? { key: col, dir: prev.dir === "asc" ? "desc" : "asc" }
                          : { key: col, dir: "desc" }
                      );
                      setPage(0);
                    }}
                  />
                  <th className="px-4 py-2 text-start font-medium">Product</th>
                  <th className="px-4 py-2 text-start font-medium">Link</th>
                  <th className="px-4 py-2 text-start font-medium">Country</th>
                  <th className="px-4 py-2 text-start font-medium">Customer</th>
                  <SortHeader
                    label="Order value"
                    column="orderValue"
                    sort={sort}
                    align="end"
                    onSort={(col) => {
                      setSort((prev) =>
                        prev.key === col
                          ? { key: col, dir: prev.dir === "asc" ? "desc" : "asc" }
                          : { key: col, dir: "desc" }
                      );
                      setPage(0);
                    }}
                  />
                  <SortHeader
                    label="Commission"
                    column="commission"
                    sort={sort}
                    align="end"
                    onSort={(col) => {
                      setSort((prev) =>
                        prev.key === col
                          ? { key: col, dir: prev.dir === "asc" ? "desc" : "asc" }
                          : { key: col, dir: "desc" }
                      );
                      setPage(0);
                    }}
                  />
                  <th className="px-4 py-2 text-start font-medium">Status</th>
                  <th className="w-12 px-2 py-2">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pageRows.map((row) => {
                  const campaign = campaignById(row.campaignId);
                  const link = linkById(row.linkId);
                  const refunded = row.status === "rejected";
                  return (
                    <tr
                      key={row.id}
                      onClick={() => {
                        setSelectedId(row.id);
                        setSheetOpen(true);
                      }}
                      className="hover:bg-muted/30 cursor-pointer"
                    >
                      <td className="px-4 py-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(row.id);
                            setSheetOpen(true);
                          }}
                          className="font-medium whitespace-nowrap tabular-nums underline-offset-4 hover:underline"
                        >
                          {row.id}
                        </button>
                        <p className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
                          {orderTimestamp(row)}
                        </p>
                      </td>
                      <td className="max-w-56 px-4 py-2.5">
                        <p className="truncate">{row.product}</p>
                        <p className="text-muted-foreground truncate text-xs">
                          {campaign.brand}
                        </p>
                      </td>
                      <td className="px-4 py-2.5">
                        <p className="whitespace-nowrap">
                          /{link?.slug ?? row.linkId}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {link ? channels[link.channel].label : "Unknown"}
                        </p>
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <span className="text-muted-foreground me-1.5 text-xs tabular-nums">
                          {row.country}
                        </span>
                        {countryName(row.country)}
                      </td>
                      <td className="text-muted-foreground px-4 py-2.5 text-xs whitespace-nowrap">
                        {row.newCustomer ? "New" : "Returning"}
                      </td>
                      <td className="px-4 py-2.5 text-end whitespace-nowrap tabular-nums">
                        {money.format(row.orderValue)}
                      </td>
                      <td
                        className={cn(
                          "px-4 py-2.5 text-end font-medium whitespace-nowrap tabular-nums",
                          refunded &&
                            "text-muted-foreground font-normal line-through"
                        )}
                      >
                        {money.format(row.commission)}
                      </td>
                      <td className="px-4 py-2.5">
                        <ConversionStatusLabel status={row.status} />
                      </td>
                      <td
                        className="px-2 py-1.5 text-end"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label={`Actions for ${row.id}`}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedId(row.id);
                                setSheetOpen(true);
                              }}
                            >
                              <Eye />
                              Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => copyId(row.id)}>
                              <Copy />
                              Copy order ID
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty className="border-t py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ReceiptText />
              </EmptyMedia>
              <EmptyTitle>No conversions found</EmptyTitle>
              <EmptyDescription>
                Nothing matches these filters. Try a longer date range or clear
                the search.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                variant="outline"
                onClick={() => {
                  setStatusFilter("all");
                  setCampaignFilter("all");
                  setQuery("");
                  setRangeKey("all");
                  setPage(0);
                }}
              >
                Clear filters
              </Button>
            </EmptyContent>
          </Empty>
        )}

        {sorted.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
            <div className="text-muted-foreground flex items-center gap-2 text-xs">
              <span>Rows per page</span>
              <Select
                items={PAGE_SIZE_ITEMS}
                value={String(pageSize)}
                onValueChange={(value) => {
                  if (!value) return;
                  setPageSize(Number(value));
                  setPage(0);
                }}
              >
                <SelectTrigger className="w-20" aria-label="Rows per page">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {PAGE_SIZE_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3">
              <span
                className="text-muted-foreground text-xs tabular-nums"
                aria-live="polite"
              >
                {number.format(startRow)}-{number.format(endRow)} of{" "}
                {number.format(sorted.length)}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  disabled={safePage === 0}
                  onClick={() => setPage(safePage - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  disabled={safePage >= pageCount - 1}
                  onClick={() => setPage(safePage + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      <ConversionDetailSheet
        conversion={selected}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onCopy={copyId}
      />
    </div>
  );
}
