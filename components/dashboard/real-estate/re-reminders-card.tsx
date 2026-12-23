"use client";

import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import type { RealEstateReminder } from "@/data/real-estate";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ReRemindersCard({ items }: { items: RealEstateReminder[] }) {
  const list = items.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reminders</CardTitle>
        <CardDescription>Upcoming this month</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Reminder options"
                />
              }
            >
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => toast.info("Showing upcoming reminders.")}
              >
                View all reminders
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.info("Reminder composer opened.")}
              >
                Add reminder
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.success("All reminders marked as done.")}
              >
                Mark all as done
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.info("Notification settings updated.")}
              >
                Notification settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col justify-between divide-y">
          {list.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex size-10 shrink-0 flex-col items-center justify-center rounded-md border">
                <span className="text-[10px] leading-none text-muted-foreground uppercase">
                  {item.month}
                </span>
                <span className="mt-0.5 text-sm leading-none font-medium tabular-nums">
                  {item.day}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
              {item.avatars.length > 0 && (
                <AvatarGroup>
                  {item.avatars.slice(0, 2).map((src, idx) => (
                    <Avatar key={idx} className="size-6">
                      <AvatarImage src={src} alt="" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  ))}
                </AvatarGroup>
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
