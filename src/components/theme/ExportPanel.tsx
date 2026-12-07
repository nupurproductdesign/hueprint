"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toCSS, toDTCG, toTailwind, type Strategy, type Theme } from "@/lib/theme";
import { slugify } from "@/lib/paintings";

const FORMATS = [
  { id: "css", label: "CSS variables", ext: "css", type: "text/css", hint: "Paste into your global stylesheet. Set data-theme=\"dark\" on <html> for dark mode." },
  { id: "tailwind", label: "Tailwind", ext: "tailwind.js", type: "text/javascript", hint: "Merge into tailwind.config.js. Uses the CSS variables, so add those too." },
  { id: "json", label: "JSON tokens", ext: "tokens.json", type: "application/json", hint: "W3C Design Tokens format. Import into Figma with the Tokens Studio plugin." },
] as const;
type FormatId = (typeof FORMATS)[number]["id"];

const STRATEGY_NAMES: Record<Strategy, string> = { faithful: "Faithful", soft: "Soft", bold: "Bold" };

type Props = { theme: Theme; defaultName: string; shareable?: boolean };

// Sticky bar + export dialog. No sign-in, no gate: export is free and immediate.
export function ExportPanel({ theme, defaultName, shareable = true }: Props) {
  const [name, setName] = useState(defaultName);
  const [format, setFormat] = useState<FormatId>("css");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);

  const label = name.trim() || defaultName;
  const code = { css: toCSS(theme, label), tailwind: toTailwind(theme, label), json: toDTCG(theme) }[format];
  const current = FORMATS.find((f) => f.id === format)!;

  function announce(message: string) {
    setStatus(message);
    setTimeout(() => setStatus((s) => (s === message ? "" : s)), 1600);
  }

  async function copy(text: string, what: string) {
    await navigator.clipboard?.writeText(text);
    announce(`${what} copied`);
  }

  // Makes a file in the browser and clicks a temporary link to save it.
  function download() {
    const url = URL.createObjectURL(new Blob([code], { type: current.type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugify(label)}-${theme.strategy}.${current.ext}`;
    a.click();
    URL.revokeObjectURL(url);
    announce(`Downloaded ${a.download}`);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Export bar, always pinned to the bottom of theme pages. globals.css
          adds matching bottom padding to the page so it never hides content. */}
      <div data-export-bar className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-ink bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <p className="min-w-0 flex-1 truncate text-sm">
            <span className="font-semibold">{label}</span>
            <span className="text-paper/70"> · {STRATEGY_NAMES[theme.strategy]}</span>
          </p>
          {shareable && (
            <Button
              variant="outline"
              onClick={() => copy(window.location.href, "Share link")}
              className="hidden rounded-full border-paper/40 bg-transparent font-semibold text-paper shadow-none hover:border-paper hover:bg-transparent hover:text-paper sm:inline-flex"
            >
              Copy share link
            </Button>
          )}
          <DialogTrigger asChild>
            <Button className="rounded-full bg-paper font-semibold text-ink hover:-translate-y-px hover:bg-paper">Export theme</Button>
          </DialogTrigger>
        </div>
      </div>

      {/* shadcn Dialog (Radix): traps focus, closes on Escape or a click
          outside, and returns focus to the Export button afterwards. */}
      <DialogContent className="flex max-h-[85vh] w-[min(56rem,calc(100vw-2rem))] max-w-none! flex-col gap-0 bg-paper p-5 sm:p-6">
        <DialogHeader className="text-left">
          <DialogTitle className="font-display text-3xl font-normal">
            Export <span className="italic">theme</span>
          </DialogTitle>
          <DialogDescription className="text-ink-muted">
            {STRATEGY_NAMES[theme.strategy]} · light and dark · every text pair passes AA
          </DialogDescription>
        </DialogHeader>

        <Label htmlFor="theme-name" className="mt-5 text-xs font-semibold uppercase tracking-widest text-ink-muted">
          Theme name
        </Label>
        <Input id="theme-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 max-w-sm bg-paper text-sm shadow-none" />

        {/* shadcn Tabs (Radix): arrow keys move between formats. */}
        <Tabs value={format} onValueChange={(v) => setFormat(v as FormatId)} className="mt-5 min-h-0 flex-1 gap-0">
          <TabsList variant="line" aria-label="Format" className="w-full justify-start rounded-none border-b border-line p-0">
            {FORMATS.map((f) => (
              <TabsTrigger
                key={f.id}
                value={f.id}
                className="flex-none px-3 py-2 font-semibold text-ink-muted hover:text-ink data-[state=active]:text-ink"
              >
                {f.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {FORMATS.map((f) => (
            <TabsContent key={f.id} value={f.id} className="mt-3 flex min-h-0 flex-col">
              <p className="text-sm text-ink-muted">{f.hint}</p>
              <pre tabIndex={0} className="mt-3 min-h-0 flex-1 overflow-auto rounded-md bg-night p-4 font-mono text-xs leading-relaxed text-paper">
                <code>{code}</code>
              </pre>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button onClick={() => copy(code, current.label)} className="rounded-full font-semibold">
            Copy {current.label}
          </Button>
          <Button variant="outline" onClick={download} className="rounded-full border-ink bg-transparent font-semibold shadow-none">
            Download
          </Button>
          {shareable ? (
            <Button variant="link" onClick={() => copy(window.location.href, "Share link")} className="px-0 font-semibold text-rosewood underline">
              Copy share link
            </Button>
          ) : (
            <span className="text-sm text-ink-muted">No share link: your image stays on your device.</span>
          )}
          <p aria-live="polite" className="text-sm text-ink-muted">{status}</p>
        </div>
      </DialogContent>

      {/* While the dialog is open the rest of the page is hidden from screen
          readers, so its own status line announces; otherwise this one does. */}
      {!open && <p aria-live="polite" className="sr-only">{status}</p>}
    </Dialog>
  );
}
