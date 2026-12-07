"use client";

import { useState } from "react";
import { ArrowLeftRight, Lock, LockOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Toggle } from "@/components/ui/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { contrast, wcagLevel, type ModeTokens, type Role, type Swatch } from "@/lib/theme";

// Which pair each role's contrast badge reports, and the target it must hit.
// Backgrounds show the text that sits on them; buttons show their label.
const BADGES: Partial<Record<Role, { fg: Role; bg: Role; target: number }>> = {
  background: { fg: "text", bg: "background", target: 4.5 },
  surface: { fg: "text", bg: "surface", target: 4.5 },
  "surface-raised": { fg: "text", bg: "surface-raised", target: 4.5 },
  border: { fg: "border", bg: "surface", target: 3 },
  text: { fg: "text", bg: "background", target: 4.5 },
  "text-muted": { fg: "text-muted", bg: "background", target: 4.5 },
  primary: { fg: "on-primary", bg: "primary", target: 4.5 },
  "primary-hover": { fg: "on-primary", bg: "primary-hover", target: 4.5 },
  "primary-pressed": { fg: "on-primary", bg: "primary-pressed", target: 4.5 },
  "on-primary": { fg: "on-primary", bg: "primary", target: 4.5 },
  secondary: { fg: "secondary", bg: "background", target: 3 },
  accent: { fg: "accent", bg: "background", target: 3 },
  success: { fg: "success", bg: "surface", target: 4.5 },
  warning: { fg: "warning", bg: "surface", target: 4.5 },
  danger: { fg: "danger", bg: "surface", target: 4.5 },
  "focus-ring": { fg: "focus-ring", bg: "background", target: 3 },
};

// Roles that are backgrounds get an "Aa" sample of what sits on them.
// (Not primary-disabled: disabled controls are exempt from contrast rules,
// so a text sample there would suggest a readability it doesn't promise.)
const SAMPLE_TEXT: Partial<Record<Role, Role>> = {
  background: "text",
  surface: "text",
  "surface-raised": "text",
  primary: "on-primary",
  "primary-hover": "on-primary",
  "primary-pressed": "on-primary",
};

type Props = {
  role: Role;
  tokens: ModeTokens;
  swatches: Swatch[];
  locked: boolean;
  copied: boolean;
  onCopy: (hex: string) => void;
  onLock: (role: Role, hex: string | null) => void;
};

export function RoleRow({ role, tokens, swatches, locked, copied, onCopy, onLock }: Props) {
  const token = tokens[role];
  const badge = BADGES[role];
  const sample = SAMPLE_TEXT[role];

  return (
    <li className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-3 sm:grid-cols-[3rem_minmax(0,1fr)_6.5rem_minmax(0,15rem)_auto]">
      <span
        aria-hidden
        className="flex h-12 w-12 items-center justify-center rounded-md text-base font-semibold ring-1 ring-ink/10"
        style={{ background: token.hex, color: sample ? tokens[sample].hex : undefined }}
      >
        {sample ? "Aa" : ""}
      </span>

      <span className="min-w-0">
        <span className="block font-mono text-sm font-semibold">{role}</span>
        <span className="block truncate text-xs text-ink-muted">
          {locked ? "Locked by you" : token.ref ? `→ ${token.ref}${token.adjusted ? " · adjusted for contrast" : ""}` : "Fixed hue, tinted to the painting"}
        </span>
      </span>

      <Button
        variant="ghost"
        size="xs"
        onClick={() => onCopy(token.hex)}
        aria-label={`Copy ${role}, ${token.hex}`}
        className="col-start-2 w-max justify-start rounded px-1.5 font-mono text-sm font-normal uppercase hover:bg-paper-deep sm:col-start-auto"
      >
        {copied ? "Copied" : token.hex}
      </Button>

      <span className="col-start-2 sm:col-start-auto">
        {badge ? <ContrastBadge tokens={tokens} {...badge} /> : <span className="text-xs text-ink-muted">Disabled: exempt from contrast rules</span>}
      </span>

      <span className="col-start-3 row-span-1 row-start-1 flex items-center gap-1 sm:col-start-auto sm:row-start-auto">
        <Tooltip>
          <TooltipTrigger asChild>
            <Toggle
              pressed={locked}
              onPressedChange={(pressed) => onLock(role, pressed ? token.hex : null)}
              aria-label={locked ? `Unlock ${role}` : `Lock ${role}`}
              className="text-ink-muted hover:bg-paper-deep hover:text-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {locked ? <Lock /> : <LockOpen />}
            </Toggle>
          </TooltipTrigger>
          <TooltipContent>{locked ? "Unlock" : "Lock this colour"}</TooltipContent>
        </Tooltip>
        <SwapMenu role={role} current={token.hex} swatches={swatches} onPick={(hex) => onLock(role, hex)} />
      </span>
    </li>
  );
}

// Text first, never colour alone: the ratio and level are spelled out.
function ContrastBadge({ tokens, fg, bg, target }: { tokens: ModeTokens; fg: Role; bg: Role; target: number }) {
  const ratio = contrast(tokens[fg].hex, tokens[bg].hex);
  const passes = ratio >= target;
  const level = target === 3 && passes && ratio < 4.5 ? "AA (UI)" : wcagLevel(ratio);
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1.5 text-xs">
      <Badge variant={passes ? "secondary" : "destructive"} className={`rounded-sm px-1.5 font-semibold ${passes ? "" : "text-paper"}`}>
        {passes ? "✓" : "✕"} {ratio.toFixed(1)}:1 {level}
      </Badge>
      <span className="text-ink-muted">
        {fg} on {bg}
      </span>
    </span>
  );
}

// shadcn Popover with the painting's other colours. Picking one locks the
// role to it. Radix handles outside clicks, Escape and returning focus.
function SwapMenu({ role, current, swatches, onPick }: { role: Role; current: string; swatches: Swatch[]; onPick: (hex: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Swap ${role} for another colour from the painting`}
              className="text-ink-muted hover:bg-paper-deep hover:text-ink data-[state=open]:bg-paper-deep data-[state=open]:text-ink"
            >
              <ArrowLeftRight />
            </Button>
          </PopoverTrigger>
        </TooltipTrigger>
        <TooltipContent>Swap colour</TooltipContent>
      </Tooltip>
      <PopoverContent align="end" className="w-60 border-line bg-paper p-3 shadow-xl">
        <p className="text-xs font-semibold">Swap {role} for…</p>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {swatches.map((s, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Use ${s.hex}`}
              aria-current={s.hex === current || undefined}
              onClick={() => {
                onPick(s.hex);
                setOpen(false);
              }}
              className="h-11 rounded-md ring-1 ring-ink/10 transition-transform hover:scale-105 aria-[current]:ring-2 aria-[current]:ring-ink"
              style={{ background: s.hex }}
            />
          ))}
        </div>
        <p className="mt-2 text-xs leading-snug text-ink-muted">Swapping locks the role; contrast is re-checked for everything else.</p>
      </PopoverContent>
    </Popover>
  );
}
