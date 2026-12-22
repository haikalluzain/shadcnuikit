import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MODEL_USAGE_COMPARISON } from "@/data/ai-analytics";

function BenchmarkBar({
  usage,
  benchmark,
}: {
  usage: number;
  benchmark: number;
}) {
  return (
    <div className="bg-muted relative h-1.5 w-full overflow-hidden rounded-full">
      <div
        className="bg-primary absolute inset-y-0 left-0 rounded-full transition-all duration-500"
        style={{ width: `${usage}%` }}
      />
      <div
        className="bg-muted-foreground absolute inset-y-0 w-0.5 -translate-x-1/2 transition-all duration-500"
        style={{ left: `${benchmark}%` }}
      />
    </div>
  );
}

export function ModelUsageComparisonCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Model usage comparison</CardTitle>
        <CardDescription>Sarah vs team benchmark</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex flex-col divide-y">
          {MODEL_USAGE_COMPARISON.map((item) => {
            const diff = item.usage - item.benchmark;
            return (
              <div
                key={item.name}
                className="space-y-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium">{item.name}</p>
                  <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
                    {diff > 0 ? `+${diff}` : diff}% vs benchmark
                  </span>
                </div>
                <BenchmarkBar usage={item.usage} benchmark={item.benchmark} />
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <span className="bg-primary size-2 shrink-0 rounded-full" />
                    Sarah
                    <span className="text-foreground font-medium tabular-nums">
                      {item.usage}%
                    </span>
                  </span>
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <span className="bg-muted-foreground h-3 w-0.5 shrink-0 rounded-full" />
                    Benchmark
                    <span className="text-foreground font-medium tabular-nums">
                      {item.benchmark}%
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
