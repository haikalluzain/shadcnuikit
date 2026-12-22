"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Palette, RotateCcw, Sun } from "lucide-react";
import { SIDEBAR_NAV_GROUPS } from "@/config/navigation";
import { useThemeConfig } from "@/components/providers/theme-config-provider";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

export function CommandSearch() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { commandOpen, setCommandOpen, setCustomizerOpen, reset } =
    useThemeConfig();

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setCommandOpen]);

  const navigate = (href: string, external?: boolean) => {
    setCommandOpen(false);
    if (external) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(href);
  };

  return (
    <CommandDialog
      open={commandOpen}
      onOpenChange={setCommandOpen}
      title="Search Dashboard"
      description="Navigate across dashboards, apps, pages, or run theme actions."
    >
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList className="overscroll-contain">
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Quick Actions">
            <CommandItem
              onSelect={() => {
                setTheme(resolvedTheme === "dark" ? "light" : "dark");
                setCommandOpen(false);
              }}
            >
              {resolvedTheme === "dark" ? <Sun /> : <Moon />}
              <span>
                Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Mode
              </span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setCommandOpen(false);
                setCustomizerOpen(true);
              }}
            >
              <Palette />
              <span>Open Theme Customizer</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                reset();
                setCommandOpen(false);
              }}
            >
              <RotateCcw />
              <span>Reset Theme to Default</span>
            </CommandItem>
          </CommandGroup>

          {SIDEBAR_NAV_GROUPS.map((group) => (
            <React.Fragment key={group.label}>
              <CommandSeparator />
              <CommandGroup heading={group.label}>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  if (item.items?.length) {
                    return item.items.map((sub) => (
                      <CommandItem
                        key={sub.href}
                        value={`${item.title} ${sub.title} ${group.label}`}
                        onSelect={() => navigate(sub.href)}
                      >
                        <Icon />
                        <span>
                          {item.title} / {sub.title}
                        </span>
                      </CommandItem>
                    ));
                  }
                  if (!item.href) return null;
                  return (
                    <CommandItem
                      key={item.href}
                      value={`${item.title} ${group.label}`}
                      onSelect={() => navigate(item.href!, item.external)}
                    >
                      <Icon />
                      <span>{item.title}</span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </React.Fragment>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
