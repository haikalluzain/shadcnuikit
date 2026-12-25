"use client";

import * as React from "react";
import { formatDistanceToNow } from "date-fns";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { MailItem } from "@/data/mail";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { MailDisplay } from "./mail-display";
import { MailMobileNav, MailSidebar } from "./mail-sidebar";
import { useMailStore } from "./mail-store";

const FOLDER_TITLES: Record<string, string> = {
  inbox: "Inbox",
  drafts: "Drafts",
  sent: "Sent",
  junk: "Junk",
  trash: "Trash",
  archive: "Archive",
};

function MailList({ items }: { items: MailItem[] }) {
  const { selectedMailId, setSelectedMailId, markRead } = useMailStore();

  if (items.length === 0) {
    return (
      <div className="text-muted-foreground flex h-48 items-center justify-center p-6 text-center text-sm">
        No messages here.
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="flex flex-col gap-2 p-4 pt-0">
        {items.map((item) => {
          const isSelected = selectedMailId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedMailId(item.id);
                if (!item.read) markRead(item.id, true);
              }}
              className={cn(
                "hover:bg-accent/70 flex flex-col items-start gap-2 rounded-lg border p-3 text-left text-sm transition-all",
                isSelected && "bg-accent/70"
              )}
            >
              <div className="flex w-full flex-col gap-1">
                <div className="flex items-center">
                  <div className="flex items-center gap-2">
                    <div className="font-semibold">{item.name}</div>
                    {!item.read && (
                      <span
                        aria-label="Unread"
                        className="flex size-2 rounded-full bg-blue-600"
                      />
                    )}
                  </div>
                  <div
                    className={cn(
                      "ml-auto text-xs",
                      isSelected ? "text-foreground" : "text-muted-foreground"
                    )}
                    suppressHydrationWarning
                  >
                    {formatDistanceToNow(new Date(item.date), { addSuffix: true })}
                  </div>
                </div>
                <div className="text-xs font-medium">{item.subject}</div>
              </div>
              <div className="text-muted-foreground line-clamp-2 text-xs">
                {item.text.substring(0, 300)}
              </div>
              {item.labels.length > 0 && (
                <div className="flex items-center gap-2">
                  {item.labels.map((label) => {
                    const normalized = label.toLowerCase();
                    const variant = normalized === "work"
                      ? "default"
                      : normalized === "personal"
                        ? "outline"
                        : "secondary";
                    return (
                      <Badge key={label} variant={variant}>
                        {label}
                      </Badge>
                    );
                  })}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </ScrollArea>
  );
}

export function MailApp() {
  const isMobile = useIsMobile();
  const {
    mails,
    selectedMailId,
    activeFolder,
    activeCategory,
    setSelectedMailId,
  } = useMailStore();
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [tab, setTab] = React.useState<"all" | "unread">("all");
  const [search, setSearch] = React.useState("");

  const query = search.trim().toLowerCase();
  const visibleMails = mails.filter((mail) => {
    if (activeCategory) {
      return false;
    }
    if ((mail.folder ?? "inbox") !== activeFolder) {
      return false;
    }
    if (tab === "unread" && mail.read) {
      return false;
    }
    if (!query) return true;
    return [mail.name, mail.subject, mail.text, mail.email].some((field) =>
      field.toLowerCase().includes(query)
    );
  });

  const selectedMail =
    mails.find((mail) => mail.id === selectedMailId) ?? null;

  const heading = activeCategory
    ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)
    : (FOLDER_TITLES[activeFolder] ?? "Inbox");

  const listPane = (
    <Tabs
      value={tab}
      onValueChange={(next) => setTab(next as "all" | "unread")}
      className="flex h-full flex-col gap-0"
    >
      <div className="flex h-[52px] shrink-0 items-center px-4">
        <div className="flex items-center gap-2">
          {isMobile && <MailMobileNav />}
          <h1 className="text-xl font-bold">{heading}</h1>
        </div>
        <TabsList className="ml-auto">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
        </TabsList>
      </div>
      <Separator />
      <div className="bg-background/60 p-4 backdrop-blur-md">
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </InputGroup>
      </div>
      <div className="min-h-0 flex-1">
        <MailList items={visibleMails} />
      </div>
    </Tabs>
  );

  return (
    <TooltipProvider delay={0}>
      {isMobile ? (
        <div className="flex h-full flex-col">
          {listPane}
          <Drawer
            swipeDirection="down"
            open={Boolean(selectedMail)}
            onOpenChange={(open) => {
              if (!open) setSelectedMailId(null);
            }}
          >
            <DrawerContent className="max-h-[85vh]">
              <DrawerTitle className="sr-only">Mail Display</DrawerTitle>
              <div className="min-h-0 flex-1 overflow-auto">
                <MailDisplay mail={selectedMail} />
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      ) : (
        <ResizablePanelGroup orientation="horizontal" id="mail-app">
          <ResizablePanel
            id="left-panel"
            defaultSize="16%"
            minSize="15%"
            maxSize="20%"
            collapsedSize="4%"
            collapsible
            onResize={(size) => {
              setIsCollapsed(size.asPercentage < 14);
            }}
            className={cn(isCollapsed && "max-w-[54px] transition-all duration-200")}
          >
            <MailSidebar isCollapsed={isCollapsed} />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel id="middle-panel" defaultSize="30%" minSize="20%">
            {listPane}
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel id="right-panel" defaultSize="54%" minSize="30%">
            <MailDisplay mail={selectedMail} />
          </ResizablePanel>
        </ResizablePanelGroup>
      )}
    </TooltipProvider>
  );
}
