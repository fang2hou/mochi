import { Checkpoint } from "../../../registry/ui/checkpoint";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "Checkpoint",
  code: '<Checkpoint name="{name}" at="{at}" onReturn={restore} />',
  root: ".ui-checkpoint",
  variants: {},
  width: 400,
  render: () => (
    <Checkpoint name="Before the rewrite" at="14:20" onReturn={ignore} />
  ),
  layers: {
    ".ui-inline-meta": { inPlace: true },
    ".ui-checkpoint": { width: "fixed" },
    ".ui-meta__item:first-child": { text: "name" },
    ".ui-meta__item:last-child": { text: "at" },
    ".ui-checkpoint > .ui-button": { shown: "return" },
  },
});
