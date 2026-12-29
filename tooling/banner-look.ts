import type { Browser } from "playwright-core";

const sides = ["light", "dark"] as const;
// Long enough for the script to run before the sheet is there, as Safari lets it.
const sheetDelayMs = 600;
const patienceMs = 15_000;

function lookIn(side: string): string | undefined {
  const canvas = document.querySelector<HTMLCanvasElement>(
    ".pv-banner__ground[data-drawn] canvas",
  );
  const words = document.querySelector(".pv-banner__title > p");
  if (
    canvas === null ||
    words === null ||
    !document.documentElement.classList.contains(side)
  )
    return undefined;
  const dot = document.createElement("canvas");
  dot.width = dot.height = 1;
  const context = dot.getContext("2d");
  context?.drawImage(canvas, 8, 8, 1, 1, 0, 0, 1, 1);
  const ground = context?.getImageData(0, 0, 1, 1).data.slice(0, 3).join(", ");
  return `${getComputedStyle(words).color} on rgb(${ground})`;
}

// The banner is painted by a script. Opened with a late sheet and then turned to the other side by the system, its
// ground and its words are those of a page opened in that side, at once also without motion.
export async function bannerFaults(
  browser: Browser,
  address: string,
): Promise<readonly string[]> {
  const looks = await Promise.all(
    sides.map(async (own) => {
      const other = own === "light" ? "dark" : "light";
      const page = await browser.newPage({
        colorScheme: own,
        reducedMotion: "reduce",
      });
      await page.route("**/assets/index-*.css", async (route) => {
        await new Promise((done) => setTimeout(done, sheetDelayMs));
        await route.continue();
      });
      const look = async (side: string) => {
        const seen = await page.waitForFunction(lookIn, side, {
          timeout: patienceMs,
        });
        return seen.jsonValue();
      };
      try {
        await page.goto(address);
        const opened = await look(own);
        await page.emulateMedia({ colorScheme: other });
        return { [own]: opened, [other]: await look(other) };
      } finally {
        await page.close();
      }
    }),
  );
  return sides.flatMap((side) => {
    const [first, second] = looks.map((look) => look[side]);
    return first === second
      ? []
      : [`The banner in the ${side} is ${first} and ${second}`];
  });
}
