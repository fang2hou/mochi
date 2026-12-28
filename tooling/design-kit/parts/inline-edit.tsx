import { InlineEdit } from "../../../registry/ui/inline-edit";
import { describePart } from "../description";

export default describePart({
  component: "InlineEdit",
  code: "<InlineEdit initial={title} placeholder={placeholder} onSave={save} />",
  root: ".ui-inline-edit",
  variants: { filled: ["true", "false"] },
  width: 240,
  about:
    "Words that are edited where they stand, with no box of their own. They take the size and weight of the text around them.",
  render: ({ filled }) => (
    <InlineEdit
      label="Name"
      focusOnMount={false}
      initial={filled === "true" ? "Quarterly budget" : ""}
      placeholder="Untitled"
    />
  ),
  layers: {
    ".ui-inline-edit__mirror, .ui-inline-edit__marks": { skip: true },
    ".ui-inline-edit__input:placeholder-shown": { text: "placeholder" },
    ".ui-inline-edit__input:not(:placeholder-shown)": { text: "value" },
  },
});
