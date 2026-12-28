import { Send } from "lucide-react";
import { Button } from "../../../registry/ui/button";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  type DialogIconProps,
  type DialogSize,
  DialogTitle,
} from "../../../registry/ui/dialog";
import { Icon } from "../../../registry/ui/icon";
import { describePart } from "../description";

// `full` is drawn as in a window of 1280 × 800.
const inPlace = `
  [data-cell] .ui-dialog__backdrop { display: none !important; }
  [data-cell] .ui-dialog { position: relative !important; margin: 0 !important; opacity: 1 !important; scale: none !important; }
  [data-cell] .ui-dialog--full { --ui-dialog-width: 1216px !important; --ui-dialog-height: 736px !important; }
  [data-cell]:has(.ui-dialog__icon:only-child) .ui-dialog__header { display: contents !important; }`;

export default describePart(
  {
    component: "DialogIcon",
    code: "<DialogIcon tone={tone}><Icon icon={…} /></DialogIcon>",
    root: ".ui-dialog__icon",
    variants: { tone: ["accent", "ai", "danger", "warning"] },
    sheet: inPlace,
    render: ({ tone }) => (
      <DialogIcon tone={tone as NonNullable<DialogIconProps["tone"]>}>
        <Icon icon={Send} size={20} />
      </DialogIcon>
    ),
    layers: {
      ".ui-dialog__icon": { width: "hug", height: "fixed" },
      ".ui-icon": { name: "icon", swap: "children" },
    },
  },
  {
    component: "Dialog",
    code: "<DialogContent size={size}><DialogHeader><DialogTitle size={titleSize}>{title}</DialogTitle><DialogCloseButton /></DialogHeader><DialogBody>…</DialogBody><DialogFooter>…</DialogFooter></DialogContent>",
    root: ".ui-dialog",
    variants: {
      size: [
        "regular",
        "small",
        "large",
        "wide",
        "full",
      ] satisfies readonly DialogSize[],
      titleSize: ["regular", "large"],
      description: ["true", "false"],
    },
    omit: ({ size, titleSize }) =>
      titleSize === "large" && size !== "large" && size !== "wide",
    rows: ["size", "titleSize"],
    sheet: inPlace,
    render: ({ size, titleSize, description }, cell) => (
      <Dialog open modal={false}>
        <DialogContent
          size={size as DialogSize}
          container={cell}
          initialFocus={false}
        >
          <DialogHeader>
            <DialogIcon>
              <Icon icon={Send} size={20} />
            </DialogIcon>
            <DialogTitle size={titleSize as "regular" | "large"}>
              Share meeting notes?
            </DialogTitle>
            {description === "true" && (
              <DialogDescription>
                Everyone who attended gets an email with the decisions.
              </DialogDescription>
            )}
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody>
            Permissions are set per department, with one admin in each.
          </DialogBody>
          <DialogFooter>
            <Button tone="ghost">Cancel</Button>
            <Button tone="primary">Share</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
    layers: {
      ".ui-dialog__header": {
        column: {
          name: "words",
          of: [".ui-dialog__title", ".ui-dialog__description"],
        },
      },
      ".ui-dialog__icon": { shown: "icon", width: "hug" },
      ".ui-dialog__title": { text: "title" },
      ".ui-dialog__description": { text: "description text" },
      ".ui-dialog__body": { name: "body", slot: "children" },
      ".ui-dialog__footer": { name: "footer", slot: "footer" },
      ".ui-dialog__footer > .ui-button": { width: "hug", minWidth: 96 },
    },
  },
);
