import type { Metadata } from "next";
import { HospitalDashboardView } from "@/components/dashboard/hospital/hospital-dashboard-view";

export const metadata: Metadata = {
  title: "Hospital Management — Shadcn UI Kit",
  description:
    "Hospital management dashboard with patient visits, department share, planned appointments calendar, team notes, and reports.",
};

export default function HospitalManagementPage() {
  return <HospitalDashboardView />;
}
