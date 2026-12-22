"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { SalesBestSellingProductCard } from "@/components/dashboard/sales/best-selling-product-card";
import { SalesCustomerOrdersCard } from "@/components/dashboard/sales/customer-orders-card";
import { SalesRevenueChartCard } from "@/components/dashboard/sales/revenue-chart-card";
import { SalesByCountriesCard } from "@/components/dashboard/sales/sales-by-countries-card";
import { SalesStatCards } from "@/components/dashboard/sales/stat-cards";
import { SalesTrackOrderStatusCard } from "@/components/dashboard/sales/track-order-status-card";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";

export default function SalesDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">
          Sales Dashboard
        </h1>
        <div className="flex items-center space-x-2">
          <div className="grow">
            <CalendarDateRangePicker />
          </div>
          <Button
            type="button"
            onClick={() => toast.success("Sales dashboard report exported.")}
          >
            <Download />
            <span className="hidden lg:inline">Export</span>
          </Button>
        </div>
      </div>

      <div className="gap-4 space-y-4 md:grid md:grid-cols-2 lg:space-y-0 xl:grid-cols-8">
        <div className="md:col-span-4">
          <SalesRevenueChartCard />
        </div>
        <div className="md:col-span-4">
          <SalesStatCards />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <SalesCustomerOrdersCard />
        <div className="xl:col-span-2">
          <SalesByCountriesCard />
        </div>
      </div>

      <div className="gap-4 space-y-4 lg:space-y-0 xl:grid xl:grid-cols-3">
        <div className="xl:col-span-1">
          <SalesBestSellingProductCard />
        </div>
        <div className="xl:col-span-2">
          <SalesTrackOrderStatusCard />
        </div>
      </div>
    </div>
  );
}
