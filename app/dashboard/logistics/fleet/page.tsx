import type { Metadata } from "next";
import { FleetView } from "@/components/dashboard/logistics/fleet-view";

export const metadata: Metadata = {
  title: "Fleet — Logistics — Shadcn UI Kit",
  description:
    "Manage vehicles, driver assignments, maintenance schedules, and compliance across warehouses.",
};

export default function LogisticsFleetPage() {
  return <FleetView />;
}
