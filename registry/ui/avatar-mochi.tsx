import type { ReactNode } from "react";
import { type Curve, mochi, mochiHeight, mochiWidth } from "./soft-shape";
import "./avatar-mochi.css";

// One small family of drawn mochi, put together from the same few parts. Nothing in them has an id, so any number of them
// can stand on a page.

const steps = 60;
const foot = 82;

interface Form {
  readonly wide: number;
  readonly tall: number;
  // In degrees, to the right.
  readonly leans?: number;
}

const plump: Form = { wide: 74, tall: 60 };
const flat: Form = { wide: 82, tall: 49 };
const upright: Form = { wide: 66, tall: 63 };
const leaning: Form = { wide: 74, tall: 58, leans: -7 };
const tipping: Form = { wide: 72, tall: 59, leans: 7 };

const bodyOf = ({ wide, tall }: Form): Curve => {
  const curve = mochi({
    wide: wide / mochiWidth,
    tall: tall / mochiHeight,
    out: 0,
  });
  return (turn) => {
    const { x, y } = curve(turn);
    return { x, y: y - mochiHeight + foot };
  };
};

const drawnOf = (curve: Curve) =>
  `M${Array.from({ length: steps }, (_, step) => {
    const { x, y } = curve((step * 2 * Math.PI) / steps);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join("L")}Z`;

// The dough in the light: a smaller one a little up and to the left, so the shade is widest at the foot.
const litOf = (form: Form): Curve => {
  const curve = bodyOf({ ...form, wide: form.wide - 5, tall: form.tall - 6.5 });
  return (turn) => {
    const { x, y } = curve(turn);
    return { x: x - 0.8, y: y - 4.6 };
  };
};

// A slice of the dough between two heights, each cut bent like the ground it lies on. The lower one may run down in drops.
function sliceOf(form: Form, from: number, to: number, drops = 0): string {
  const curve = bodyOf(form);
  const top = foot - form.tall;
  const sideOf = (half: number) =>
    Array.from({ length: steps * 2 }, (_, step) =>
      curve((step / (steps * 2) + half) * Math.PI),
    ).filter(({ y }) => y >= top + from && y <= top + to);
  const right = sideOf(0);
  const left = sideOf(1);
  const line = (points: typeof right) =>
    points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
  const end = right.at(-1)?.x ?? 0;
  const each = ((left[0]?.x ?? 0) - end) / (drops * 2);
  const hem =
    drops === 0
      ? `Q50 ${top + to + 5} `
      : `${Array.from({ length: drops * 2 }, (_, drop) => `q${(each / 2).toFixed(1)} ${drop % 2 === 0 ? 7 : -5} ${each.toFixed(1)} 0`).join("")}L`;
  return `M${line(right)}${hem}${line(left)}${from > 0 ? `Q50 ${top + from + 5} ${line(right.slice(0, 1))}` : ""}Z`;
}

type Mood =
  "calm" | "smiling" | "sleepy" | "winking" | "surprised" | "content" | "shy";

const eye = {
  open: (x: number) => <ellipse cx={x} cy="0" rx="3.5" ry="4.3" />,
  wide: (x: number) => <circle cx={x} cy="-0.5" r="4.6" />,
  happy: (x: number) => <path d={`M${x - 4.6} 1.6q4.6-6.4 9.2 0`} />,
  shut: (x: number) => <path d={`M${x - 4.6}-0.6q4.6 5 9.2 0`} />,
};

