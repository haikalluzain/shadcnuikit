import Link from "next/link";
import { ArrowRight, Banknote, Gem, Info, ShoppingBag, Wallet } from "lucide-react";
import {
  LINK_DOMAIN,
  TODAY,
  balance,
  campaignById,
  channels,
  conversions,
  dayLabel,
  earned,
  linkStats,
  linksSeed,
  money,
  money0,
  number,
  payoutMethods,
  payouts,
  percent,
  shiftDays,
  type ChannelKey,
} from "@/data/affiliate";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EarningsChartCard } from "@/components/dashboard/affiliate/earnings-chart-card";
import { OverviewHeader } from "@/components/dashboard/affiliate/overview-header";

export const metadata = {
  title: "Affiliate Dashboard | Shadcn UI Kit",
  description: "Affiliate partner overview, earnings, top links, and payouts.",
};

const PARTNER_LEVELS = [
  { name: "Starter", min: 0, bonus: 0 },
  { name: "Silver", min: 1000, bonus: 1 },
  { name: "Gold", min: 5000, bonus: 2 },
  { name: "Platinum", min: 15000, bonus: 3 },
  { name: "Diamond", min: 30000, bonus: 5 },
] as const;

const MONTHLY_GOAL = 6000;
const GAUGE_RADIUS = 80;
const GAUGE_ARC = Math.PI * GAUGE_RADIUS;

