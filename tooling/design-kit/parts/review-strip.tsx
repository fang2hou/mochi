import { ReviewStrip } from "../../../registry/ui/review-strip";
import { describePart, yesOrNo } from "../description";

const items = ["vendor", "date", "total", "tax", "account", "note"].map(
  (id, index) => ({ id, group: index < 3 ? "a" : "b", asks: true }),
);
const checked = (count: number) =>
  Object.fromEntries(items.slice(0, count).map(({ id }) => [id, {}]));
const ignore = () => undefined;
const at = (selector: string, top: number) =>
  `[data-cell] ${selector} > span { translate: none !important; margin-top: ${top}px; height: ${20 - top}px !important; }`;

export default describePart({
  component: "ReviewStrip",
  code: "<ReviewStrip items={items} checks={checks} current={current} />",
  root: ".ui-review-strip",
  variants: { done: yesOrNo },
  width: 440,
  restsAfter: 600,
  sheet: [
    "[data-cell] * { transition: none !important; }",
    "[data-cell] .ui-review-strip__mark { flex: none; width: 10px; }",
    at(".ui-review-strip__mark", 16),
    at(".ui-review-strip__mark[data-state='open']", 8),
    at(".ui-review-strip__mark[data-current]", 13),
    at(".ui-review-strip__mark[data-state='open'][data-current]", 1),
  ].join("\n"),
  render: ({ done }) => (
    <ReviewStrip
      items={items}
      checks={checked(done === "true" ? items.length : 2)}
      current={done === "true" ? undefined : "total"}
      onCurrentChange={ignore}
    />
  ),
  layers: {
    ".ui-review-strip": { width: "fixed" },
    ".ui-review-strip__marks": { width: "fixed" },
  },
});
