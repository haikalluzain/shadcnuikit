import type { Metadata } from "next";

import { MailApp } from "@/components/apps/mail/mail-app";

export const metadata: Metadata = {
  title: "Mail",
  description:
    "Three-panel email client with resizable panes, account switcher, folders, categories, snooze calendar, and reply composer.",
};

export default function MailPage() {
  return (
    <div className="h-(--content-full-height) overflow-hidden rounded-md border">
      <MailApp />
    </div>
  );
}
