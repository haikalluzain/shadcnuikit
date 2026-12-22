import { ANALYTICS_WEBSITE_METRICS } from "@/data/website-analytics";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function WebsiteAnalyticsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Website Analytics</CardTitle>
        <CardDescription>Total 28.5% conversion rate</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <dl className="grid h-full grid-cols-2 content-between gap-x-6 gap-y-4">
          {ANALYTICS_WEBSITE_METRICS.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-2 border-b pb-2"
            >
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="text-sm font-medium tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
