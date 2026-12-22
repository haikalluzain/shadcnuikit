import { ChatWidgetCard } from "@/components/dashboard/default/chat-widget-card";
import { DashboardHeader } from "@/components/dashboard/default/dashboard-header";
import { ExerciseMinutesCard } from "@/components/dashboard/default/exercise-minutes-card";
import { LatestPaymentsCard } from "@/components/dashboard/default/latest-payments-card";
import { PaymentMethodCard } from "@/components/dashboard/default/payment-method-card";
import { SubscriptionsCard } from "@/components/dashboard/default/subscriptions-card";
import { TeamMembersCard } from "@/components/dashboard/default/team-members-card";
import { TotalRevenueCard } from "@/components/dashboard/default/total-revenue-card";

export default function DefaultDashboardPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader />

      <div className="grid gap-4 lg:grid-cols-3">
        <TeamMembersCard />
        <SubscriptionsCard />
        <TotalRevenueCard />

        <ChatWidgetCard />
        <ExerciseMinutesCard />

        <LatestPaymentsCard />
        <PaymentMethodCard />
      </div>
    </div>
  );
}
