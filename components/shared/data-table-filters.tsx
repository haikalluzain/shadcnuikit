"use client";

import * as React from "react";
import { Check, ListFilter, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface FilterFieldOption {
  value: string;
  label: string;
  dot?: string;
}

export interface FilterFieldConfig {
  id: string;
  label: string;
  type: "text" | "select" | "number";
  placeholder?: string;
  icon: React.ReactNode;
  options?: FilterFieldOption[];
}

export interface ActiveFilterRule {
  fieldId: string;
  operator: "contains" | "is_any_of" | "gte" | "lte" | "eq";
  value: string | string[];
}

export function matchesFilterRules<T>(
  item: T,
  rules: ActiveFilterRule[],
  getFieldValue: (item: T, fieldId: string) => unknown
): boolean {
  return rules.every((rule) => {
    const raw = getFieldValue(item, rule.fieldId);

    if (rule.operator === "contains") {
      const needle = String(rule.value).trim().toLowerCase();
      if (!needle) return true;
      return String(raw ?? "")
        .toLowerCase()
        .includes(needle);
    }

    if (rule.operator === "is_any_of") {
      const selected = Array.isArray(rule.value) ? rule.value : [];
      if (selected.length === 0) return true;
      return selected.includes(String(raw ?? ""));
    }

    const num = Number(raw);
    const target = Number(rule.value);
    if (Number.isNaN(target) || String(rule.value).trim() === "") return true;
    if (rule.operator === "gte") return num >= target;
    if (rule.operator === "lte") return num <= target;
    return num === target;
  });
}

function FilterRuleChip({
  field,
  rule,
  onUpdate,
  onRemove,
}: {
  field: FilterFieldConfig;
  rule: ActiveFilterRule;
  onUpdate: (next: ActiveFilterRule) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = React.useState(
    (typeof rule.value === "string" && rule.value === "") ||
      (Array.isArray(rule.value) && rule.value.length === 0)
  );

  const displayValue = React.useMemo(() => {
    if (field.type === "select" && Array.isArray(rule.value)) {
      if (rule.value.length === 0) return "any";
      if (rule.value.length === 1) {
        return (
          field.options?.find((o) => o.value === rule.value[0])?.label ??
          rule.value[0]
        );
      }
      return `${rule.value.length} selected`;
    }
    const str = String(rule.value).trim();
    return str || "...";
  }, [field, rule.value]);

  const operatorLabel =
    rule.operator === "contains"
      ? "contains"
      : rule.operator === "is_any_of"
        ? "is"
        : rule.operator === "gte"
          ? ">="
          : rule.operator === "lte"
            ? "<="
            : "=";

  const toggleOption = (val: string) => {
    const current = Array.isArray(rule.value) ? rule.value : [];
    const next = current.includes(val)
      ? current.filter((v) => v !== val)
      : [...current, val];
    onUpdate({ ...rule, value: next });
  };

  return (
    <div className="inline-flex h-8 items-center overflow-hidden rounded-lg border bg-background text-xs">
      <span className="flex items-center gap-1.5 border-r px-2 font-medium text-foreground [&_svg]:size-3.5 [&_svg]:text-muted-foreground">
        {field.icon}
        {field.label}
      </span>

      {field.type === "number" ? (
        <button
          type="button"
          className="h-full border-r px-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          onClick={() => {
            const nextOp =
              rule.operator === "gte"
                ? "lte"
                : rule.operator === "lte"
                  ? "eq"
                  : "gte";
            onUpdate({ ...rule, operator: nextOp });
          }}
          title="Cycle comparison operator"
        >
          {operatorLabel}
        </button>
      ) : (
        <span className="border-r px-1.5 text-muted-foreground">
          {operatorLabel}
        </span>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              className="h-full max-w-40 truncate px-2 font-medium hover:bg-muted"
            />
          }
        >
          {displayValue}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-56 p-2">
          {field.type === "text" && (
            <Input
              autoFocus
              placeholder={field.placeholder ?? `Filter ${field.label.toLowerCase()}...`}
              value={String(rule.value)}
              onChange={(e) => onUpdate({ ...rule, value: e.target.value })}
              className="h-8"
            />
          )}
          {field.type === "number" && (
            <Input
              autoFocus
              type="number"
              placeholder="Enter value..."
              value={String(rule.value)}
              onChange={(e) => onUpdate({ ...rule, value: e.target.value })}
              className="h-8"
            />
          )}
          {field.type === "select" && (
            <div className="flex flex-col gap-0.5">
              {field.options?.map((opt) => {
                const selected =
                  Array.isArray(rule.value) && rule.value.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleOption(opt.value)}
                    className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent"
                  >
                    {opt.dot && (
                      <span
                        className={cn("size-2 shrink-0 rounded-full", opt.dot)}
                      />
                    )}
                    <span className="flex-1 truncate">{opt.label}</span>
                    {selected && <Check className="size-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </PopoverContent>
      </Popover>

      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${field.label} filter`}
        className="flex h-full items-center border-l px-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}

export function DataTableFilters({
  fields,
  rules,
  onRulesChange,
  className,
}: {
  fields: FilterFieldConfig[];
  rules: ActiveFilterRule[];
  onRulesChange: (next: ActiveFilterRule[]) => void;
  className?: string;
}) {
  const [pickerOpen, setPickerOpen] = React.useState(false);

  const addRule = (field: FilterFieldConfig) => {
    const existingIdx = rules.findIndex((r) => r.fieldId === field.id);
    if (existingIdx !== -1) {
      setPickerOpen(false);
      return;
    }
    const defaultRule: ActiveFilterRule =
      field.type === "select"
        ? { fieldId: field.id, operator: "is_any_of", value: [] }
        : field.type === "number"
          ? { fieldId: field.id, operator: "gte", value: "" }
          : { fieldId: field.id, operator: "contains", value: "" };
    onRulesChange([...rules, defaultRule]);
    setPickerOpen(false);
  };

  return (
    <div
      data-slot="filters"
      data-empty={rules.length === 0 ? "true" : undefined}
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {rules.length > 0 && (
        <div
          role="toolbar"
          aria-label="Filters"
          aria-orientation="horizontal"
          className="flex flex-wrap items-center gap-2"
        >
          {rules.map((rule, idx) => {
            const field = fields.find((f) => f.id === rule.fieldId);
            if (!field) return null;
            return (
              <FilterRuleChip
                key={rule.fieldId}
                field={field}
                rule={rule}
                onUpdate={(next) => {
                  const copy = [...rules];
                  copy[idx] = next;
                  onRulesChange(copy);
                }}
                onRemove={() =>
                  onRulesChange(rules.filter((_, i) => i !== idx))
                }
              />
            );
          })}
        </div>
      )}

      <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
        <PopoverTrigger
          render={<Button type="button" variant="outline" />}
        >
          <ListFilter />
          Filters
        </PopoverTrigger>
        <PopoverContent align="start" className="w-48 p-1">
          <div className="flex flex-col gap-0.5">
            {fields.map((field) => {
              const active = rules.some((r) => r.fieldId === field.id);
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => addRule(field)}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent [&_svg]:size-4 [&_svg]:text-muted-foreground"
                >
                  {field.icon}
                  <span className="flex-1">{field.label}</span>
                  {active && <Check className="size-3.5 text-foreground" />}
                </button>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>

      {rules.length > 0 && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onRulesChange([])}
          className="text-muted-foreground"
        >
          Clear
        </Button>
      )}
    </div>
  );
}
