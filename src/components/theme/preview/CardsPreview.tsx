"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { AreaChart, Bars } from "./charts";

// A wall of independent cards, each exercising different shadcn components.
// The grid uses container queries (@3xl:), so it reflows to one column inside
// the phone frame as well as on small screens.
export function CardsPreview() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @3xl:grid-cols-3">
      <SalesCard />
      <CalendarCard />
      <GoalCard />
      <div className="@3xl:row-span-2">
        <CommissionCard />
      </div>
      <div className="@3xl:col-span-2">
        <StudioHoursCard />
      </div>
      <TeamCard />
      <NotificationsCard />
    </div>
  );
}

function SalesCard() {
  return (
    <Card>
      <CardHeader>
        <CardDescription>Prints sold</CardDescription>
        <CardTitle className="text-3xl tabular-nums">$12,480.50</CardTitle>
        <p className="text-sm text-muted-foreground">+18.2% from last month</p>
      </CardHeader>
      <CardContent>
        <AreaChart series={[{ values: [30, 42, 36, 38, 33, 40, 46, 44, 58, 80], color: "var(--chart-1)" }]} height={72} grid={false} />
      </CardContent>
    </Card>
  );
}

// A month grid with a selected range (an open-studio week). Click a day to move it.
function CalendarCard() {
  const [start, setStart] = useState(7);
  // December 2026 starts on a Tuesday: two blank cells first.
  const cells = [null, null, ...Array.from({ length: 31 }, (_, i) => i + 1)];
  return (
    <Card className="gap-4">
      <CardHeader className="grid-cols-[auto_1fr_auto] items-center">
        <Button variant="ghost" size="icon-sm" aria-label="Previous month">
          <ChevronLeft />
        </Button>
        <CardTitle className="text-center text-sm">December 2026</CardTitle>
        <Button variant="ghost" size="icon-sm" aria-label="Next month">
          <ChevronRight />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs text-muted-foreground">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <span key={d} className="py-1">{d}</span>
          ))}
          {cells.map((day, i) => {
            if (!day) return <span key={i} />;
            const inRange = day >= start && day <= start + 4;
            const isEdge = day === start || day === start + 4;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setStart(Math.min(day, 27))}
                className={`h-8 text-sm transition-colors ${
                  isEdge ? "rounded-md bg-primary text-primary-foreground" : inRange ? "bg-accent text-accent-foreground" : "rounded-md text-foreground hover:bg-accent"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Open studio: Dec {start}–{start + 4}</p>
      </CardContent>
    </Card>
  );
}

function GoalCard() {
  const [goal, setGoal] = useState(6);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily sketches</CardTitle>
        <CardDescription>Set how many studies you want to make each day.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center gap-6">
          <Button variant="outline" size="icon" className="rounded-full" aria-label="Fewer" onClick={() => setGoal((g) => Math.max(1, g - 1))}>
            <Minus />
          </Button>
          <div className="text-center">
            <p className="text-5xl font-bold tabular-nums tracking-tight">{goal}</p>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">sketches / day</p>
          </div>
          <Button variant="outline" size="icon" className="rounded-full" aria-label="More" onClick={() => setGoal((g) => Math.min(12, g + 1))}>
            <Plus />
          </Button>
        </div>
        <div className="mt-6">
          <Bars values={[60, 40, 55, 35, 70, 45, 80, 50, 65, 40, 90, 55]} />
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" className="w-full">Set goal</Button>
      </CardFooter>
    </Card>
  );
}

function CommissionCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Request a commission</CardTitle>
        <CardDescription>Tell the artist what you have in mind. Replies within two days.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-4 @md:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="pv-name">Name</Label>
            <Input id="pv-name" placeholder="Berthe Morisot" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="pv-email">Email</Label>
            <Input id="pv-email" type="email" placeholder="berthe@studio.fr" />
          </div>
        </div>
        <div className="grid gap-3">
          <Label>Size</Label>
          <RadioGroup defaultValue="study" className="grid gap-3 @md:grid-cols-2">
            {[
              { value: "study", title: "Small study", note: "30 × 40 cm · from $480" },
              { value: "canvas", title: "Large canvas", note: "90 × 120 cm · from $2,400" },
            ].map((o) => (
              <Label key={o.value} htmlFor={`pv-${o.value}`} className="flex items-start gap-3 rounded-md border p-3 font-normal has-[[data-state=checked]]:border-primary">
                <RadioGroupItem id={`pv-${o.value}`} value={o.value} />
                <span className="grid gap-1">
                  <span className="font-medium">{o.title}</span>
                  <span className="text-xs text-muted-foreground">{o.note}</span>
                </span>
              </Label>
            ))}
          </RadioGroup>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="pv-notes">Notes</Label>
          <Textarea id="pv-notes" placeholder="Morning light over water, mostly blues…" />
        </div>
        <Label className="font-normal">
          <Checkbox defaultChecked />
          Frame it before shipping
        </Label>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <Button variant="outline">Cancel</Button>
        <Button>Send request</Button>
      </CardFooter>
    </Card>
  );
}

function StudioHoursCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Studio hours</CardTitle>
        <CardDescription>Painting time this week, against your usual week.</CardDescription>
        <CardAction className="flex gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-(--chart-1)" />This week</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-(--chart-2)" />Usual</span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <AreaChart
          series={[
            { values: [30, 22, 85, 38, 48, 40, 44], color: "var(--chart-1)" },
            { values: [40, 34, 30, 36, 32, 38, 46], color: "var(--chart-2)", dashed: true },
          ]}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          height={150}
        />
      </CardContent>
    </Card>
  );
}

function TeamCard() {
  const people = [
    { name: "Ines Laurent", email: "ines@atelier.co", role: "Curator" },
    { name: "Kofi Mensah", email: "kofi@atelier.co", role: "Framer" },
    { name: "Mei Tanaka", email: "mei@atelier.co", role: "Viewer" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Studio team</CardTitle>
        <CardDescription>Who can edit this collection.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {people.map((p) => (
          <div key={p.email} className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>{p.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{p.name}</p>
              <p className="truncate text-xs text-muted-foreground">{p.email}</p>
            </div>
            <Button variant="outline" size="sm">{p.role}</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function NotificationsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what reaches your inbox.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {[
          { id: "sales", label: "New sales", note: "When a print sells", on: true },
          { id: "comments", label: "Comments", note: "Replies on your work", on: true },
          { id: "digest", label: "Weekly digest", note: "A Sunday summary", on: false },
        ].map((n) => (
          <div key={n.id} className="flex items-center justify-between gap-4">
            <Label htmlFor={`pv-${n.id}`} className="grid gap-1 font-normal">
              <span className="font-medium">{n.label}</span>
              <span className="text-xs text-muted-foreground">{n.note}</span>
            </Label>
            <Switch id={`pv-${n.id}`} defaultChecked={n.on} />
          </div>
        ))}
        <div className="grid gap-2 border-t pt-4">
          <div className="flex justify-between text-sm">
            <span>Exhibition fund</span>
            <span className="tabular-nums text-muted-foreground">68%</span>
          </div>
          <Progress value={68} aria-label="Exhibition fund" />
        </div>
      </CardContent>
    </Card>
  );
}
