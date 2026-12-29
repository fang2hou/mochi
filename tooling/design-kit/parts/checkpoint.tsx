import { Checkpoint } from "../../../registry/ui/marker";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "Checkpoint",
  page: "marker",
  code: '<Checkpoint name="{name}" at="{at}" onReturn={restore} />',
  root: ".ui-marker.kit-checkpoint",
  variants: {},
  width: 400,
  render: () => (
    <Checkpoint
      className="kit-checkpoint"
      name="Before the rewrite"
      at="14:20"
      onReturn={ignore}
    />
  ),
  layers: {
    ".ui-inline-meta": { inPlace: true },
    ".ui-marker": { width: "fixed" },
    ".ui-meta__item:first-child": { text: "name" },
    ".ui-meta__item:last-child": { text: "at" },
    ".ui-marker > .ui-button": { shown: "return" },
  },
});
