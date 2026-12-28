import { ParcelTrack } from "../../../registry/ui/parcel-track";
import { describePart } from "../description";

const steps = [
  { id: "ordered", label: "Ordered", note: "Mon" },
  { id: "packed", label: "Packed", note: "Tue" },
  { id: "shipped", label: "Shipped", note: "Wed" },
  { id: "delivered", label: "Delivered", note: "Fri" },
];

export default describePart({
  component: "ParcelTrack",
  code: '<ParcelTrack label="Parcel" steps={steps} current="shipped" />',
  root: ".ui-parcel-track",
  variants: {
    current: ["ordered", "packed", "shipped", "delivered"],
    cancelled: ["false", "true"],
  },
  omit: ({ current, cancelled }) =>
    cancelled === "true" && current !== "packed",
  width: 420,
  restsAfter: 600,
  sheet: `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-parcel-track > li:not(:last-child)::before { height: 0; background: none; border-top: 2px solid var(--color-border-strong); }
    [data-cell] .ui-parcel-track > li[data-state="done"]::before { border-top-color: var(--color-text-2); }
    [data-cell] .ui-parcel-track > li { align-self: flex-start; }
    [data-cell] .ui-parcel-track > li::after { display: none !important; }`,
  render: ({ current, cancelled }) => (
    <ParcelTrack
      label="Parcel"
      steps={steps}
      current={current!}
      cancelled={cancelled === "true"}
    />
  ),
  layers: {
    ".ui-parcel-track": { width: "fixed" },
    ".ui-parcel-track > li": { height: "hug" },
    "li:nth-child(1) .ui-parcel-track__title": { text: "first" },
    "li:nth-child(2) .ui-parcel-track__title": { text: "second" },
    "li:nth-child(3) .ui-parcel-track__title": { text: "third" },
    "li:nth-child(4) .ui-parcel-track__title": { text: "fourth" },
    "li:nth-child(1) .ui-parcel-track__note": { text: "first note" },
    "li:nth-child(2) .ui-parcel-track__note": { text: "second note" },
    "li:nth-child(3) .ui-parcel-track__note": { text: "third note" },
    "li:nth-child(4) .ui-parcel-track__note": { text: "fourth note" },
  },
});
