import { PayoutsView } from "@/components/dashboard/affiliate/payouts-view";

export const metadata = {
  title: "Affiliate Payouts | Shadcn UI Kit",
  description:
    "Your balance, upcoming payouts and where your commission is sent.",
};

export default function AffiliatePayoutsPage() {
  return <PayoutsView />;
}
