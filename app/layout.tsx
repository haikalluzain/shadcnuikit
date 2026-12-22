import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import NextTopLoader from "nextjs-toploader";
import { fontVariables } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { ThemeConfigProvider } from "@/components/providers/theme-config-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: "Admin Dashboard Template for Shadcn UI",
  description:
    "Shadcn UI Kit — Admin dashboard built with Next.js 16, React 19, Tailwind CSS v4, and shadcn/ui.",
  icons: {
    icon: "/logo.png",
  },
};

const themeInitScript = `
(function () {
  try {
    var raw = localStorage.getItem("shadcnuikit-theme-config");
    if (!raw) return;
    var cfg = JSON.parse(raw);
    var root = document.documentElement;
    var map = {
      preset: "data-theme-preset",
      chartColors: "data-theme-chart",
      font: "data-theme-font",
      displayFont: "data-theme-display-font",
      scale: "data-theme-scale",
      radius: "data-theme-radius",
      contentLayout: "data-theme-content-layout"
    };
    Object.keys(map).forEach(function (key) {
      var val = cfg[key];
      if (val && val !== "default" && val !== "full") {
        root.setAttribute(map[key], val);
      }
    });
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", fontVariables)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-background text-foreground font-sans antialiased">
        <NextTopLoader showSpinner={false} color="var(--primary)" height={2} />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          enableColorScheme
        >
          <ThemeConfigProvider>
            <TooltipProvider>
              {children}
              <Toaster richColors position="bottom-right" />
            </TooltipProvider>
          </ThemeConfigProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
