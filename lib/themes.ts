export type ThemeColorKey =
  | "default"
  | "red"
  | "orange"
  | "amber"
  | "yellow"
  | "lime"
  | "green"
  | "emerald"
  | "teal"
  | "cyan"
  | "sky"
  | "blue"
  | "indigo"
  | "violet"
  | "purple"
  | "fuchsia"
  | "pink"
  | "rose";

export type ChartColorKey = ThemeColorKey;

export type BodyFontKey =
  | "default"
  | "inter"
  | "roboto"
  | "poppins"
  | "montserrat"
  | "pt-sans"
  | "overpass-mono";

export type DisplayFontKey =
  | "default"
  | "geist"
  | "montserrat"
  | "poppins"
  | "plus-jakarta-sans"
  | "outfit"
  | "kumbh-sans"
  | "hedvig-letters-serif";

export type ScaleKey = "default" | "xs" | "lg";
export type RadiusKey = "default" | "sm" | "md" | "lg" | "xl";
export type ContentLayoutKey = "full" | "centered";
export type SidebarCollapseKey = "expanded" | "icon" | "offcanvas";
export type SidebarVariantKey = "inset" | "sidebar" | "floating";

export interface ThemeConfig {
  preset: ThemeColorKey;
  chartColors: ChartColorKey;
  font: BodyFontKey;
  displayFont: DisplayFontKey;
  scale: ScaleKey;
  radius: RadiusKey;
  contentLayout: ContentLayoutKey;
  sidebarCollapse: SidebarCollapseKey;
  sidebarVariant: SidebarVariantKey;
}

export const THEME_CONFIG_STORAGE_KEY = "shadcnuikit-theme-config";

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  preset: "default",
  chartColors: "default",
  font: "default",
  displayFont: "default",
  scale: "default",
  radius: "default",
  contentLayout: "full",
  sidebarCollapse: "expanded",
  sidebarVariant: "inset",
};

export interface ThemeColorOption {
  value: ThemeColorKey;
  label: string;
  swatch: string;
}

export const THEME_COLOR_OPTIONS: ThemeColorOption[] = [
  { value: "default", label: "Default", swatch: "oklch(0.205 0 0)" },
  { value: "red", label: "Red", swatch: "var(--color-red-600)" },
  { value: "orange", label: "Orange", swatch: "var(--color-orange-600)" },
  { value: "amber", label: "Amber", swatch: "var(--color-amber-600)" },
  { value: "yellow", label: "Yellow", swatch: "var(--color-yellow-600)" },
  { value: "lime", label: "Lime", swatch: "var(--color-lime-600)" },
  { value: "green", label: "Green", swatch: "var(--color-green-600)" },
  { value: "emerald", label: "Emerald", swatch: "var(--color-emerald-600)" },
  { value: "teal", label: "Teal", swatch: "var(--color-teal-600)" },
  { value: "cyan", label: "Cyan", swatch: "var(--color-cyan-600)" },
  { value: "sky", label: "Sky", swatch: "var(--color-sky-600)" },
  { value: "blue", label: "Blue", swatch: "var(--color-blue-600)" },
  { value: "indigo", label: "Indigo", swatch: "var(--color-indigo-600)" },
  { value: "violet", label: "Violet", swatch: "var(--color-violet-600)" },
  { value: "purple", label: "Purple", swatch: "var(--color-purple-600)" },
  { value: "fuchsia", label: "Fuchsia", swatch: "var(--color-fuchsia-600)" },
  { value: "pink", label: "Pink", swatch: "var(--color-pink-600)" },
  { value: "rose", label: "Rose", swatch: "var(--color-rose-600)" },
];

export interface ChartColorOption {
  value: ChartColorKey;
  label: string;
  swatches: [string, string, string, string, string];
}

export const CHART_COLOR_OPTIONS: ChartColorOption[] = THEME_COLOR_OPTIONS.map(
  (opt) => {
    if (opt.value === "default") {
      return {
        value: "default",
        label: "Default",
        swatches: [
          "oklch(0.87 0 0)",
          "oklch(0.556 0 0)",
          "oklch(0.439 0 0)",
          "oklch(0.371 0 0)",
          "oklch(0.269 0 0)",
        ],
      };
    }

    const hue = opt.value;
    return {
      value: hue,
      label: opt.label,
      swatches: [
        `var(--color-${hue}-200)`,
        `var(--color-${hue}-300)`,
        `var(--color-${hue}-400)`,
        `var(--color-${hue}-500)`,
        `var(--color-${hue}-600)`,
      ],
    };
  }
);

export const BODY_FONT_OPTIONS: { value: BodyFontKey; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "inter", label: "Inter" },
  { value: "roboto", label: "Roboto" },
  { value: "poppins", label: "Poppins" },
  { value: "montserrat", label: "Montserrat" },
  { value: "pt-sans", label: "PT Sans" },
  { value: "overpass-mono", label: "Overpass Mono" },
];

export const DISPLAY_FONT_OPTIONS: { value: DisplayFontKey; label: string }[] =
  [
    { value: "default", label: "Default" },
    { value: "geist", label: "Geist" },
    { value: "montserrat", label: "Montserrat" },
    { value: "poppins", label: "Poppins" },
    { value: "plus-jakarta-sans", label: "Plus Jakarta Sans" },
    { value: "outfit", label: "Outfit" },
    { value: "kumbh-sans", label: "Kumbh Sans" },
    { value: "hedvig-letters-serif", label: "Hedvig Letters Serif" },
  ];

export function getRandomThemeConfig(): ThemeConfig {
  const pick = <T,>(items: readonly T[]): T =>
    items[Math.floor(Math.random() * items.length)]!;

  const preset = pick(THEME_COLOR_OPTIONS).value;
  const chartColors = Math.random() > 0.35 ? preset : pick(CHART_COLOR_OPTIONS).value;

  return {
    preset,
    chartColors,
    font: pick(BODY_FONT_OPTIONS).value,
    displayFont: pick(DISPLAY_FONT_OPTIONS).value,
    scale: pick(["default", "xs", "lg"] as const),
    radius: pick(["default", "sm", "md", "lg", "xl"] as const),
    contentLayout: pick(["full", "centered"] as const),
    sidebarCollapse: "expanded",
    sidebarVariant: pick(["inset", "sidebar", "floating"] as const),
  };
}
