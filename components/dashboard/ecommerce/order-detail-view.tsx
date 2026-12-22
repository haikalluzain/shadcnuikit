"use client";

import Link from "next/link";
import {
  Check,
  ChevronLeft,
  Copy,
  CreditCard,
  Pencil,
  Printer,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { OrderDetailData, OrderStatus } from "@/data/ecommerce-pages";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_STYLE: Record<OrderStatus, { label: string; dot: string }> = {
  pending: { label: "Pending", dot: "bg-amber-500" },
  shipped: { label: "Shipped", dot: "bg-sky-500" },
  delivered: { label: "Delivered", dot: "bg-emerald-500" },
  cancelled: { label: "Cancelled", dot: "bg-red-500" },
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function OrderDetailView({ order }: { order: OrderDetailData }) {
  const statusMeta = STATUS_STYLE[order.status];
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = (subtotal - order.discount) * order.taxRate;
  const total = subtotal - order.discount + order.shipping + tax;

  const copyText = (value: string, label: string) => {
    void navigator.clipboard?.writeText(value);
    toast.success(`Copied ${label} to clipboard.`);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            render={
              <Link href="/dashboard/pages/orders" aria-label="Back to orders" />
            }
            nativeButton={false}
          >
            <ChevronLeft />
          </Button>
          <div>
            <h1 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              Order #{order.id}
              <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium">
                <span className={cn("size-1.5 rounded-full", statusMeta.dot)} />
                {statusMeta.label}
              </span>
            </h1>
            <p className="text-sm text-muted-foreground">
              Placed on {order.placedOn}
              <span className="mx-1.5">·</span>
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
          >
            <Printer />
            Print
          </Button>
          <Button
            type="button"
            onClick={() => toast.info(`Editing order #${order.id}.`)}
          >
            <Pencil />
            Edit
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <div className="min-w-0 space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Delivery status</CardTitle>
              <CardDescription>
                Tracking number {order.trackingNumber}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="grid grid-cols-4">
                {order.timeline.map((step, idx) => (
                  <li key={step.label} className="relative space-y-2">
                    {idx > 0 && (
                      <span
                        className={cn(
                          "absolute top-2.5 right-1/2 left-[-50%] h-px",
                          step.completed ? "bg-primary" : "bg-border"
                        )}
                      />
                    )}
                    <span
                      className={cn(
                        "relative z-10 mx-auto flex size-5 items-center justify-center rounded-full border",
                        step.completed
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-background"
                      )}
                    >
                      {step.completed && <Check className="size-3" />}
                    </span>
                    <div className="text-center">
                      <p
                        className={cn(
                          "text-xs font-medium",
                          !step.completed && "text-muted-foreground"
                        )}
                      >
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {step.date}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order items</CardTitle>
              <CardDescription>
                {order.items.length}{" "}
                {order.items.length === 1 ? "product" : "products"}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table className="[&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
                <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Product</TableHead>
                    <TableHead className="w-20 text-center">Qty</TableHead>
                    <TableHead className="w-24 text-end">Price</TableHead>
                    <TableHead className="w-24 text-end">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="py-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            width={36}
                            height={36}
                            alt={item.name}
                            className="size-9 shrink-0 rounded-md border object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">
                              {item.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.sku}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-3 text-center text-muted-foreground tabular-nums">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="py-3 text-end text-muted-foreground tabular-nums">
                        {currencyFormatter.format(item.price)}
                      </TableCell>
                      <TableCell className="py-3 text-end font-medium tabular-nums">
                        {currencyFormatter.format(item.price * item.quantity)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Order summary</CardTitle>
              <CardAction>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CreditCard className="size-3.5" />
                  {order.paymentMethod}
                </span>
              </CardAction>
            </CardHeader>
            <CardContent>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">
                    Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
                  </dt>
                  <dd className="tabular-nums">
                    {currencyFormatter.format(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Discount</dt>
                  <dd className="text-emerald-600 tabular-nums dark:text-emerald-400">
                    -{currencyFormatter.format(order.discount)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd className="tabular-nums">
                    {currencyFormatter.format(order.shipping)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">
                    Tax ({Math.round(order.taxRate * 100)}%)
                  </dt>
                  <dd className="tabular-nums">
                    {currencyFormatter.format(tax)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-t pt-3 font-medium">
                  <dt>Total</dt>
                  <dd className="font-display text-lg tabular-nums">
                    {currencyFormatter.format(total)}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <CardTitle>Customer</CardTitle>
              <CardDescription>Contact and shipping details</CardDescription>
            </CardHeader>
            <CardContent className="divide-y [&>div]:py-2.5 [&>div:first-child]:pt-0 [&>div:last-child]:pb-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">{order.customer.name}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Email</span>
                <span className="flex min-w-0 items-center gap-1">
                  <a
                    href={`mailto:${order.customer.email}`}
                    className="truncate font-medium hover:underline"
                  >
                    {order.customer.email}
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => copyText(order.customer.email, "email")}
                  >
                    <span className="sr-only">Copy email</span>
                    <Copy />
                  </Button>
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Phone</span>
                <span className="flex items-center gap-1">
                  <a
                    href={`tel:${order.customer.phone.replace(/\s+/g, "")}`}
                    className="font-medium whitespace-nowrap hover:underline"
                  >
                    {order.customer.phone}
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => copyText(order.customer.phone, "phone")}
                  >
                    <span className="sr-only">Copy phone</span>
                    <Copy />
                  </Button>
                </span>
              </div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-muted-foreground">Address</span>
                <span className="text-end font-medium">
                  {order.customer.address}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
