"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Bell,
  Check,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Moon,
  Palette,
  PanelLeft,
  PanelLeftClose,
  Plus,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useThemeConfig } from "@/components/providers/theme-config-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/components/ui/sidebar";

const STORES = [
  { id: "store", name: "Shadcn Store", plan: "Enterprise", gradient: "from-violet-500 to-purple-700" },
  { id: "outlet", name: "Shadcn Outlet", plan: "Basic", gradient: "from-amber-400 to-orange-600" },
  { id: "wholesale", name: "Shadcn Wholesale", plan: "B2B", gradient: "from-sky-400 to-blue-600" },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: "n1",
    title: "New order received",
    description: "Kenneth Thompson completed a $316.00 payment.",
    time: "2m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "New team invite accepted",
    description: "Jackson Lee joined Shadcn Outlet as Developer.",
    time: "1h ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Monthly subscription milestone",
    description: "Subscriptions grew +18.1% compared to last month.",
    time: "5h ago",
    unread: false,
  },
  {
    id: "n4",
    title: "Weekly exercise goal reached",
    description: "You logged 2,429 exercise minutes this week.",
    time: "1d ago",
    unread: false,
  },
];

const emptySubscribe = () => () => {};

export function SiteHeader() {
  const { open, toggleSidebar } = useSidebar();
  const { resolvedTheme, setTheme } = useTheme();
  const { setCustomizerOpen } = useThemeConfig();
  const [storeId, setStoreId] = React.useState("outlet");
  const [notifications, setNotifications] = React.useState(INITIAL_NOTIFICATIONS);
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const currentStore =
    STORES.find((s) => s.id === storeId) ?? STORES[1]!;
  const unreadCount = notifications.filter((n) => n.unread).length;
  const isDark = mounted && resolvedTheme === "dark";

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    toast.success("All notifications marked as read.");
  };

  return (
    <header className="sticky top-0 z-50 flex h-(--header-height) shrink-0 items-center gap-2 border-b bg-background/80 backdrop-blur-md transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) md:rounded-tl-xl md:rounded-tr-xl">
      <div className="flex w-full items-center gap-1 px-3 lg:gap-1.5">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
        >
          {open ? <PanelLeftClose /> : <PanelLeft />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button type="button" variant="ghost" size="sm" />}
          >
            <span
              className={cn(
                "size-4 shrink-0 rounded-full bg-linear-to-br",
                currentStore.gradient
              )}
              aria-hidden="true"
            />
            <span className="hidden font-medium md:inline">
              {currentStore.name}
            </span>
            <ChevronsUpDown className="size-3.5! text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Stores</DropdownMenuLabel>
              {STORES.map((store) => (
                <DropdownMenuItem
                  key={store.id}
                  className="gap-3 py-2"
                  onClick={() => setStoreId(store.id)}
                >
                  <span
                    className={cn(
                      "size-6 shrink-0 rounded-full bg-linear-to-br",
                      store.gradient
                    )}
                    aria-hidden="true"
                  />
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-medium">
                      {store.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {store.plan}
                    </span>
                  </div>
                  {store.id === storeId && <Check className="ml-auto" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Plus />
                Create store
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="link"
            size="sm"
            className="relative animate-pulse motion-reduce:animate-none bg-linear-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text font-medium text-transparent hover:bg-transparent"
            render={<Link href="/dashboard/pricing" />}
            nativeButton={false}
          >
            Download
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="relative"
                  aria-label="Notifications"
                />
              }
            >
              <Bell />
              {unreadCount > 0 && (
                <span
                  className="bg-destructive absolute end-0.5 top-0.5 block size-1.5 shrink-0 rounded-full"
                  aria-label={`${unreadCount} unread notifications`}
                />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="text-sm font-semibold">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {notifications.map((item) => (
                  <DropdownMenuItem
                    key={item.id}
                    className="flex flex-col items-start gap-1 py-2"
                    onClick={() =>
                      setNotifications((prev) =>
                        prev.map((n) =>
                          n.id === item.id ? { ...n, unread: false } : n
                        )
                      )
                    }
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-sm font-medium">
                        {item.unread && (
                          <span className="size-1.5 shrink-0 rounded-full bg-destructive" />
                        )}
                        {item.title}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {item.time}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  render={<Link href="/dashboard/pages/notifications" />}
                  className="justify-center text-xs font-medium"
                >
                  View all notifications
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="relative"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun /> : <Moon />}
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setCustomizerOpen(true)}
            aria-label="Customize theme"
          >
            <Palette />
          </Button>

          <Separator
            orientation="vertical"
            className="mx-2 data-vertical:h-4 data-vertical:self-center"
          />

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Avatar className="cursor-pointer" />}
              nativeButton={false}
              aria-label="User menu"
            >
              <AvatarImage src="/avatars/toby.jpg" alt="Toby Belhome" />
              <AvatarFallback>TB</AvatarFallback>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="flex items-center gap-2.5 px-2 py-1.5">
                <Avatar className="size-8">
                  <AvatarImage src="/avatars/toby.jpg" alt="Toby Belhome" />
                  <AvatarFallback>TB</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-medium">
                    Toby Belhome
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    contact@bundui.io
                  </span>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem render={<Link href="/dashboard/pages/profile" />}>
                  <User />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/dashboard/pages/settings/billing" />}>
                  <CreditCard />
                  <span>Billing</span>
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/dashboard/pages/settings" />}>
                  <Settings />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/dashboard/pages/notifications" />}>
                  <Bell />
                  <span>Notifications</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => toast.info("Demo session active — no authentication required.")}
                >
                  <LogOut />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
