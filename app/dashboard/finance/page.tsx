import type { Metadata } from "next";
import { FinanceDashboardView } from "@/components/dashboard/finance/finance-dashboard-view";

export const metadata: Metadata = {
  title: "Finance Dashboard — Shadcn UI Kit",
  description:
    "Finance overview dashboard with balance metrics, income sources, monthly expenses, spending summary, transactions, saving goals, and wallet cards.",
};

export default function FinanceDashboardPage() {
  return <FinanceDashboardView />;
}
