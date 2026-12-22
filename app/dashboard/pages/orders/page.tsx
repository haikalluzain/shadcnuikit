import Link from "next/link";
import { Plus } from "lucide-react";
import { ORDERS_DATA } from "@/data/ecommerce-pages";
import { OrderListTable } from "@/components/dashboard/ecommerce/order-list-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function OrderListPage() {
  const totalOrders = ORDERS_DATA.length;
  const pendingOrders = ORDERS_DATA.filter((o) => o.status === "pending").length;
  const shippedOrders = ORDERS_DATA.filter((o) => o.status === "shipped").length;
  const revenue = ORDERS_DATA.filter((o) => o.type !== "Refund").reduce(
    (sum, o) => sum + o.price,
    0
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">Orders</h1>
        <Button
          render={<Link href="/dashboard/pages/orders/detail" />}
          nativeButton={false}
        >
          <Plus />
          Create order
        </Button>
      </div>

      <Card className="py-0">
        <CardContent className="grid p-0 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1 p-(--card-spacing)">
            <p className="text-xs text-muted-foreground">Total orders</p>
            <p className="font-display text-2xl tabular-nums">{totalOrders}</p>
            <p className="text-xs text-muted-foreground">last 5 weeks</p>
          </div>
          <div className="space-y-1 border-t p-(--card-spacing) sm:border-s sm:border-t-0">
            <p className="text-xs text-muted-foreground">Pending</p>
            <p className="font-display text-2xl tabular-nums">{pendingOrders}</p>
            <p className="text-xs text-muted-foreground">awaiting fulfilment</p>
          </div>
          <div className="space-y-1 border-t p-(--card-spacing) lg:border-s lg:border-t-0">
            <p className="text-xs text-muted-foreground">Shipped</p>
            <p className="font-display text-2xl tabular-nums">{shippedOrders}</p>
            <p className="text-xs text-muted-foreground">on the way</p>
          </div>
          <div className="space-y-1 border-t p-(--card-spacing) sm:border-s lg:border-t-0">
            <p className="text-xs text-muted-foreground">Revenue</p>
            <p className="font-display text-2xl tabular-nums">
              {revenue.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </p>
            <p className="text-xs text-muted-foreground">excluding refunds</p>
          </div>
        </CardContent>
      </Card>

      <OrderListTable />
    </div>
  );
}
