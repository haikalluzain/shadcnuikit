"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { CrmLeadsBySourceCard } from "@/components/dashboard/crm/leads-by-source-card";
import { CrmLeadsCard } from "@/components/dashboard/crm/leads-card";
import { CrmPerformanceOverviewCard } from "@/components/dashboard/crm/performance-overview-card";
import { CrmRecentTasksCard } from "@/components/dashboard/crm/recent-tasks-card";
import { CrmSalesPipelineCard } from "@/components/dashboard/crm/sales-pipeline-card";
import { CrmTopSalesRepsCard } from "@/components/dashboard/crm/top-sales-reps-card";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";

export default function CrmDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between gap-2">
        <h1 className="text-lg font-semibold tracking-tight">CRM Dashboard</h1>
        <div className="flex items-center gap-2">
          <CalendarDateRangePicker />
          <Button
            type="button"
            onClick={() => toast.success("CRM dashboard report exported.")}
          >
            <Download />
            <span className="hidden lg:inline">Export</span>
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <CrmPerformanceOverviewCard />

        <div className="grid gap-4 xl:grid-cols-3">
          <CrmLeadsBySourceCard />
          <CrmRecentTasksCard />
          <CrmSalesPipelineCard />
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <div className="min-w-0 xl:col-span-2">
            <CrmLeadsCard />
          </div>
          <div className="xl:col-span-1">
            <CrmTopSalesRepsCard />
          </div>
        </div>
      </div>
    </div>
  );
}
