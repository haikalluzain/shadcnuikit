"use client";

import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { RECENT_PAYMENT_TRANSACTIONS } from "@/data/payment";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function RecentTransactionsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
        <CardDescription>Updated every few minutes</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/dashboard/payment/transactions" />}
          >
            View all
            <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="latest" className="gap-0!">
          <TabsList
            variant="line"
            className="h-auto w-full justify-start gap-6 rounded-none border-b bg-transparent p-0 ps-(--card-spacing)"
          >
            <TabsTrigger
              value="latest"
              className="-mt-1 flex-none px-0 py-2.5 after:-bottom-px"
            >
              Latest
            </TabsTrigger>
            <TabsTrigger
              value="upcoming"
              className="-mt-1 flex-none px-0 py-2.5 after:-bottom-px"
            >
              Upcoming
            </TabsTrigger>
          </TabsList>
          <TabsContent value="latest">
            <ul className="divide-y">
              {RECENT_PAYMENT_TRANSACTIONS.map((tx) => (
                <li key={tx.id}>
                  <Link
                    href="/dashboard/payment/transactions"
                    className="flex items-center gap-3 px-(--card-spacing) py-3 transition-colors hover:bg-muted/50"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      {tx.direction === "in" ? (
                        <ArrowDownLeft className="size-4" />
                      ) : (
                        <ArrowUpRight className="size-4" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {tx.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {tx.status} · {tx.date}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium whitespace-nowrap tabular-nums",
                        tx.direction === "in" &&
                          "text-emerald-600 dark:text-emerald-400"
                      )}
                    >
                      {tx.amountFormatted}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="upcoming">
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">
              Nothing scheduled right now.
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
