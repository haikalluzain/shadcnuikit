"use client";

import * as React from "react";
import {
  Briefcase,
  Building2,
  CircleDot,
  Download,
  EllipsisVertical,
  Eye,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { HR_EMPLOYEES, type EmployeeStatus, type HrEmployee } from "@/data/hr";
import {
  DataTableFilters,
  matchesFilterRules,
  type ActiveFilterRule,
  type FilterFieldConfig,
} from "@/components/shared/data-table-filters";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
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

const STATUS_META: Record<
  EmployeeStatus,
  { label: string; dot: string }
> = {
  "full-time": { label: "Full-time", dot: "bg-green-500" },
  freelance: { label: "Freelance", dot: "bg-amber-500" },
};

const UNIQUE_ROLES = [...new Set(HR_EMPLOYEES.map((e) => e.role))];
const UNIQUE_DEPARTMENTS = [...new Set(HR_EMPLOYEES.map((e) => e.department))];

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_META) as EmployeeStatus[]).map((key) => ({
      value: key,
      label: STATUS_META[key].label,
      dot: STATUS_META[key].dot,
    })),
  },
  {
    id: "role",
    label: "Role",
    type: "select",
    icon: <Briefcase />,
    options: UNIQUE_ROLES.map((r) => ({ value: r, label: r })),
  },
  {
    id: "department",
    label: "Department",
    type: "select",
    icon: <Building2 />,
    options: UNIQUE_DEPARTMENTS.map((d) => ({ value: d, label: d })),
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export function AllEmployeesCard() {
  const [employees, setEmployees] = React.useState<HrEmployee[]>(HR_EMPLOYEES);
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter((emp) => {
      if (
        q &&
        ![emp.name, emp.email, emp.role, emp.id].some((v) =>
          v.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return matchesFilterRules(
        emp,
        filterRules,
        (item, fieldId) => item[fieldId as keyof HrEmployee]
      );
    });
  }, [employees, search, filterRules]);

  const selectedCount = selectedIds.size;
  const allSelected =
    filtered.length > 0 && filtered.every((e) => selectedIds.has(e.id));
  const someSelected =
    filtered.some((e) => selectedIds.has(e.id)) && !allSelected;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((e) => e.id)));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const exportCsv = (rows: HrEmployee[]) => {
    const header = "Employee ID,Name,Email,Role,Department,Status";
    const body = rows.map((r) =>
      [
        r.id,
        r.name,
        r.email,
        r.role,
        r.department,
        STATUS_META[r.status].label,
      ].join(",")
    );
    const blob = new Blob([[header, ...body].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "employees.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${rows.length} employee(s).`);
  };

  return (
    <Card id="all-employees">
      <CardHeader>
        <CardTitle>All Employees</CardTitle>
        <CardAction className="flex items-center gap-2 @max-md/card:w-full">
          {selectedCount > 0 ? (
            <>
              <span className="px-1 text-sm font-medium">
                {selectedCount} selected
              </span>
              <Button
                variant="outline"
                onClick={() =>
                  exportCsv(employees.filter((e) => selectedIds.has(e.id)))
                }
              >
                <Download />{" "}
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  setEmployees((prev) =>
                    prev.filter((e) => !selectedIds.has(e.id))
                  );
                  setSelectedIds(new Set());
                  toast.success(`Removed ${selectedCount} employee(s).`);
                }}
              >
                <Trash2 />{" "}
                <span className="@max-md/card:sr-only">Delete</span>
              </Button>
              <Button
                variant="outline"
                className="ms-auto"
                onClick={() => setSelectedIds(new Set())}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <InputGroup className="h-8 w-56 shrink-0 @max-md/card:min-w-24 @max-md/card:flex-1 @max-md/card:basis-0">
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupInput
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employee..."
                />
              </InputGroup>
              <DataTableFilters
                fields={FILTER_FIELDS}
                rules={filterRules}
                onRulesChange={setFilterRules}
                className="min-w-0 flex-1 @max-md/card:flex-initial"
              />
              <Button
                variant="outline"
                className="ms-auto shrink-0"
                onClick={() => exportCsv(filtered)}
              >
                <Download />
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
            </>
          )}
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[880px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onCheckedChange={toggleAll}
                  aria-label="Select all employees"
                />
              </TableHead>
              <TableHead className="w-28">Employee ID</TableHead>
              <TableHead>Employee</TableHead>
              <TableHead className="w-40">Role</TableHead>
              <TableHead className="w-40">Departments</TableHead>
              <TableHead className="w-28">Status</TableHead>
              <TableHead className="w-22 text-end">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length > 0 ? (
              filtered.map((emp) => {
                const statusMeta = STATUS_META[emp.status];
                const isSelected = selectedIds.has(emp.id);

                return (
                  <TableRow
                    key={emp.id}
                    data-state={isSelected ? "selected" : undefined}
                  >
                    <TableCell>
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleRow(emp.id)}
                        aria-label={`Select ${emp.name}`}
                      />
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {emp.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex min-w-0 items-center gap-3">
                        <Avatar>
                          <AvatarImage src={emp.avatar} alt={emp.name} />
                          <AvatarFallback>
                            {getInitials(emp.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="truncate font-medium">{emp.name}</div>
                          <div className="truncate text-xs text-muted-foreground">
                            {emp.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="truncate">{emp.role}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="max-w-full rounded-md">
                        <span className="truncate">{emp.department}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            statusMeta.dot
                          )}
                        />
                        {statusMeta.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="View employee"
                          onClick={() =>
                            toast.info(`${emp.name} · ${emp.role} (${emp.department})`)
                          }
                        >
                          <Eye />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label="More actions"
                              />
                            }
                          >
                            <EllipsisVertical />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                onClick={() =>
                                  toast.info(`Opened profile for ${emp.name}.`)
                                }
                              >
                                View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() =>
                                  toast.info(`Editing ${emp.name}.`)
                                }
                              >
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() => {
                                  setEmployees((prev) =>
                                    prev.filter((item) => item.id !== emp.id)
                                  );
                                  toast.success(`Removed ${emp.name}.`);
                                }}
                              >
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No employees found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
