import { Skeleton, type SkeletonProps } from "../../../registry/ui/skeleton";
import { describePart } from "../description";

export default describePart({
  component: "Skeleton",
  code: '<Skeleton radius="{radius}" width={160} />',
  root: ".ui-skeleton",
  variants: { radius: ["text", "tag", "button", "full"] },
  about:
    "Stands where text or a control will be, as wide and as high. The light that passes over it is not drawn.",
  render: ({ radius }) => (
    <Skeleton
      radius={radius as NonNullable<SkeletonProps["radius"]>}
      width={radius === "full" ? 36 : 160}
      height={radius === "text" ? 10 : radius === "tag" ? 24 : 36}
    />
  ),
  layers: {
    ".ui-skeleton": { width: "fixed", height: "fixed" },
    ".ui-skeleton__bar": { name: "bar", width: "fill" },
  },
});
