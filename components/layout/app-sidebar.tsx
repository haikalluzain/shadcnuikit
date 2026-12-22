"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { SIDEBAR_NAV_GROUPS, type NavItem } from "@/config/navigation";
import { useThemeConfig } from "@/components/providers/theme-config-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

function SidebarNavItem({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const Icon = item.icon;
  const hasChildren = Boolean(item.items?.length);
  const isChildActive = Boolean(
    item.items?.some((sub) => pathname === sub.href)
  );
  const [open, setOpen] = React.useState(isChildActive);
  const [prevChildActive, setPrevChildActive] = React.useState(isChildActive);

  if (isChildActive !== prevChildActive) {
    setPrevChildActive(isChildActive);
    if (isChildActive) {
      setOpen(true);
    }
  }

  if (hasChildren) {
    return (
      <SidebarMenuItem>
        <div className="hidden group-data-[collapsible=icon]:block">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={isChildActive}
                />
              }
            >
              <Icon />
              <span>{item.title}</span>
              <ChevronRight className="ml-auto transition-transform duration-200" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{item.title}</DropdownMenuLabel>
                {item.items?.map((sub) => (
                  <DropdownMenuItem
                    key={sub.href}
                    render={<Link href={sub.href} />}
                  >
                    <span>{sub.title}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Collapsible
          open={open}
          onOpenChange={setOpen}
          className="group/collapsible block group-data-[collapsible=icon]:hidden"
        >
          <CollapsibleTrigger
            render={
              <SidebarMenuButton
                tooltip={item.title}
                isActive={isChildActive}
              />
            }
          >
            <Icon />
            <span>{item.title}</span>
            <ChevronRight
              className={cn(
                "ml-auto transition-transform duration-200",
                open && "rotate-90"
              )}
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {item.items?.map((sub) => (
                <SidebarMenuSubItem key={sub.href}>
                  <SidebarMenuSubButton
                    isActive={pathname === sub.href}
                    render={<Link href={sub.href} />}
                  >
                    <span>{sub.title}</span>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      </SidebarMenuItem>
    );
  }

  const isActive = item.href ? pathname === item.href : false;
  const href = item.href ?? "/dashboard/default";

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={item.title}
        isActive={isActive}
        render={
          item.external ? (
            <a href={href} target="_blank" rel="noopener noreferrer" />
          ) : (
            <Link href={href} />
          )
        }
      >
        <Icon />
        <span>{item.title}</span>
      </SidebarMenuButton>
      {item.badge && item.badgeVariant === "new" && (
        <SidebarMenuBadge className="border border-green-400 text-green-600 peer-hover/menu-button:text-green-600 dark:border-green-500/60 dark:text-green-400">
          {item.badge}
        </SidebarMenuBadge>
      )}
      {item.badge && item.badgeVariant !== "new" && (
        <SidebarMenuBadge className="peer-hover/menu-button:text-foreground">
          {item.badge}
        </SidebarMenuBadge>
      )}
    </SidebarMenuItem>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const { config, setCommandOpen } = useThemeConfig();

  const collapsible =
    config.sidebarCollapse === "offcanvas" ? "offcanvas" : "icon";

  return (
    <Sidebar variant={config.sidebarVariant} collapsible={collapsible}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="h-10 hover:text-foreground group-data-[collapsible=icon]:px-0!"
              render={<Link href="/dashboard/default" />}
            >
              <Image
                src="/logo.png"
                alt="Shadcn UI Kit logo"
                width={32}
                height={32}
                priority
                className="me-1 size-8 shrink-0 rounded-[5px] transition-all group-data-collapsible:size-6 group-data-[collapsible=icon]:size-8"
              />
              <span className="font-semibold text-foreground">
                Shadcn UI Kit
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <SidebarGroup className="py-0 group-data-[collapsible=icon]:hidden">
          <SidebarGroupContent className="relative">
            <Label htmlFor="sidebar-search" className="sr-only">
              Search
            </Label>
            <SidebarInput
              id="sidebar-search"
              placeholder="Search..."
              readOnly
              onClick={() => setCommandOpen(true)}
              className="cursor-pointer pl-8"
            />
            <Search
              className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
              aria-hidden="true"
            />
            <span className="pointer-events-none absolute top-1/2 right-2 inline-flex -translate-y-1/2 items-center gap-1">
              <kbd className="pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none">
                ⌘K
              </kbd>
            </span>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarMenu className="hidden group-data-[collapsible=icon]:flex">
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Search"
              onClick={() => setCommandOpen(true)}
            >
              <Search />
              <span>Search</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="overscroll-contain">
        <ScrollArea className="h-full [&>[data-slot=scroll-area-viewport]]:scroll-fade">
          {SIDEBAR_NAV_GROUPS.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent className="flex flex-col gap-2">
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarNavItem
                      key={`${group.label}-${item.title}`}
                      item={item}
                      pathname={pathname}
                    />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter>
        <Card className="gap-0 overflow-hidden py-0 group-data-[collapsible=icon]:hidden">
          <CardContent className="flex flex-col gap-3 p-3">
            <div className="flex flex-col gap-1">
              <CardTitle>Get This Template</CardTitle>
              <CardDescription>
                You are viewing the live demo. Every dashboard you see here is
                included.
              </CardDescription>
            </div>
            <Button
              className="w-full"
              render={<Link href="/dashboard/pricing" />}
              nativeButton={false}
            >
              Get all 16 dashboards · $79
            </Button>
          </CardContent>
        </Card>
      </SidebarFooter>
    </Sidebar>
  );
}
