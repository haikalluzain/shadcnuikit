"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  DEFAULT_THEME_CONFIG,
  getRandomThemeConfig,
  THEME_CONFIG_STORAGE_KEY,
  type ThemeConfig,
} from "@/lib/themes";

interface ThemeConfigContextValue {
  config: ThemeConfig;
  updateConfig: <K extends keyof ThemeConfig>(key: K, value: ThemeConfig[K]) => void;
  setConfig: React.Dispatch<React.SetStateAction<ThemeConfig>>;
  randomize: () => void;
  reset: () => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  customizerOpen: boolean;
  setCustomizerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const ThemeConfigContext = React.createContext<ThemeConfigContextValue | null>(
  null
);

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedSnapshot: ThemeConfig = DEFAULT_THEME_CONFIG;

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribeThemeConfig(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_CONFIG_STORAGE_KEY) {
      cachedRaw = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeConfigSnapshot(): ThemeConfig {
  try {
    const raw = window.localStorage.getItem(THEME_CONFIG_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = DEFAULT_THEME_CONFIG;
    } else {
      const parsed = JSON.parse(raw) as Partial<ThemeConfig>;
      cachedSnapshot = { ...DEFAULT_THEME_CONFIG, ...parsed };
    }
  } catch {
    cachedSnapshot = DEFAULT_THEME_CONFIG;
  }
  return cachedSnapshot;
}

function getThemeConfigServerSnapshot(): ThemeConfig {
  return DEFAULT_THEME_CONFIG;
}

function writeThemeConfig(next: ThemeConfig) {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedSnapshot = next;
  try {
    window.localStorage.setItem(THEME_CONFIG_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage write failures in restricted browsing modes.
  }
  notifyListeners();
}

function applyThemeAttributes(config: ThemeConfig) {
  const root = document.documentElement;

  const setOrRemove = (attr: string, val: string, defaultVal: string) => {
    if (!val || val === defaultVal) {
      root.removeAttribute(attr);
    } else {
      root.setAttribute(attr, val);
    }
  };

  setOrRemove("data-theme-preset", config.preset, "default");
  setOrRemove("data-theme-chart", config.chartColors, "default");
  setOrRemove("data-theme-font", config.font, "default");
  setOrRemove("data-theme-display-font", config.displayFont, "default");
  setOrRemove("data-theme-scale", config.scale, "default");
  setOrRemove("data-theme-radius", config.radius, "default");
  setOrRemove("data-theme-content-layout", config.contentLayout, "full");
}

export function ThemeConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = React.useSyncExternalStore(
    subscribeThemeConfig,
    getThemeConfigSnapshot,
    getThemeConfigServerSnapshot
  );
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [customizerOpen, setCustomizerOpen] = React.useState(false);
  const { setTheme } = useTheme();

  React.useEffect(() => {
    applyThemeAttributes(config);
  }, [config]);

  const setConfig = React.useCallback<
    React.Dispatch<React.SetStateAction<ThemeConfig>>
  >((updater) => {
    const current = getThemeConfigSnapshot();
    const next = typeof updater === "function" ? updater(current) : updater;
    writeThemeConfig(next);
  }, []);

  const updateConfig = React.useCallback(
    <K extends keyof ThemeConfig>(key: K, value: ThemeConfig[K]) => {
      const current = getThemeConfigSnapshot();
      writeThemeConfig({ ...current, [key]: value });
    },
    []
  );

  const randomize = React.useCallback(() => {
    writeThemeConfig(getRandomThemeConfig());
  }, []);

  const reset = React.useCallback(() => {
    writeThemeConfig(DEFAULT_THEME_CONFIG);
    setTheme("light");
  }, [setTheme]);

  const value = React.useMemo<ThemeConfigContextValue>(
    () => ({
      config,
      updateConfig,
      setConfig,
      randomize,
      reset,
      commandOpen,
      setCommandOpen,
      customizerOpen,
      setCustomizerOpen,
    }),
    [config, updateConfig, setConfig, randomize, reset, commandOpen, customizerOpen]
  );

  return (
    <ThemeConfigContext.Provider value={value}>
      {children}
    </ThemeConfigContext.Provider>
  );
}

export function useThemeConfig() {
  const ctx = React.useContext(ThemeConfigContext);
  if (!ctx) {
    throw new Error("useThemeConfig must be used within ThemeConfigProvider");
  }
  return ctx;
}
