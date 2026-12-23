import { CampaignsView } from "@/components/dashboard/affiliate/campaigns-view";
import { RequestBrandDialog } from "@/components/dashboard/affiliate/request-brand-dialog";

export const metadata = {
  title: "Campaigns | Shadcn UI Kit",
  description: "Join brand programs and see what each one earns you.",
};

export default function AffiliateCampaignsPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground text-sm">
            Join brand programs and see what each one earns you.
          </p>
        </div>
        <RequestBrandDialog />
      </div>
      <CampaignsView />
    </div>
  );
}
