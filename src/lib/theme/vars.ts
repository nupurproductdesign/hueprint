import { ROLES, type ModeTokens } from "./types";

// A theme as CSS variables (--t-primary, --t-surface…), to set on a preview
// container. Only elements inside it see these, so the site's own colours
// never change. The --t- prefix keeps them apart from the site's --color-*.
export function themeVars(tokens: ModeTokens): Record<string, string> {
  return Object.fromEntries(ROLES.map((role) => [`--t-${role}`, tokens[role].hex]));
}

// The same theme expressed as shadcn/ui's own variables, so real shadcn
// components inside the preview repaint in the painting's colours.
// Every foreground/background pair here is one the engine guarantees passes
// AA (see SHADCN_PAIRS in vars.test.ts). shadcn's "secondary", "muted" and
// "accent" are soft fills for text, so they map to surfaces, not to the
// theme's brand secondary/accent, which are only promised 3:1.
export const SHADCN_MAP = {
  "--background": "background",
  "--foreground": "text",
  "--card": "surface",
  "--card-foreground": "text",
  "--popover": "surface-raised",
  "--popover-foreground": "text",
  "--primary": "primary",
  "--primary-foreground": "on-primary",
  "--secondary": "surface-raised",
  "--secondary-foreground": "text",
  "--muted": "surface",
  "--muted-foreground": "text-muted",
  "--accent": "surface-raised",
  "--accent-foreground": "text",
  "--destructive": "danger",
  "--border": "border",
  "--input": "border",
  "--ring": "focus-ring",
  // Chart series: the brand colours first, then status colours.
  "--chart-1": "primary",
  "--chart-2": "secondary",
  "--chart-3": "accent",
  "--chart-4": "success",
  "--chart-5": "warning",
} as const satisfies Record<string, (typeof ROLES)[number]>;

export function shadcnVars(tokens: ModeTokens): Record<string, string> {
  return Object.fromEntries(Object.entries(SHADCN_MAP).map(([name, role]) => [name, tokens[role].hex]));
}
