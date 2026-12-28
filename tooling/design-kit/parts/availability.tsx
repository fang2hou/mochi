import { Availability } from "../../../registry/ui/availability";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;
const at = (day: number, hour: number) =>
  new Date(2027, 2, day, hour).getTime();

const days = [at(8, 0), at(9, 0), at(10, 0), at(11, 0), at(12, 0)];
const people = [
  {
    id: "maya",
    name: "Maya",
    busy: [
      { start: at(8, 9), end: at(8, 12) },
      { start: at(10, 13), end: at(10, 16) },
      { start: at(12, 9), end: at(12, 11) },
    ],
  },
  {
    id: "owen",
    name: "Owen",
    busy: [
      { start: at(8, 11), end: at(8, 14) },
      { start: at(9, 9), end: at(9, 11) },
      { start: at(11, 14), end: at(11, 17) },
    ],
  },
];

// The same picture said plainly: an opening is a gold plate rather than a hole in the grey around it, a square of the
// legend has its edge inside, and an hour fills its row.
const plainly = `
  [data-cell] .ui-availability__open { background: var(--color-accent-tint) !important; margin: 1px 2px; height: calc(var(--for) * var(--hour) - 2px) !important; border-radius: var(--radius-button-tiny); corner-shape: squircle; }
  [data-cell] .ui-availability__open::before, [data-cell] .ui-availability__open::after { display: none !important; }
  [data-cell] .ui-availability__legend > span::before { border: 0 !important; box-shadow: inset 0 0 0 1px var(--color-border-strong); border-radius: 3px; corner-shape: round; }
  [data-cell] .ui-availability__hours { padding-top: calc(var(--head) - 9px); }
  [data-cell] .ui-availability__hours > span { translate: none; padding-bottom: calc(var(--hour) - var(--leading-label)); }
  [data-cell] .ui-availability__zone-name { padding-block: calc((var(--head) - var(--leading-label)) / 2); }`;

export default describePart({
  component: "Availability",
  code: "<Availability days={days} people={people} value={value} onValueChange={setValue} />",
  root: ".ui-availability",
  variants: { chosen: ["free", "missing"], zone: yesOrNo },
  width: 640,
  restsAfter: 800,
  sheet: plainly,
  about:
    "The free time of several people in a week, and the time chosen for a meeting.",
  render: ({ chosen, zone }) => (
    <Availability
      days={days}
      people={people}
      to={18}
      value={
        chosen === "free"
          ? { start: at(9, 14), end: at(9, 15) }
          : { start: at(10, 14), end: at(10, 15) }
      }
      onValueChange={ignore}
      zone={zone === "true" ? { label: "SF", offset: -480 } : undefined}
    />
  ),
  layers: {
    ".ui-availability": { width: "fixed" },
    ".ui-availability__ghost": { skip: true },
    // What holds only placed pieces has a size of its own.
    ".ui-availability__plane, .ui-availability__day, .ui-availability__day > span, .ui-availability__chosen":
      { width: "fixed", height: "fixed" },
    ".ui-availability__there, .ui-availability__zone-name": { height: "fixed" },
    ".ui-availability__zone": { width: "fixed" },
    ".ui-availability__legend, .ui-availability__legend > span": {
      height: "fixed",
    },
    ".ui-availability__hours": { width: "fixed" },
    ".ui-availability__hours > span": { width: "fill" },
    ".ui-availability__time": { text: "time" },
    ".ui-availability__without": { text: "missing" },
  },
});
