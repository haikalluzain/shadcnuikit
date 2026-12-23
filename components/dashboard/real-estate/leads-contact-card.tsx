"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import { toast } from "sonner";
import type { LeadContact } from "@/data/real-estate";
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

export function LeadsContactCard({ items }: { items: LeadContact[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Leads</CardTitle>
        <CardDescription>Recent inquiries to follow up</CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => toast.info("Viewing all active leads.")}
          >
            <span className="sr-only">View all leads</span>
            <ArrowUpRight />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between">
        {items.map((item) => (
          <div
            key={item.id}
            className="-mx-2 flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-muted/50"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Avatar className="size-8">
                <AvatarImage src={item.avatar} alt={item.name} />
                <AvatarFallback>{item.name[0]}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {item.location}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground"
              onClick={() => toast.success(`Calling ${item.name}...`)}
            >
              <span className="sr-only">Call {item.name}</span>
              <Phone />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
