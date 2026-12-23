"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Heart,
  Info,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Ruler,
  Share2,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { toast } from "sonner";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { PROPERTY_DETAIL, type MarketHistoryPoint } from "@/data/real-estate";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required." }),
  message: z.string().trim().min(1, { message: "Message is required." }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const MARKET_CHART_CONFIG = {
  sales: {
    label: "Sales",
    color: "var(--primary)",
  },
  rent: {
    label: "Rent",
    color: "color-mix(in oklab, var(--primary) 55%, transparent)",
  },
  buy: {
    label: "Buy",
    color: "color-mix(in oklab, var(--primary) 25%, transparent)",
  },
} satisfies ChartConfig;

function PhotoGalleryDialog({
  images,
}: {
  images: typeof PROPERTY_DETAIL.photos;
}) {
  const [open, setOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const prev = () =>
    setActiveIndex((idx) => (idx - 1 + images.length) % images.length);
  const next = () => setActiveIndex((idx) => (idx + 1) % images.length);

  const current = images[activeIndex] ?? images[0];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="secondary" size="sm" />}>
        {images.length} photos
      </DialogTrigger>
      <DialogContent className="border-0 p-0 sm:max-w-4xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Photo Gallery</DialogTitle>
          <DialogDescription>Browse all listing photos.</DialogDescription>
        </DialogHeader>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          <img
            src={current.url}
            alt={current.alt}
            className="h-full w-full object-cover"
          />
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full"
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            onClick={next}
            aria-label="Next photo"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full"
          >
            <ChevronRight />
          </Button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur-xs">
            <span className="tabular-nums">
              {activeIndex + 1} / {images.length}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AgentContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      message: PROPERTY_DETAIL.agent.message,
    },
  });

  const nameVal = useWatch({ control: form.control, name: "name" });
  const msgVal = useWatch({ control: form.control, name: "message" });
  const disabled = !nameVal?.trim() || !msgVal?.trim();

  const onSubmit = (values: ContactFormValues) => {
    toast.success(
      `Inquiry sent to ${PROPERTY_DETAIL.agent.name} from ${values.name}.`
    );
    form.reset({
      name: "",
      message: PROPERTY_DETAIL.agent.message,
    });
  };

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div data-slot="form-item" className="grid gap-2">
        <Label htmlFor="agent-contact-name">Name</Label>
        <Input
          id="agent-contact-name"
          placeholder="Your name"
          {...form.register("name")}
        />
        {form.formState.errors.name && (
          <p role="alert" className="text-sm font-normal text-destructive">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>
      <div data-slot="form-item" className="grid gap-2">
        <Label htmlFor="agent-contact-message">Message</Label>
        <Textarea
          id="agent-contact-message"
          className="min-h-20"
          {...form.register("message")}
        />
        {form.formState.errors.message && (
          <p role="alert" className="text-sm font-normal text-destructive">
            {form.formState.errors.message.message}
          </p>
        )}
      </div>
      <Button className="w-full" type="submit" disabled={disabled}>
        Send Message
      </Button>
    </form>
  );
}

