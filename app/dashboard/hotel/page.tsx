import Link from "next/link";
import { ClipboardMinus, Plus } from "lucide-react";
import { BookingListCard } from "@/components/dashboard/hotel/booking-list-card";
import { BookingsCard } from "@/components/dashboard/hotel/bookings-card";
import { CampaignOverviewCard } from "@/components/dashboard/hotel/campaign-overview-card";
import { RecentActivitiesCard } from "@/components/dashboard/hotel/recent-activities-card";
import { ReservationsCard } from "@/components/dashboard/hotel/reservations-card";
import { RevenueStatCard } from "@/components/dashboard/hotel/revenue-stat-card";
import { HotelStatCards } from "@/components/dashboard/hotel/stat-cards";
import { Button } from "@/components/ui/button";

export default function HotelDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">
          Hotel Management
        </h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/dashboard/hotel/bookings" />}
          >
            <ClipboardMinus />
            <span className="hidden md:flex">Reports</span>
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/dashboard/hotel/bookings" />}
          >
            <Plus />
            <span className="hidden md:flex">Add booking</span>
          </Button>
        </div>
      </div>

      <HotelStatCards />

      <div className="grid gap-4 xl:grid-cols-3">
        <ReservationsCard />
        <div className="xl:col-span-2">
          <CampaignOverviewCard />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <RecentActivitiesCard />
        <RevenueStatCard />
        <BookingsCard />
      </div>

      <BookingListCard />
    </div>
  );
}
