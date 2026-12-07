"use client";

import type { Mode } from "@/lib/theme";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// Light / Dark switch. Used by both the preview and the token list; they
// share one setting (?mode= in the URL). shadcn ToggleGroup in single mode:
// arrow keys move between the two, and screen readers hear a radio group.
export function ModeToggle({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return (
    <ToggleGroup
      type="single"
      value={mode}
      // Clicking the active option sends "", which would leave nothing chosen: ignore it.
      onValueChange={(value) => value && onChange(value as Mode)}
      aria-label="Colour mode"
      className="rounded-full border border-ink-muted/50 p-1"
    >
      {(["light", "dark"] as const).map((m) => (
        <ToggleGroupItem
          key={m}
          value={m}
          className="h-auto rounded-full! px-4 py-1.5 font-semibold capitalize text-ink hover:bg-paper-deep hover:text-ink data-[state=on]:bg-ink data-[state=on]:text-paper"
        >
          {m}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
