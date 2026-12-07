"use client";

import { useState } from "react";
import { Archive, File, Inbox, Reply, Search, Send, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

// A studio inbox: folders, a message list and a reading pane. Click a message
// to open it; the All / Unread tabs filter the list. Panes appear as the
// preview gets wider (@3xl: list + reading pane, @5xl: folders too).

const FOLDERS = [
  { icon: Inbox, label: "Inbox", count: 12 },
  { icon: File, label: "Drafts", count: 3 },
  { icon: Send, label: "Sent" },
  { icon: Archive, label: "Archive" },
  { icon: Trash2, label: "Trash" },
];
const LABELS = [
  { label: "Commissions", color: "var(--chart-1)" },
  { label: "Galleries", color: "var(--chart-2)" },
  { label: "Suppliers", color: "var(--chart-3)" },
];

const MESSAGES = [
  {
    id: 1,
    from: "Clara Nkemelu",
    subject: "Portrait commission: sitting dates",
    preview: "Would the second week of January work for the first sitting? I can bring the blue dress we talked about…",
    time: "9:41",
    unread: true,
    tag: "Commissions",
    body: [
      "Hi! Thank you for sending the sketches over. My husband and I love the second one, the three-quarter view by the window.",
      "Would the second week of January work for the first sitting? I can bring the blue dress we talked about, and mornings suit me best.",
      "Let me know what you need from me before then.",
    ],
  },
  {
    id: 2,
    from: "Galerie Rive Gauche",
    subject: "Spring group show: hanging plan",
    preview: "Attached is the floor plan. We've placed your two large canvases on the north wall, facing the entrance…",
    time: "Yesterday",
    unread: true,
    tag: "Galleries",
    body: ["Attached is the floor plan for the spring show.", "We've placed your two large canvases on the north wall, facing the entrance. Opening night is March 14."],
  },
  {
    id: 3,
    from: "Pigment & Co.",
    subject: "Your order has shipped",
    preview: "Ultramarine blue (x3), titanium white 200ml and two linen panels are on their way. Tracking inside.",
    time: "Mon",
    unread: false,
    tag: "Suppliers",
    body: ["Good news: your order is on its way.", "Ultramarine blue (x3), titanium white 200ml and two linen panels. It should arrive by Thursday."],
  },
  {
    id: 4,
    from: "Jonas Weber",
    subject: "Re: framing quote",
    preview: "Oak with a linen slip comes to $340 for the pair. I can have them ready by the end of the month.",
    time: "Sun",
    unread: false,
    tag: "Suppliers",
    body: ["Oak with a linen slip comes to $340 for the pair.", "I can have them ready by the end of the month if you confirm this week."],
  },
];

const initials = (name: string) => name.split(" ").map((n) => n[0]).join("").slice(0, 2);

export function ApplicationPreview() {
  const [tab, setTab] = useState("all");
  const [openId, setOpenId] = useState(1);
  const list = tab === "unread" ? MESSAGES.filter((m) => m.unread) : MESSAGES;
  const open = MESSAGES.find((m) => m.id === openId)!;

  return (
    <div className="flex h-[640px] overflow-hidden rounded-xl border bg-background">
      {/* Folders */}
      <nav aria-label="Folders" className="hidden w-52 shrink-0 flex-col gap-1 border-r bg-card p-3 @5xl:flex">
        <p className="px-2 py-2 font-semibold">Studio inbox</p>
        {FOLDERS.map(({ icon: Icon, label, count }, i) => (
          <Button key={label} variant="ghost" className={`justify-start font-normal ${i === 0 ? "bg-accent text-accent-foreground" : ""}`}>
            <Icon /> {label}
            {count && <span className="ml-auto text-xs text-muted-foreground tabular-nums">{count}</span>}
          </Button>
        ))}
        <Separator className="my-3" />
        <p className="px-3 pb-1 text-xs font-medium text-muted-foreground">Labels</p>
        {LABELS.map((l) => (
          <Button key={l.label} variant="ghost" className="justify-start font-normal">
            <span className="size-2 rounded-full" style={{ background: l.color }} /> {l.label}
          </Button>
        ))}
      </nav>

      {/* Message list */}
      <div className="flex min-w-0 flex-1 flex-col border-r @3xl:max-w-sm">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <h3 className="text-lg font-semibold">Inbox</h3>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="relative px-4 pb-3">
          <Search className="pointer-events-none absolute top-2.5 left-6.5 size-4 text-muted-foreground" aria-hidden />
          <Input placeholder="Search mail" className="pl-8" aria-label="Search mail" />
        </div>
        <ul className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
          {list.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => setOpenId(m.id)}
                aria-current={m.id === openId || undefined}
                className="grid w-full gap-1.5 rounded-lg border p-3 text-left text-sm transition-colors hover:bg-accent aria-[current]:bg-accent"
              >
                <span className="flex items-center gap-2">
                  <span className="font-semibold">{m.from}</span>
                  {m.unread && <span className="size-2 rounded-full bg-primary" aria-label="Unread" />}
                  <span className="ml-auto text-xs text-muted-foreground">{m.time}</span>
                </span>
                <span className="text-xs font-medium">{m.subject}</span>
                <span className="line-clamp-2 text-xs text-muted-foreground">{m.preview}</span>
                <Badge variant="secondary" className="mt-1">{m.tag}</Badge>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Reading pane */}
      <article className="hidden min-w-0 flex-1 flex-col @3xl:flex">
        <div className="flex items-center gap-1 border-b px-4 py-2">
          {[
            { icon: Archive, label: "Archive" },
            { icon: Trash2, label: "Move to trash" },
          ].map(({ icon: Icon, label }) => (
            <Button key={label} variant="ghost" size="icon-sm" aria-label={label}>
              <Icon />
            </Button>
          ))}
          <Button variant="ghost" size="icon-sm" aria-label="Reply" className="ml-auto">
            <Reply />
          </Button>
        </div>
        <div className="flex items-start gap-3 p-4">
          <Avatar>
            <AvatarFallback>{initials(open.from)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 text-sm">
            <p className="font-semibold">{open.from}</p>
            <p className="text-xs">{open.subject}</p>
          </div>
          <span className="text-xs text-muted-foreground">{open.time}</span>
        </div>
        <Separator />
        <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
          {open.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Separator />
        <div className="grid gap-3 p-4">
          <Textarea placeholder={`Reply to ${open.from}…`} aria-label="Reply" />
          <div className="flex items-center justify-between">
            <Label className="text-xs font-normal">
              <Switch /> Mute this thread
            </Label>
            <Button size="sm">Send</Button>
          </div>
        </div>
      </article>
    </div>
  );
}
