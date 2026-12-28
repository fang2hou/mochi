import { type Color, colorOf, hexOf } from "./colors";

/** How a colour of one's own theme comes from what a designer changes. */
export type Rule =
  | { readonly kind: "fixed"; readonly value: string }
  | { readonly kind: "same"; readonly as: string }
  | { readonly kind: "shade"; readonly of: string; readonly share: number }
  | {
      readonly kind: "mix";
      readonly from: string;
      readonly to: string;
      readonly share: number;
    };

/** A colour in each style: first the one that must come out exactly, then those the rule should come near to. */
export type Samples = readonly string[];

type Channels = readonly [number, number, number, number];

const channelsOf = (hex: string): Channels => {
  const { red, green, blue, alpha } = hexColor(hex);
  return [red / 255, green / 255, blue / 255, alpha];
};

const hexColor = (hex: string): Color => {
  const [red = 0, green = 0, blue = 0, alpha = 255] = (
    hex.slice(1).match(/../g) ?? []
  ).map((each) => Number.parseInt(each, 16));
  return { red, green, blue, alpha: alpha / 255 };
};

const hex = ([red, green, blue, alpha]: Channels) =>
  hexOf(colorOf(`rgb(${red * 255} ${green * 255} ${blue * 255} / ${alpha})`));

const along = (from: Channels, to: Channels, share: number) =>
  from.map(
    (each, index) => each + ((to[index] ?? 0) - each) * share,
  ) as unknown as Channels;

export const apart = (a: string, b: string) => {
  const [one, other] = [channelsOf(a), channelsOf(b)];
  return Math.max(
    ...one.map((each, index) => Math.abs(each - (other[index] ?? 0))),
  );
};

/** What a rule gives when the inputs have the values of one style. */
export function followed(
  rule: Rule,
  valueOf: (name: string) => string,
): string {
  if (rule.kind === "fixed") return rule.value;
  if (rule.kind === "same") return valueOf(rule.as);
  if (rule.kind === "shade") {
    const [red, green, blue] = channelsOf(valueOf(rule.of));
    return hex([red, green, blue, rule.share]);
  }
  return hex(
    along(channelsOf(valueOf(rule.from)), channelsOf(rule.to), rule.share),
  );
}

/** The same as it is seen: a colour that is nearly clear differs little, whatever its hue. */
const seenApart = (a: string, b: string) => {
  const [one, other] = [channelsOf(a), channelsOf(b)].map(
    ([red, green, blue, alpha]) => [
      red * alpha,
      green * alpha,
      blue * alpha,
      alpha,
    ],
  );
  return Math.max(
    ...(one ?? []).map((each, index) => Math.abs(each - (other?.[index] ?? 0))),
  );
};

const shares = Array.from({ length: 49 }, (_, index) => (index + 1) / 50);
const nearEnough = 1.5 / 255;

/**
 * The rule that gives the first sample exactly and changes most like the others when the inputs change. The program can
 * mix a variable with a fixed colour, so any share of an input leaves one fixed colour that makes it exact.
 */
export function ruleFor(
  samples: Samples,
  inputs: ReadonlyMap<string, Samples>,
): Rule {
  const [exact = "#000000", ...others] = samples;
  const missOf = (rule: Rule) =>
    others.reduce(
      (all, each, index) =>
        all +
        seenApart(
          followed(rule, (name) => inputs.get(name)?.[index + 1] ?? exact),
          each,
        ),
      0,
    );
  let best: Rule = { kind: "fixed", value: exact };
  let least = missOf(best);
  // Of two rules that are as good, the simpler one.
  const offer = (rule: Rule) => {
    const miss = missOf(rule);
    if (miss < least - 1e-9) [best, least] = [rule, miss];
  };
  for (const [name, values] of inputs) {
    const own = values[0] ?? exact;
    if (apart(own, exact) <= nearEnough) {
      const rule: Rule = { kind: "same", as: name };
      if (missOf(rule) <= least + 0.02) {
        best = rule;
        least = Math.min(least, missOf(rule));
      }
    }
  }
  if (least < 0.02 * others.length) return best;
  const target = channelsOf(exact);
  for (const [name, values] of inputs) {
    const own = channelsOf(values[0] ?? exact);
    if (target[3] < 0.999) {
      const rule: Rule = { kind: "shade", of: name, share: target[3] };
      if (
        apart(
          followed(rule, () => values[0] ?? exact),
          exact,
        ) <= nearEnough
      )
        offer(rule);
    }
    for (const share of shares) {
      const to = target.map(
        (each, index) => ((own[index] ?? 0) * (share - 1) + each) / share,
      ) as unknown as Channels;
      if (to.some((each) => each < -0.002 || each > 1.002)) continue;
      offer({ kind: "mix", from: name, to: hex(to), share });
    }
  }
  return best;
}

/** A rule in the words of the program. */
export function valueOf(
  rule: Rule,
  idOf: (name: string) => string | undefined,
): unknown {
  const variable = (name: string) => {
    const id = idOf(name);
    if (id === undefined) throw new Error(`${name} is not written yet`);
    return id;
  };
  switch (rule.kind) {
    case "fixed":
      return rule.value;
    case "same":
      return { alias: variable(rule.as) };
    case "shade":
      return { alpha: { variable: variable(rule.of), opacity: rule.share } };
    case "mix":
      return {
        mix: {
          from: { variable: variable(rule.from) },
          to: { literal: rule.to },
          t: rule.share,
        },
      };
  }
}
