import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

// Outline badge in the theme's status colours. Text-on-background only:
// success / warning / danger are guaranteed 4.5:1 on background and surface,
// but not as fills behind other text.
const TONES = {
  success: "border-(--t-success) text-(--t-success)",
  warning: "border-(--t-warning) text-(--t-warning)",
  danger: "border-(--t-danger) text-(--t-danger)",
} as const;

export function StatusBadge({ tone, children }: { tone: keyof typeof TONES; children: ReactNode }) {
  return (
    <Badge variant="outline" className={TONES[tone]}>
      {children}
    </Badge>
  );
}