const moods: Readonly<Record<Mood, ReactNode>> = {
  calm: (
    <>
      {eye.open(-13)}
      {eye.open(13)}
      <path d="M-3.6 6.4q3.6 3.4 7.2 0" />
    </>
  ),
  smiling: (
    <>
      {eye.happy(-13)}
      {eye.happy(13)}
      <path
        className="ui-avatar-mochi__open"
        d="M-5 4.6h10q-.6 7.4-5 7.4t-5-7.4Z"
      />
    </>
  ),
  sleepy: (
    <>
      {eye.shut(-13)}
      {eye.shut(13)}
      <ellipse cx="0" cy="8" rx="2.2" ry="1.7" />
    </>
  ),
  winking: (
    <>
      {eye.open(-13)}
      {eye.happy(13)}
      <path d="M-4.4 5.6q4.4 5.6 8.8 0" />
    </>
  ),
  surprised: (
    <>
      {eye.wide(-13)}
      {eye.wide(13)}
      <ellipse cx="0" cy="9" rx="2.9" ry="3.5" />
    </>
  ),
  content: (
    <>
      {eye.happy(-13)}
      {eye.happy(13)}
      <path d="M-6.4 5.4q3.2 4.6 6.4 0q3.2 4.6 6.4 0" />
    </>
  ),
  shy: (
    <>
      {eye.open(-10)}
      {eye.open(15)}
      <path d="M-.6 7.4q3 2 6 0" />
    </>
  ),
};

interface Drawing {
  readonly form: Form;
  readonly mood: Mood;
  // Brings the weight of the whole into the middle.
  readonly moved: readonly [x: number, y: number];
  // How high the face sits, as a share of the dough.
  readonly faceAt?: number;
  readonly behind?: ReactNode;
  readonly over?: ReactNode;
}

const leaf = "M0 0C3-9 12-12 21-9C18-1 9 4 0 0Z";

