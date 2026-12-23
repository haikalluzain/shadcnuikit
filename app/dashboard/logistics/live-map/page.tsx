import * as React from "react";
import type { Metadata } from "next";
import { LiveMapView } from "@/components/dashboard/logistics/live-map-view";

export const metadata: Metadata = {
  title: "Live Map — Logistics — Shadcn UI Kit",
  description:
    "Interactive NYC metro live fleet tracking map with vehicle telemetry and stop timelines.",
};

export default function LogisticsLiveMapPage() {
  return (
    <React.Suspense
      fallback={
        <div className="text-muted-foreground p-6 text-sm">
          Loading live map...
        </div>
      }
    >
      <LiveMapView />
    </React.Suspense>
  );
}
