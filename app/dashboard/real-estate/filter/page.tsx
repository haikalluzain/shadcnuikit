import type { Metadata } from "next";
import { PROPERTIES } from "@/data/real-estate";
import { PropertyFilterView } from "@/components/dashboard/real-estate/property-filter-view";

export const metadata: Metadata = {
  title: "Real Estate Filter for Shadcn UI – Admin Dashboard Template",
  description:
    "Advanced real estate filtering with type-safe search and dynamic categories. A professional page built with React, TypeScript, Tailwind CSS, and shadcn/ui.",
};

export default function RealEstateFilterPage() {
  return <PropertyFilterView properties={PROPERTIES} />;
}