const drawings = {
  plain: {
    form: plump,
    mood: "calm",
    moved: [0, -2],
    faceAt: 0.52,
    over: (
      <path className="ui-avatar-mochi__detail" d={sliceOf(plump, 45, 55)} />
    ),
  },
  sakura: {
    form: leaning,
    mood: "content",
    moved: [0, -3],
    over: (
      <g className="ui-avatar-mochi__detail" transform="translate(66 27)">
        {[0, 72, 144, 216, 288].map((turn) => (
          <path
            key={turn}
            d="M0 0C-6-4-5-10-1.6-11L0-9.4L1.6-11C5-10 6-4 0 0Z"
            transform={`rotate(${turn})`}
          />
        ))}
        <circle className="ui-avatar-mochi__light" r="2" />
      </g>
    ),
  },
  matcha: {
    form: flat,
    mood: "sleepy",
    moved: [0, -7],
    over: (
      <path className="ui-avatar-mochi__detail" d={sliceOf(flat, 0, 11, 3)} />
    ),
  },
  kinako: {
    form: tipping,
    mood: "smiling",
    moved: [0, -3],
    over: (
      <g className="ui-avatar-mochi__detail">
        {[
          [38, 33, 2],
          [47, 29, 1.6],
          [55, 34, 2.2],
          [64, 31, 1.7],
          [44, 38, 1.4],
          [70, 39, 1.8],
          [31, 41, 1.6],
        ].map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
    ),
  },
  sesame: {
    form: plump,
    mood: "surprised",
    moved: [0, -2],
    over: (
      <g className="ui-avatar-mochi__detail">
        {[
          [40, 32, -30],
          [51, 28, 10],
          [61, 33, 35],
          [49, 37, -8],
          [31, 40, -40],
          [70, 41, 30],
        ].map(([x, y, turn]) => (
          <ellipse
            key={x}
            rx="1.7"
            ry="2.9"
            transform={`translate(${x} ${y})rotate(${turn})`}
          />
        ))}
      </g>
    ),
  },
  strawberry: {
    form: { ...plump, tall: 54 },
    mood: "smiling",
    moved: [0, 1],
    over: (
      <g transform="translate(50 33)">
        <path
          className="ui-avatar-mochi__detail"
          d="M0 5C-9 5-14-1-12-8C-10-15-4-17 0-17S10-15 12-8C14-1 9 5 0 5Z"
        />
        <path
          className="ui-avatar-mochi__green"
          d="M0-15L-10-17L-5-20L-3-25L0-21L4-25L5-20L10-17Z"
        />
        <g className="ui-avatar-mochi__light">
          <circle cx="-6" cy="-7" r="1.1" />
          <circle cx="0" cy="-3" r="1.1" />
          <circle cx="6" cy="-7" r="1.1" />
        </g>
      </g>
    ),
  },
  yuzu: {
    form: upright,
    mood: "winking",
    moved: [0, 0],
    over: (
      <path
        className="ui-avatar-mochi__detail"
        d={leaf}
        transform="translate(50 21)"
      />
    ),
  },
  chocolate: {
    form: plump,
    mood: "sleepy",
    moved: [0, -2],
    over: (
      <path className="ui-avatar-mochi__detail" d={sliceOf(plump, 0, 15, 2)} />
    ),
  },
  chestnut: {
    form: { ...flat, tall: 47 },
    mood: "calm",
    moved: [0, -2],
    over: (
      <g transform="translate(50 35)">
        <path
          className="ui-avatar-mochi__detail"
          d="M0-20C3-16 14-12 14-3C14 3 8 5 0 5S-14 3-14-3C-14-12-3-16 0-20Z"
        />
        <path
          className="ui-avatar-mochi__light"
          d="M-13.4 0C-8-2 8-2 13.4 0C12 4 7 5 0 5S-12 4-13.4 0Z"
        />
      </g>
    ),
  },
  mugwort: {
    form: tipping,
    mood: "shy",
    moved: [0, -1],
    over: (
      <path
        className="ui-avatar-mochi__detail"
        d="M36 30C35 22 44 18 51 19S66 23 65 30S57 36 50 36S37 36 36 30Z"
      />
    ),
  },
  mandarin: {
    form: flat,
    mood: "winking",
    moved: [0, -4],
    over: (
      <g transform="translate(50 33)">
        <path className="ui-avatar-mochi__detail" d={leaf} />
        <path
          className="ui-avatar-mochi__detail"
          d={leaf}
          transform="scale(-.8 .8)"
        />
      </g>
    ),
  },
  "red-bean": {
    form: leaning,
    mood: "content",
    moved: [-4, 1],
    behind: (
      <>
        <path
          className="ui-avatar-mochi__back"
          d={drawnOf(bodyOf(leaning))}
          transform="translate(8 -9)"
        />
        <path
          className="ui-avatar-mochi__detail"
          d={drawnOf(bodyOf(leaning))}
          transform="translate(4 -5)"
        />
      </>
    ),
  },
} satisfies Record<string, Drawing>;

export type MochiFace = keyof typeof drawings;

function drawingOf(name: string, drawing: Drawing) {
  const { form, mood, moved, faceAt = 0.43, behind, over } = drawing;
  const { leans = 0, tall } = form;
  return (
    <svg
      viewBox="0 0 100 100"
      className={`ui-avatar-mochi ui-avatar-mochi--${name}`}
    >
      <g className="ui-avatar-mochi__whole">
        <g
          transform={`translate(${moved.join(" ")})rotate(${leans} 50 ${foot - 20})`}
        >
          {behind}
          <path className="ui-avatar-mochi__shade" d={drawnOf(bodyOf(form))} />
          <path className="ui-avatar-mochi__body" d={drawnOf(litOf(form))} />
          {over}
          <g
            className="ui-avatar-mochi__face"
            transform={`translate(49.5 ${foot - tall * faceAt})`}
          >
            <g className="ui-avatar-mochi__cheeks">
              <ellipse cx="-22" cy="6" rx="4.4" ry="2.8" />
              <ellipse cx="22" cy="6" rx="4.4" ry="2.8" />
            </g>
            <g className="ui-avatar-mochi__look">{moods[mood]}</g>
          </g>
        </g>
      </g>
    </svg>
  );
}

export const mochiFaces = Object.fromEntries(
  Object.entries(drawings).map(([name, drawing]) => [
    name,
    drawingOf(name, drawing),
  ]),
) as Readonly<Record<MochiFace, ReactNode>>;
