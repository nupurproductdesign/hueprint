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
      variant="outline"
      size="sm"
      value={mode}
      // Clicking the active option sends "", which would leave nothing chosen: ignore it.
      onValueChange={(value) => value && onChange(value as Mode)}
      aria-label="Colour mode"
    >
      {(["light", "dark"] as const).map((m) => (
        <ToggleGroupItem key={m} value={m} className="px-3 capitalize">
          {m}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
