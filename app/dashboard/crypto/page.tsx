"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { DIGITAL_WALLETS } from "@/data/crypto";
import { DigitalWalletsCard } from "@/components/dashboard/crypto/digital-wallets-card";
import { CryptoOverviewCard } from "@/components/dashboard/crypto/overview-card";
import { PortfolioValueCard } from "@/components/dashboard/crypto/portfolio-value-card";
import { RecentActivitiesCard } from "@/components/dashboard/crypto/recent-activities-card";
import { TradingCard } from "@/components/dashboard/crypto/trading-card";
import { Button } from "@/components/ui/button";

export default function CryptoDashboardPage() {
  const handleExport = () => {
    const header = "Wallet,Amount,Symbol";
    const rows = DIGITAL_WALLETS.map((w) =>
      [w.name, w.amount.replace(/,/g, ""), w.symbol].join(",")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "crypto-wallets.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Crypto portfolio CSV exported.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between gap-2">
        <h1 className="text-lg font-semibold tracking-tight">
          Crypto Dashboard
        </h1>
        <Button onClick={handleExport}>
          <Download />
          Export
        </Button>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-6">
          <div className="lg:col-span-2 xl:col-span-2">
            <CryptoOverviewCard />
          </div>
          <div className="xl:col-span-2">
            <DigitalWalletsCard />
          </div>
          <div className="xl:col-span-2">
            <TradingCard />
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <div className="xl:col-span-1">
            <RecentActivitiesCard />
          </div>
          <div className="xl:col-span-2">
            <PortfolioValueCard />
          </div>
        </div>
      </div>
    </div>
  );
}
