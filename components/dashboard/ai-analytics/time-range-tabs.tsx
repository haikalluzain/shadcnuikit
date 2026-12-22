"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TIME_RANGES, type TimeRangeKey } from "@/data/ai-analytics";

export function TimeRangeTabs({
  value,
  onValueChange,
}: {
  value: TimeRangeKey;
  onValueChange: (value: TimeRangeKey) => void;
}) {
  return (
    <Tabs
      value={value}
      onValueChange={(next) => {
        if (TIME_RANGES.includes(next as TimeRangeKey)) {
          onValueChange(next as TimeRangeKey);
        }
      }}
    >
      <TabsList>
        {TIME_RANGES.map((range) => (
          <TabsTrigger key={range} value={range}>
            {range}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
