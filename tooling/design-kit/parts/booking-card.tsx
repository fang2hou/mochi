import { TrainFront } from "lucide-react";
import { BookingCard } from "../../../registry/ui/booking-card";
import { describePart } from "../description";

export default describePart({
  component: "BookingCard",
  code: '<BookingCard icon={TrainFront} title="{title}" from={from} to={to} number="…" />',
  root: ".ui-booking-card",
  variants: { state: ["booked", "held", "cancelled"] },
  width: 360,
  restsAfter: 900,
  isOnDesk: () => true,
  sheet: `
    [data-cell] .ui-booking-card__facts dd:not(:has(button)) {
      padding-block: var(--space-2);
      line-height: var(--leading-note);
    }
    [data-cell] .ui-booking-card__number:has(button) {
      height: var(--leading-title);
      line-height: var(--leading-note);
    }`,
  render: ({ state }) => (
    <BookingCard
      icon={TrainFront}
      title="Train to Baltimore"
      note="Wednesday, January 20"
      price="$112"
      from={{ time: "08:14", place: "New York" }}
      to={{ time: "10:52", place: "Baltimore" }}
      number="NL-48C7Q2"
      facts={[["Seat", "Car 4, 12A"]]}
      state={state as "booked" | "held" | "cancelled"}
    />
  ),
  layers: {
    ".ui-booking-card": { width: "fixed" },
    ".ui-booking-card__head > .ui-icon": { name: "sign", swap: "icon" },
    ".ui-booking-card__title": { text: "title" },
    ".ui-booking-card__note": { text: "note", shown: "note" },
    ".ui-booking-card__way": { name: "way", shown: "way" },
    ".ui-booking-card__place:first-child .ui-booking-card__time": {
      text: "from time",
    },
    ".ui-booking-card__place:last-child .ui-booking-card__time": {
      text: "to time",
    },
    ".ui-booking-card__place:first-child > span:last-child": {
      text: "from place",
    },
    ".ui-booking-card__place:last-child > span:last-child": {
      text: "to place",
    },
    ".ui-booking-card__stub": { name: "stub", shown: "stub" },
    ".ui-booking-card__price": { text: "price", shown: "price" },
    ".ui-booking-card__number > button": { inPlace: true },
    ".ui-booking-card__facts": { height: "hug" },
    ".ui-booking-card__facts > div": { height: "hug" },
    ".ui-booking-card__facts > div:nth-child(2) > dd": { text: "fact" },
  },
});
