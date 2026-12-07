import { describe, expect, it } from "vitest";
import paintings from "../../../data/paintings.json";
import { buildTheme, requiredPairs } from "./build";
import { contrast } from "./color";
import { describeSwatches } from "./swatches";
import { shadcnVars, SHADCN_MAP } from "./vars";

// The text-on-fill pairs shadcn components draw, as shadcn variable names.
const SHADCN_PAIRS = [
  ["--foreground", "--background"],
  ["--card-foreground", "--card"],
  ["--popover-foreground", "--popover"],
  ["--primary-foreground", "--primary"],
  ["--secondary-foreground", "--secondary"],
  ["--muted-foreground", "--muted"],
  ["--muted-foreground", "--background"],
  ["--accent-foreground", "--accent"],
  ["--destructive", "--background"],
  ["--destructive", "--card"],
] as const;

describe("shadcn variables for the preview", () => {
  it("only pairs roles the engine already guarantees for text (4.5:1)", () => {
    const guaranteed = requiredPairs("faithful").filter((p) => p.target >= 4.5);
    for (const [fg, bg] of SHADCN_PAIRS) {
      const pair = { fg: SHADCN_MAP[fg], bg: SHADCN_MAP[bg] };
      expect(guaranteed.some((p) => p.fg === pair.fg && p.bg === pair.bg), `${fg} on ${bg} → ${pair.fg} on ${pair.bg}`).toBe(true);
    }
  });

  it("passes AA for every painting, direction and mode", () => {
    for (const painting of paintings) {
      for (const strategy of ["faithful", "soft", "bold"] as const) {
        const theme = buildTheme(describeSwatches(painting.swatches), strategy);
        for (const mode of ["light", "dark"] as const) {
          const vars = shadcnVars(theme[mode]);
          for (const [fg, bg] of SHADCN_PAIRS) {
            expect(contrast(vars[fg], vars[bg]), `${painting.id} ${strategy} ${mode} ${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
          }
        }
      }
    }
  });
});
