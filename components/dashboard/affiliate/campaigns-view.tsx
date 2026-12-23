"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, Link2, Plus, Repeat, Search, Store } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { toast } from "sonner";
import {
  LINK_DOMAIN,
  TODAY,
  campaignStats,
  campaigns,
  channels,
  commissionLabel,
  conversions,
  dayLabel,
  earned,
  linkStats,
  linksSeed,
  money,
  money0,
  number,
  percent,
  periodRanges,
  shiftDays,
  type Campaign,
  type CampaignStatus,
} from "@/data/affiliate";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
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
import { Separator } from "@/components/ui/separator";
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
  Delta,
  DotLabel,
} from "@/components/dashboard/affiliate/affiliate-primitives";

const STATUS_META: Record<
  CampaignStatus,
  { label: string; tab: string; dot: string }
> = {
  joined: { label: "Joined", tab: "Joined", dot: "bg-emerald-500" },
  available: { label: "Open to join", tab: "Marketplace", dot: "bg-primary" },
  "pending-approval": {
    label: "Pending approval",
    tab: "Pending",
    dot: "bg-amber-500",
  },
  paused: { label: "Paused", tab: "Paused", dot: "bg-muted-foreground" },
};

const STATUS_ORDER: CampaignStatus[] = [
  "joined",
  "available",
  "pending-approval",
  "paused",
];

const CATEGORIES = Array.from(
  new Set(campaigns.map((c) => c.category))
).sort();

const CATEGORY_ITEMS = [
  { value: "all", label: "All categories" },
  ...CATEGORIES.map((category) => ({ value: category, label: category })),
];

const INITIAL_STATUSES: Record<string, CampaignStatus> = Object.fromEntries(
  campaigns.map((c) => [c.id, c.status])
);

const chartConfig = {
  commission: {
    label: "Commission",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

function estimatedEpc(campaign: Campaign): number {
  const perSale =
    campaign.commission.type === "percent"
      ? campaign.commission.rate * ((campaign.aov[0] + campaign.aov[1]) / 2)
      : campaign.commission.amount;
  return perSale * campaign.cr;
}

function last30Series(campaignId: string) {
  const from = shiftDays(TODAY, -29);
  const relevant = conversions.filter(
    (c) => c.campaignId === campaignId && c.date >= from && c.date <= TODAY
  );
  return Array.from({ length: 30 }, (_, idx) => {
    const date = shiftDays(from, idx);
    return {
      date,
      label: dayLabel(date),
      commission: earned(relevant.filter((c) => c.date === date)),
    };
  });
}

function BrandMonogram({ brand }: { brand: string }) {
  const initials = brand
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className="bg-muted text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-md text-xs font-semibold"
    >
      {initials}
    </span>
  );
}

function CampaignTags({ campaign }: { campaign: Campaign }) {
  const chip = "bg-muted inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs";
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className={`${chip} text-foreground font-medium`}>
        {commissionLabel(campaign)} commission
      </span>
      <span className={`${chip} text-muted-foreground`}>
        <Clock className="size-3" />
        {campaign.cookieDays}-day cookie
      </span>
      {campaign.recurring && (
        <span className={`${chip} text-muted-foreground`}>
          <Repeat className="size-3" />
          Recurring
        </span>
      )}
    </div>
  );
}

