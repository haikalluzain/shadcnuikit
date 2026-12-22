"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Ban, Shuffle } from "lucide-react";
import {
  BODY_FONT_OPTIONS,
  CHART_COLOR_OPTIONS,
  DISPLAY_FONT_OPTIONS,
  THEME_COLOR_OPTIONS,
  type BodyFontKey,
  type ChartColorKey,
  type ContentLayoutKey,
  type DisplayFontKey,
  type RadiusKey,
  type ScaleKey,
  type SidebarCollapseKey,
  type SidebarVariantKey,
  type ThemeColorKey,
} from "@/lib/themes";
import { useThemeConfig } from "@/components/providers/theme-config-provider";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const emptySubscribe = () => () => {};

export function ThemeCustomizer() {
  const { config, updateConfig, randomize, reset, customizerOpen, setCustomizerOpen } =
    useThemeConfig();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const colorScheme = mounted && resolvedTheme === "dark" ? "dark" : "light";

  const themeColorItems = React.useMemo(
    () => THEME_COLOR_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
    []
  );
  const chartColorItems = React.useMemo(
    () => CHART_COLOR_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
    []
  );

  const selectedThemeColor =
    THEME_COLOR_OPTIONS.find((o) => o.value === config.preset) ??
    THEME_COLOR_OPTIONS[0]!;
  const selectedChartColor =
    CHART_COLOR_OPTIONS.find((o) => o.value === config.chartColors) ??
    CHART_COLOR_OPTIONS[0]!;

  return (
    <Drawer
      open={customizerOpen}
      onOpenChange={setCustomizerOpen}
      swipeDirection="right"
    >
      <DrawerContent className="rounded-none! data-[swipe-axis=x]:[--drawer-content-width:340px] data-[swipe-axis=x]:sm:[--drawer-content-width:340px] max-w-[92vw]">
        <DrawerHeader className="gap-0.5 p-4 pb-2 text-left">
          <DrawerTitle className="text-base font-semibold">
            Customize
          </DrawerTitle>
          <DrawerDescription className="text-xs text-muted-foreground">
            Adjust the look and feel of the dashboard.
          </DrawerDescription>
        </DrawerHeader>

        <div className="flex min-w-0 flex-1 flex-col gap-3.5 overflow-y-auto overscroll-contain px-4 py-2">
          {/* 1. Theme color */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Theme color:</Label>
            <Select
              items={themeColorItems}
              value={config.preset}
              onValueChange={(val) => {
                if (val) updateConfig("preset", val as ThemeColorKey);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {() => (
                    <span className="flex items-center gap-2">
                      <span
                        className="size-3 shrink-0 rounded-full border border-black/10 dark:border-white/15"
                        style={{ backgroundColor: selectedThemeColor.swatch }}
                      />
                      <span>{selectedThemeColor.label}</span>
                    </span>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {THEME_COLOR_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      <span
                        className="size-3 shrink-0 rounded-full border border-black/10 dark:border-white/15"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span>{opt.label}</span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* 2. Chart colors */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Chart colors:</Label>
            <Select
              items={chartColorItems}
              value={config.chartColors}
              onValueChange={(val) => {
                if (val) updateConfig("chartColors", val as ChartColorKey);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {() => (
                    <span className="flex items-center gap-2">
                      <span className="flex items-center gap-0.5">
                        {selectedChartColor.swatches.map((swatch, idx) => (
                          <span
                            key={idx}
                            className="size-2.5 rounded-full"
                            style={{ backgroundColor: swatch }}
                          />
                        ))}
                      </span>
                      <span>{selectedChartColor.label}</span>
                    </span>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {CHART_COLOR_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      <span className="flex items-center gap-0.5">
                        {opt.swatches.map((swatch, idx) => (
                          <span
                            key={idx}
                            className="size-2.5 rounded-full"
                            style={{ backgroundColor: swatch }}
                          />
                        ))}
                      </span>
                      <span>{opt.label}</span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* 3. Font */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Font:</Label>
            <Select
              items={BODY_FONT_OPTIONS}
              value={config.font}
              onValueChange={(val) => {
                if (val) updateConfig("font", val as BodyFontKey);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {BODY_FONT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* 4. Display font */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Display font:</Label>
            <Select
              items={DISPLAY_FONT_OPTIONS}
              value={config.displayFont}
              onValueChange={(val) => {
                if (val) updateConfig("displayFont", val as DisplayFontKey);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {DISPLAY_FONT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* 5. Scale */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Scale:</Label>
            <ToggleGroup
              variant="outline"
              spacing={1.5}
              value={[config.scale]}
              onValueChange={(vals) => {
                if (vals[0]) updateConfig("scale", vals[0] as ScaleKey);
              }}
              className="grid! w-full! grid-cols-3"
            >
              <ToggleGroupItem
                value="default"
                aria-label="Default scale"
                className="w-full min-w-0 px-1.5"
              >
                <Ban className="size-3.5" />
              </ToggleGroupItem>
              <ToggleGroupItem
                value="xs"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                XS
              </ToggleGroupItem>
              <ToggleGroupItem
                value="lg"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                LG
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* 6. Radius */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Radius:</Label>
            <ToggleGroup
              variant="outline"
              spacing={1.5}
              value={[config.radius]}
              onValueChange={(vals) => {
                if (vals[0]) updateConfig("radius", vals[0] as RadiusKey);
              }}
              className="grid! w-full! grid-cols-5"
            >
              <ToggleGroupItem
                value="default"
                aria-label="Default radius"
                className="w-full min-w-0 px-1"
              >
                <Ban className="size-3.5" />
              </ToggleGroupItem>
              <ToggleGroupItem
                value="sm"
                className="w-full min-w-0 px-1 text-xs"
              >
                SM
              </ToggleGroupItem>
              <ToggleGroupItem
                value="md"
                className="w-full min-w-0 px-1 text-xs"
              >
                MD
              </ToggleGroupItem>
              <ToggleGroupItem
                value="lg"
                className="w-full min-w-0 px-1 text-xs"
              >
                LG
              </ToggleGroupItem>
              <ToggleGroupItem
                value="xl"
                className="w-full min-w-0 px-1 text-xs"
              >
                XL
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* 7. Color schema */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Color schema:</Label>
            <ToggleGroup
              variant="outline"
              spacing={1.5}
              value={[colorScheme]}
              onValueChange={(vals) => {
                if (vals[0]) setTheme(vals[0]);
              }}
              className="grid! w-full! grid-cols-2"
            >
              <ToggleGroupItem
                value="light"
                className="w-full min-w-0 px-2 text-xs"
              >
                Light
              </ToggleGroupItem>
              <ToggleGroupItem
                value="dark"
                className="w-full min-w-0 px-2 text-xs"
              >
                Dark
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* 8. Content layout */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Content layout</Label>
            <ToggleGroup
              variant="outline"
              spacing={1.5}
              value={[config.contentLayout]}
              onValueChange={(vals) => {
                if (vals[0])
                  updateConfig("contentLayout", vals[0] as ContentLayoutKey);
              }}
              className="grid! w-full! grid-cols-2"
            >
              <ToggleGroupItem
                value="full"
                className="w-full min-w-0 px-2 text-xs"
              >
                Full
              </ToggleGroupItem>
              <ToggleGroupItem
                value="centered"
                className="w-full min-w-0 px-2 text-xs"
              >
                Centered
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* 9. Sidebar collapse */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Sidebar collapse:</Label>
            <ToggleGroup
              variant="outline"
              spacing={1.5}
              value={[config.sidebarCollapse]}
              onValueChange={(vals) => {
                if (vals[0])
                  updateConfig("sidebarCollapse", vals[0] as SidebarCollapseKey);
              }}
              className="grid! w-full! grid-cols-3"
            >
              <ToggleGroupItem
                value="expanded"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                Expanded
              </ToggleGroupItem>
              <ToggleGroupItem
                value="icon"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                Icon
              </ToggleGroupItem>
              <ToggleGroupItem
                value="offcanvas"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                Offcanvas
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* 10. Sidebar variant */}
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label className="text-xs font-medium">Sidebar variant:</Label>
            <ToggleGroup
              variant="outline"
              spacing={1.5}
              value={[config.sidebarVariant]}
              onValueChange={(vals) => {
                if (vals[0])
                  updateConfig("sidebarVariant", vals[0] as SidebarVariantKey);
              }}
              className="grid! w-full! grid-cols-3"
            >
              <ToggleGroupItem
                value="inset"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                Inset
              </ToggleGroupItem>
              <ToggleGroupItem
                value="sidebar"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                Sidebar
              </ToggleGroupItem>
              <ToggleGroupItem
                value="floating"
                className="w-full min-w-0 px-1.5 text-xs"
              >
                Floating
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>

        <DrawerFooter className="grid grid-cols-2 gap-2 p-4 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={randomize}
            className="w-full min-w-0 text-xs"
          >
            <Shuffle data-icon="inline-start" />
            Random
          </Button>
          <Button
            type="button"
            onClick={reset}
            className="w-full min-w-0 text-xs"
          >
            Reset to Default
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