function ExpandableDescription({
  text,
  collapsedLines = 7,
}: {
  text: string;
  collapsedLines?: number;
}) {
  const ref = React.useRef<HTMLParagraphElement | null>(null);
  const [expanded, setExpanded] = React.useState(false);
  const [canExpand, setCanExpand] = React.useState(false);

  React.useEffect(() => {
    const check = () => {
      if (ref.current) {
        setCanExpand(ref.current.scrollHeight > ref.current.clientHeight);
      }
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [text, expanded]);

  return (
    <div className="space-y-2">
      <p
        ref={ref}
        className="leading-7 text-muted-foreground"
        style={
          expanded
            ? undefined
            : {
                display: "-webkit-box",
                WebkitLineClamp: collapsedLines,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }
        }
      >
        {text}
      </p>
      {(canExpand || expanded) && (
        <Button
          type="button"
          variant="link"
          size="sm"
          className="px-0"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Read less" : "Read more"}
        </Button>
      )}
    </div>
  );
}

function MarketValueSection({
  marketValue,
}: {
  marketValue: typeof PROPERTY_DETAIL.marketValue;
}) {
  const years = React.useMemo(
    () =>
      Array.from(
        new Set(marketValue.history.map((item) => item.year))
      ).sort((a, b) => Number(b) - Number(a)),
    [marketValue.history]
  );

  const yearOptions = React.useMemo(
    () => years.map((y) => ({ value: y, label: y })),
    [years]
  );

  const [selectedYear, setSelectedYear] = React.useState<string>(
    years[0] ?? "2025"
  );

  const historyData: MarketHistoryPoint[] = React.useMemo(
    () => marketValue.history.filter((item) => item.year === selectedYear),
    [marketValue.history, selectedYear]
  );

  return (
    <section className="space-y-4">
      <h2 className="text-base font-semibold">{marketValue.title}</h2>
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: "Zestimate", value: marketValue.stats.zestimate },
            { label: "Sales range", value: marketValue.stats.salesRange },
            { label: "Rent", value: marketValue.stats.rent },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardHeader>
                <CardTitle className="font-normal text-muted-foreground">
                  {stat.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-display text-2xl tabular-nums">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              History
              <Tooltip>
                <TooltipTrigger
                  render={
                    <span className="inline-flex cursor-help text-muted-foreground" />
                  }
                >
                  <Info className="size-3.5" />
                </TooltipTrigger>
                <TooltipContent>Market trend overview</TooltipContent>
              </Tooltip>
            </CardTitle>
            <CardAction>
              <Select
                value={selectedYear}
                items={yearOptions}
                onValueChange={(value) => {
                  if (value) setSelectedYear(value);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end" alignItemWithTrigger={false}>
                  <SelectGroup>
                    {yearOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </CardAction>
          </CardHeader>
          <CardContent className="min-w-0">
            <ChartContainer
              config={MARKET_CHART_CONFIG}
              className="aspect-auto h-[250px] w-full"
            >
              <AreaChart data={historyData} margin={{ left: 12, right: 12 }}>
                <defs>
                  <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--color-sales)"
                      stopOpacity={0.12}
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--color-sales)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient id="fillRent" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--color-rent)"
                      stopOpacity={0.12}
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--color-rent)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient id="fillBuy" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--color-buy)"
                      stopOpacity={0.12}
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--color-buy)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(val) => String(val).slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Area
                  dataKey="sales"
                  type="monotone"
                  fill="url(#fillSales)"
                  strokeWidth={1.5}
                  stroke="var(--color-sales)"
                  stackId="a"
                />
                <Area
                  dataKey="rent"
                  type="monotone"
                  fill="url(#fillRent)"
                  strokeWidth={1.5}
                  stroke="var(--color-rent)"
                  stackId="a"
                />
                <Area
                  dataKey="buy"
                  type="monotone"
                  fill="url(#fillBuy)"
                  strokeWidth={1.5}
                  stroke="var(--color-buy)"
                  stackId="a"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function PropertyDetailView() {
  const [favorited, setFavorited] = React.useState(false);

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            nativeButton={false}
            render={
              <Link
                href="/dashboard/real-estate/list"
                aria-label="Back to properties"
              />
            }
          >
            <ChevronLeft />
          </Button>
          <Breadcrumb>
            <BreadcrumbList className="sm:gap-1.5">
              <BreadcrumbItem className="gap-1">
                <Link
                  href="/dashboard/real-estate/filter"
                  data-slot="breadcrumb-link"
                  className="transition-colors hover:text-foreground"
                >
                  For Sale
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem className="gap-1">
                <Link
                  href="/dashboard/real-estate/filter"
                  data-slot="breadcrumb-link"
                  className="transition-colors hover:text-foreground"
                >
                  PA
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem className="gap-1">
                <Link
                  href="/dashboard/real-estate/filter"
                  data-slot="breadcrumb-link"
                  className="transition-colors hover:text-foreground"
                >
                  Harrisburg
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem className="gap-1">
                <BreadcrumbPage>4430 Brighton Ct</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Button
            variant="outline"
            type="button"
            onClick={() => toast.info("Edit listing mode opened.")}
          >
            <Pencil />
            Edit
          </Button>
          <Button
            variant="outline"
            type="button"
            onClick={() => toast.success("Listing link copied to clipboard.")}
          >
            <Share2 />
            Share
          </Button>
          <Button
            variant="outline"
            type="button"
            onClick={() => toast.info("Property listing hidden from feed.")}
          >
            <EyeOff />
            Hide
          </Button>
          <Button
            variant="outline"
            size="icon"
            type="button"
            aria-label={favorited ? "Remove from saved" : "Save listing"}
            onClick={() => {
              setFavorited((prev) => {
                const next = !prev;
                toast.success(
                  next
                    ? "Saved listing to favorites."
                    : "Removed listing from favorites."
                );
                return next;
              });
            }}
          >
            <Heart
              className={cn(favorited && "fill-destructive text-destructive")}
            />
          </Button>
        </div>
      </div>

      <section className="grid gap-3 lg:grid-cols-3">
        <div className="relative min-h-[250px] overflow-hidden rounded-md lg:col-span-2 lg:min-h-[420px]">
          <img
            src={PROPERTY_DETAIL.photos[0].url}
            alt={PROPERTY_DETAIL.photos[0].alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {PROPERTY_DETAIL.photos.slice(1).map((photo, index) => (
            <div
              key={photo.url}
              className="relative min-h-[200px] overflow-hidden rounded-md lg:min-h-[200px]"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {index === 3 && (
                <div className="absolute right-3 bottom-3">
                  <PhotoGalleryDialog images={PROPERTY_DETAIL.photos} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <span className="inline-flex w-fit items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium">
                <span className="size-1.5 rounded-full bg-sky-500" />
                {PROPERTY_DETAIL.badge}
              </span>
              <div className="flex flex-col justify-between space-y-4 lg:flex-row lg:items-center lg:space-y-0">
                <div className="space-y-1">
                  <p className="font-display text-3xl tabular-nums">
                    {PROPERTY_DETAIL.price}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3" />
                    {PROPERTY_DETAIL.address}
                  </p>
                </div>
                <div className="grid grid-cols-3 divide-x rounded-lg border text-sm *:space-y-0.5 *:px-4 *:py-2.5 *:text-center">
                  <div>
                    <p className="font-display text-xl tabular-nums">
                      {PROPERTY_DETAIL.beds}
                    </p>
                    <p className="inline-flex items-center gap-1 text-muted-foreground">
                      <BedDouble className="size-4" />
                      beds
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-xl tabular-nums">
                      {PROPERTY_DETAIL.baths}
                    </p>
                    <p className="inline-flex items-center gap-1 text-muted-foreground">
                      <Bath className="size-4" />
                      baths
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-xl tabular-nums">
                      {PROPERTY_DETAIL.sqft}
                    </p>
                    <p className="inline-flex items-center gap-1 text-muted-foreground">
                      <Ruler className="size-4" />
                      Sqft
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <p>
                  Est.{" "}
                  <span className="font-semibold">
                    {PROPERTY_DETAIL.estMonthly}
                  </span>
                </p>
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.info("Pre-qualification calculator opened.")
                  }
                >
                  Get pre-qualified
                </Button>
              </div>
            </div>

            <Separator />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROPERTY_DETAIL.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <p className="text-xs text-muted-foreground">{spec.label}</p>
                  <p className="text-sm font-medium">{spec.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Listing agent</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base font-medium">
              {PROPERTY_DETAIL.agent.name}
            </p>
            <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              <p className="inline-flex items-center gap-2">
                <Phone className="size-4 text-muted-foreground" />
                {PROPERTY_DETAIL.agent.phone}
              </p>
              <p className="inline-flex items-center gap-2">
                <Mail className="size-4 text-muted-foreground" />
                {PROPERTY_DETAIL.agent.email}
              </p>
            </div>
            <AgentContactForm />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>What&apos;s special</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {PROPERTY_DETAIL.specialFeatures.map((feature) => (
                <Badge key={feature} variant="outline">
                  {feature}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpandableDescription text={PROPERTY_DETAIL.description} />
          </CardContent>
        </Card>
      </section>

      <MarketValueSection marketValue={PROPERTY_DETAIL.marketValue} />
    </div>
  );
}
