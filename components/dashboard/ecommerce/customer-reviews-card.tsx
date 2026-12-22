import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import { ECOMMERCE_REVIEW_BREAKDOWN } from "@/data/ecommerce";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const TOTAL_REVIEWS = ECOMMERCE_REVIEW_BREAKDOWN.reduce(
  (sum, row) => sum + row.count,
  0
);
const MAX_COUNT = Math.max(...ECOMMERCE_REVIEW_BREAKDOWN.map((r) => r.count));

export function EcommerceCustomerReviewsCard() {
  return (
    <Card className="lg:col-span-2 xl:col-span-1">
      <CardHeader>
        <CardTitle>Customer Reviews</CardTitle>
        <CardDescription>
          Based on {TOTAL_REVIEWS.toLocaleString("en-US")} verified purchases
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            render={<Link href="/dashboard/pages/products/1#reviews" />}
            nativeButton={false}
          >
            <span className="hidden md:inline">View All</span>
            <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <span className="font-display text-xl tabular-nums">4.5</span>
          <div className="space-y-0.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="size-3.5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">out of 5</p>
          </div>
        </div>

        <ul className="space-y-2">
          {ECOMMERCE_REVIEW_BREAKDOWN.map((row) => (
            <li key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-3 text-muted-foreground tabular-nums">
                {row.stars}
              </span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-foreground"
                  style={{ width: `${(row.count / MAX_COUNT) * 100}%` }}
                />
              </div>
              <span className="w-10 text-right font-medium tabular-nums">
                {row.count.toLocaleString("en-US")}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-1.5 border-t pt-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="size-3.5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">Mar 12, 2025</span>
          </div>
          <p className="text-sm font-medium">Exceeded my expectations</p>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            I was skeptical at first, but this product has completely changed my
            daily routine. The quality is outstanding and it&apos;s so easy to
            use.
          </p>
          <p className="text-xs">
            <span className="font-medium">Sarah J.</span>
            <span className="text-muted-foreground"> · Verified purchase</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
