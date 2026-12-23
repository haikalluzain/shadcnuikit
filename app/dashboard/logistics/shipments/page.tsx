import * as React from "react";
import type { Metadata } from "next";
import { ShipmentsView } from "@/components/dashboard/logistics/shipments-view";

export const metadata: Metadata = {
  title: "Shipments — Logistics — Shadcn UI Kit",
  description:
    "Track every shipment from pickup to proof of delivery across NYC metro depots.",
};

export default function LogisticsShipmentsPage() {
  return (
    <React.Suspense
      fallback={
        <div className="text-muted-foreground p-6 text-sm">
          Loading shipments...
        </div>
      }
    >
      <ShipmentsView />
    </React.Suspense>
  );
}
