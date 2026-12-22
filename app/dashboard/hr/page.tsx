import { AllEmployeesCard } from "@/components/dashboard/hr/all-employees-card";
import { AttendanceOverviewCard } from "@/components/dashboard/hr/attendance-overview-card";
import { DepartmentPerformanceCard } from "@/components/dashboard/hr/department-performance-card";
import { HrPageHeader } from "@/components/dashboard/hr/hr-header";
import {
  AttendanceReportCard,
  NextAgendaCard,
  UpcomingTimeOffCard,
} from "@/components/dashboard/hr/right-sidebar-cards";
import { HrStatCards } from "@/components/dashboard/hr/stat-cards";
import { HrSummaryRow } from "@/components/dashboard/hr/summary-row";
import { WorkCalendarCard } from "@/components/dashboard/hr/work-calendar-card";

export default function HrDashboardPage() {
  return (
    <div className="space-y-4">
      <HrPageHeader />

      <HrStatCards />

      <HrSummaryRow />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="flex flex-col gap-4 xl:col-span-2 [&>*:last-child]:flex-1">
          <AttendanceOverviewCard />
          <AllEmployeesCard />
          <DepartmentPerformanceCard />
        </div>
        <div className="flex flex-col gap-4 [&>*:last-child]:flex-1">
          <WorkCalendarCard />
          <NextAgendaCard />
          <AttendanceReportCard />
          <UpcomingTimeOffCard />
        </div>
      </div>
    </div>
  );
}
