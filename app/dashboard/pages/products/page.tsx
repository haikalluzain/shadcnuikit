import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRODUCTS_KPI_STATS } from "@/data/ecommerce-pages";
import { ProductListTable } from "@/components/dashboard/ecommerce/product-list-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProductListPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-lg font-semibold tracking-tight">Products</h1>
        <Button
          render={<Link href="/dashboard/pages/products/create" />}
          nativeButton={false}
        >
          <Plus />
          Add product
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS_KPI_STATS.map((stat) => (
          <Card key={stat.title}>
            <CardHeader>
              <CardTitle className="font-normal text-muted-foreground">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="font-display text-2xl tabular-nums">{stat.value}</p>
              <p className="text-xs text-muted-foreground">
                <span
                  className={cn(
                    "font-medium tabular-nums",
                    stat.positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  )}
                >
                  {stat.change}
                </span>{" "}
                vs last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <ProductListTable />
    </div>
  );
}
