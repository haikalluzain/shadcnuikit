"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { AverageDailySalesCard } from "@/components/dashboard/website-analytics/average-daily-sales-card";
import { EarningReportsCard } from "@/components/dashboard/website-analytics/earning-reports-card";
import { MonthlyCampaignStateCard } from "@/components/dashboard/website-analytics/monthly-campaign-state-card";
import { AnalyticsSalesByCountriesCard } from "@/components/dashboard/website-analytics/sales-by-countries-card";
import { SalesOverviewCard } from "@/components/dashboard/website-analytics/sales-overview-card";
import { AnalyticsStatCards } from "@/components/dashboard/website-analytics/stat-cards";
import { TicketsCard } from "@/components/dashboard/website-analytics/tickets-card";
import { TotalEarningCard } from "@/components/dashboard/website-analytics/total-earning-card";
import { WebsiteAnalyticsCard } from "@/components/dashboard/website-analytics/website-analytics-card";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";

export default function WebsiteAnalyticsDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between gap-2">
        <h1 className="text-lg font-semibold tracking-tight">
          Website Analytics
        </h1>
        <div className="flex items-center gap-2">
          <CalendarDateRangePicker />
          <Button
            type="button"
            onClick={() => toast.success("Website Analytics report exported.")}
          >
            <Download />
            <span className="hidden lg:inline">Export</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-12">
          <AnalyticsStatCards />
        </div>

        <div className="lg:col-span-12 xl:col-span-8">
          <EarningReportsCard />
        </div>
        <div className="lg:col-span-12 xl:col-span-4">
          <TicketsCard />
        </div>

        <div className="lg:col-span-4">
          <WebsiteAnalyticsCard />
        </div>
        <div className="lg:col-span-4">
          <AverageDailySalesCard />
        </div>
        <div className="lg:col-span-4">
          <SalesOverviewCard />
        </div>

        <div className="lg:col-span-4">
          <AnalyticsSalesByCountriesCard />
        </div>
        <div className="lg:col-span-4">
          <TotalEarningCard />
        </div>
        <div className="lg:col-span-4">
          <MonthlyCampaignStateCard />
        </div>
      </div>
    </div>
  );
}
