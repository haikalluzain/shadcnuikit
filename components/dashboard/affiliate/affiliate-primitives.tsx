"use client";

import * as React from "react";
import {
  conversionStatusMeta,
  type ConversionStatus,
} from "@/data/affiliate";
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

export function ConversionStatusLabel({
  status,
}: {
  status: ConversionStatus;
}) {
  const meta = conversionStatusMeta[status];
  return <DotLabel dot={meta.dot}>{meta.label}</DotLabel>;
}

export function Delta({
  current,
  previous,
  suffix,
}: {
  current: number;
  previous: number;
  suffix?: string;
}) {
  if (!previous) {
    return <span className="text-muted-foreground">{suffix}</span>;
  }
  const change = (current - previous) / previous;
  const positive = change >= 0;
  return (
    <span className="text-muted-foreground">
      <span
        className={cn(
          "font-medium",
          positive
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-rose-600 dark:text-rose-400"
        )}
      >
        {positive ? "+" : ""}
        {(Math.round(change * 1000) / 10).toFixed(1)}%
      </span>
      {suffix ? ` ${suffix}` : ""}
    </span>
  );
}

export function Meter({
  value,
  label,
  className,
}: {
  value: number;
  label: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={cn(
        "bg-muted h-1.5 w-full overflow-hidden rounded-full",
        className
      )}
    >
      <div
        className="bg-primary h-full rounded-full"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
