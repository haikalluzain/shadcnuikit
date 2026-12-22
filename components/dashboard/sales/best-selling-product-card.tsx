"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SALES_BEST_SELLING_PRODUCTS } from "@/data/sales";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SalesBestSellingProductCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Best Selling Product</CardTitle>
        <CardDescription>Top-Selling Products at a Glance</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon-sm"
            render={
              <Link
                href="/dashboard/pages/products"
                aria-label="View all products"
              />
            }
            nativeButton={false}
          >
            <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col justify-between divide-y">
          {SALES_BEST_SELLING_PRODUCTS.map((product) => (
            <li key={product.id}>
              <Link
                href="/dashboard/pages/products/1"
                className="-mx-2 flex items-center justify-between gap-3 rounded-md px-2 py-2.5 hover:bg-muted/50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    width={36}
                    height={36}
                    alt={product.name}
                    className="size-9 shrink-0 rounded-md border object-cover"
                  />
                  <span className="truncate text-sm font-medium">
                    {product.name}
                  </span>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground tabular-nums">
                    {product.sold}
                  </span>{" "}
                  sold
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
