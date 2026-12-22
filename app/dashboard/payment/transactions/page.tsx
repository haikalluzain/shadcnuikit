"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { LATEST_TRANSACTIONS, UPCOMING_TRANSACTIONS } from "@/data/payment";
import { TransactionsTable } from "@/components/dashboard/payment/transactions-table";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PaymentTransactionsPage() {
  const [activeTab, setActiveTab] = React.useState<"latest" | "upcoming">(
    "latest"
  );

  const handleExport = () => {
    const rows =
      activeTab === "latest" ? LATEST_TRANSACTIONS : UPCOMING_TRANSACTIONS;
    const header = "ID,Date,Description,Status,Type,Amount";
    const lines = rows.map(
      (r) =>
        `${r.id},${r.date},"${r.description.replace(/"/g, '""')}",${r.status},${r.type},${r.amount}`
    );
    const csv = [header, ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `payment-transactions-${activeTab}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${rows.length} ${activeTab} transactions.`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">Transactions</h1>
        <div className="flex items-center space-x-2">
          <CalendarDateRangePicker />
          <Button size="icon" onClick={handleExport}>
            <span className="sr-only">Download transactions CSV</span>
            <Download />
          </Button>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(val) => {
          if (val === "latest" || val === "upcoming") setActiveTab(val);
        }}
      >
        <TabsList className="mb-2">
          <TabsTrigger value="latest">Latest</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        </TabsList>
        <TabsContent value="latest">
          <TransactionsTable data={LATEST_TRANSACTIONS} />
        </TabsContent>
        <TabsContent value="upcoming">
          <TransactionsTable data={UPCOMING_TRANSACTIONS} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
