import { BedDouble, TrainFront, Users } from "lucide-react";
import {
  TripTimeline,
  type TripStop,
} from "../../../registry/ui/trip-timeline";
import { describePart, yesOrNo } from "../description";

const at = (hour: number, minute = 0) =>
  new Date(2027, 0, 20, hour, minute).getTime();

const train: TripStop = {
  id: "train",
  icon: TrainFront,
  start: at(8, 14),
  end: at(10, 52),
  title: "Train to Baltimore",
  note: "Northline 122",
  price: "$112",
};
const meeting: TripStop = {
  id: "meeting",
  icon: Users,
  start: at(11, 0),
  end: at(12, 30),
  title: "Design review",
  note: "Pier House",
  main: true,
};
const hotel: TripStop = {
  id: "hotel",
  icon: BedDouble,
  start: at(15, 0),
  end: at(16, 0),
  title: "Check in",
};
const day = (stops: readonly TripStop[]) => [
  { id: "d", label: "Wednesday", start: at(8), stops },
];
const still = `
  [data-cell] * { transition: none !important; }
  [data-cell] .ui-trip-timeline__stop,
  [data-cell] .ui-trip-timeline__gap {
    display: flex !important;
    align-items: stretch;
  }
  [data-cell] .ui-trip-timeline__time { flex: none; width: var(--trip-time); }
  [data-cell] .ui-trip-timeline__band {
    flex: none;
    width: var(--trip-band);
    justify-content: center;
  }
  [data-cell] .ui-trip-timeline__what,
  [data-cell] .ui-trip-timeline__spare { flex: 1; }
  [data-cell] .ui-trip-timeline__strand {
    flex: none;
    width: var(--trip-band);
    margin-inline-start: calc(var(--trip-time) + var(--space-4));
    margin-block: 0 !important;
  }`;

export default describePart(
  {
    component: "TripStop",
    code: "<TripTimeline days={days} />",
    root: ".ui-trip-timeline__stop",
    variants: { main: yesOrNo },
    width: 360,
    restsAfter: 900,
    sheet: still,
    recognise: (element) => ({
      main: String(element.hasAttribute("data-main")),
    }),
    render: ({ main }) => (
      <TripTimeline days={day([{ ...train, main: main === "true" }])} />
    ),
    layers: {
      ".ui-trip-timeline__stop": { width: "fixed" },
      ".ui-trip-timeline__title > *": { text: "title" },
      ".ui-trip-timeline__time > :first-child": { text: "start" },
      ".ui-trip-timeline__end": { text: "end", shown: "end" },
      ".ui-trip-timeline__note": { text: "note", shown: "note" },
      ".ui-trip-timeline__price": { shown: "price" },
      ".ui-trip-timeline__band > .ui-icon": { swap: "icon" },
    },
  },
  {
    component: "TripTimeline",
    code: "<TripTimeline days={days} />",
    root: ".ui-trip-timeline",
    variants: {},
    width: 360,
    restsAfter: 900,
    sheet: still,
    render: () => <TripTimeline days={day([train, meeting, hotel])} />,
    layers: {
      ".ui-trip-timeline__stops": { slot: "stops" },
      ".ui-trip-timeline__stop": { inPlace: true, height: "fixed" },
      ".ui-trip-timeline__gap": { height: "fixed" },
    },
  },
);
