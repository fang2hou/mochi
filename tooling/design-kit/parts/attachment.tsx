import {
  Attachment,
  type AttachmentSize,
} from "../../../registry/ui/attachment";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "Attachment",
  code: '<Attachment name="{name}" size="{size}" bytes={248000} onRemove={remove} />',
  root: ".ui-attachment",
  variants: {
    size: ["regular", "compact"] satisfies readonly AttachmentSize[],
    state: ["ready", "hover", "uploading", "failed"],
  },
  recognise: (element) => ({
    state: element.getAttribute("data-state") ?? "ready",
  }),
  // Wide enough that no name is cut, for a text here cannot give way without also growing.
  sheet: "[data-cell] .ui-attachment--compact { width: 320px !important; }",
  render: ({ size, state }) => (
    <Attachment
      name="Plan-2027.pdf"
      size={size as AttachmentSize}
      bytes={248_000}
      progress={state === "uploading" ? 50 : undefined}
      failed={state === "failed"}
      onOpen={ignore}
      onRetry={ignore}
      onRemove={ignore}
    />
  ),
  layers: {
    ".ui-attachment": { width: "fixed" },
    ".ui-attachment__icon": { name: "sign", swap: "icon" },
    ".ui-attachment__start": { text: "name" },
    ".ui-attachment__end": { text: "ending" },
    ".ui-attachment__detail": { text: "detail" },
    ".ui-attachment__error": { text: "reason" },
    ".ui-attachment__share": { text: "share" },
    ".ui-attachment__actions": { name: "actions", shown: "actions" },
  },
});
