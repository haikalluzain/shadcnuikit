import type { Metadata } from "next";
import { LogisticsOverviewView } from "@/components/dashboard/logistics/logistics-overview-view";

export const metadata: Metadata = {
  title: "Logistics Dashboard — Shadcn UI Kit",
  description:
    "Track your fleet on a live map, follow shipments stop by stop, and keep dock appointments on schedule.",
};

export default function LogisticsOverviewPage() {
  return <LogisticsOverviewView />;
}
