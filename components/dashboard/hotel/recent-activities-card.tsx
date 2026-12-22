"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  HOTEL_RECENT_ACTIVITIES,
  type HotelActivityItem,
} from "@/data/hotel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("");
}

export function RecentActivitiesCard() {
  const [selected, setSelected] = React.useState<HotelActivityItem | null>(
    null
  );

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Recent activities</CardTitle>
          <CardDescription>Latest guest requests</CardDescription>
          <CardAction>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/dashboard/hotel/bookings" />}
            >
              View all <ChevronRight />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col p-0">
          <div className="flex-1 pb-2">
            {HOTEL_RECENT_ACTIVITIES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="flex w-full cursor-pointer items-center gap-3 px-(--card-spacing) py-2.5 text-left transition-colors hover:bg-muted/50"
                onClick={() => setSelected(item)}
              >
                <Avatar className="size-8">
                  <AvatarImage src={item.avatar} alt={item.name} />
                  <AvatarFallback>{getInitials(item.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    Room {item.room} · {item.description}
                  </p>
                </div>
                <span className="text-xs whitespace-nowrap text-muted-foreground">
                  {item.time} ago
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Activity Details</DialogTitle>
            <DialogDescription>Guest request information</DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="size-16">
                  <AvatarImage src={selected.avatar} alt={selected.name} />
                  <AvatarFallback>{getInitials(selected.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold">{selected.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Room #{selected.room}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Request</p>
                <p className="text-sm text-muted-foreground">
                  {selected.description}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Time</p>
                <p className="text-sm text-muted-foreground">
                  {selected.time} ago
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
