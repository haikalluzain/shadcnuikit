"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarClock,
  Clock,
  Download,
  Ellipsis,
  Eye,
  Hourglass,
  Landmark,
  Plus,
  Wallet,
} from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  PAYOUT_MINIMUM,
  TODAY,
  balance,
  campaignById,
  conversions,
  dayLabel,
  money,
  money0,
  number,
  payoutMethods as seedMethods,
  payoutRuns,
  payouts as seedPayouts,
  shiftDays,
  type Conversion,
  type Payout,
  type PayoutMethod,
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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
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
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DotLabel,
  Meter,
} from "@/components/dashboard/affiliate/affiliate-primitives";

const NEXT_RUN_DATE = "2026-12-01";
const fullDate = (iso: string) => `${dayLabel(iso)}, ${iso.slice(0, 4)}`;
const roundMoney = (val: number) => Math.round(val * 100) / 100;

const PAYOUT_STATUS_META: Record<
  Payout["status"],
  { label: string; dot: string }
> = {
  paid: { label: "Paid", dot: "bg-emerald-500" },
  processing: { label: "Processing", dot: "bg-amber-500" },
  failed: { label: "Failed", dot: "bg-rose-500" },
};

interface PayoutLine {
  conversion: Conversion;
  amount: number;
}

interface PayoutRecord extends Payout {
  lines: PayoutLine[];
  requested?: boolean;
}

const INITIAL_PAYOUTS: PayoutRecord[] = seedPayouts.map((payout) => {
  const runIdx = payoutRuns.indexOf(payout.date);
  const prevRun = runIdx > 0 ? payoutRuns[runIdx - 1] : null;
  const lines = conversions
    .filter((conv) => {
      if (conv.status !== "paid") return false;
      const unlockDate = shiftDays(conv.date, 30);
      return unlockDate < payout.date && (!prevRun || unlockDate >= prevRun);
    })
    .map((conv) => ({ conversion: conv, amount: conv.commission }));
  return { ...payout, lines };
});

const APPROVED_CONVERSIONS = conversions.filter((c) => c.status === "approved");
const PENDING_CONVERSIONS = conversions.filter((c) => c.status === "pending");
const UNLOCKS_BEFORE_NEXT_RUN = roundMoney(
  PENDING_CONVERSIONS.filter(
    (c) => shiftDays(c.date, 30) < NEXT_RUN_DATE
  ).reduce((s, c) => s + c.commission, 0)
);

const PENDING_BUCKETS = (() => {
  const start = shiftDays(TODAY, 1);
  const buckets = Array.from({ length: 4 }, (_, idx) => ({
    from: shiftDays(start, idx * 7),
    to: shiftDays(start, idx * 7 + 6),
    amount: 0,
    count: 0,
  }));
  for (const conv of PENDING_CONVERSIONS) {
    const unlock = shiftDays(conv.date, 30);
    const bucket = buckets.find((b) => unlock <= b.to) ?? buckets[buckets.length - 1];
    bucket.amount = roundMoney(bucket.amount + conv.commission);
    bucket.count += 1;
  }
  const lastUnlock = PENDING_CONVERSIONS.length
    ? shiftDays(PENDING_CONVERSIONS[PENDING_CONVERSIONS.length - 1].date, 30)
    : null;
  if (lastUnlock && lastUnlock > buckets[buckets.length - 1].to) {
    buckets[buckets.length - 1].to = lastUnlock;
  }
  return buckets;
})();

function findMethod(
  methods: PayoutMethod[],
  id: string
): PayoutMethod | undefined {
  return methods.find((m) => m.id === id) ?? seedMethods.find((m) => m.id === id);
}

function escapeCsvCell(value: unknown): string {
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function parseAmount(value: string): number {
  return Number(value.replace(/[$,\s]/g, ""));
}

function KeyValueList({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <dl className={cn("divide-y text-xs", className)}>{children}</dl>;
}

function KeyValueRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 first:pt-0 last:pb-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 truncate text-end font-medium tabular-nums">
        {children}
      </dd>
    </div>
  );
}

