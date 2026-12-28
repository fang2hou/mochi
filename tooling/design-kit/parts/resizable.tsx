import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHeader,
} from "../../../registry/ui/resizable";
import { describePart } from "../description";

const directions = ["horizontal", "vertical"] as const;
type Direction = (typeof directions)[number];

export default describePart(
  {
    component: "ResizableHandle",
    code: "<ResizableHandle />",
    root: ".ui-panel-line",
    variants: {
      orientation: directions,
      state: ["rest", "hover", "drawn", "focus"],
    },
    rows: ["orientation"],
    marks: ({ state }): Record<string, string> =>
      state === "drawn" ? { "data-drawn": "" } : {},
    recognise: (element) => ({
      orientation: element.getAttribute("data-panels") ?? "horizontal",
    }),
    render: ({ orientation }) => (
      <div
        style={
          orientation === "horizontal"
            ? { display: "flex", height: 96, padding: "0 16px" }
            : {
                display: "flex",
                flexDirection: "column",
                width: 96,
                padding: "16px 0",
              }
        }
      >
        <ResizablePanelGroup orientation={orientation as Direction}>
          <ResizableHandle />
        </ResizablePanelGroup>
      </div>
    ),
    layers: {},
  },
  {
    component: "ResizablePanelHeader",
    code: "<ResizablePanelHeader>{children}</ResizablePanelHeader>",
    root: ".ui-resizable__head",
    variants: {},
    width: 240,
    render: () => <ResizablePanelHeader>Files</ResizablePanelHeader>,
    layers: {
      ".ui-resizable__head": { width: "fixed" },
      ".ui-resizable__title": { text: "children" },
    },
  },
  {
    component: "ResizablePanelGroup",
    code: '<ResizablePanelGroup orientation="{orientation}">…</ResizablePanelGroup>',
    root: ".ui-resizable",
    variants: { orientation: directions },
    width: 480,
    restsAfter: 500,
    about:
      "Panels side by side or one above another, with a line between them that is drawn by hand.",
    recognise: (element) => ({
      orientation: element.getAttribute("data-panels") ?? "horizontal",
    }),
    render: ({ orientation }) => (
      <div style={{ height: 240 }}>
        <ResizablePanelGroup orientation={orientation as Direction}>
          <ResizablePanel defaultSize="40%">
            <ResizablePanelHeader>Files</ResizablePanelHeader>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel>
            <ResizablePanelHeader>Preview</ResizablePanelHeader>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    ),
    layers: {
      ".ui-resizable": { width: "fixed", height: "fixed" },
      // The one takes what the other leaves.
      '[data-panels="horizontal"] > .ui-resizable__panel:last-child': {
        width: "fill",
      },
      '[data-panels="vertical"] > .ui-resizable__panel:last-child': {
        height: "fill",
      },
      // A panel has the size the hand gave it.
      '[data-panels="horizontal"] > .ui-resizable__panel:first-child': {
        width: "fixed",
      },
      '[data-panels="vertical"] > .ui-resizable__panel:first-child': {
        height: "fixed",
      },
      ".ui-resizable__panel:first-child > .ui-resizable__content": {
        name: "panel",
        slot: "first",
      },
      ".ui-resizable__panel:last-child > .ui-resizable__content": {
        name: "panel",
        slot: "second",
      },
    },
  },
);
