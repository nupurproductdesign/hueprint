import { altText, heroFocus, heroPaintings, paintings } from "@/lib/paintings";
import { buildTheme, contrast, describeSwatches, wcagLevel } from "@/lib/theme";
import { HeroRotator, type HeroSlide } from "./HeroRotator";

// Full-bleed painting with a bold headline, one line of subtext and the calls
// to action in the bottom-left corner (see docs/inspo/minimal-hero-*).
export function Hero({ startIndex }: { startIndex: number }) {
  // Each painting's Faithful light theme is built here on the server, so the
  // redlines can point at where its colours sit in the painting.
  const slides: HeroSlide[] = heroPaintings.map((p) => {
    const { light } = buildTheme(describeSwatches(p.swatches), "faithful");
    const ratio = contrast(light.text.hex, light.background.hex);
    return {
      id: p.id,
      src: `/paintings/${p.id}.jpg`,
      alt: altText(p),
      focus: heroFocus(p),
      title: p.title,
      date: p.date_display,
      roles: [
        { name: "primary", hex: light.primary.hex },
        { name: "text", hex: light.text.hex, note: `${ratio.toFixed(1)}:1 ${wcagLevel(ratio)}` },
        { name: "surface", hex: light.surface.hex },
      ],
    };
  });

  return (
    <HeroRotator slides={slides} startIndex={startIndex}>
      {/* The headline is the only serif on the hero: Newsreader, with
          "palette waiting" in italic as the accent. Kept compact so the
          painting stays the main event. One line from md up (it measures ~740px at
          60px, which fits once the screen is 768px+); phones let it wrap. */}
      <h1 data-hero-text className="font-display text-4xl leading-[1.02] font-normal tracking-[-0.02em] md:text-nowrap sm:text-5xl lg:text-[52px]">
        Every image is a <span className="italic">palette waiting</span>
      </h1>
      <p data-hero-text className="mt-2 max-w-md text-base leading-relaxed md:max-w-none md:text-nowrap text-background/85">
        Pick one of {paintings.length} paintings and get a UI theme that passes AA, in light and dark.
      </p>
    </HeroRotator>
  );
}
