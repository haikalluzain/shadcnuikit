"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";

export function RealEstateHeader() {
  return (
    <div className="flex flex-row items-center justify-between gap-2">
      <h1 className="text-lg font-semibold tracking-tight">
        Real Estate Dashboard
      </h1>
      <div className="flex items-center gap-2">
        <CalendarDateRangePicker />
        <Button
          onClick={() => toast.success("Real estate report exported to CSV.")}
        >
          <Download />
          <span className="hidden lg:inline">Export</span>
        </Button>
      </div>
    </div>
  );
}
