import { ConversionsView } from "@/components/dashboard/affiliate/conversions-view";

export const metadata = {
  title: "Affiliate Conversions | Shadcn UI Kit",
  description:
    "Every order from your links, with the commission it earned and where it is in the payout cycle.",
};

export default function AffiliateConversionsPage() {
  return <ConversionsView />;
}
