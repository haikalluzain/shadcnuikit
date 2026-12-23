import type { Metadata } from "next";
import { AppointmentsView } from "@/components/dashboard/logistics/appointments-view";

export const metadata: Metadata = {
  title: "Appointments — Logistics — Shadcn UI Kit",
  description:
    "Book and manage dock slots for pickups and deliveries across logistics facilities.",
};

export default function LogisticsAppointmentsPage() {
  return <AppointmentsView />;
}
