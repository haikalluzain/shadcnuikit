import * as React from "react";
import { LinksView } from "@/components/dashboard/affiliate/links-view";

export const metadata = {
  title: "Affiliate Links | Shadcn UI Kit",
  description:
    "Create tracking links, share them on your channels and see which ones convert.",
};

export default function AffiliateLinksPage() {
  return (
    <React.Suspense fallback={null}>
      <LinksView />
    </React.Suspense>
  );
}
