"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { EcommerceBestSellingProductsCard } from "@/components/dashboard/ecommerce/best-selling-products-card";
import { EcommerceCustomerReviewsCard } from "@/components/dashboard/ecommerce/customer-reviews-card";
import { EcommerceRecentOrdersCard } from "@/components/dashboard/ecommerce/recent-orders-card";
import { EcommerceReturnRateCard } from "@/components/dashboard/ecommerce/return-rate-card";
import { EcommerceSalesByLocationCard } from "@/components/dashboard/ecommerce/sales-by-location-card";
import { EcommerceStatCards } from "@/components/dashboard/ecommerce/stat-cards";
import { EcommerceTotalRevenueCard } from "@/components/dashboard/ecommerce/total-revenue-card";
import { EcommerceVisitBySourceCard } from "@/components/dashboard/ecommerce/visit-by-source-card";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";

export default function EcommerceDashboardPage() {
  const handleExport = () => {
    toast.success("E-Commerce dashboard report exported.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-lg font-semibold tracking-tight">
          E-Commerce Dashboard
        </h1>
        <div className="flex items-center gap-2">
          <CalendarDateRangePicker />
          <Button type="button" onClick={handleExport}>
            <Download />
            <span className="hidden lg:inline">Export</span>
          </Button>
        </div>
      </div>

      <EcommerceStatCards />

      <div className="grid gap-4 xl:grid-cols-2">
        <EcommerceTotalRevenueCard />
        <EcommerceReturnRateCard />
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <EcommerceSalesByLocationCard />
        <EcommerceVisitBySourceCard />
        <EcommerceCustomerReviewsCard />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <EcommerceRecentOrdersCard />
        <EcommerceBestSellingProductsCard />
      </div>
    </div>
  );
}