function RequestPayoutDialog({
  open,
  onOpenChange,
  available,
  methods,
  defaultMethodId,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  available: number;
  methods: PayoutMethod[];
  defaultMethodId: string;
  onConfirm: (amount: number, methodId: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request payout</DialogTitle>
          <DialogDescription>
            Withdraw your approved balance now instead of waiting for the
            monthly run.
          </DialogDescription>
        </DialogHeader>
        {open && (
          <RequestPayoutForm
            available={available}
            methods={methods}
            defaultMethodId={defaultMethodId}
            onConfirm={onConfirm}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function RequestPayoutForm({
  available,
  methods,
  defaultMethodId,
  onConfirm,
}: {
  available: number;
  methods: PayoutMethod[];
  defaultMethodId: string;
  onConfirm: (amount: number, methodId: string) => void;
}) {
  const schema = React.useMemo(
    () =>
      z.object({
        amount: z
          .string()
          .trim()
          .min(1, "Enter an amount")
          .refine(
            (val) =>
              Number.isFinite(parseAmount(val)) &&
              /^\$?[\d,]*(\.\d{0,2})?$/.test(val),
            { message: "Enter an amount like 250 or 250.00" }
          )
          .refine((val) => parseAmount(val) >= PAYOUT_MINIMUM, {
            message: `The minimum payout is ${money.format(PAYOUT_MINIMUM)}`,
          })
          .refine((val) => parseAmount(val) <= available + 0.001, {
            message: `You can withdraw up to ${money.format(available)}`,
          }),
        methodId: z.string().min(1, "Choose a payout method"),
      }),
    [available]
  );

  const form = useForm<{ amount: string; methodId: string }>({
    resolver: zodResolver(schema),
    defaultValues: {
      amount: available.toFixed(2),
      methodId: defaultMethodId,
    },
  });

  const amountStr = useWatch({ control: form.control, name: "amount" });
  const methodId = useWatch({ control: form.control, name: "methodId" });
  const parsed = parseAmount(amountStr ?? "");
  const receive = Number.isFinite(parsed)
    ? Math.min(Math.max(parsed, 0), available)
    : 0;
  const chosen = methods.find((m) => m.id === methodId);

  return (
    <form
      onSubmit={form.handleSubmit((values) =>
        onConfirm(parseAmount(values.amount), values.methodId)
      )}
      className="grid gap-4"
      noValidate
    >
      <FieldGroup className="gap-4">
        <Controller
          control={form.control}
          name="amount"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="payout-amount">Amount</FieldLabel>
              <InputGroup>
                <InputGroupAddon>$</InputGroupAddon>
                <InputGroupInput
                  {...field}
                  id="payout-amount"
                  inputMode="decimal"
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    onClick={() =>
                      form.setValue("amount", available.toFixed(2), {
                        shouldValidate: true,
                      })
                    }
                  >
                    Max
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              <FieldDescription className="text-xs">
                Between {money.format(PAYOUT_MINIMUM)} and{" "}
                {money.format(available)}.
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="methodId"
          render={({ field, fieldState }) => (
            <FieldSet data-invalid={fieldState.invalid}>
              <FieldLegend variant="label">Send to</FieldLegend>
              <RadioGroup
                value={field.value}
                onValueChange={(value) => {
                  if (typeof value === "string") field.onChange(value);
                }}
              >
                {methods.map((method) => (
                  <FieldLabel key={method.id} htmlFor={`payout-method-${method.id}`}>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>
                          {method.label}
                          {method.id === defaultMethodId && (
                            <span className="text-muted-foreground text-xs font-normal">
                              Default
                            </span>
                          )}
                        </FieldTitle>
                        <FieldDescription className="text-xs">
                          {method.detail}
                        </FieldDescription>
                      </FieldContent>
                      <RadioGroupItem
                        value={method.id}
                        id={`payout-method-${method.id}`}
                      />
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </FieldSet>
          )}
        />
      </FieldGroup>

      <div className="bg-muted/40 rounded-lg border p-3">
        <KeyValueList>
          <KeyValueRow label="You receive">{money.format(receive)}</KeyValueRow>
          <KeyValueRow label="To">
            {chosen ? `${chosen.label}, ${chosen.detail}` : "Choose a method"}
          </KeyValueRow>
          <KeyValueRow label="Balance after">
            {money.format(Math.max(available - receive, 0))}
          </KeyValueRow>
          <KeyValueRow label="Arrives">In 2 to 3 business days</KeyValueRow>
        </KeyValueList>
      </div>

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancel
        </DialogClose>
        <Button type="submit">Confirm payout</Button>
      </DialogFooter>
    </form>
  );
}

function AvailableBalanceCard({
  available,
  payouts,
  methods,
  defaultMethod,
  onRequest,
}: {
  available: number;
  payouts: PayoutRecord[];
  methods: PayoutMethod[];
  defaultMethod: PayoutMethod;
  onRequest: (amount: number, methodId: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const canRequest = available >= PAYOUT_MINIMUM;
  const lastPaid = payouts.find((p) => p.status === "paid");
  const processing = payouts.filter((p) => p.status === "processing");
  const processingTotal = processing.reduce((s, p) => s + p.amount, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Available balance</CardTitle>
        <CardDescription>Approved and ready to withdraw</CardDescription>
        <CardAction>
          <Button onClick={() => setOpen(true)} disabled={!canRequest}>
            Request payout
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <p className="font-display text-3xl tabular-nums">
            {money.format(available)}
          </p>
          <p className="text-muted-foreground text-xs">
            {canRequest
              ? `Withdraw any amount from ${money0.format(PAYOUT_MINIMUM)}, or wait for the monthly run.`
              : `You can request a payout once your balance reaches ${money0.format(PAYOUT_MINIMUM)}.`}
          </p>
        </div>

        <KeyValueList>
          <KeyValueRow label="Payout method">
            {defaultMethod.label}
            <span className="text-muted-foreground font-normal">
              {" "}
              · {defaultMethod.detail}
            </span>
          </KeyValueRow>
          <KeyValueRow label="Processing">
            {processing.length
              ? money.format(processingTotal)
              : "Nothing in progress"}
          </KeyValueRow>
          <KeyValueRow label="Last payout">
            {lastPaid
              ? `${money.format(lastPaid.amount)} on ${fullDate(lastPaid.date)}`
              : "None yet"}
          </KeyValueRow>
          <KeyValueRow label="Arrival time">2 to 3 business days</KeyValueRow>
        </KeyValueList>
      </CardContent>

      <RequestPayoutDialog
        open={open}
        onOpenChange={setOpen}
        available={available}
        methods={methods}
        defaultMethodId={defaultMethod.id}
        onConfirm={(amount, methodId) => {
          onRequest(amount, methodId);
          setOpen(false);
        }}
      />
    </Card>
  );
}

function PendingCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending</CardTitle>
        <CardDescription>Inside the 30-day return window</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <p className="font-display text-3xl tabular-nums">
            {money.format(balance.pending)}
          </p>
          <p className="text-muted-foreground text-xs">
            {number.format(PENDING_CONVERSIONS.length)} conversions. Each one is
            approved 30 days after the order if it is not returned.
          </p>
        </div>

        <ul className="space-y-3 text-xs">
          {PENDING_BUCKETS.map((bucket) => {
            const share = balance.pending
              ? (bucket.amount / balance.pending) * 100
              : 0;
            const rangeText = `${dayLabel(bucket.from)} to ${dayLabel(bucket.to)}`;
            return (
              <li key={bucket.from} className="space-y-1.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted-foreground">
                    Unlocks {rangeText}
                  </span>
                  <span className="font-medium tabular-nums">
                    {money.format(bucket.amount)}
                  </span>
                </div>
                <Meter
                  value={share}
                  label={`Share of pending balance unlocking ${rangeText}`}
                />
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

function LifetimePaidCard({
  available,
  payouts,
}: {
  available: number;
  payouts: PayoutRecord[];
}) {
  const paid = payouts.filter((p) => p.status === "paid");
  const earliest = paid[paid.length - 1];
  const avg = paid.length ? balance.lifetimePaid / paid.length : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lifetime paid</CardTitle>
        <CardDescription>
          {earliest ? `Paid out since ${fullDate(earliest.date)}` : "No payouts yet"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <p className="font-display text-3xl tabular-nums">
            {money.format(balance.lifetimePaid)}
          </p>
          <p className="text-muted-foreground text-xs">
            Approved balance is paid automatically on the 1st of each month.
          </p>
        </div>

        <KeyValueList>
          <KeyValueRow label="Payouts">{paid.length}</KeyValueRow>
          <KeyValueRow label="Average payout">{money.format(avg)}</KeyValueRow>
          <KeyValueRow label="Next automatic payout">
            {fullDate(NEXT_RUN_DATE)}
          </KeyValueRow>
          <KeyValueRow label="Estimated amount">
            {money.format(available + UNLOCKS_BEFORE_NEXT_RUN)}
          </KeyValueRow>
        </KeyValueList>

        <p className="text-muted-foreground text-xs">
          {money.format(available)} approved today plus{" "}
          {money.format(UNLOCKS_BEFORE_NEXT_RUN)} that unlocks before{" "}
          {fullDate(NEXT_RUN_DATE)}.
        </p>
      </CardContent>
    </Card>
  );
}

function PayoutDetailSheet({
  open,
  payout,
  method,
  onOpenChange,
  onDownload,
}: {
  open: boolean;
  payout: PayoutRecord | null;
  method: PayoutMethod | undefined;
  onOpenChange: (open: boolean) => void;
  onDownload: (payout: PayoutRecord) => void;
}) {
  const byCampaign = React.useMemo(() => {
    if (!payout) return [];
    const map = new Map<
      string,
      { id: string; brand: string; orders: number; commission: number }
    >();
    for (const { conversion, amount } of payout.lines) {
      const entry = map.get(conversion.campaignId) ?? {
        id: conversion.campaignId,
        brand: campaignById(conversion.campaignId).brand,
        orders: 0,
        commission: 0,
      };
      entry.orders += 1;
      entry.commission = roundMoney(entry.commission + amount);
      map.set(conversion.campaignId, entry);
    }
    return [...map.values()].sort((a, b) => b.commission - a.commission);
  }, [payout]);

  const totalOrders = byCampaign.reduce((s, c) => s + c.orders, 0);
  const totalCommission = byCampaign.reduce((s, c) => s + c.commission, 0);
  const statusMeta = payout ? PAYOUT_STATUS_META[payout.status] : null;

  return (
    <Sheet open={open && Boolean(payout)} onOpenChange={onOpenChange}>
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        {payout && statusMeta && (
          <>
            <SheetHeader>
              <SheetTitle>{payout.id}</SheetTitle>
              <SheetDescription>
                {payout.requested ? "Requested" : "Automatic payout"} on{" "}
                {fullDate(payout.date)}
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 space-y-6 overflow-y-auto px-4">
              <div className="space-y-1">
                <p className="font-display text-3xl tabular-nums">
                  {money.format(payout.amount)}
                </p>
                <DotLabel dot={statusMeta.dot}>
                  {statusMeta.label}
                  {payout.status === "processing"
                    ? ", arrives in 2 to 3 business days"
                    : ""}
                </DotLabel>
              </div>

              <KeyValueList>
                <KeyValueRow label="Method">
                  {method ? `${method.label}, ${method.detail}` : "Removed method"}
                </KeyValueRow>
                <KeyValueRow label="Orders from">
                  {payout.period || "None"}
                </KeyValueRow>
                <KeyValueRow label="Conversions">
                  {number.format(payout.conversions)}
                </KeyValueRow>
              </KeyValueList>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold">By campaign</h3>
                <div className="overflow-hidden rounded-lg border">
                  <Table>
                    <TableHeader className="bg-muted/40 [&_th]:text-muted-foreground [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium">
                      <TableRow>
                        <TableHead className="ps-3">Brand</TableHead>
                        <TableHead className="text-end">Orders</TableHead>
                        <TableHead className="pe-3 text-end">
                          Commission
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {byCampaign.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="ps-3 font-medium">
                            {item.brand}
                          </TableCell>
                          <TableCell className="text-end tabular-nums">
                            {number.format(item.orders)}
                          </TableCell>
                          <TableCell className="pe-3 text-end tabular-nums">
                            {money.format(item.commission)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableFooter className="bg-muted/40">
                      <TableRow>
                        <TableCell className="ps-3 font-medium">Total</TableCell>
                        <TableCell className="text-end tabular-nums">
                          {number.format(totalOrders)}
                        </TableCell>
                        <TableCell className="pe-3 text-end font-medium tabular-nums">
                          {money.format(totalCommission)}
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </div>
                {payout.requested && (
                  <p className="text-muted-foreground text-xs">
                    On-request payouts draw from your oldest approved commission
                    first. The last conversion can be paid in part.
                  </p>
                )}
              </div>
            </div>

            <SheetFooter>
              <Button variant="outline" onClick={() => onDownload(payout)}>
                <Download />
                Download statement
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function PayoutHistoryCard({
  payouts,
  methods,
  className,
}: {
  payouts: PayoutRecord[];
  methods: PayoutMethod[];
  className?: string;
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const selected = payouts.find((p) => p.id === selectedId) ?? null;
  const openPayout = (id: string) => {
    setSelectedId(id);
    setSheetOpen(true);
  };

  const downloadStatement = (payout: PayoutRecord) => {
    const csvRows = [
      [
        "Conversion",
        "Date",
        "Time",
        "Brand",
        "Product",
        "Country",
        "Order value",
        "Commission",
        "Included in payout",
      ],
      ...payout.lines.map(({ conversion, amount }) => [
        conversion.id,
        conversion.date,
        conversion.time,
        campaignById(conversion.campaignId).brand,
        conversion.product,
        conversion.country,
        conversion.orderValue.toFixed(2),
        conversion.commission.toFixed(2),
        amount.toFixed(2),
      ]),
      [
        "Total",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        roundMoney(payout.lines.reduce((s, l) => s + l.amount, 0)).toFixed(2),
      ],
    ];
    const csv = csvRows.map((row) => row.map(escapeCsvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${payout.id.toLowerCase()}-statement.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success("Statement downloaded", {
      description: `${payout.id}, ${number.format(payout.lines.length)} conversions`,
    });
  };

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>Payout history</CardTitle>
        <CardDescription>
          Every payout and the conversions it covered
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto p-0">
        <Table className="min-w-[720px] [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:text-muted-foreground [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_tr]:border-t">
            <TableRow>
              <TableHead>Payout</TableHead>
              <TableHead>Period</TableHead>
              <TableHead className="text-end">Conversions</TableHead>
              <TableHead>Method</TableHead>
              <TableHead className="text-end">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-12">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payouts.map((payout) => {
              const method = findMethod(methods, payout.methodId);
              const meta = PAYOUT_STATUS_META[payout.status];
              return (
                <TableRow key={payout.id}>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => openPayout(payout.id)}
                      className="text-start font-medium hover:underline"
                    >
                      {payout.id}
                    </button>
                    <div className="text-muted-foreground text-xs">
                      {fullDate(payout.date)}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {payout.period || "None"}
                  </TableCell>
                  <TableCell className="text-end tabular-nums">
                    {number.format(payout.conversions)}
                  </TableCell>
                  <TableCell>
                    <div>{method?.label ?? "Removed method"}</div>
                    <div className="text-muted-foreground text-xs">
                      {method?.detail}
                    </div>
                  </TableCell>
                  <TableCell className="text-end font-medium tabular-nums">
                    {money.format(payout.amount)}
                  </TableCell>
                  <TableCell>
                    <DotLabel dot={meta.dot}>{meta.label}</DotLabel>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${payout.id}`}
                            />
                          }
                        >
                          <Ellipsis />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openPayout(payout.id)}>
                            <Eye />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => downloadStatement(payout)}
                          >
                            <Download />
                            Download statement
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>

      <PayoutDetailSheet
        open={sheetOpen}
        payout={selected}
        method={selected ? findMethod(methods, selected.methodId) : undefined}
        onOpenChange={setSheetOpen}
        onDownload={downloadStatement}
      />
    </Card>
  );
}

const addMethodSchema = z.object({
  email: z.email("Enter the email address of your PayPal account"),
  makeDefault: z.boolean(),
});

function AddMethodDialog({
  open,
  onOpenChange,
  existing,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existing: string[];
  onAdd: (email: string, makeDefault: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add payout method</DialogTitle>
          <DialogDescription>
            Connect a PayPal account to receive payouts.
          </DialogDescription>
        </DialogHeader>
        {open && <AddMethodForm existing={existing} onAdd={onAdd} />}
      </DialogContent>
    </Dialog>
  );
}

function AddMethodForm({
  existing,
  onAdd,
}: {
  existing: string[];
  onAdd: (email: string, makeDefault: boolean) => void;
}) {
  const form = useForm<{ email: string; makeDefault: boolean }>({
    resolver: zodResolver(addMethodSchema),
    defaultValues: { email: "", makeDefault: false },
  });

  return (
    <form
      onSubmit={form.handleSubmit(({ email, makeDefault }) => {
        const trimmed = email.trim();
        if (existing.includes(trimmed.toLowerCase())) {
          form.setError("email", {
            message: "This PayPal account is already on file",
          });
          return;
        }
        onAdd(trimmed, makeDefault);
      })}
      className="grid gap-4"
      noValidate
    >
      <FieldGroup className="gap-4">
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="paypal-email">PayPal email</FieldLabel>
              <Input
                {...field}
                id="paypal-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription className="text-xs">
                Payouts go to the PayPal account registered to this address.
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="makeDefault"
          render={({ field }) => (
            <Field orientation="horizontal">
              <Checkbox
                id="paypal-default"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(Boolean(checked))}
              />
              <FieldLabel htmlFor="paypal-default" className="font-normal">
                Use as default payout method
              </FieldLabel>
            </Field>
          )}
        />
      </FieldGroup>

      <div className="bg-muted/40 text-muted-foreground flex gap-2.5 rounded-lg border p-3 text-xs">
        <Landmark className="mt-px size-3.5 shrink-0" />
        <p>
          Want payouts in a bank account? Bank accounts are added through your
          bank&apos;s secure sign-in flow, so we never ask for account or card
          numbers here.
        </p>
      </div>

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancel
        </DialogClose>
        <Button type="submit">Add PayPal</Button>
      </DialogFooter>
    </form>
  );
}

const SCHEDULE_NOTES = [
  {
    icon: Hourglass,
    text: "Commission stays pending for 30 days while the order can be returned, then it is approved.",
  },
  {
    icon: CalendarClock,
    text: `Approved balance is paid on the 1st of each month. The next run is ${fullDate(NEXT_RUN_DATE)}.`,
  },
  {
    icon: Wallet,
    text: `Request a payout any time once your approved balance is at least ${money0.format(PAYOUT_MINIMUM)}.`,
  },
];

function PayoutMethodsCard({
  methods,
  defaultId,
  onSetDefault,
  onRemove,
  onAdd,
}: {
  methods: PayoutMethod[];
  defaultId: string;
  onSetDefault: (id: string) => void;
  onRemove: (id: string) => void;
  onAdd: (email: string, makeDefault: boolean) => void;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payout methods</CardTitle>
        <CardDescription>Where your payouts are sent</CardDescription>
        <CardAction>
          <Button variant="outline" onClick={() => setOpen(true)}>
            <Plus />
            Add method
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="divide-y rounded-lg border">
          {methods.map((method) => {
            const isDefault = method.id === defaultId;
            const Icon = method.type === "PayPal" ? Wallet : Landmark;
            return (
              <li key={method.id} className="flex items-center gap-3 p-3">
                <div className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-lg">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-medium">
                      {method.label}
                    </span>
                    {isDefault && <DotLabel dot="bg-primary">Default</DotLabel>}
                  </div>
                  <p className="text-muted-foreground truncate text-xs">
                    {method.detail}
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Actions for ${method.label}`}
                      />
                    }
                  >
                    <Ellipsis />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      disabled={isDefault}
                      onClick={() => onSetDefault(method.id)}
                    >
                      Set as default
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      disabled={isDefault}
                      onClick={() => onRemove(method.id)}
                    >
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            );
          })}
        </ul>

        <ul className="space-y-3">
          {SCHEDULE_NOTES.map((note) => {
            const Icon = note.icon;
            return (
              <li
                key={note.text}
                className="text-muted-foreground flex gap-2.5 text-xs"
              >
                <Icon className="mt-px size-3.5 shrink-0" />
                <span>{note.text}</span>
              </li>
            );
          })}
          <li className="text-muted-foreground flex gap-2.5 text-xs">
            <Clock className="mt-px size-3.5 shrink-0" />
            <span>
              Payouts arrive in 2 to 3 business days. Bank accounts are added
              through your bank&apos;s secure flow, never by typing account
              numbers here.
            </span>
          </li>
        </ul>
      </CardContent>

      <AddMethodDialog
        open={open}
        onOpenChange={setOpen}
        existing={methods.map((m) => m.detail.toLowerCase())}
        onAdd={(email, makeDefault) => {
          onAdd(email, makeDefault);
          setOpen(false);
        }}
      />
    </Card>
  );
}

export function PayoutsView() {
  const [payouts, setPayouts] = React.useState<PayoutRecord[]>(INITIAL_PAYOUTS);
  const [available, setAvailable] = React.useState(balance.available);
  const [drawnMap, setDrawnMap] = React.useState<Record<string, number>>({});
  const [methods, setMethods] = React.useState<PayoutMethod[]>(seedMethods);
  const [historyMethods, setHistoryMethods] =
    React.useState<PayoutMethod[]>(seedMethods);
  const [defaultMethodId, setDefaultMethodId] = React.useState("pm1");
  const nextMethodIdRef = React.useRef(seedMethods.length + 1);

  const defaultMethod =
    methods.find((m) => m.id === defaultMethodId) ?? methods[0];

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-lg font-semibold tracking-tight">Payouts</h1>
        <p className="text-muted-foreground text-sm">
          Your balance, upcoming payouts and where your commission is sent.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <AvailableBalanceCard
          available={available}
          payouts={payouts}
          methods={methods}
          defaultMethod={defaultMethod}
          onRequest={(amount, methodId) => {
            const lines: PayoutLine[] = [];
            let remaining = roundMoney(amount);
            for (const conv of APPROVED_CONVERSIONS) {
              if (remaining <= 0) break;
              const left = roundMoney(conv.commission - (drawnMap[conv.id] ?? 0));
              if (left <= 0) continue;
              const take = roundMoney(Math.min(left, remaining));
              lines.push({ conversion: conv, amount: take });
              remaining = roundMoney(remaining - take);
            }
            const method = methods.find((m) => m.id === methodId);
            const todayCount = payouts.filter((p) => p.date === TODAY).length;
            const created: PayoutRecord = {
              id: `PO-${TODAY.replace(/-/g, "")}${todayCount ? `-${todayCount + 1}` : ""}`,
              date: TODAY,
              amount: roundMoney(amount),
              conversions: lines.length,
              methodId,
              status: "processing",
              period: lines.length
                ? `${dayLabel(lines[0].conversion.date)} to ${dayLabel(lines[lines.length - 1].conversion.date)}`
                : "",
              lines,
              requested: true,
            };
            setPayouts((prev) => [created, ...prev]);
            setAvailable((prev) => roundMoney(prev - amount));
            setDrawnMap((prev) => {
              const next = { ...prev };
              for (const line of lines) {
                next[line.conversion.id] = roundMoney(
                  (next[line.conversion.id] ?? 0) + line.amount
                );
              }
              return next;
            });
            toast.success("Payout requested", {
              description: `${money.format(amount)} to ${method?.label ?? "your account"}. Arrives in 2 to 3 business days.`,
            });
          }}
        />
        <PendingCard />
        <LifetimePaidCard available={available} payouts={payouts} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <PayoutHistoryCard
          className="lg:col-span-2"
          payouts={payouts}
          methods={historyMethods}
        />
        <PayoutMethodsCard
          methods={methods}
          defaultId={defaultMethodId}
          onSetDefault={(id) => {
            const target = methods.find((m) => m.id === id);
            setDefaultMethodId(id);
            toast.success("Default method updated", {
              description: target
                ? `${target.label}, ${target.detail}`
                : undefined,
            });
          }}
          onRemove={(id) => {
            const idx = methods.findIndex((m) => m.id === id);
            const target = methods[idx];
            if (!target || id === defaultMethodId) return;
            setMethods((prev) => prev.filter((m) => m.id !== id));
            toast("Payout method removed", {
              description: `${target.label}, ${target.detail}`,
              duration: 8000,
              action: {
                label: "Undo",
                onClick: () =>
                  setMethods((prev) => {
                    if (prev.some((m) => m.id === id)) return prev;
                    const copy = [...prev];
                    copy.splice(Math.min(idx, copy.length), 0, target);
                    return copy;
                  }),
              },
            });
          }}
          onAdd={(email, makeDefault) => {
            const created: PayoutMethod = {
              id: `pm${nextMethodIdRef.current++}`,
              type: "PayPal",
              label: "PayPal",
              detail: email,
            };
            setMethods((prev) => [...prev, created]);
            setHistoryMethods((prev) => [...prev, created]);
            if (makeDefault) setDefaultMethodId(created.id);
            toast.success("PayPal account added", {
              description: makeDefault
                ? `${email} is now your default method.`
                : email,
            });
          }}
        />
      </div>
    </div>
  );
}
