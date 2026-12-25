"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useThemeConfig } from "@/components/providers/theme-config-provider";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { CommandSearch } from "@/components/layout/command-search";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeCustomizer } from "@/components/layout/theme-customizer";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { config, updateConfig } = useThemeConfig();
  const [offcanvasOpen, setOffcanvasOpen] = React.useState(true);

  const isOffcanvas = config.sidebarCollapse === "offcanvas";
  const sidebarOpen = isOffcanvas
    ? offcanvasOpen
    : config.sidebarCollapse === "expanded";

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (isOffcanvas) {
        setOffcanvasOpen(nextOpen);
      } else {
        updateConfig("sidebarCollapse", nextOpen ? "expanded" : "icon");
      }
    },
    [isOffcanvas, updateConfig]
  );

  return (
    <SidebarProvider open={sidebarOpen} onOpenChange={handleOpenChange}>
      <AppSidebar />
      <SidebarInset className="min-w-0 overflow-x-clip md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:shadow-none">
        <SiteHeader />
        <div
          className="group/layout flex flex-1 flex-col"
          data-theme-content-layout={config.contentLayout}
        >
          <div
            className={cn(
              "@container/main p-4",
              config.contentLayout === "centered" &&
                "xl:mx-auto xl:w-full xl:max-w-7xl"
            )}
          >
            {children}
          </div>
        </div>
      </SidebarInset>
      <CommandSearch />
      <ThemeCustomizer />
    </SidebarProvider>
  );
}
