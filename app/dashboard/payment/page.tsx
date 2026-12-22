import { PAYMENT_TOTAL_FUNDS } from "@/data/payment";
import { BalanceCards } from "@/components/dashboard/payment/balance-cards";
import { ExchangeRatesCard } from "@/components/dashboard/payment/exchange-rates-card";
import { NotificationBanner } from "@/components/dashboard/payment/notification-banner";
import { RecentTransactionsCard } from "@/components/dashboard/payment/recent-transactions-card";

export default function PaymentDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-lg font-semibold tracking-tight">Balances</h1>
        <p className="text-sm text-muted-foreground">
          Total funds across all balances:{" "}
          <span className="font-medium text-foreground tabular-nums">
            {PAYMENT_TOTAL_FUNDS}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <div className="space-y-4">
            <NotificationBanner />
            <BalanceCards />
          </div>
          <RecentTransactionsCard />
        </div>
        <div className="space-y-4">
          <ExchangeRatesCard />
        </div>
      </div>
    </div>
  );
}
