import type { Metadata } from "next";
import { PropertyDetailView } from "@/components/dashboard/real-estate/property-detail-view";

export const metadata: Metadata = {
  title: "Real Estate Detail for Shadcn UI – Admin Dashboard Template",
  description:
    "View property details, photo galleries, and listing analytics. A professional real estate admin page built with React, TypeScript, Tailwind CSS, and shadcn/ui.",
};

export default function RealEstateDetailPage() {
  return <PropertyDetailView />;
}
