import { AdditionalTokensCard } from "@/components/dashboard/ai-analytics/additional-tokens-card";
import { CostBreakdownCard } from "@/components/dashboard/ai-analytics/cost-breakdown-card";
import {
  DownloadReportButton,
  HeaderFilters,
} from "@/components/dashboard/ai-analytics/header-controls";
import { MemberUsageTable } from "@/components/dashboard/ai-analytics/member-usage-table";
import { ModelUsageComparisonCard } from "@/components/dashboard/ai-analytics/model-usage-comparison-card";
import { RequestsByCountryCard } from "@/components/dashboard/ai-analytics/requests-by-country-card";
import { AiStatCards } from "@/components/dashboard/ai-analytics/stat-cards";
import { TokenConsumptionCard } from "@/components/dashboard/ai-analytics/token-consumption-card";
import { TokenUsageCard } from "@/components/dashboard/ai-analytics/token-usage-card";
import { UsageByModelCard } from "@/components/dashboard/ai-analytics/usage-by-model-card";

export default function AiAnalyticsPage() {
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <h1 className="text-lg font-semibold tracking-tight">AI Analytics</h1>
        <div className="flex flex-row items-center justify-between gap-4">
          <HeaderFilters />
          <DownloadReportButton />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-12">
          <AiStatCards />
        </div>
        <div className="lg:col-span-12">
          <TokenConsumptionCard />
        </div>
        <div className="lg:col-span-6 xl:col-span-4">
          <AdditionalTokensCard />
        </div>
        <div className="lg:col-span-6 xl:col-span-4">
          <UsageByModelCard />
        </div>
        <div className="lg:col-span-12 xl:col-span-4">
          <RequestsByCountryCard />
        </div>
        <div className="lg:col-span-6 xl:col-span-4">
          <CostBreakdownCard />
        </div>
        <div className="lg:col-span-6 xl:col-span-4">
          <TokenUsageCard />
        </div>
        <div className="lg:col-span-12 xl:col-span-4">
          <ModelUsageComparisonCard />
        </div>
        <div className="lg:col-span-12">
          <MemberUsageTable />
        </div>
      </div>
    </div>
  );
}
