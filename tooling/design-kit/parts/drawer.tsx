import { Button } from "../../../registry/ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  type DrawerSize,
  DrawerTitle,
} from "../../../registry/ui/drawer";
import { describePart } from "../description";

// A window of 640 px is high enough to show a drawer; a sheet is as high as what is in it.
const inPlace = `
  [data-cell] .ui-drawer__backdrop, [data-cell] .ui-drawer__far { display: none !important; }
  [data-cell] .ui-drawer__viewport { position: static !important; padding: 0 !important; overflow: visible !important; display: block !important; }
  [data-cell] .ui-drawer { transform: none !important; }
  [data-cell] .ui-drawer--right, [data-cell] .ui-drawer--left { width: var(--ui-drawer-width) !important; height: 640px !important; }
  [data-cell] .ui-drawer--bottom, [data-cell] .ui-drawer--top { width: var(--ui-drawer-sheet-width) !important; }
  [data-cell] .ui-drawer:is(.ui-drawer--bottom, .ui-drawer--top) { background: var(--surface-color); box-shadow: var(--shadow-compact); }
  [data-cell] .ui-drawer::before, [data-cell] .ui-drawer::after { content: none !important; }
  [data-cell] .ui-drawer:is(.ui-drawer--bottom, .ui-drawer--top) { align-items: center !important; }
  [data-cell] .ui-drawer:is(.ui-drawer--bottom, .ui-drawer--top) > .ui-drawer__content { align-self: stretch !important; }
  [data-cell] .ui-drawer--top { flex-direction: column !important; padding-bottom: calc(var(--space-5) * 2 + 4px) !important; }
  [data-cell] .ui-drawer--top .ui-drawer__handle { position: absolute !important; top: calc(100% - var(--space-5) - 4px); left: calc(50% - 18px); margin: 0 !important; }`;

export default describePart({
  component: "Drawer",
  code: "<Drawer side={side}><DrawerContent size={size}><DrawerHeader><DrawerTitle>{title}</DrawerTitle><DrawerClose /></DrawerHeader><DrawerBody>…</DrawerBody><DrawerFooter>…</DrawerFooter></DrawerContent></Drawer>",
  root: ".ui-drawer",
  variants: {
    side: ["right", "left", "bottom", "top"] satisfies readonly DrawerSide[],
    size: ["regular", "large"] satisfies readonly DrawerSize[],
  },
  rows: ["side"],
  about:
    "A panel from an edge of the window. At the side it is 420 px wide, as a sheet 640.",
  sheet: inPlace,
  render: ({ side, size }, cell) => (
    <Drawer open modal={false} side={side as DrawerSide}>
      <DrawerContent
        size={size as DrawerSize}
        container={cell}
        initialFocus={false}
      >
        <DrawerHeader>
          <DrawerTitle>Filter meetings</DrawerTitle>
          <DrawerDescription>Choose a period and attendees.</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>Meetings of the last thirty days are listed.</DrawerBody>
        <DrawerFooter>
          <Button tone="ghost">Cancel</Button>
          <Button tone="primary">Apply</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  layers: {
    ".ui-drawer__handle": { name: "handle" },
    ".ui-drawer__content": { name: "content" },
    ".ui-drawer--right .ui-drawer__content": {
      name: "content",
      height: "fill",
    },
    ".ui-drawer--left .ui-drawer__content": { name: "content", height: "fill" },
    ".ui-drawer--right .ui-drawer__body": {
      name: "body",
      slot: "children",
      height: "fill",
    },
    ".ui-drawer--left .ui-drawer__body": {
      name: "body",
      slot: "children",
      height: "fill",
    },
    ".ui-drawer__header": {
      column: {
        name: "words",
        of: [".ui-drawer__title", ".ui-drawer__description"],
      },
    },
    ".ui-drawer__title": { text: "title" },
    ".ui-drawer__description": {
      text: "description text",
      shown: "description",
    },
    ".ui-drawer__body": { name: "body", slot: "children" },
    ".ui-drawer__footer": {
      name: "footer",
      slot: "footer",
      shown: "show footer",
    },
    ".ui-drawer__footer > .ui-button": { width: "hug", minWidth: 96 },
  },
});
