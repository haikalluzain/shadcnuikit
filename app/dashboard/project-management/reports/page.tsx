import { ProjectReportsView } from "@/components/dashboard/projects/project-reports-view";

export default function ProjectReportsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold tracking-tight">Project Reports</h1>
      <ProjectReportsView />
    </div>
  );
}
