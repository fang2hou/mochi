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
  render: ({ size, state }) => (
    <Attachment
      name="Harbor-quote.pdf"
      size={size as AttachmentSize}
      bytes={248_000}
      progress={state === "uploading" ? 60 : undefined}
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
    ".ui-attachment--compact:not([data-state='ready']) .ui-attachment__name": {
      width: "fill",
    },
    ".ui-attachment--compact:not([data-state='ready']) .ui-attachment__start": {
      width: "fill",
    },
    ".ui-attachment--compact:not([data-state='ready']) .ui-attachment__detail":
      {
        width: "fixed",
      },
    ".ui-attachment__end": { text: "ending" },
    ".ui-attachment__detail": { text: "detail" },
    ".ui-attachment__error": { text: "reason" },
    ".ui-attachment__share": { text: "share" },
    ".ui-attachment__actions": { name: "actions", shown: "actions" },
  },
});
