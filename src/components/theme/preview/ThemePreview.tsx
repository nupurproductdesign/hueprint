"use client";

import type { ComponentType } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { shadcnVars, themeVars, type Mode, type ModeTokens } from "@/lib/theme";
import { PREVIEWS, type Device, type Preview } from "@/lib/theme-url";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ModeToggle } from "../ModeToggle";
import { ApplicationPreview } from "./ApplicationPreview";
import { CardsPreview } from "./CardsPreview";
import { DashboardPreview } from "./DashboardPreview";
import { MarketingPreview } from "./MarketingPreview";

const VIEWS: Record<Preview, { label: string; Component: ComponentType }> = {
  cards: { label: "Cards", Component: CardsPreview },
  dashboard: { label: "Dashboard", Component: DashboardPreview },
  application: { label: "Application", Component: ApplicationPreview },
  marketing: { label: "Marketing", Component: MarketingPreview },
};

type Props = {
  tokens: ModeTokens;
  mode: Mode;
  preview: Preview;
  device: Device;
  onModeChange: (mode: Mode) => void;
  onPreviewChange: (preview: Preview) => void;
  onDeviceChange: (device: Device) => void;
};

// The theme applied to real shadcn/ui screens. How it works: the frame below
// overrides shadcn's own CSS variables (--primary, --background…) with the
// painting's colours, so every shadcn component inside repaints itself, while
// the site around it keeps its own colours. In dark mode the frame also gets
// shadcn's "dark" class, so components use their real dark-mode styles.
export function ThemePreview({ tokens, mode, preview, device, onModeChange, onPreviewChange, onDeviceChange }: Props) {
  return (
    <section aria-labelledby="preview-title">
      <h2 id="preview-title" className="font-display text-3xl sm:text-4xl">
        See it <span className="italic">live</span>
      </h2>
      <p className="mt-2 text-muted-foreground">Real shadcn/ui components in this theme. Click around: everything works.</p>
      {/* The previews are fully interactive, so keyboard users get a way past them. */}
      <a href="#tokens-title" className="sr-only focus:not-sr-only focus:mt-2 focus:inline-block focus:text-sm focus:underline">
        Skip the preview
      </a>

      <Tabs value={preview} onValueChange={(v) => onPreviewChange(v as Preview)} className="mt-6 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList aria-label="Preview">
            {PREVIEWS.map((p) => (
              <TabsTrigger key={p} value={p} className="px-3 text-muted-foreground data-[state=active]:text-foreground">
                {VIEWS[p].label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="flex items-center gap-2">
            <ToggleGroup type="single" variant="outline" size="sm" value={device} onValueChange={(v) => v && onDeviceChange(v as Device)} aria-label="Screen size">
              <ToggleGroupItem value="desktop" aria-label="Desktop">
                <Monitor />
              </ToggleGroupItem>
              <ToggleGroupItem value="mobile" aria-label="Mobile">
                <Smartphone />
              </ToggleGroupItem>
            </ToggleGroup>
            <ModeToggle mode={mode} onChange={onModeChange} />
          </div>
        </div>

        {PREVIEWS.map((p) => {
          const { Component } = VIEWS[p];
          return (
            <TabsContent key={p} value={p} className="rounded-xl border bg-muted/50 p-3 sm:p-6">
              <ThemeFrame tokens={tokens} mode={mode} device={device}>
                <Component />
              </ThemeFrame>
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
}

// Applies the theme. @container makes the previews lay themselves out by the
// frame's width (container queries), so the phone frame shows the real
// narrow layout even on a wide screen.
function ThemeFrame({ tokens, mode, device, children }: { tokens: ModeTokens; mode: Mode; device: Device; children: React.ReactNode }) {
  const themed = (
    <div
      data-preview
      className={`@container text-foreground ${mode === "dark" ? "dark" : ""} ${device === "mobile" ? "h-[720px] overflow-y-auto bg-background p-3" : ""}`}
      style={{ ...themeVars(tokens), ...shadcnVars(tokens), colorScheme: mode }}
    >
      {children}
    </div>
  );
  if (device === "desktop") return themed;
  return (
    <div className="mx-auto w-[390px] max-w-full rounded-[2.5rem] border-[10px] border-foreground bg-foreground shadow-xl">
      <div className="overflow-hidden rounded-[1.9rem]">{themed}</div>
    </div>
  );
}