export default function AffiliateOverviewPage() {
  const lifetimeEarnings = earned(conversions);
  const currentTierIndex = PARTNER_LEVELS.reduce(
    (best, tier, idx) => (lifetimeEarnings >= tier.min ? idx : best),
    0
  );
  const currentTier = PARTNER_LEVELS[currentTierIndex];
  const nextTier = PARTNER_LEVELS[currentTierIndex + 1];
  const tierProgress = nextTier
    ? Math.max(
        0,
        Math.min(
          100,
          ((lifetimeEarnings - currentTier.min) /
            (nextTier.min - currentTier.min)) *
            100
        )
      )
    : 100;

  const defaultMethod = payoutMethods[0];

  const novemberEarned = earned(
    conversions.filter((c) => c.date.startsWith("2026-11"))
  );
  const goalPct = Math.round((novemberEarned / MONTHLY_GOAL) * 100);
  const goalToGo = Math.max(0, MONTHLY_GOAL - novemberEarned);
  const elapsedDays = Number(TODAY.slice(8, 10)) - 1 + 10 / 24;
  const dailyAvg = novemberEarned / elapsedDays;
  const projected = Math.round(dailyAvg * 30);
  const goalDash =
    Math.max(0, Math.min(1, novemberEarned / MONTHLY_GOAL)) * GAUGE_ARC;

  const last30 = { from: shiftDays(TODAY, -29), to: TODAY };
  const topLinks = linksSeed
    .map((link) => ({
      link,
      campaign: campaignById(link.campaignId),
      stats: linkStats(link.id, last30),
    }))
    .sort((a, b) => b.stats.commission - a.stats.commission)
    .slice(0, 5);

  const channelTotalsMap = new Map<
    ChannelKey,
    { clicks: number; commission: number }
  >();
  for (const key of Object.keys(channels) as ChannelKey[]) {
    channelTotalsMap.set(key, { clicks: 0, commission: 0 });
  }
  for (const link of linksSeed) {
    const stats = linkStats(link.id, last30);
    const entry = channelTotalsMap.get(link.channel)!;
    entry.clicks += stats.clicks;
    entry.commission += stats.commission;
  }
  const channelRows = (Object.keys(channels) as ChannelKey[])
    .map((key) => ({
      key,
      ...channels[key],
      ...channelTotalsMap.get(key)!,
    }))
    .sort((a, b) => b.clicks - a.clicks);
  const totalChannelClicks = channelRows.reduce((s, r) => s + r.clicks, 0);

  const recentOrders = conversions
    .filter((c) => c.status !== "rejected")
    .slice()
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
    .slice(0, 11);
  const latestPayout = payouts[0];

  type ActivityItem =
    | {
        id: string;
        kind: "order";
        sortKey: string;
        title: string;
        subtitle: string;
        amount: string;
        when: string;
      }
    | {
        id: string;
        kind: "payout";
        sortKey: string;
        title: string;
        subtitle: string;
        amount: string;
        when: string;
      };

  const activityItems: ActivityItem[] = [
    ...recentOrders.map((order) => {
      const campaign = campaignById(order.campaignId);
      return {
        id: order.id,
        kind: "order" as const,
        sortKey: `${order.date}T${order.time}`,
        title: order.product,
        subtitle: `${campaign.brand} · ${order.country}${order.newCustomer ? " · new customer" : ""}`,
        amount: `+${money.format(order.commission)}`,
        when:
          order.date === TODAY
            ? order.time
            : `${dayLabel(order.date)}, ${order.time}`,
      };
    }),
    ...(latestPayout
      ? [
          {
            id: latestPayout.id,
            kind: "payout" as const,
            sortKey: `${latestPayout.date}T00:00`,
            title: "Payout sent",
            subtitle: `${number.format(latestPayout.conversions)} conversions`,
            amount: money.format(latestPayout.amount),
            when: dayLabel(latestPayout.date),
          },
        ]
      : []),
  ].sort((a, b) => b.sortKey.localeCompare(a.sortKey));

  return (
    <div className="space-y-4">
      <OverviewHeader />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="grid lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Partner level</CardTitle>
              <CardDescription>
                Higher levels add a bonus on top of every commission
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3 sm:w-52 sm:shrink-0">
                  <span className="bg-muted flex size-12 items-center justify-center rounded-xl">
                    <Gem className="size-6" />
                  </span>
                  <div>
                    <p className="text-lg font-semibold tracking-tight">
                      {currentTier.name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      +{currentTier.bonus}% commission bonus
                    </p>
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-muted-foreground">
                      Lifetime earnings
                    </span>
                    <span className="tabular-nums">
                      <span className="font-medium">
                        {money0.format(lifetimeEarnings)}
                      </span>
                      {nextTier && (
                        <span className="text-muted-foreground">
                          {" "}
                          / {money0.format(nextTier.min)}
                        </span>
                      )}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Progress to next level"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(tierProgress)}
                    className="bg-muted h-2 w-full overflow-hidden rounded-full"
                  >
                    <div
                      className="bg-primary h-full rounded-full"
                      style={{ width: `${tierProgress}%` }}
                    />
                  </div>
                  <div className="text-muted-foreground flex justify-between text-xs">
                    <span>{currentTier.name}</span>
                    <span>
                      {nextTier
                        ? `${money0.format(Math.max(0, nextTier.min - lifetimeEarnings))} to ${nextTier.name}`
                        : "Top tier reached"}
                    </span>
                  </div>
                </div>
              </div>

              <ol className="grid grid-cols-5 gap-1.5" aria-label="Levels">
                {PARTNER_LEVELS.map((tier, idx) => (
                  <li key={tier.name} className="space-y-1">
                    <div
                      className={
                        idx <= currentTierIndex
                          ? "bg-primary h-1 rounded-full"
                          : "bg-muted h-1 rounded-full"
                      }
                    />
                    <p
                      className={
                        idx === currentTierIndex
                          ? "text-xs font-medium"
                          : "text-muted-foreground text-xs"
                      }
                    >
                      {tier.name}
                    </p>
                  </li>
                ))}
              </ol>

              <Link
                href="/dashboard/affiliate/conversions"
                className="bg-muted/50 hover:bg-muted flex items-center gap-2 rounded-lg px-3 py-2 text-xs transition-colors"
              >
                <Info className="text-muted-foreground size-3.5 shrink-0" />
                <span className="text-muted-foreground flex-1">
                  Levels count approved and paid commission. Refunded orders do
                  not count.
                </span>
                <ArrowRight className="text-muted-foreground size-3.5 shrink-0" />
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-muted-foreground font-normal">
              Available balance
            </CardTitle>
            <CardDescription>
              {defaultMethod.label} · {defaultMethod.detail}
            </CardDescription>
            <CardAction>
              <span className="bg-muted flex size-8 items-center justify-center rounded-full">
                <Wallet className="size-4" />
              </span>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-end gap-1">
            <p className="font-display text-3xl tabular-nums">
              {money.format(balance.available)}
            </p>
            <p className="text-muted-foreground text-xs tabular-nums">
              {money.format(balance.pending)} pending in the 30-day return
              window
            </p>
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-2">
            <Button
              nativeButton={false}
              render={<Link href="/dashboard/affiliate/payouts" />}
            >
              Pay out
            </Button>
            <p className="text-muted-foreground text-center text-xs">
              Next automatic payout on Dec 1
            </p>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="grid lg:col-span-2">
          <EarningsChartCard />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Monthly goal</CardTitle>
            <CardDescription className="tabular-nums">
              {money0.format(MONTHLY_GOAL)} in November
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col items-center justify-between gap-4">
            <div className="relative w-full max-w-60">
              <svg viewBox="0 0 200 110" className="w-full" aria-hidden="true">
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  className="stroke-muted"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  className="stroke-primary"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={`${goalDash} ${GAUGE_ARC}`}
                />
              </svg>
              <div className="absolute inset-x-0 bottom-0 text-center">
                <p className="font-display text-3xl tabular-nums">
                  {goalPct}%
                </p>
                <p className="text-muted-foreground text-xs">of goal</p>
              </div>
            </div>

            <dl className="grid w-full grid-cols-3 divide-x rounded-lg border text-center">
              <div className="px-2 py-2">
                <dt className="text-muted-foreground text-xs">Earned</dt>
                <dd className="text-sm font-medium tabular-nums">
                  {money0.format(novemberEarned)}
                </dd>
              </div>
              <div className="px-2 py-2">
                <dt className="text-muted-foreground text-xs">To go</dt>
                <dd className="text-sm font-medium tabular-nums">
                  {money0.format(goalToGo)}
                </dd>
              </div>
              <div className="px-2 py-2">
                <dt className="text-muted-foreground text-xs">Projected</dt>
                <dd className="text-sm font-medium tabular-nums">
                  {money0.format(projected)}
                </dd>
              </div>
            </dl>

            <p className="text-muted-foreground text-center text-xs">
              At {money.format(dailyAvg)} a day you reach the goal{" "}
              {projected >= MONTHLY_GOAL
                ? "before month end."
                : "only if Black Friday week beats your average."}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card className="gap-0 pb-0">
            <CardHeader className="pb-4">
              <CardTitle>Top links</CardTitle>
              <CardDescription>By commission, last 30 days</CardDescription>
              <CardAction>
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href="/dashboard/affiliate/links" />}
                >
                  All links
                  <ArrowRight />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-sm">
                  <thead className="bg-muted/40 text-muted-foreground text-xs">
                    <tr className="border-y">
                      <th className="px-4 py-2 text-start font-medium">Link</th>
                      <th className="px-4 py-2 text-end font-medium">Clicks</th>
                      <th className="px-4 py-2 text-end font-medium">
                        Conv. rate
                      </th>
                      <th className="px-4 py-2 text-end font-medium">
                        Commission
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {topLinks.map(({ link, campaign, stats }) => (
                      <tr key={link.id}>
                        <td className="px-4 py-2.5">
                          <p className="font-medium">{link.label}</p>
                          <p className="text-muted-foreground text-xs">
                            {LINK_DOMAIN}/{link.slug} · {campaign.brand} ·{" "}
                            {channels[link.channel].label}
                          </p>
                        </td>
                        <td className="px-4 py-2.5 text-end tabular-nums">
                          {number.format(stats.clicks)}
                        </td>
                        <td className="px-4 py-2.5 text-end tabular-nums">
                          {percent(stats.rate, 2)}
                        </td>
                        <td className="px-4 py-2.5 text-end font-medium tabular-nums">
                          {money.format(stats.commission)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1">
            <CardHeader>
              <CardTitle>Clicks by channel</CardTitle>
              <CardDescription className="tabular-nums">
                {number.format(totalChannelClicks)} clicks, last 30 days
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className="flex h-2 gap-0.5 overflow-hidden rounded-full"
                aria-hidden="true"
              >
                {channelRows.map((row) => (
                  <div
                    key={row.key}
                    style={{
                      width: `${totalChannelClicks ? (row.clicks / totalChannelClicks) * 100 : 0}%`,
                      backgroundColor: row.color,
                    }}
                  />
                ))}
              </div>
              <ul className="space-y-3">
                {channelRows.map((row) => (
                  <li key={row.key} className="flex items-center gap-3 text-sm">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: row.color }}
                    />
                    <span className="flex-1">{row.label}</span>
                    <span className="text-muted-foreground w-12 text-end text-xs tabular-nums">
                      {Math.round(
                        totalChannelClicks
                          ? (row.clicks / totalChannelClicks) * 100
                          : 0
                      )}
                      %
                    </span>
                    <span className="w-16 text-end tabular-nums">
                      {number.format(row.clicks)}
                    </span>
                    <span className="text-muted-foreground w-16 text-end text-xs tabular-nums">
                      {money0.format(row.commission)}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Latest orders and payouts</CardDescription>
            <CardAction>
              <Button
                variant="ghost"
                size="icon"
                aria-label="All conversions"
                nativeButton={false}
                render={<Link href="/dashboard/affiliate/conversions" />}
              >
                <ArrowRight />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3.5">
              {activityItems.map((item) => {
                const Icon = item.kind === "payout" ? Banknote : ShoppingBag;
                return (
                  <li key={item.id} className="flex items-start gap-3">
                    <span className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-full">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {item.title}
                      </p>
                      <p className="text-muted-foreground truncate text-xs">
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="shrink-0 text-end">
                      <p className="text-sm font-medium tabular-nums">
                        {item.amount}
                      </p>
                      <p className="text-muted-foreground text-xs tabular-nums">
                        {item.when}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
