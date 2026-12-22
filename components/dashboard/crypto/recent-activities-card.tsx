import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CRYPTO_RECENT_ACTIVITIES,
  type CryptoActivityItem,
} from "@/data/crypto";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ACTION_DOT: Record<CryptoActivityItem["action"], string> = {
  Buy: "bg-emerald-500",
  Sell: "bg-red-500",
  Send: "bg-sky-500",
};

export function RecentActivitiesCard() {
  return (
    <Card id="crypto-activities" className="h-full">
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
        <CardDescription>Latest transactions across wallets</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/dashboard/payment/transactions" />}
          >
            View all <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="divide-y">
          {CRYPTO_RECENT_ACTIVITIES.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={item.coin}
                className="size-8 shrink-0 rounded-full object-contain"
                src={`/images/crypto-icons/${item.icon}.svg`}
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="flex items-center gap-2 text-sm font-medium">
                  {item.coin}
                  <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium">
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        ACTION_DOT[item.action]
                      )}
                    />
                    {item.action}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.timestamp}
                </p>
              </div>
              <div className="text-end">
                <p className="text-sm font-medium tabular-nums">
                  {item.amount}{" "}
                  <span className="text-xs text-muted-foreground">
                    {item.symbol}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {item.usdValue}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
