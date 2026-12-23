import { FEATURED_PROPERTY } from "@/data/real-estate";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function FeaturedAndDealsColumn() {
  const closed = 42;
  const inProgress = 132;
  const totalDeals = closed + inProgress;
  const closedPercent = (closed / totalDeals) * 100;
  const inProgressPercent = (inProgress / totalDeals) * 100;

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>{FEATURED_PROPERTY.name}</CardTitle>
          <CardDescription>
            {FEATURED_PROPERTY.type} · Recommended to{" "}
            {FEATURED_PROPERTY.featuredLeads ?? 14} leads
          </CardDescription>
        </CardHeader>
        <CardContent className="grid items-center gap-4 sm:grid-cols-2">
          <img
            src={FEATURED_PROPERTY.image}
            alt={FEATURED_PROPERTY.name}
            className="aspect-video w-full rounded-lg object-cover sm:order-last"
          />
          <ul className="divide-y">
            <li className="flex items-baseline justify-between py-2 text-sm first:pt-0 last:pb-0">
              <span className="text-muted-foreground">Sold</span>
              <span className="font-display text-lg tabular-nums">
                {FEATURED_PROPERTY.featuredSold ?? 175}
              </span>
            </li>
            <li className="flex items-baseline justify-between py-2 text-sm first:pt-0 last:pb-0">
              <span className="text-muted-foreground">Rented</span>
              <span className="font-display text-lg tabular-nums">
                {FEATURED_PROPERTY.featuredRented ?? 125}
              </span>
            </li>
            <li className="flex items-baseline justify-between py-2 text-sm first:pt-0 last:pb-0">
              <span className="text-muted-foreground">Views</span>
              <span className="font-display text-lg tabular-nums">
                {FEATURED_PROPERTY.featuredViews ?? "2K+"}
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Deals</CardTitle>
          <CardAction>
            <span className="text-xs text-muted-foreground tabular-nums">
              {Math.round(closedPercent)}% closed
            </span>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-end gap-3">
          <div
            className="flex h-2 w-full gap-1"
            role="img"
            aria-label="Deals breakdown"
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${closedPercent}%`,
                backgroundColor: "var(--primary)",
              }}
            />
            <div
              className="h-full rounded-full"
              style={{
                width: `${inProgressPercent}%`,
                backgroundColor:
                  "color-mix(in oklab, var(--primary) 22%, transparent)",
              }}
            />
          </div>
          <div className="flex justify-between">
            <div className="space-y-0.5 last:text-end">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: "var(--primary)" }}
                />
                Closed
              </p>
              <p className="font-display text-xl tabular-nums">{closed}</p>
            </div>
            <div className="space-y-0.5 last:text-end">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{
                    backgroundColor:
                      "color-mix(in oklab, var(--primary) 22%, transparent)",
                  }}
                />
                In progress
              </p>
              <p className="font-display text-xl tabular-nums">{inProgress}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
