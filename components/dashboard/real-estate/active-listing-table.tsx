"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ACTIVE_LISTINGS, ListingStatus } from "@/data/real-estate";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_DOTS: Record<ListingStatus, string> = {
  Occupied: "bg-sky-500",
  Available: "bg-emerald-500",
  "Sold Out": "bg-muted-foreground/50",
};

export function ActiveListingTable({
  items,
}: {
  items: typeof ACTIVE_LISTINGS;
}) {
  const [query, setQuery] = React.useState("");
  const needle = query.toLowerCase();

  const filtered = React.useMemo(
    () =>
      items.filter(
        (item) =>
          item.property.toLowerCase().includes(needle) ||
          item.location.toLowerCase().includes(needle)
      ),
    [items, needle]
  );

  return (
    <Card className="h-full min-w-0">
      <CardHeader>
        <CardTitle>Active Listings</CardTitle>
        <CardDescription>{items.length} properties on the market</CardDescription>
        <CardAction className="@max-md/card:w-full">
          <InputGroup className="h-8 w-56 @max-md/card:w-full">
            <InputGroupInput
              placeholder="Search listings..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
        </CardAction>
      </CardHeader>
      <CardContent className="flex min-w-0 flex-1 flex-col p-0">
        <Table className="min-w-[760px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            <TableRow>
              <TableHead>Property</TableHead>
              <TableHead className="w-28">Type</TableHead>
              <TableHead className="w-24">Cost</TableHead>
              <TableHead className="w-32">Active Leads</TableHead>
              <TableHead className="w-20">Views</TableHead>
              <TableHead className="w-36">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-muted-foreground"
                >
                  {items.length === 0
                    ? "No active listings yet."
                    : "No listings match your search."}
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.property}
                        className="size-9 shrink-0 rounded-md object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className="truncate text-sm font-medium"
                          title={item.property}
                        >
                          {item.property}
                        </p>
                        <p
                          className="truncate text-xs text-muted-foreground"
                          title={item.location}
                        >
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {item.type}
                  </TableCell>
                  <TableCell className="font-medium whitespace-nowrap tabular-nums">
                    {item.cost}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <AvatarGroup>
                        {item.leads.avatars.slice(0, 2).map((src, idx) => (
                          <Avatar key={idx} className="size-6">
                            <AvatarImage src={src} alt="" />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                        ))}
                      </AvatarGroup>
                      <span className="text-xs text-muted-foreground">
                        +{item.leads.count}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {item.views}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          STATUS_DOTS[item.status]
                        )}
                      />
                      {item.status === "Occupied"
                        ? `${item.units - 4}/${item.units} Occupied`
                        : item.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <div className="mt-auto flex items-center justify-between gap-2 border-t px-(--card-spacing) py-3">
          <p className="text-xs text-muted-foreground tabular-nums">
            {filtered.length} of {items.length} listings
          </p>
          <Link
            href="/dashboard/real-estate/list"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            View all listings <ChevronRight className="size-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
