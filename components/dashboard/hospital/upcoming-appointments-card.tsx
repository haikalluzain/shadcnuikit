"use client";

import * as React from "react";
import { ChevronRight, EllipsisVertical, FolderUp } from "lucide-react";
import { toast } from "sonner";
import {
  UPCOMING_APPOINTMENTS,
  type UpcomingAppointmentItem,
} from "@/data/hospital";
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
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function UpcomingAppointmentsCard({
  onViewAll,
}: {
  onViewAll?: () => void;
}) {
  const [appointments, setAppointments] =
    React.useState<UpcomingAppointmentItem[]>(UPCOMING_APPOINTMENTS);

  const handleExportCsv = () => {
    const header = "Patient,Date,Time,Doctor,Department\n";
    const rows = appointments
      .map(
        (item) =>
          `"${item.patient}","${item.date}","${item.time}","${item.doctor}","${item.department}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "upcoming-appointments.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("Upcoming appointments exported to Excel (CSV).");
  };

  const handleDelete = (id: number, patient: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
    toast.success(`Removed appointment for ${patient}.`);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Upcoming Appointments</CardTitle>
        <CardDescription>Next 7 days</CardDescription>
        <CardAction>
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button type="button" variant="outline" />}
              >
                <FolderUp />
                <span className="hidden lg:inline">Export</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={handleExportCsv}>
                    Excel
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      toast.success("Prepared Upcoming Appointments PDF export.")
                    }
                  >
                    PDF
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (onViewAll) {
                  onViewAll();
                } else {
                  toast.info("Showing all scheduled appointments.");
                }
              }}
            >
              View all <ChevronRight />
            </Button>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[640px] [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            <TableRow className="hover:bg-transparent">
              <TableHead>Patient</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Doctor</TableHead>
              <TableHead>Department</TableHead>
              <TableHead className="w-14">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.patient}</TableCell>
                <TableCell className="text-muted-foreground whitespace-nowrap">
                  {item.date}
                </TableCell>
                <TableCell className="text-muted-foreground whitespace-nowrap tabular-nums">
                  {item.time}
                </TableCell>
                <TableCell>{item.doctor}</TableCell>
                <TableCell className="text-muted-foreground">
                  {item.department}
                </TableCell>
                <TableCell className="text-end">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                        />
                      }
                    >
                      <span className="sr-only">Open menu</span>
                      <EllipsisVertical />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onClick={() =>
                            toast.info(
                              `${item.patient} — ${item.doctor} (${item.date}, ${item.time})`
                            )
                          }
                        >
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            toast.info(`Editing appointment for ${item.patient}.`)
                          }
                        >
                          Edit
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => handleDelete(item.id, item.patient)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
