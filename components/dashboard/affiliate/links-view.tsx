"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Copy,
  ExternalLink,
  Link2Off,
  MoreHorizontal,
  Pause,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { z } from "zod";
import {
  LINK_DOMAIN,
  TODAY,
  campaignById,
  campaigns,
  channels,
  clicksIn,
  commissionLabel,
  conversionsIn,
  dailyLinkStats,
  dayLabel,
  earned,
  linkStats,
  linkUrl,
  linksSeed,
  money,
  number,
  percent,
  periodRanges,
  shiftDays,
  type AffiliateLink,
  type ChannelKey,
  type DateRange,
  type LinkStatus,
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
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Delta,
  DotLabel,
} from "@/components/dashboard/affiliate/affiliate-primitives";

const CHANNEL_KEYS = Object.keys(channels) as ChannelKey[];
const CHANNEL_TUPLE = CHANNEL_KEYS as [ChannelKey, ...ChannelKey[]];
const CHANNEL_ITEMS = CHANNEL_KEYS.map((key) => ({
  value: key,
  label: channels[key].label,
}));
const CHANNEL_FILTER_ITEMS = [
  { value: "all", label: "All channels" },
  ...CHANNEL_ITEMS,
];

const RANGE_OPTIONS = [
  { value: "7", label: "7d" },
  { value: "14", label: "14d" },
  { value: "30", label: "30d" },
] as const;

const CHART_CONFIG: ChartConfig = Object.fromEntries(
  CHANNEL_KEYS.map((key) => [
    key,
    { label: channels[key].label, color: channels[key].color },
  ])
);

const JOINED_CAMPAIGNS = campaigns.filter((c) => c.status === "joined");
const CAMPAIGN_ITEMS = JOINED_CAMPAIGNS.map((c) => ({
  value: c.id,
  label: `${c.brand} (${c.name}, ${commissionLabel(c)})`,
}));

function campaignHost(campaignId: string): string {
  const existing = linksSeed.find((l) => l.campaignId === campaignId);
  return existing ? existing.destination.split(/[/?]/)[0] : "";
}

const shortUrl = (link: { slug: string }) => `${LINK_DOMAIN}/${link.slug}`;
const stripProtocol = (url: string) => url.trim().replace(/^https?:\/\//i, "");

const LAST_30: DateRange = { from: shiftDays(TODAY, -29), to: TODAY };
const LAST_14_DAYS = Array.from({ length: 14 }, (_, idx) =>
  shiftDays(TODAY, idx - 13)
);

interface LinkStatSnapshot {
  clicks30: number;
  conversions30: number;
  rate30: number;
  epc30: number;
  commissionAll: number;
  spark: number[];
}

const ZERO_STATS: LinkStatSnapshot = {
  clicks30: 0,
  conversions30: 0,
  rate30: 0,
  epc30: 0,
  commissionAll: 0,
  spark: LAST_14_DAYS.map(() => 0),
};

const SEED_STATS = new Map<string, LinkStatSnapshot>(
  linksSeed.map((link) => {
    const s30 = linkStats(link.id, LAST_30);
    const sAll = linkStats(link.id);
    const byDate = new Map(
      dailyLinkStats
        .filter((row) => row.linkId === link.id)
        .map((row) => [row.date, row.clicks])
    );
    return [
      link.id,
      {
        clicks30: s30.clicks,
        conversions30: s30.conversions,
        rate30: s30.rate,
        epc30: s30.epc,
        commissionAll: sAll.commission,
        spark: LAST_14_DAYS.map((date) => byDate.get(date) ?? 0),
      },
    ];
  })
);

function copyText(text: string, label = "Link copied") {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    toast.error("Clipboard is not available in this browser");
    return;
  }
  navigator.clipboard.writeText(text).then(
    () => toast.success(label, { description: text }),
    () => toast.error("Could not copy to the clipboard")
  );
}

