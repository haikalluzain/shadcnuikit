"use client";

import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { PATIENTS_LAST_PROCEDURE } from "@/data/hospital";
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

export function LastProceduresCard({
  onViewAll,
}: {
  onViewAll?: () => void;
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Patients with Last Procedure</CardTitle>
        <CardDescription>Most recent procedures</CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (onViewAll) {
                onViewAll();
              } else {
                toast.info("Showing all patient procedures.");
              }
            }}
          >
            View all <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="divide-y">
          {PATIENTS_LAST_PROCEDURE.map((item) => (
            <div
              key={item.id}
              className="flex items-center py-4 first:pt-0 last:pb-0"
            >
              <Avatar className="size-8 shrink-0">
                <AvatarImage src={item.avatar} alt={`${item.name} avatar`} />
                <AvatarFallback>{item.initials}</AvatarFallback>
              </Avatar>
              <div className="ml-3 min-w-0 space-y-1">
                <p className="truncate text-sm leading-none font-medium">
                  {item.name}
                </p>
                <p className="text-muted-foreground truncate text-xs">
                  {item.email}
                </p>
              </div>
              <div className="ml-auto shrink-0 space-y-1 ps-3 text-end">
                <p className="text-sm whitespace-nowrap">{item.procedure}</p>
                <p className="text-muted-foreground text-xs whitespace-nowrap">
                  {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
