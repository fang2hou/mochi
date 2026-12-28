import { Attachment } from "../../../registry/ui/attachment";
import { FileDrop } from "../../../registry/ui/file-drop";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "FileDrop",
  code: "<FileDrop multiple onFiles={add}>…</FileDrop>",
  root: ".ui-file-drop",
  variants: {
    state: ["rest", "hover", "pressed", "focus", "dropping", "disabled"],
  },
  width: 400,
  target: ({ state }) =>
    state === "focus" ? ".ui-file-drop__ground input" : ".ui-file-drop__ground",
  marks: ({ state }): Record<string, string> =>
    state === "dropping" ? { "data-dropping": "" } : {},
  about:
    "Where files are chosen or dropped, with the ones already there below.",
  sheet: `
    [data-cell] .ui-file-drop__ground:not([data-dropping]) .ui-file-drop__let-go,
    [data-cell] .ui-file-drop__ground[data-dropping] .ui-file-drop__ask { display: none; }`,
  render: ({ state }) => (
    <FileDrop
      multiple
      accept=".pdf, .png"
      maxBytes={10_000_000}
      disabled={state === "disabled"}
      onFiles={ignore}
    >
      <Attachment name="Plan-2027.pdf" bytes={248_000} onRemove={ignore} />
    </FileDrop>
  ),
  layers: {
    ".ui-file-drop input": { skip: true },
    ".ui-file-drop__ground": { name: "ground" },
    ".ui-file-drop__ask > strong": { text: "label" },
    ".ui-file-drop__limits": { name: "limits", shown: "limits" },
    ".ui-file-drop__files": { name: "files", slot: "children" },
    ".ui-attachment": { inPlace: true, width: "fill" },
  },
});
