import Link from "next/link";
import { AchievementByYearCard } from "@/components/dashboard/projects/achievement-by-year-card";
import { PmHeader } from "@/components/dashboard/projects/pm-header";
import { ProjectEfficiencyCard } from "@/components/dashboard/projects/project-efficiency-card";
import { ProjectsOverviewCard } from "@/components/dashboard/projects/projects-overview-card";
import { RecentProjectsTable } from "@/components/dashboard/projects/recent-projects-table";
import { RemindersCard } from "@/components/dashboard/projects/reminders-card";
import { PmStatCards } from "@/components/dashboard/projects/stat-cards";
import { PmTeamCard } from "@/components/dashboard/projects/team-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProjectManagementPage() {
  return (
    <>
      <PmHeader />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger
            value="reports"
            nativeButton={false}
            render={<Link href="/dashboard/project-management/reports" />}
          >
            Reports
          </TabsTrigger>
          <TabsTrigger value="activities" disabled>
            Activities
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <PmStatCards />

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ProjectsOverviewCard />
            </div>
            <PmTeamCard />
          </div>

          <div className="grid gap-4 xl:grid-cols-2 2xl:grid-cols-4">
            <RemindersCard />
            <AchievementByYearCard />
            <ProjectEfficiencyCard />
          </div>

          <RecentProjectsTable />
        </TabsContent>
      </Tabs>
    </>
  );
}
