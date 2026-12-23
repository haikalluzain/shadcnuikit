"use client";

import {
  BookOpen,
  Briefcase,
  Car,
  Coffee,
  ShoppingCart,
  User,
} from "lucide-react";
import { toast } from "sonner";
import {
  FINANCE_TRANSACTIONS,
  type FinanceTransactionIcon,
} from "@/data/finance";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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

const TRANSACTION_ICONS: Record<FinanceTransactionIcon, React.ReactNode> = {
  user: <User className="size-4" />,
  "shopping-cart": <ShoppingCart className="size-4" />,
  coffee: <Coffee className="size-4" />,
  car: <Car className="size-4" />,
  "book-open": <BookOpen className="size-4" />,
  briefcase: <Briefcase className="size-4" />,
};

export function FinanceTransactionsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
        <CardDescription>Latest activity this month</CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="outline"
            onClick={() => toast.info("Viewing all transactions.")}
          >
            View all
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[560px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            <TableRow className="hover:bg-transparent">
              <TableHead>Transaction</TableHead>
              <TableHead className="w-48">Date</TableHead>
              <TableHead className="w-28">Type</TableHead>
              <TableHead className="w-28 text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {FINANCE_TRANSACTIONS.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell>
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-8 shrink-0">
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        {TRANSACTION_ICONS[tx.icon]}
                      </AvatarFallback>
                    </Avatar>
                    <span className="truncate text-sm font-medium">
                      {tx.description}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground whitespace-nowrap">
                  {tx.date}
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium">
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        tx.amount > 0 ? "bg-emerald-500" : "bg-red-500"
                      )}
                    />
                    {tx.amount > 0 ? "Income" : "Expense"}
                  </span>
                </TableCell>
                <TableCell
                  className={cn(
                    "text-end font-medium tabular-nums",
                    tx.amount > 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-foreground"
                  )}
                >
                  {tx.amount > 0 ? "+" : "-"}$
                  {Math.abs(tx.amount).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
