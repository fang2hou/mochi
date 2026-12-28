import { Rating } from "../../../registry/ui/rating";
import { describePart } from "../description";

const sizes = ["regular", "small", "large"] as const;
type Size = (typeof sizes)[number];

export default describePart(
  {
    component: "Rating",
    code: "<Rating value={4.3} count={128} />",
    root: ".ui-rating:not(.ui-rating--given)",
    variants: { size: sizes, stars: ["4.5", "5", "4", "3", "0"] },
    omit: ({ size, stars }) => size !== "regular" && stars !== "4.5",
    render: ({ size, stars }) => (
      <Rating size={size as Size} value={Number(stars)} count={128} />
    ),
    layers: {
      ".ui-rating__row": { name: "stars", drawing: true },
      ".ui-rating__figures > strong": { text: "average", shown: "average" },
      ".ui-rating__figures > span": { text: "count", shown: "count" },
    },
  },
  {
    component: "RatingInput",
    code: "<Rating value={value} onValueChange={setValue} />",
    root: ".ui-rating--given",
    variants: { value: ["0", "1", "2", "3", "4", "5"] },
    render: ({ value }) => (
      <Rating
        label="Stars"
        value={Number(value)}
        onValueChange={() => undefined}
      />
    ),
    layers: { ".ui-rating__star": { name: "star" } },
  },
);
