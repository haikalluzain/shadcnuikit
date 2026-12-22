"use client";

import { FolderUp } from "lucide-react";
import { toast } from "sonner";
import { PM_RECENT_PROJECTS } from "@/data/projects";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";

export function PmHeader() {
  const handleExport = () => {
    const header = "ID,Project,Client,Start Date,Deadline,Status,Progress";
    const rows = PM_RECENT_PROJECTS.map((p) =>
      [
        p.id,
        `"${p.name}"`,
        `"${p.client.name}"`,
        p.date,
        p.deadline,
        p.status,
        `${p.progress}%`,
      ].join(",")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "project-dashboard.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Project dashboard report exported.");
  };

  return (
    <div className="mb-4 flex flex-row items-center justify-between gap-2">
      <h1 className="text-lg font-semibold tracking-tight">
        Project Dashboard
      </h1>
      <div className="flex items-center gap-2">
        <CalendarDateRangePicker />
        <Button onClick={handleExport}>
          <FolderUp />
          Export
        </Button>
      </div>
    </div>
  );
}
