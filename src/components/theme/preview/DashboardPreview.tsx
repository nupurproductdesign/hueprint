"use client";

import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  CircleHelp,
  FileText,
  Folder,
  LayoutDashboard,
  Palette,
  PanelLeft,
  PlusCircle,
  Search,
  Settings,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { AreaChart } from "./charts";
import { StatusBadge } from "./StatusBadge";

// A gallery's back office: sidebar, KPI cards, a chart and a table.
// The sidebar only shows when the preview is wide enough (@3xl:).

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Palette, label: "Collection" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Folder, label: "Loans" },
  { icon: Users, label: "Members" },
];
const DOCS = [
  { icon: BookOpen, label: "Catalogue" },
  { icon: FileText, label: "Condition reports" },
];

const KPIS = [
  { label: "Ticket revenue", value: "$84,210", delta: "+12.5%", up: true, note: "Up on last month", sub: "Weekends drove most of it" },
  { label: "New members", value: "1,284", delta: "−4%", up: false, note: "Down this period", sub: "Renewals need a nudge" },
  { label: "Works on loan", value: "46", delta: "+3", up: true, note: "Three new loans", sub: "Two return in January" },
];

const RANGES = {
  "3m": [38, 52, 44, 70, 48, 62, 40, 75, 55, 82, 60, 90, 58, 72],
  "30d": [55, 48, 62, 58, 70, 64, 76, 68, 80, 74, 86, 78, 84, 92],
  "7d": [60, 72, 66, 84, 78, 90, 96],
};

const ROWS = [
  { work: "Harbour at Dusk", artist: "E. Varga", status: "Approved", value: "$42,000" },
  { work: "Still Life with Quince", artist: "A. Okafor", status: "In review", value: "$18,500" },
  { work: "Blue Interior", artist: "S. Lindqvist", status: "Approved", value: "$27,300" },
  { work: "Study of Hands", artist: "R. Castillo", status: "Declined", value: "$9,800" },
] as const;

export function DashboardPreview() {
  const [range, setRange] = useState<keyof typeof RANGES>("3m");

  return (
    <div className="flex overflow-hidden rounded-xl border bg-background">
      <aside className="hidden w-56 shrink-0 flex-col gap-1 border-r bg-card p-3 @3xl:flex">
        <p className="flex items-center gap-2 px-2 py-2 font-semibold">
          <Palette className="size-5" aria-hidden />
          Atelier &amp; Co.
        </p>
        <Button className="my-2 justify-start">
          <PlusCircle /> Quick create
        </Button>
        {NAV.map(({ icon: Icon, label }, i) => (
          <Button key={label} variant="ghost" className={`justify-start font-normal ${i === 0 ? "bg-accent text-accent-foreground" : ""}`}>
            <Icon /> {label}
          </Button>
        ))}
        <p className="mt-4 px-3 pb-1 text-xs font-medium text-muted-foreground">Documents</p>
        {DOCS.map(({ icon: Icon, label }) => (
          <Button key={label} variant="ghost" className="justify-start font-normal">
            <Icon /> {label}
          </Button>
        ))}
        <div className="mt-auto grid gap-1 pt-6">
          {[
            { icon: Settings, label: "Settings" },
            { icon: CircleHelp, label: "Get help" },
            { icon: Search, label: "Search" },
          ].map(({ icon: Icon, label }) => (
            <Button key={label} variant="ghost" className="justify-start font-normal">
              <Icon /> {label}
            </Button>
          ))}
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex h-14 items-center gap-3 border-b px-4">
          <Button variant="ghost" size="icon-sm" aria-label="Toggle sidebar">
            <PanelLeft />
          </Button>
          <span className="h-4 w-px bg-border" />
          <h3 className="font-medium">Dashboard</h3>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 p-4 @xl:p-6">
          <div className="grid gap-4 @xl:grid-cols-3">
            {KPIS.map((k) => (
              <Card key={k.label} className="gap-4">
                <CardHeader>
                  <CardDescription>{k.label}</CardDescription>
                  <CardTitle className="text-2xl tabular-nums">{k.value}</CardTitle>
                  <CardAction>
                    <Badge variant="outline">
                      {k.up ? <TrendingUp /> : <TrendingDown />}
                      {k.delta}
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1 text-sm">
                  <p className="flex items-center gap-2 font-medium">
                    {k.note} {k.up ? <TrendingUp className="size-4" aria-hidden /> : <TrendingDown className="size-4" aria-hidden />}
                  </p>
                  <p className="text-muted-foreground">{k.sub}</p>
                </CardFooter>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader className="@max-lg:grid-cols-1!">
              <CardTitle>Visitors</CardTitle>
              <CardDescription>Gallery visits, all three rooms</CardDescription>
              {/* Narrow frames: the range switch drops below the title. */}
              <CardAction className="@max-lg:col-start-1 @max-lg:row-span-1 @max-lg:row-start-3 @max-lg:justify-self-start">
                <ToggleGroup type="single" variant="outline" size="sm" value={range} onValueChange={(v) => v && setRange(v as keyof typeof RANGES)}>
                  <ToggleGroupItem value="3m">3 months</ToggleGroupItem>
                  <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
                  <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
                </ToggleGroup>
              </CardAction>
            </CardHeader>
            <div className="px-6">
              <AreaChart
                series={[
                  { values: RANGES[range], color: "var(--chart-1)" },
                  { values: RANGES[range].map((v) => v * 0.55), color: "var(--chart-2)" },
                ]}
                height={180}
              />
            </div>
          </Card>

          <Card className="gap-0 py-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Work</TableHead>
                  <TableHead>Artist</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ROWS.map((r) => (
                  <TableRow key={r.work}>
                    <TableCell className="pl-6 font-medium">{r.work}</TableCell>
                    <TableCell className="text-muted-foreground">{r.artist}</TableCell>
                    <TableCell>
                      <StatusBadge tone={r.status === "Approved" ? "success" : r.status === "In review" ? "warning" : "danger"}>{r.status}</StatusBadge>
                    </TableCell>
                    <TableCell className="pr-6 text-right tabular-nums">{r.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
}
