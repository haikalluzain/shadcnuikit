import type { Metadata } from "next";

import { WorkflowLayout } from "@/components/apps/workflow/workflow-layout";

export const metadata: Metadata = {
  title: "Workflow Automation",
  description:
    "Visual workflow builder with draggable triggers and actions, edge insertion, step inspector, auto-layout, and test runs.",
};

export default function WorkflowAutomationPage() {
  return (
    <div className="h-(--content-full-height) overflow-hidden rounded-xl border">
      <WorkflowLayout />
    </div>
  );
}