function MiniSparkline({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);
  const points = values
    .map(
      (v, idx) =>
        `${((idx / Math.max(1, values.length - 1)) * 112).toFixed(1)},${(
          34 -
          (v / max) * 32
        ).toFixed(1)}`
    )
    .join(" ");
  return (
    <svg
      viewBox="0 0 112 36"
      className="h-9 w-28 shrink-0"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon
        points={`0,36 ${points} 112,36`}
        fill="var(--primary)"
        fillOpacity={0.08}
      />
      <polyline
        points={points}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function CampaignCard({
  campaign,
  status,
  onOpen,
  onJoin,
}: {
  campaign: Campaign;
  status: CampaignStatus;
  onOpen: () => void;
  onJoin: () => void;
}) {
  const stats = status === "joined" ? campaignStats(campaign.id) : null;
  const rawSeries = stats?.links
    ? last30Series(campaign.id).map((d) => d.commission)
    : null;
  const smoothed = rawSeries?.map((_, idx) => {
    const window = rawSeries.slice(Math.max(0, idx - 2), idx + 1);
    return window.reduce((s, v) => s + v, 0) / window.length;
  });

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex items-center gap-3">
          <BrandMonogram brand={campaign.brand} />
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={onOpen}
              className="block max-w-full truncate text-left text-sm font-semibold hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {campaign.brand}
            </button>
            <p className="text-muted-foreground truncate text-xs">
              {campaign.name} · {campaign.category}
            </p>
          </div>
          <DotLabel dot={STATUS_META[status].dot}>
            {STATUS_META[status].label}
          </DotLabel>
        </div>

        <CampaignTags campaign={campaign} />

        {stats && stats.links ? (
          <>
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs">
                  Commission, all time
                </p>
                <p className="font-display text-2xl tabular-nums">
                  {money.format(stats.commission)}
                </p>
              </div>
              {smoothed && <MiniSparkline values={smoothed} />}
            </div>
            <dl className="grid grid-cols-4 divide-x rounded-lg border text-center">
              {[
                { label: "Clicks", value: number.format(stats.clicks) },
                { label: "Sales", value: number.format(stats.conversions) },
                { label: "CR", value: percent(stats.rate) },
                { label: "EPC", value: money.format(stats.epc) },
              ].map((item) => (
                <div key={item.label} className="min-w-0 px-1 py-2">
                  <dt className="text-muted-foreground text-[11px]">
                    {item.label}
                  </dt>
                  <dd className="truncate text-sm font-medium tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : stats ? (
          <p className="text-muted-foreground text-xs">
            No links yet. Create your first link to start tracking clicks and
            sales.
          </p>
        ) : (
          <div className="space-y-3">
            <p className="text-muted-foreground line-clamp-2 text-xs">
              {campaign.description}
            </p>
            {status === "available" && (
              <p className="text-xs">
                <span className="text-muted-foreground">Estimated EPC </span>
                <span className="font-medium tabular-nums">
                  {money.format(estimatedEpc(campaign))}
                </span>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="bg-muted/30 grid grid-cols-2 gap-2 border-t p-3">
        {status === "paused" ? (
          <p className="text-muted-foreground col-span-2 py-1.5 text-center text-xs">
            Paused by the brand. Existing links stop earning while paused.
          </p>
        ) : (
          <>
            <Button variant="outline" onClick={onOpen}>
              Details
            </Button>
            {status === "joined" && (
              <Button
                nativeButton={false}
                render={
                  <Link
                    href={`/dashboard/affiliate/links?campaign=${campaign.id}`}
                  />
                }
              >
                <Link2 />
                Create link
              </Button>
            )}
            {status === "available" && (
              <Button onClick={onJoin}>
                <Plus />
                Join
              </Button>
            )}
            {status === "pending-approval" && (
              <Button disabled>Pending review</Button>
            )}
          </>
        )}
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
    <section className="space-y-2">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function CampaignDetailSheet({
  campaign,
  status,
  open,
  onOpenChange,
  onJoin,
}: {
  campaign: Campaign | null;
  status: CampaignStatus | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onJoin: (id: string) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        {campaign && status && (
          <CampaignSheetBody
            campaign={campaign}
            status={status}
            onJoin={onJoin}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}

function CampaignSheetBody({
  campaign,
  status,
  onJoin,
}: {
  campaign: Campaign;
  status: CampaignStatus;
  onJoin: (id: string) => void;
}) {
  const isJoined = status === "joined";
  const stats = campaignStats(campaign.id);
  const campaignLinks = linksSeed.filter((l) => l.campaignId === campaign.id);
  const series = isJoined ? last30Series(campaign.id) : [];
  const total30 = series.reduce((s, d) => s + d.commission, 0);

  const terms = [
    { label: "Commission", value: `${commissionLabel(campaign)} per sale` },
    { label: "Cookie window", value: `${campaign.cookieDays} days` },
    {
      label: "Recurring",
      value: campaign.recurring ? "Yes, on renewals" : "No",
    },
    { label: "Payout", value: "After the 30-day return window" },
    {
      label: isJoined ? "EPC, all time" : "Est. EPC",
      value: money.format(
        isJoined && stats.clicks ? stats.epc : estimatedEpc(campaign)
      ),
    },
  ];

  return (
    <>
      <SheetHeader className="border-b pr-12">
        <div className="flex items-center gap-3">
          <BrandMonogram brand={campaign.brand} />
          <div className="min-w-0">
            <SheetTitle className="truncate">{campaign.brand}</SheetTitle>
            <SheetDescription className="truncate text-xs">
              {campaign.name} · {campaign.category}
            </SheetDescription>
          </div>
        </div>
        <DotLabel dot={STATUS_META[status].dot} className="mt-1">
          {STATUS_META[status].label}
        </DotLabel>
      </SheetHeader>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        <SheetSection title="About">
          <p className="text-muted-foreground text-sm">
            {campaign.description}
          </p>
        </SheetSection>

        <SheetSection title="Terms">
          <dl className="divide-y rounded-lg border text-sm">
            {terms.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 px-3 py-2"
              >
                <dt className="text-muted-foreground">{item.label}</dt>
                <dd className="text-right font-medium tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </SheetSection>

        <SheetSection title="Products">
          <ul className="flex flex-wrap gap-1.5">
            {campaign.products.map((product) => (
              <li
                key={product}
                className="bg-muted rounded-md px-2 py-1 text-xs"
              >
                {product}
              </li>
            ))}
          </ul>
        </SheetSection>

        {isJoined && (
          <>
            <Separator />
            <SheetSection title="Last 30 days">
              <p className="text-muted-foreground -mt-1 text-xs tabular-nums">
                {money.format(total30)} earned commission
              </p>
              <ChartContainer
                config={chartConfig}
                className="aspect-auto h-36 w-full"
              >
                <BarChart data={series} margin={{ left: 0, right: 0, top: 4 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    fontSize={11}
                    minTickGap={24}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={
                      <ChartTooltipContent
                        formatter={(value) => (
                          <div className="flex w-full justify-between gap-4">
                            <span className="text-muted-foreground">
                              Commission
                            </span>
                            <span className="font-medium tabular-nums">
                              {money.format(Number(value))}
                            </span>
                          </div>
                        )}
                      />
                    }
                  />
                  <Bar
                    dataKey="commission"
                    fill="var(--color-commission)"
                    radius={2}
                  />
                </BarChart>
              </ChartContainer>
            </SheetSection>

            <SheetSection title={`Your links (${campaignLinks.length})`}>
              {campaignLinks.length ? (
                <ul className="divide-y rounded-lg border">
                  {campaignLinks.map((link) => {
                    const statsItem = linkStats(link.id);
                    return (
                      <li key={link.id} className="space-y-1 px-3 py-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="truncate text-sm font-medium">
                            {link.label}
                          </p>
                          <span className="text-sm font-medium tabular-nums">
                            {money.format(statsItem.commission)}
                          </span>
                        </div>
                        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
                          <span className="truncate">
                            {LINK_DOMAIN}/{link.slug}
                          </span>
                          <span>{channels[link.channel].label}</span>
                          <span>
                            {number.format(statsItem.clicks)} clicks ·{" "}
                            {number.format(statsItem.conversions)} sales ·{" "}
                            {percent(statsItem.rate)}
                          </span>
                          <DotLabel
                            dot={
                              link.status === "active"
                                ? "bg-emerald-500"
                                : "bg-muted-foreground"
                            }
                          >
                            {link.status === "active" ? "Active" : "Paused"}
                          </DotLabel>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-muted-foreground text-xs">
                  No links yet for this campaign.
                </p>
              )}
            </SheetSection>
          </>
        )}
      </div>

      {status !== "paused" && (
        <SheetFooter className="border-t">
          {isJoined && (
            <Button
              nativeButton={false}
              render={
                <Link
                  href={`/dashboard/affiliate/links?campaign=${campaign.id}`}
                />
              }
            >
              <Link2 />
              Create link
            </Button>
          )}
          {status === "available" && (
            <Button onClick={() => onJoin(campaign.id)}>
              <Plus />
              Join campaign
            </Button>
          )}
          {status === "pending-approval" && (
            <Button disabled>Application pending</Button>
          )}
        </SheetFooter>
      )}
    </>
  );
}

function CampaignSummaryStrip({
  statuses,
}: {
  statuses: Record<string, CampaignStatus>;
}) {
  const joined = campaigns.filter((c) => statuses[c.id] === "joined");
  const available = campaigns.filter((c) => statuses[c.id] === "available");
  const month = periodRanges("month");

  const statsList = joined.map((campaign) => ({
    campaign,
    current: campaignStats(campaign.id, month.current),
    allTime: campaignStats(campaign.id),
  }));

  const monthCommission = statsList.reduce(
    (s, item) => s + item.current.commission,
    0
  );
  const prevMonthCommission = joined.reduce(
    (s, c) => s + campaignStats(c.id, month.previous).commission,
    0
  );
  const best = statsList
    .filter((item) => item.allTime.clicks > 0)
    .sort((a, b) => b.allTime.epc - a.allTime.epc)[0];

  const topRate = available
    .map((c) => commissionLabel(c))
    .filter((label) => label.endsWith("%"))
    .sort((a, b) => parseFloat(b) - parseFloat(a))[0];

  const cards = [
    {
      label: "Joined campaigns",
      value: `${joined.length}`,
      suffix: `/ ${campaigns.length}`,
      note: `${statsList.filter((i) => i.allTime.links > 0).length} with active links`,
    },
    {
      label: "Commission this month",
      value: money0.format(monthCommission),
      note: (
        <Delta
          current={monthCommission}
          previous={prevMonthCommission}
          suffix={month.compare}
        />
      ),
    },
    {
      label: "Best EPC",
      value: best ? money.format(best.allTime.epc) : "None",
      note: best ? `${best.campaign.brand}, all time` : "No clicks yet",
    },
    {
      label: "Available to join",
      value: `${available.length}`,
      note: topRate ? `Up to ${topRate} commission` : "Check back soon",
    },
  ];

  return (
    <Card className="overflow-hidden py-0">
      <div className="bg-border grid grid-cols-2 gap-px lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-card min-w-0 space-y-1 p-4">
            <p className="text-muted-foreground text-xs">{card.label}</p>
            <p className="flex items-baseline gap-1">
              <span className="font-display truncate text-2xl tabular-nums">
                {card.value}
              </span>
              {card.suffix && (
                <span className="text-muted-foreground text-sm tabular-nums">
                  {card.suffix}
                </span>
              )}
            </p>
            <p className="text-muted-foreground truncate text-xs">
              {card.note}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function CampaignsView() {
  const [statuses, setStatuses] =
    React.useState<Record<string, CampaignStatus>>(INITIAL_STATUSES);
  const [tab, setTab] = React.useState<CampaignStatus>("joined");
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const counts = React.useMemo(() => {
    const map: Record<CampaignStatus, number> = {
      joined: 0,
      available: 0,
      "pending-approval": 0,
      paused: 0,
    };
    Object.values(statuses).forEach((status) => {
      map[status] += 1;
    });
    return map;
  }, [statuses]);

  const term = query.trim().toLowerCase();
  const filtered = campaigns.filter(
    (c) =>
      statuses[c.id] === tab &&
      (category === "all" || c.category === category) &&
      (!term ||
        [c.brand, c.name, c.category, ...c.products].some((val) =>
          val.toLowerCase().includes(term)
        ))
  );

  const setStatus = (id: string, next: CampaignStatus) =>
    setStatuses((prev) => ({ ...prev, [id]: next }));

  const handleJoin = (id: string) => {
    const campaign = campaigns.find((c) => c.id === id);
    if (!campaign) return;
    const prevStatus = statuses[id];
    setStatus(id, "joined");
    toast(`You joined ${campaign.brand}`, {
      description: "Create a link to start earning on this campaign.",
      duration: 8000,
      action: {
        label: "Undo",
        onClick: () => setStatus(id, prevStatus),
      },
    });
  };

  const selected = selectedId
    ? (campaigns.find((c) => c.id === selectedId) ?? null)
    : null;
  const hasFilters = Boolean(term) || category !== "all";

  return (
    <>
      <CampaignSummaryStrip statuses={statuses} />

      <Card>
        <CardHeader>
          <CardTitle>Campaigns</CardTitle>
          <CardDescription>
            Brands you promote and programs open to new partners.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-full overflow-x-auto overflow-y-hidden py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Tabs
                value={tab}
                onValueChange={(value) => setTab(value as CampaignStatus)}
              >
                <TabsList>
                  {STATUS_ORDER.map((status) => (
                    <TabsTrigger key={status} value={status}>
                      {STATUS_META[status].tab}
                      <span className="text-muted-foreground tabular-nums">
                        {counts[status]}
                      </span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            <div className="flex gap-2">
              <InputGroup className="lg:w-64">
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search brands or products"
                  aria-label="Search campaigns"
                />
              </InputGroup>

              <Select
                items={CATEGORY_ITEMS}
                value={category}
                onValueChange={(value) => value && setCategory(value)}
              >
                <SelectTrigger
                  className="w-36 shrink-0"
                  aria-label="Category"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end" alignItemWithTrigger={false}>
                  <SelectGroup>
                    {CATEGORY_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          {filtered.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((campaign) => (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  status={statuses[campaign.id]}
                  onOpen={() => {
                    setSelectedId(campaign.id);
                    setSheetOpen(true);
                  }}
                  onJoin={() => handleJoin(campaign.id)}
                />
              ))}
            </div>
          ) : (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Store />
                </EmptyMedia>
                <EmptyTitle>
                  {hasFilters
                    ? "No campaigns match"
                    : `No ${STATUS_META[tab].tab.toLowerCase()} campaigns`}
                </EmptyTitle>
                <EmptyDescription>
                  {hasFilters
                    ? "Try a different search or category."
                    : tab === "joined"
                      ? "Join a campaign from the marketplace to start earning."
                      : "Nothing here right now. Check the marketplace for open programs."}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                {hasFilters ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setQuery("");
                      setCategory("all");
                    }}
                  >
                    Clear filters
                  </Button>
                ) : (
                  tab !== "available" && (
                    <Button
                      variant="outline"
                      onClick={() => setTab("available")}
                    >
                      Browse marketplace
                    </Button>
                  )
                )}
              </EmptyContent>
            </Empty>
          )}
        </CardContent>
      </Card>

      <CampaignDetailSheet
        campaign={selected}
        status={selected ? statuses[selected.id] : null}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onJoin={handleJoin}
      />
    </>
  );
}
