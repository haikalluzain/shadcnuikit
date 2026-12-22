"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { HR_EMPLOYEES } from "@/data/hr";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";

export function HrPageHeader() {
  const handleExport = () => {
    const header = "Employee ID,Name,Email,Role,Department,Status";
    const rows = HR_EMPLOYEES.map((e) =>
      [e.id, e.name, e.email, e.role, e.department, e.status].join(",")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hr-report.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("HR report exported.");
  };

  return (
    <div className="flex flex-row items-center justify-between gap-2">
      <h1 className="text-lg font-semibold tracking-tight">HR Dashboard</h1>
      <div className="flex items-center gap-2">
        <CalendarDateRangePicker />
        <Button onClick={handleExport}>
          <Download />
          <span className="hidden lg:inline">Export</span>
        </Button>
      </div>
    </div>
  );
}
