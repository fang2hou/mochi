import type { Weight } from "./perf-build";
import type { Counted, Timed } from "./perf-measure";

export interface Measured {
  readonly name: string;
  readonly weight: Weight;
  readonly counts: { readonly mochi: Counted; readonly bare?: Counted };
  readonly times?: { readonly mochi: Timed; readonly bare: Timed };
}

export type Limits = Readonly<Record<string, number>>;
export type Accepted = Readonly<Record<string, Limits>>;

// What may be over the accepted value before the limit is broken: a fifth, and for small values this much. An observer
// that answers a frame later restyles or lays out once more, and a limit that cries at that is soon not heard.
const leastRoom: Limits = {
  js: 0.5,
  css: 0.5,
  updateStyled: 10,
  layers: 2,
  endless: 0,
  restWork: 0,
};

const roomOf = (what: string, limit: number) =>
  leastRoom[what] === 0 ? 0 : Math.max(leastRoom[what] ?? 3, limit / 5);

// Work in every frame shows up far more often than this while the part rests.
const workAtRest = 8;

export function limitsOf({ counts: { mochi }, weight }: Measured): Limits {
  const { restStyles, restLayouts, restPaints, ...counted } = mochi;
  return {
    ...counted,
    // How often depends on the screen, whether at all on us.
    restWork: Number(restStyles + restLayouts + restPaints > workAtRest),
    js: weight.js,
    css: weight.css,
  };
}

export function brokenLimits(
  measured: readonly Measured[],
  accepted: Accepted,
): string[] {
  return measured.flatMap((part) => {
    const limits = accepted[part.name];
    if (limits === undefined)
      return [
        `${part.name}: no accepted values, run mise run perf ${part.name} --accept`,
      ];
    return Object.entries(limitsOf(part)).flatMap(([what, now]) => {
      const limit = limits[what] ?? 0;
      return now > limit + roomOf(what, limit)
        ? [`${part.name}: ${what} is ${now}, accepted is ${limit}`]
        : [];
    });
  });
}

const factor = (mochi: number, bare: number) =>
  bare > 0 ? ` (×${(mochi / bare).toFixed(1)})` : "";

const pair = (mochi: number, bare: number | undefined) =>
  bare === undefined || bare === mochi ? `${mochi}` : `${mochi} / ${bare}`;

const milliseconds = (mochi: number, bare: number) =>
  `${mochi.toFixed(1)} / ${bare.toFixed(1)}${factor(mochi, bare)}`;

const burden = ({ times, counts: { mochi, bare } }: Measured) =>
  times === undefined
    ? mochi.nodes - (bare?.nodes ?? 0) + mochi.mountRenders
    : times.mochi.mount +
      times.mochi.update -
      times.bare.mount -
      times.bare.update;

type Column = readonly [
  title: string,
  cell: (part: Measured) => string | undefined,
];

const counted = (title: string, what: keyof Counted): Column => [
  title,
  ({ counts }) => pair(counts.mochi[what], counts.bare?.[what]),
];

const columns: readonly Column[] = [
  ["Part", ({ name }) => name],
  [
    "Mount 100, ms",
    ({ times }) => times && milliseconds(times.mochi.mount, times.bare.mount),
  ],
  [
    "Update 100, ms",
    ({ times }) => times && milliseconds(times.mochi.update, times.bare.update),
  ],
  counted("Nodes", "nodes"),
  counted("Listeners", "listeners"),
  counted("Observers", "observers"),
  counted("Renders: mount", "mountRenders"),
  counted("update", "updateRenders"),
  counted("action", "actRenders"),
  counted("Styled at update", "updateStyled"),
  counted("Forced: mount", "mountForced"),
  counted("update", "updateForced"),
  counted("action", "actForced"),
  counted("Layers", "layers"),
  counted("Endless", "endless"),
  counted("Paints at rest", "restPaints"),
  ["JS, KB", ({ weight }) => `${weight.js} + ${weight.packages}`],
  ["CSS, KB", ({ weight }) => `${weight.css}`],
];

export function reportOf(measured: readonly Measured[]): string {
  const shown = columns.filter(
    ([, cell]) => measured[0] !== undefined && cell(measured[0]) !== undefined,
  );
  const line = (cells: readonly string[]) => `| ${cells.join(" | ")} |`;
  return [
    "One of each part unless it says 100, as mochi / bare Base UI or HTML; one figure where both are the same.",
    "",
    line(shown.map(([title]) => title)),
    line(shown.map((_, index) => (index === 0 ? "---" : "---:"))),
    ...measured
      .toSorted((one, other) => burden(other) - burden(one))
      .map((part) => line(shown.map(([, cell]) => cell(part) ?? ""))),
    "",
  ].join("\n");
}
