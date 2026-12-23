"use client";

import * as React from "react";
import { Calendar, DollarSign, Download, Scissors, Users } from "lucide-react";
import { toast } from "sonner";
import { HOSPITAL_KPIS, HOSPITAL_REPORTS } from "@/data/hospital";
import { cn } from "@/lib/utils";
import { CalendarDateRangePicker } from "@/components/shared/calendar-date-range-picker";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HospitalNotesCard } from "@/components/dashboard/hospital/hospital-notes-card";
import { HospitalReportsTable } from "@/components/dashboard/hospital/hospital-reports-table";
import { LastProceduresCard } from "@/components/dashboard/hospital/last-procedures-card";
import { PatientVisitsChart } from "@/components/dashboard/hospital/patient-visits-chart";
import { PatientsByDepartmentChart } from "@/components/dashboard/hospital/patients-by-department-chart";
import { PlannedCalendar } from "@/components/dashboard/hospital/planned-calendar";
import { TopTreatmentCard } from "@/components/dashboard/hospital/top-treatment-card";
import { UpcomingAppointmentsCard } from "@/components/dashboard/hospital/upcoming-appointments-card";

const KPI_ICONS = {
  calendar: Calendar,
  users: Users,
  scissors: Scissors,
  dollar: DollarSign,
} as const;

const KPI_DIVIDER_CLASSES = [
  "",
  "border-t sm:border-t-0 sm:border-s",
  "border-t sm:border-t lg:border-t-0 lg:border-s",
  "border-t sm:border-t lg:border-t-0 sm:border-s",
] as const;

export function HospitalDashboardView() {
  const [activeTab, setActiveTab] = React.useState("overview");

  const handleExport = () => {
    const header = "Date,Department,Amount,Payment Method,Status\n";
    const rows = HOSPITAL_REPORTS.map(
      (r) => `${r.date},"${r.department}",${r.amount},"${r.paymentMethod}",${r.status}`
    ).join("\n");
    const blob = new Blob([header + rows], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hospital-management-export.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("Hospital report exported to CSV.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">
          Hospital Management
        </h1>
        <div className="flex items-center gap-2">
          <CalendarDateRangePicker />
          <Button type="button" onClick={handleExport}>
            <Download />
            <span className="hidden lg:inline">Export</span>
          </Button>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="notifications" disabled>
            Activities
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card className="py-0">
            <CardContent className="grid p-0 sm:grid-cols-2 lg:grid-cols-4">
              {HOSPITAL_KPIS.map((item, idx) => {
                const Icon = KPI_ICONS[item.icon];
                return (
                  <div
                    key={item.label}
                    className={cn(
                      "space-y-2 p-(--card-spacing)",
                      KPI_DIVIDER_CLASSES[idx]
                    )}
                  >
                    <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                      <Icon className="size-3.5" />
                      {item.label}
                    </p>
                    <p className="font-display text-2xl tabular-nums">
                      {item.value}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      <span
                        className={cn(
                          "font-medium tabular-nums",
                          item.positive
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-red-600 dark:text-red-400"
                        )}
                      >
                        {item.positive ? "+" : ""}
                        {item.change}%
                      </span>{" "}
                      vs last month
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-7">
            <div className="min-w-0 lg:col-span-4">
              <PatientVisitsChart />
            </div>
            <div className="min-w-0 lg:col-span-3">
              <PatientsByDepartmentChart />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <PlannedCalendar />
            <HospitalNotesCard />
            <TopTreatmentCard />
          </div>

          <div className="grid gap-4 lg:grid-cols-7">
            <div className="min-w-0 lg:col-span-4">
              <UpcomingAppointmentsCard
                onViewAll={() => setActiveTab("reports")}
              />
            </div>
            <div className="min-w-0 lg:col-span-3">
              <LastProceduresCard onViewAll={() => setActiveTab("reports")} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="reports">
          <HospitalReportsTable />
        </TabsContent>
      </Tabs>
    </div>
  );
}
