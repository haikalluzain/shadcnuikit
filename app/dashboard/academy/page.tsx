import type { Metadata } from "next";
import { CourseProgressByMonthCard } from "@/components/dashboard/academy/course-progress-by-month-card";
import { CoursesListTable } from "@/components/dashboard/academy/courses-list-table";
import { LeaderboardCard } from "@/components/dashboard/academy/leaderboard-card";
import { LearningPathCard } from "@/components/dashboard/academy/learning-path-card";
import { MostActivityCard } from "@/components/dashboard/academy/most-activity-card";
import { ProgressStatisticsCard } from "@/components/dashboard/academy/progress-statistics-card";
import { StudentSuccessCard } from "@/components/dashboard/academy/student-success-card";
import { AcademyWelcomeCard } from "@/components/dashboard/academy/welcome-card";

export const metadata: Metadata = {
  title: "Academy/School Admin Dashboard for Shadcn UI",
  description:
    "Manage student enrollments, course progress, and academy performance. A complete school admin dashboard built with React, TypeScript, Tailwind CSS, and shadcn/ui.",
};

export default function AcademyDashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold tracking-tight">
        Academy/School Dashboard
      </h1>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-12 xl:col-span-6">
          <AcademyWelcomeCard />
        </div>
        <div className="lg:col-span-6 xl:col-span-3">
          <LearningPathCard />
        </div>
        <div className="lg:col-span-6 xl:col-span-3">
          <LeaderboardCard />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <StudentSuccessCard />
        <ProgressStatisticsCard />
        <MostActivityCard />
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <div className="min-w-0 xl:col-span-2">
          <CourseProgressByMonthCard />
        </div>
        <div className="min-w-0 xl:col-span-3">
          <CoursesListTable />
        </div>
      </div>
    </div>
  );
}