function periodSummary(range: DateRange, linkIds: string[]) {
  const clicks = clicksIn(range, linkIds);
  const convs = conversionsIn(range, linkIds);
  const valid = convs.filter((c) => c.status !== "rejected").length;
  const commission = earned(convs);
  return {
    clicks,
    rate: clicks ? valid / clicks : 0,
    epc: clicks ? commission / clicks : 0,
    commission,
  };
}

const WEEK_RANGE = periodRanges("week");

function LinksSummaryStrip({ links }: { links: AffiliateLink[] }) {
  const { now, before } = React.useMemo(() => {
    const ids = links.map((l) => l.id);
    return {
      now: periodSummary(WEEK_RANGE.current, ids),
      before: periodSummary(WEEK_RANGE.previous, ids),
    };
  }, [links]);

  const activeCount = links.filter((l) => l.status === "active").length;
  const pausedCount = links.length - activeCount;
  const campaignCount = new Set(links.map((l) => l.campaignId)).size;

  const cards = [
    {
      label: "Active links",
      value: number.format(activeCount),
      suffix: `/ ${number.format(links.length)}`,
      note: `${number.format(pausedCount)} paused, ${number.format(campaignCount)} campaigns`,
    },
    {
      label: "Clicks, last 7 days",
      value: number.format(now.clicks),
      note: (
        <Delta
          current={now.clicks}
          previous={before.clicks}
          suffix={WEEK_RANGE.compare}
        />
      ),
    },
    {
      label: "Conv. rate, last 7 days",
      value: percent(now.rate, 2),
      note: (
        <Delta
          current={now.rate}
          previous={before.rate}
          suffix={WEEK_RANGE.compare}
        />
      ),
    },
    {
      label: "EPC, last 7 days",
      value: money.format(now.epc),
      note: (
        <Delta
          current={now.epc}
          previous={before.epc}
          suffix={WEEK_RANGE.compare}
        />
      ),
    },
    {
      label: "Commission, last 7 days",
      value: money.format(now.commission),
      note: (
        <Delta
          current={now.commission}
          previous={before.commission}
          suffix={WEEK_RANGE.compare}
        />
      ),
    },
  ];

  return (
    <Card className="overflow-hidden py-0">
      <div className="bg-border grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((card, index) => (
          <div
            key={card.label}
            className={cn(
              "bg-card space-y-1 p-4",
              index === cards.length - 1 && "col-span-2 lg:col-span-1"
            )}
          >
            <p className="text-muted-foreground text-xs">{card.label}</p>
            <p className="flex items-baseline gap-1">
              <span className="font-display text-2xl tabular-nums">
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

function ClicksByChannelCard({ links }: { links: AffiliateLink[] }) {
  const [daysValue, setDaysValue] = React.useState("14");
  const days = Number(daysValue);

  const { data, totals, total } = React.useMemo(() => {
    const start = shiftDays(TODAY, -(days - 1));
    const linkChannel = new Map(links.map((l) => [l.id, l.channel]));
    const rows = new Map<string, Record<string, string | number>>();

    for (let i = 0; i < days; i += 1) {
      const date = shiftDays(start, i);
      const row: Record<string, string | number> = {
        date,
        label: dayLabel(date),
      };
      for (const ch of CHANNEL_KEYS) row[ch] = 0;
      rows.set(date, row);
    }

    const chTotals = Object.fromEntries(
      CHANNEL_KEYS.map((ch) => [ch, 0])
    ) as Record<ChannelKey, number>;

    for (const stat of dailyLinkStats) {
      if (stat.date < start || stat.date > TODAY) continue;
      const ch = linkChannel.get(stat.linkId);
      if (!ch) continue;
      const row = rows.get(stat.date);
      if (row) {
        row[ch] = Number(row[ch]) + stat.clicks;
        chTotals[ch] += stat.clicks;
      }
    }

    return {
      data: [...rows.values()],
      totals: chTotals,
      total: CHANNEL_KEYS.reduce((s, ch) => s + chTotals[ch], 0),
    };
  }, [links, days]);

  const sortedChannels = [...CHANNEL_KEYS].sort(
    (a, b) => totals[b] - totals[a]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Clicks by channel</CardTitle>
        <CardDescription>
          {number.format(total)} clicks in the last {days} days. Today is
          counted until 10:00.
        </CardDescription>
        <CardAction>
          <Tabs value={daysValue} onValueChange={setDaysValue}>
            <TabsList>
              {RANGE_OPTIONS.map((opt) => (
                <TabsTrigger key={opt.value} value={opt.value}>
                  {opt.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4">
        <ChartContainer
          config={CHART_CONFIG}
          className="aspect-auto h-[260px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={data}
            barCategoryGap={days > 14 ? 2 : 6}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={40}
              tickFormatter={(v) => number.format(Number(v))}
            />
            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.5 }}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  labelFormatter={(_, payload) => {
                    const date = payload?.[0]?.payload?.date as
                      | string
                      | undefined;
                    if (!date) return null;
                    return date === TODAY
                      ? `${dayLabel(date)} (so far)`
                      : dayLabel(date);
                  }}
                />
              }
            />
            {CHANNEL_KEYS.map((ch, idx) => (
              <Bar
                key={ch}
                dataKey={ch}
                stackId="clicks"
                fill={`var(--color-${ch})`}
                radius={idx === CHANNEL_KEYS.length - 1 ? [3, 3, 0, 0] : 0}
              />
            ))}
          </BarChart>
        </ChartContainer>

        <div className="bg-border grid grid-cols-2 gap-px overflow-hidden rounded-lg border sm:grid-cols-5">
          {sortedChannels.map((ch, idx) => (
            <div
              key={ch}
              className={cn(
                "bg-card space-y-0.5 p-3",
                idx === sortedChannels.length - 1 && "col-span-2 sm:col-span-1"
              )}
            >
              <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <span
                  className="size-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: channels[ch].color }}
                />
                {channels[ch].label}
              </p>
              <p className="flex items-baseline gap-1.5">
                <span className="font-medium tabular-nums">
                  {number.format(totals[ch])}
                </span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  {percent(total ? totals[ch] / total : 0)}
                </span>
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ClickSparkline({ values, label }: { values: number[]; label: string }) {
  const max = Math.max(...values, 1);
  const step = 56 / Math.max(1, values.length - 1);
  const points = values
    .map((v, idx) => `${(idx * step).toFixed(1)},${(17 - (v / max) * 16).toFixed(1)}`)
    .join(" ");
  return (
    <svg
      width={56}
      height={18}
      viewBox="0 0 56 18"
      role="img"
      aria-label={label}
      className="text-muted-foreground shrink-0"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

type LinkSortKey = "clicks" | "commission";
type SortState = { key: LinkSortKey; dir: "asc" | "desc" } | null;

function SortHeader({
  label,
  sortKey,
  sort,
  onSort,
}: {
  label: string;
  sortKey: LinkSortKey;
  sort: SortState;
  onSort: (key: LinkSortKey) => void;
}) {
  const active = sort?.key === sortKey;
  const Icon = active
    ? sort.dir === "asc"
      ? ArrowUp
      : ArrowDown
    : ArrowUpDown;
  return (
    <th
      className="px-4 py-1 text-end font-medium"
      aria-sort={
        active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"
      }
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="hover:text-foreground focus-visible:ring-ring/50 -mx-1 inline-flex items-center gap-1 rounded px-1 py-1 whitespace-nowrap outline-none focus-visible:ring-2"
      >
        {label}
        <Icon className="size-3" />
      </button>
    </th>
  );
}

const editSchema = z.object({
  label: z
    .string()
    .trim()
    .min(2, "Label must be at least 2 characters.")
    .max(60, "Label must be 60 characters or less."),
  channel: z.enum(CHANNEL_TUPLE, { error: "Select a channel." }),
});

type EditValues = z.infer<typeof editSchema>;

function EditLinkDialog({
  link,
  onOpenChange,
  onSave,
}: {
  link: AffiliateLink | null;
  onOpenChange: (open: boolean) => void;
  onSave: (id: string, values: EditValues) => void;
}) {
  const form = useForm<EditValues>({
    resolver: zodResolver(editSchema),
    defaultValues: { label: "", channel: "instagram" },
  });

  React.useEffect(() => {
    if (link) {
      form.reset({ label: link.label, channel: link.channel });
    }
  }, [link, form]);

  return (
    <Dialog open={Boolean(link)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit link</DialogTitle>
          <DialogDescription>
            {link
              ? `${shortUrl(link)}. The URL and destination stay the same.`
              : null}
          </DialogDescription>
        </DialogHeader>
        <form
          id="edit-link-form"
          onSubmit={form.handleSubmit((values) => {
            if (link) onSave(link.id, values);
          })}
          className="space-y-4"
          noValidate
        >
          <FieldGroup className="gap-4">
            <Controller
              control={form.control}
              name="label"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="edit-link-label">Label</FieldLabel>
                  <Input
                    {...field}
                    id="edit-link-label"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="channel"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="edit-link-channel">Channel</FieldLabel>
                  <Select
                    items={CHANNEL_ITEMS}
                    value={field.value}
                    onValueChange={(value) => value && field.onChange(value)}
                  >
                    <SelectTrigger
                      id="edit-link-channel"
                      className="w-full"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Select a channel" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {CHANNEL_ITEMS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" form="edit-link-form">
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const newLinkSchema = z
  .object({
    campaignId: z.string().min(1, "Select a campaign."),
    destination: z.string().trim().min(1, "Enter a destination URL."),
    slug: z
      .string()
      .trim()
      .min(3, "Use at least 3 characters.")
      .max(32, "Use 32 characters or less.")
      .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens only."),
    channel: z.enum(CHANNEL_TUPLE, { error: "Select a channel." }),
    label: z
      .string()
      .trim()
      .min(2, "Label must be at least 2 characters.")
      .max(60, "Label must be 60 characters or less."),
    utmCampaign: z
      .string()
      .trim()
      .max(40, "Use 40 characters or less.")
      .regex(
        /^[A-Za-z0-9_-]*$/,
        "Use letters, numbers, hyphens and underscores only."
      ),
  })
  .superRefine((values, ctx) => {
    const host = campaignHost(values.campaignId);
    if (!host) return;
    const cleaned = stripProtocol(values.destination).toLowerCase();
    const target = host.toLowerCase();
    if (
      !(
        cleaned === target ||
        cleaned.startsWith(`${target}/`) ||
        cleaned.startsWith(`${target}?`)
      )
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["destination"],
        message: `The destination must be on ${host}.`,
      });
    }
  });

type NewLinkValues = z.infer<typeof newLinkSchema>;

function NewLinkDialog({
  open,
  onOpenChange,
  initialCampaignId,
  existingSlugs,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCampaignId: string | null;
  existingSlugs: string[];
  onCreate: (values: NewLinkValues) => void;
}) {
  const buildDefaults = React.useCallback((campaignId: string | null) => {
    const validId =
      campaignId && JOINED_CAMPAIGNS.some((c) => c.id === campaignId)
        ? campaignId
        : "";
    return {
      campaignId: validId,
      destination: validId ? `${campaignHost(validId)}/` : "",
      slug: "",
      channel: "instagram" as ChannelKey,
      label: "",
      utmCampaign: "",
    };
  }, []);

  const form = useForm<NewLinkValues>({
    resolver: zodResolver(newLinkSchema),
    defaultValues: buildDefaults(initialCampaignId),
  });

  React.useEffect(() => {
    if (open) form.reset(buildDefaults(initialCampaignId));
  }, [open, initialCampaignId, buildDefaults, form]);

  const slugValue = useWatch({ control: form.control, name: "slug" });
  const campaignIdValue = useWatch({
    control: form.control,
    name: "campaignId",
  });
  const host = campaignIdValue ? campaignHost(campaignIdValue) : "";
  const slugTaken =
    Boolean(slugValue) && existingSlugs.includes(slugValue.trim());

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>New link</DialogTitle>
          <DialogDescription>
            Create a tracking link for one of your joined campaigns.
          </DialogDescription>
        </DialogHeader>
        <form
          id="new-link-form"
          onSubmit={form.handleSubmit((values) => {
            if (existingSlugs.includes(values.slug)) {
              form.setError(
                "slug",
                { message: "This slug is already in use." },
                { shouldFocus: true }
              );
              return;
            }
            onCreate(values);
          })}
          className="space-y-4"
          noValidate
        >
          <FieldGroup className="gap-4">
            <Controller
              control={form.control}
              name="campaignId"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-link-campaign">Campaign</FieldLabel>
                  <Select
                    items={CAMPAIGN_ITEMS}
                    value={field.value}
                    onValueChange={(value) => {
                      if (!value) return;
                      field.onChange(value);
                      form.setValue("destination", `${campaignHost(value)}/`, {
                        shouldValidate: form.formState.isSubmitted,
                      });
                    }}
                  >
                    <SelectTrigger
                      id="new-link-campaign"
                      className="w-full"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Select a campaign" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {JOINED_CAMPAIGNS.map((campaign) => (
                          <SelectItem key={campaign.id} value={campaign.id}>
                            <span className="truncate">
                              {campaign.brand}{" "}
                              <span className="text-muted-foreground">
                                {campaign.name}, {commissionLabel(campaign)}
                              </span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="destination"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-link-destination">
                    Destination
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupAddon>
                      <InputGroupText>https://</InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput
                      {...field}
                      id="new-link-destination"
                      placeholder={host ? `${host}/product` : "brand.com/product"}
                      autoComplete="off"
                      spellCheck={false}
                      aria-invalid={fieldState.invalid}
                    />
                  </InputGroup>
                  <FieldDescription className="text-xs">
                    {host
                      ? `Any page on ${host}.`
                      : "Pick a campaign first. Links must point to the brand site."}
                  </FieldDescription>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="slug"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid || slugTaken}>
                  <FieldLabel htmlFor="new-link-slug">Slug</FieldLabel>
                  <InputGroup>
                    <InputGroupAddon>
                      <InputGroupText>{LINK_DOMAIN}/</InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput
                      {...field}
                      id="new-link-slug"
                      placeholder="holiday-picks"
                      autoComplete="off"
                      spellCheck={false}
                      maxLength={32}
                      onChange={(e) =>
                        field.onChange(e.target.value.toLowerCase())
                      }
                      aria-invalid={fieldState.invalid || slugTaken}
                    />
                  </InputGroup>
                  <FieldDescription className="truncate text-xs">
                    {slugTaken ? (
                      <span className="text-destructive">
                        This slug is already in use.
                      </span>
                    ) : (
                      <>
                        Preview:{" "}
                        <span className="text-foreground font-medium">
                          {linkUrl({
                            slug: slugValue?.trim() || "your-slug",
                          })}
                        </span>
                      </>
                    )}
                  </FieldDescription>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                control={form.control}
                name="channel"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="new-link-channel">Channel</FieldLabel>
                    <Select
                      items={CHANNEL_ITEMS}
                      value={field.value}
                      onValueChange={(value) => value && field.onChange(value)}
                    >
                      <SelectTrigger
                        id="new-link-channel"
                        className="w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select a channel" />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {CHANNEL_ITEMS.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="utmCampaign"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="new-link-utm">
                      UTM campaign
                      <span className="text-muted-foreground font-normal">
                        Optional
                      </span>
                    </FieldLabel>
                    <Input
                      {...field}
                      id="new-link-utm"
                      placeholder="black-friday"
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </div>

            <Controller
              control={form.control}
              name="label"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-link-label">Label</FieldLabel>
                  <Input
                    {...field}
                    id="new-link-label"
                    placeholder="Holiday gift guide"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription className="text-xs">
                    Only you see this.
                  </FieldDescription>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" form="new-link-form">
            Create link
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function LinksView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const campaignParam = searchParams.get("campaign");
  const validCampaignParam = JOINED_CAMPAIGNS.some(
    (c) => c.id === campaignParam
  );
  const newParam = searchParams.get("new") === "1";

  const [links, setLinks] = React.useState<AffiliateLink[]>(linksSeed);
  const [createOpen, setCreateOpen] = React.useState(
    validCampaignParam || newParam
  );
  const [initialCampaignId, setInitialCampaignId] = React.useState<
    string | null
  >(validCampaignParam ? campaignParam : null);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState("");
  const [channelFilter, setChannelFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState<"all" | LinkStatus>(
    "all"
  );
  const [sort, setSort] = React.useState<SortState>(null);

  const linksRef = React.useRef(links);
  React.useEffect(() => {
    linksRef.current = links;
  }, [links]);

  const clearQueryParams = React.useCallback(() => {
    if (!searchParams.get("campaign") && !searchParams.get("new")) return;
    const next = new URLSearchParams(searchParams.toString());
    next.delete("campaign");
    next.delete("new");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  const handleCreateOpenChange = (open: boolean) => {
    setCreateOpen(open);
    if (!open) {
      setInitialCampaignId(null);
      clearQueryParams();
    }
  };

  const openCreateDialog = () => {
    setInitialCampaignId(null);
    setCreateOpen(true);
  };

  const updateLink = (
    id: string,
    updater: (link: AffiliateLink) => AffiliateLink
  ) => setLinks((prev) => prev.map((l) => (l.id === id ? updater(l) : l)));

  const counts = React.useMemo(
    () => ({
      all: links.length,
      active: links.filter((l) => l.status === "active").length,
      paused: links.filter((l) => l.status === "paused").length,
    }),
    [links]
  );

  const rows = React.useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = links
      .filter((l) => statusFilter === "all" || l.status === statusFilter)
      .filter((l) => channelFilter === "all" || l.channel === channelFilter)
      .filter((l) => {
        if (!term) return true;
        const c = campaignById(l.campaignId);
        return [l.label, l.slug, l.destination, c.brand, c.name].some((v) =>
          v.toLowerCase().includes(term)
        );
      })
      .map((link) => ({
        link,
        stats: SEED_STATS.get(link.id) ?? ZERO_STATS,
      }));

    if (!sort) return list;
    const dir = sort.dir === "asc" ? 1 : -1;
    const pick = (s: LinkStatSnapshot) =>
      sort.key === "clicks" ? s.clicks30 : s.commissionAll;
    return [...list].sort((a, b) => (pick(a.stats) - pick(b.stats)) * dir);
  }, [links, query, channelFilter, statusFilter, sort]);

  const handleSort = (key: LinkSortKey) =>
    setSort((prev) =>
      prev?.key !== key
        ? { key, dir: "desc" }
        : prev.dir === "desc"
          ? { key, dir: "asc" }
          : null
    );

  const handleToggle = (link: AffiliateLink) => {
    const nextStatus: LinkStatus =
      link.status === "active" ? "paused" : "active";
    updateLink(link.id, (item) => ({ ...item, status: nextStatus }));
    toast.success(nextStatus === "paused" ? "Link paused" : "Link resumed", {
      description:
        nextStatus === "paused"
          ? `${linkUrl(link)} now sends visitors to the brand without tracking.`
          : `${linkUrl(link)} is tracking clicks again.`,
    });
  };

  const handleDelete = (link: AffiliateLink) => {
    const index = links.findIndex((item) => item.id === link.id);
    setLinks((prev) => prev.filter((item) => item.id !== link.id));
    toast(`${link.label} deleted`, {
      description: `${linkUrl(link)} no longer redirects.`,
      duration: 8000,
      action: {
        label: "Undo",
        onClick: () => {
          const conflict = linksRef.current.some(
            (item) => item.id !== link.id && item.slug === link.slug
          );
          if (conflict) {
            toast.error(`The slug "${link.slug}" is now used by another link`);
            return;
          }
          setLinks((prev) => {
            if (prev.some((item) => item.id === link.id)) return prev;
            const copy = [...prev];
            copy.splice(Math.min(Math.max(0, index), copy.length), 0, link);
            return copy;
          });
          toast.success("Link restored");
        },
      },
    });
  };

  const hasFilters =
    Boolean(query.trim()) || channelFilter !== "all" || statusFilter !== "all";
  const editingLink = editingId
    ? (links.find((l) => l.id === editingId) ?? null)
    : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Links</h1>
          <p className="text-muted-foreground text-sm">
            Create tracking links, share them on your channels and see which
            ones convert.
          </p>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus />
          New link
        </Button>
      </div>

      <LinksSummaryStrip links={links} />
      <ClicksByChannelCard links={links} />

      <Card className="gap-0 pb-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="space-y-0.5">
            <CardTitle>Your links</CardTitle>
            <CardDescription>
              Clicks, conversions and EPC for the last 30 days. Commission is
              all time.
            </CardDescription>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto">
            <div className="-mx-1 max-w-full overflow-x-auto overflow-y-hidden px-1 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Tabs
                value={statusFilter}
                onValueChange={(value) =>
                  setStatusFilter(value as "all" | LinkStatus)
                }
              >
                <TabsList>
                  <TabsTrigger value="all">
                    All
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {number.format(counts.all)}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="active">
                    Active
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {number.format(counts.active)}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="paused">
                    Paused
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {number.format(counts.paused)}
                    </span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <Select
              items={CHANNEL_FILTER_ITEMS}
              value={channelFilter}
              onValueChange={(value) => value && setChannelFilter(value)}
            >
              <SelectTrigger
                className="w-36"
                aria-label="Filter by channel"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end" alignItemWithTrigger={false}>
                <SelectGroup>
                  {CHANNEL_FILTER_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <InputGroup className="w-full sm:w-56 sm:flex-1 lg:flex-none">
              <InputGroupInput
                type="search"
                placeholder="Search label, slug or brand"
                aria-label="Search links"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
            </InputGroup>
          </div>
        </CardHeader>

        {rows.length ? (
          <div className="overflow-x-auto border-t">
            <table className="w-full min-w-[1080px] text-sm">
              <thead className="bg-muted/40 text-muted-foreground text-xs">
                <tr className="border-b">
                  <th className="px-4 py-2 text-start font-medium">Link</th>
                  <th className="px-4 py-2 text-start font-medium">Campaign</th>
                  <th className="px-4 py-2 text-start font-medium">Channel</th>
                  <SortHeader
                    label="Clicks (30d)"
                    sortKey="clicks"
                    sort={sort}
                    onSort={handleSort}
                  />
                  <th className="px-4 py-2 text-end font-medium">
                    Conversions
                  </th>
                  <th className="px-4 py-2 text-end font-medium">
                    Conv. rate
                  </th>
                  <th className="px-4 py-2 text-end font-medium">EPC</th>
                  <SortHeader
                    label="Commission"
                    sortKey="commission"
                    sort={sort}
                    onSort={handleSort}
                  />
                  <th className="px-4 py-2 text-start font-medium">Status</th>
                  <th className="w-12 px-2 py-2">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map(({ link, stats }) => {
                  const campaign = campaignById(link.campaignId);
                  return (
                    <tr key={link.id} className="hover:bg-muted/30">
                      <td className="max-w-64 px-4 py-2.5">
                        <p className="truncate font-medium">{link.label}</p>
                        <div className="text-muted-foreground flex items-center gap-1 text-xs">
                          <span className="truncate">{shortUrl(link)}</span>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="text-muted-foreground"
                            aria-label={`Copy ${shortUrl(link)}`}
                            onClick={() => copyText(linkUrl(link))}
                          >
                            <Copy />
                          </Button>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <p className="whitespace-nowrap">{campaign.brand}</p>
                        <p className="text-muted-foreground text-xs whitespace-nowrap">
                          {commissionLabel(campaign)}
                          {campaign.commission.type === "percent"
                            ? " per sale"
                            : " per signup"}
                        </p>
                      </td>
                      <td className="px-4 py-2.5">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <span
                            className="size-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: channels[link.channel].color,
                            }}
                          />
                          {channels[link.channel].label}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center justify-end gap-3">
                          <ClickSparkline
                            values={stats.spark}
                            label="Clicks over the last 14 days"
                          />
                          <span className="tabular-nums">
                            {number.format(stats.clicks30)}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-end tabular-nums">
                        {number.format(stats.conversions30)}
                      </td>
                      <td className="px-4 py-2.5 text-end tabular-nums">
                        {stats.clicks30 ? percent(stats.rate30, 2) : "-"}
                      </td>
                      <td className="px-4 py-2.5 text-end tabular-nums">
                        {stats.clicks30 ? money.format(stats.epc30) : "-"}
                      </td>
                      <td className="px-4 py-2.5 text-end font-medium tabular-nums">
                        {money.format(stats.commissionAll)}
                      </td>
                      <td className="px-4 py-2.5">
                        <DotLabel
                          dot={
                            link.status === "active"
                              ? "bg-emerald-500"
                              : "bg-muted-foreground/50"
                          }
                        >
                          {link.status === "active" ? "Active" : "Paused"}
                        </DotLabel>
                      </td>
                      <td className="px-2 py-1.5 text-end">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label={`Actions for ${link.label}`}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-52">
                            <DropdownMenuItem
                              onClick={() => copyText(linkUrl(link))}
                            >
                              <Copy />
                              Copy link
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                window.open(
                                  `https://${link.destination}`,
                                  "_blank",
                                  "noopener,noreferrer"
                                )
                              }
                            >
                              <ExternalLink />
                              Open destination
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => setEditingId(link.id)}
                            >
                              <Pencil />
                              Edit label and channel
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleToggle(link)}
                            >
                              {link.status === "active" ? <Pause /> : <Play />}
                              {link.status === "active"
                                ? "Pause link"
                                : "Resume link"}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => handleDelete(link)}
                            >
                              <Trash2 />
                              Delete link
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
                <Link2Off />
              </EmptyMedia>
              <EmptyTitle>
                {links.length ? "No links match" : "No links yet"}
              </EmptyTitle>
              <EmptyDescription>
                {links.length
                  ? "Try another status or channel, or clear the search."
                  : "Create a link for one of your campaigns and share it."}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              {links.length && hasFilters ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery("");
                    setChannelFilter("all");
                    setStatusFilter("all");
                  }}
                >
                  Clear filters
                </Button>
              ) : (
                <Button onClick={openCreateDialog}>New link</Button>
              )}
            </EmptyContent>
          </Empty>
        )}
      </Card>

      <NewLinkDialog
        open={createOpen}
        onOpenChange={handleCreateOpenChange}
        initialCampaignId={initialCampaignId}
        existingSlugs={links.map((l) => l.slug)}
        onCreate={(values) => {
          const nextNum =
            links.reduce(
              (max, item) => Math.max(max, Number(item.id.slice(1)) || 0),
              0
            ) + 1;
          let destination = stripProtocol(values.destination);
          if (values.utmCampaign) {
            destination += `${destination.includes("?") ? "&" : "?"}utm_source=${values.channel}&utm_campaign=${values.utmCampaign}`;
          }
          const created: AffiliateLink = {
            id: `l${nextNum}`,
            campaignId: values.campaignId,
            slug: values.slug,
            destination,
            channel: values.channel,
            label: values.label,
            created: TODAY,
            status: "active",
            base: 0,
          };
          setLinks((prev) => [created, ...prev]);
          handleCreateOpenChange(false);
          const url = linkUrl(created);
          toast.success("Link created", {
            description: `${url} for ${campaignById(created.campaignId).brand}`,
            action: {
              label: "Copy link",
              onClick: () => copyText(url),
            },
          });
        }}
      />

      <EditLinkDialog
        link={editingLink}
        onOpenChange={(open) => {
          if (!open) setEditingId(null);
        }}
        onSave={(id, values) => {
          updateLink(id, (item) => ({
            ...item,
            label: values.label,
            channel: values.channel,
          }));
          setEditingId(null);
          toast.success("Link updated", {
            description: `${values.label}, ${channels[values.channel].label}`,
          });
        }}
      />
    </div>
  );
}
