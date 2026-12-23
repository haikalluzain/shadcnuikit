import {
  appointmentStatusMeta,
  shipmentStatusMeta,
  vehicleStatusMeta,
  type AppointmentStatus,
  type ShipmentStatus,
  type VehicleStatus,
} from "@/data/logistics";
import { cn } from "@/lib/utils";

export function DotLabel({
  dot,
  children,
  className,
}: {
  dot: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-muted-foreground inline-flex items-center gap-1.5 text-xs whitespace-nowrap",
        className
      )}
    >
      <span className={cn("size-1.5 shrink-0 rounded-full", dot)} />
      {children}
    </span>
  );
}

export function VehicleStatusLabel({ status }: { status: VehicleStatus }) {
  const meta = vehicleStatusMeta[status];
  return <DotLabel dot={meta.dot}>{meta.label}</DotLabel>;
}

export function ShipmentStatusLabel({ status }: { status: ShipmentStatus }) {
  const meta = shipmentStatusMeta[status];
  return <DotLabel dot={meta.dot}>{meta.label}</DotLabel>;
}

export function AppointmentStatusLabel({
  status,
}: {
  status: AppointmentStatus;
}) {
  const meta = appointmentStatusMeta[status];
  return <DotLabel dot={meta.dot}>{meta.label}</DotLabel>;
}

export function Meter({
  value,
  label,
  className,
  barClassName,
}: {
  value: number;
  label: string;
  className?: string;
  barClassName?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={cn(
        "bg-muted h-1.5 w-full overflow-hidden rounded-full",
        className
      )}
    >
      <div
        className={cn("bg-primary h-full rounded-full", barClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
