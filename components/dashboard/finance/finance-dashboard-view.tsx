"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { FINANCE_TRANSACTIONS } from "@/data/finance";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";
import { FinanceKpiCards } from "@/components/dashboard/finance/finance-kpi-cards";
import { FinanceTransactionsCard } from "@/components/dashboard/finance/finance-transactions-card";
import { IncomeSourcesCard } from "@/components/dashboard/finance/income-sources-card";
import { MonthlyExpensesCard } from "@/components/dashboard/finance/monthly-expenses-card";
import { MyWalletCard } from "@/components/dashboard/finance/my-wallet-card";
import { SavingGoalCard } from "@/components/dashboard/finance/saving-goal-card";
import { SpendingSummaryCard } from "@/components/dashboard/finance/spending-summary-card";

export function FinanceDashboardView() {
  const handleExport = () => {
    const header = "Transaction,Date,Type,Amount\n";
    const rows = FINANCE_TRANSACTIONS.map(
      (tx) => `"${tx.description}","${tx.date}",${tx.type},${tx.amount}`
    ).join("\n");
    const blob = new Blob([header + rows], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "finance-dashboard-export.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("Finance statement exported to CSV.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">
          Finance Dashboard
        </h1>
        <div className="flex items-center gap-2">
          <CalendarDateRangePicker />
          <Button type="button" onClick={handleExport}>
            <Download />
            <span className="hidden lg:inline">Export</span>
          </Button>
        </div>
      </div>

      <FinanceKpiCards />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <IncomeSourcesCard />
        <MonthlyExpensesCard />
        <SpendingSummaryCard />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <FinanceTransactionsCard />
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <SavingGoalCard />
          <MyWalletCard />
        </div>
      </div>
    </div>
  );
}
