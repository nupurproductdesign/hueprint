import { ArrowRight, Check, Layers, Palette, Share2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

// A landing page for a made-up product ("Gesso"): nav, hero, features,
// pricing and a closing call to action. Columns appear as the preview widens.

const FEATURES = [
  { icon: Palette, title: "Colour from anything", text: "Drop in a painting, a photo or a moodboard and get a palette that holds up in real UI." },
  { icon: Layers, title: "Tokens, not swatches", text: "Every colour lands in a role, from surface to focus ring, ready for light and dark." },
  { icon: Share2, title: "Hand off in one link", text: "Share a live link with engineers, or export CSS, Tailwind and design tokens." },
];

const PLANS = [
  { name: "Sketch", price: "$0", note: "For trying things out", items: ["3 palettes a month", "CSS export", "Community support"], cta: "Start free" },
  { name: "Studio", price: "$12", note: "For working designers", items: ["Unlimited palettes", "All export formats", "Shared libraries", "Priority support"], cta: "Choose Studio", featured: true },
  { name: "Gallery", price: "$39", note: "For whole teams", items: ["Everything in Studio", "Brand locks", "SSO and audit log"], cta: "Talk to us" },
];

export function MarketingPreview() {
  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <header className="flex items-center gap-6 border-b px-6 py-4">
        <p className="flex items-center gap-2 font-semibold">
          <Sparkles className="size-5" aria-hidden /> Gesso
        </p>
        <nav aria-label="Product" className="hidden flex-1 justify-center gap-6 text-sm @3xl:flex">
          {["Product", "Pricing", "Showcase", "Journal"].map((l) => (
            <span key={l} className="text-muted-foreground hover:text-foreground">{l}</span>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 @3xl:ml-0">
          <Button variant="ghost" size="sm" className="hidden @md:inline-flex">Log in</Button>
          <Button size="sm">Get started</Button>
        </div>
      </header>

      <section className="px-6 pt-16 pb-12 text-center @3xl:pt-24">
        <Badge variant="outline" className="mb-6">
          New: live colour sync <ArrowRight />
        </Badge>
        <h3 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-balance @3xl:text-6xl">Put your product in its best light</h3>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground text-pretty @3xl:text-lg">
          Gesso turns the images you love into colour systems your team can ship, accessible by default, in light and dark.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg">Start free</Button>
          <Button size="lg" variant="outline">Book a demo</Button>
        </div>
        {/* Stand-in for a product shot, painted from the brand colours. */}
        <div
          aria-hidden
          className="mx-auto mt-14 aspect-[16/7] max-w-4xl rounded-xl border"
          style={{ background: "linear-gradient(135deg, var(--chart-1), var(--chart-2) 55%, var(--chart-3))" }}
        />
      </section>

      <section className="grid grid-cols-[minmax(0,1fr)] gap-4 px-6 pb-16 @3xl:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <CardHeader>
              <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="border-t bg-muted px-6 py-16">
        <h3 className="text-center text-3xl font-bold tracking-tight">Simple pricing</h3>
        <p className="mt-2 text-center text-muted-foreground">Start free. Upgrade when your team does.</p>
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 @3xl:grid-cols-3">
          {PLANS.map((p) => (
            <Card key={p.name} className={p.featured ? "border-primary ring-1 ring-primary" : ""}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {p.name}
                  {p.featured && <Badge>Popular</Badge>}
                </CardTitle>
                <CardDescription>{p.note}</CardDescription>
                <p className="mt-2 text-4xl font-bold tabular-nums">
                  {p.price}
                  <span className="text-sm font-normal text-muted-foreground"> /month</span>
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="grid gap-2 text-sm">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="size-4 text-primary" aria-hidden /> {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={p.featured ? "default" : "outline"}>{p.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-6 my-12 flex flex-col items-start gap-4 rounded-xl bg-primary p-8 text-primary-foreground @3xl:flex-row @3xl:items-center @3xl:justify-between">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">Ready to paint your product?</h3>
          <p className="mt-1">Join 4,000 designers shipping accessible colour.</p>
        </div>
        <Button variant="secondary" size="lg">Get started free</Button>
      </section>

      <footer className="flex flex-wrap justify-between gap-4 border-t px-6 py-6 text-sm text-muted-foreground">
        <span>© 2026 Gesso Labs</span>
        <span className="flex gap-4">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Contact</span>
        </span>
      </footer>
    </div>
  );
}
