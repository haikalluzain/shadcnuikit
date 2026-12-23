import type { Metadata } from "next";

import { Feed } from "@/components/apps/social-media/social-feed";
import {
  AsideRight,
  SocialMediaSidebar,
} from "@/components/apps/social-media/social-sidebars";
import { SocialMediaStories } from "@/components/apps/social-media/social-stories";
import { ScrollArea } from "@/components/ui/scroll-area";

export const metadata: Metadata = {
  title: "Social Media",
  description:
    "Social feed with stories, posts, comments, saved bookmarks, and follow suggestions.",
};

export default function SocialMediaPage() {
  return (
    <div className="mx-auto grid w-full max-w-7xl flex-1 gap-4 md:h-[var(--content-full-height)] md:grid-cols-[260px_minmax(0,1fr)] md:overflow-hidden lg:grid-cols-[260px_minmax(0,1fr)_280px]">
      <SocialMediaSidebar />
      <ScrollArea className="min-w-0 md:h-[var(--content-full-height)] [&>[data-slot=scroll-area-viewport]>div]:block!">
        <main className="mx-auto lg:max-w-2xl">
          <div className="space-y-4 px-0.5 py-0.5 pb-6 md:px-3">
            <SocialMediaStories />
            <Feed />
          </div>
        </main>
      </ScrollArea>
      <AsideRight />
    </div>
  );
}
