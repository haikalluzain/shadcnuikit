import type { Metadata } from "next";
import {
  ACTIVE_LISTINGS,
  REAL_ESTATE_LEADS,
  REAL_ESTATE_METRICS,
  REAL_ESTATE_REMINDERS,
} from "@/data/real-estate";
import { ActiveListingTable } from "@/components/dashboard/real-estate/active-listing-table";
import { RealEstateCalendarWidget } from "@/components/dashboard/real-estate/calendar-widget";
import { FeaturedAndDealsColumn } from "@/components/dashboard/real-estate/featured-and-deals-column";
import { LeadsContactCard } from "@/components/dashboard/real-estate/leads-contact-card";
import { PerformanceChartCard } from "@/components/dashboard/real-estate/performance-chart-card";
import { PropertyOverviewCard } from "@/components/dashboard/real-estate/property-overview-card";
import { RealEstateHeader } from "@/components/dashboard/real-estate/re-header";
import { ReRemindersCard } from "@/components/dashboard/real-estate/re-reminders-card";
import { RealEstateStatCards } from "@/components/dashboard/real-estate/re-stat-cards";
import { SalesAnalyticsCard } from "@/components/dashboard/real-estate/sales-analytics-card";

export const metadata: Metadata = {
  title: "Real Estate Admin Dashboard for Shadcn UI",
  description:
    "Manage property listings, sales analytics, and lead tracking. A professional real estate admin page built with React, TypeScript, Tailwind CSS, and shadcn/ui.",
};

export default function RealEstatePage() {
  return (
    <div className="space-y-4">
      <RealEstateHeader />

      <RealEstateStatCards metrics={REAL_ESTATE_METRICS} />

      <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
        <PerformanceChartCard />
        <FeaturedAndDealsColumn />
        <ReRemindersCard items={REAL_ESTATE_REMINDERS} />
      </div>

      <div className="grid gap-4 xl:grid-cols-4">
        <LeadsContactCard items={REAL_ESTATE_LEADS} />
        <div className="h-full xl:col-span-2">
          <SalesAnalyticsCard />
        </div>
        <PropertyOverviewCard />
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0 xl:col-span-3">
          <ActiveListingTable items={ACTIVE_LISTINGS} />
        </div>
        <RealEstateCalendarWidget />
      </div>
    </div>
  );
}
