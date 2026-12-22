"use client";

import * as React from "react";
import {
  ArrowUpRightIcon,
  ChevronsUpDownIcon,
  EllipsisIcon,
  SearchIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { toast } from "sonner";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { MEMBER_USAGE_ROWS, getInitials } from "@/data/ai-analytics";

type SortColumn = "requests" | "tokens" | "cost" | "change";
type TrendFilter = "all" | "positive" | "negative";

export function MemberUsageTable() {
  const [query, setQuery] = React.useState("");
  const [sortColumn, setSortColumn] = React.useState<SortColumn | null>(null);
  const [sortDirection, setSortDirection] = React.useState<"asc" | "desc">(
    "desc"
  );
  const [trendFilter, setTrendFilter] = React.useState<TrendFilter>("all");

  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = MEMBER_USAGE_ROWS.filter((row) => {
      const matchesQuery =
        !q ||
        row.name.toLowerCase().includes(q) ||
        row.role.toLowerCase().includes(q);
      const matchesTrend =
        trendFilter === "all" ||
        (trendFilter === "positive" ? row.change >= 0 : row.change < 0);
      return matchesQuery && matchesTrend;
    });

    if (!sortColumn) {
      return filtered;
    }

    return [...filtered].sort((a, b) =>
      sortDirection === "desc"
        ? b[sortColumn] - a[sortColumn]
        : a[sortColumn] - b[sortColumn]
    );
  }, [query, sortColumn, sortDirection, trendFilter]);

  const toggleSort = (col: SortColumn) => {
    if (sortColumn === col) {
      setSortDirection((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortColumn(col);
      setSortDirection("desc");
    }
  };

  const renderSortButton = (label: string, col: SortColumn) => (
    <button
      type="button"
      onClick={() => toggleSort(col)}
      className="hover:text-foreground flex items-center gap-1"
    >
      {label}
      <ChevronsUpDownIcon className="size-3.5" />
    </button>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Member usage</CardTitle>
        <CardDescription>Top contributors by token volume</CardDescription>
        <CardAction>
          <div className="flex items-center gap-2">
            <InputGroup className="w-full max-w-56">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search members"
              />
            </InputGroup>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Filter members"
                  />
                }
              >
                <SlidersHorizontalIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTrendFilter("all")}>
                  All members
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTrendFilter("positive")}>
                  Growing usage (+%)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTrendFilter("negative")}>
                  Declining usage (-%)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="More options"
                  />
                }
              >
                <EllipsisIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => {
                    setQuery("");
                    setTrendFilter("all");
                    setSortColumn(null);
                  }}
                >
                  View All
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported member usage CSV")}
                >
                  Export CSV
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent className="p-0">
        <Table className="min-w-[820px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            <TableRow className="hover:bg-transparent">
              <TableHead>User</TableHead>
              <TableHead className="w-40">Role</TableHead>
              <TableHead className="w-32">
                {renderSortButton("Requests", "requests")}
              </TableHead>
              <TableHead className="w-36">
                {renderSortButton("Tokens used", "tokens")}
              </TableHead>
              <TableHead className="w-38">
                {renderSortButton("Estimated cost", "cost")}
              </TableHead>
              <TableHead className="w-28">
                {renderSortButton("Change", "change")}
              </TableHead>
              <TableHead className="w-16 text-end">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length > 0 ? (
              rows.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar>
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="truncate font-medium">
                        {member.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground truncate">
                    {member.role}
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {member.requests.toLocaleString("en-US")}
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {(member.tokens / 1_000_000).toFixed(2)}M
                  </TableCell>
                  <TableCell className="tabular-nums">
                    $
                    {member.cost.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>
                  <TableCell>
                    <span
                      className={
                        member.change >= 0
                          ? "text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400"
                          : "text-xs font-medium text-red-600 tabular-nums dark:text-red-400"
                      }
                    >
                      {member.change >= 0 ? "+" : ""}
                      {member.change.toFixed(1)}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`View ${member.name} usage`}
                        onClick={() =>
                          toast.info(
                            `${member.name}: ${member.requests.toLocaleString("en-US")} requests`
                          )
                        }
                      >
                        <ArrowUpRightIcon />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-muted-foreground h-24 text-center"
                >
                  No members found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
