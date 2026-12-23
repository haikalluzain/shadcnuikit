import type { Metadata } from "next";
import { PROPERTIES } from "@/data/real-estate";
import { PropertyTable } from "@/components/dashboard/real-estate/property-table";

export const metadata: Metadata = {
  title: "Real Estate Property List for Shadcn UI – Admin Dashboard Template",
  description:
    "Manage real estate inventory with advanced filtering and sorting. A professional property list page built with React, TypeScript, Tailwind CSS, shadcn/ui, and Tanstack Table.",
};

export default function RealEstateListPage() {
  return <PropertyTable items={PROPERTIES} />;
}
