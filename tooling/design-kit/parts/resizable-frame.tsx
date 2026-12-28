import { ResizableFrame } from "../../../registry/ui/resizable-frame";
import { describePart } from "../description";

export default describePart({
  component: "ResizableFrame",
  code: '<ResizableFrame axis="{axis}">…</ResizableFrame>',
  root: ".ui-resizable-frame",
  variants: {
    axis: ["width", "height", "both"],
    state: ["rest", "hover", "focus", "disabled"],
  },
  rows: ["axis"],
  // The handle grows by a scale under the pointer, which is said here by its size.
  sheet: `
    [data-cell] .ui-resizable-frame__handle:hover > .ui-resizable-frame__grip {
      scale: 1 !important;
    }
    [data-cell] [data-axis="width"] > .ui-resizable-frame__handle:hover > .ui-resizable-frame__grip {
      width: 6px;
      height: 43.2px;
    }
    [data-cell] [data-axis="height"] > .ui-resizable-frame__handle:hover > .ui-resizable-frame__grip {
      width: 43.2px;
      height: 6px;
    }
    [data-cell] [data-axis="both"] > .ui-resizable-frame__handle:hover > .ui-resizable-frame__grip {
      right: -2.69px;
      bottom: -2.69px;
      width: 67.2px;
      height: 67.2px;
    }
    [data-cell] [data-axis="both"] > .ui-resizable-frame__handle:hover > .ui-resizable-frame__grip svg {
      width: 100%;
      height: 100%;
    }`,
  width: 280,
  restsAfter: 800,
  about:
    "A box drawn wider or higher by its handle, to see how what is in it answers.",
  target: ".ui-resizable-frame__handle",
  recognise: (element) => ({
    axis: element.getAttribute("data-axis") ?? "width",
  }),
  render: ({ axis, state }) => (
    <ResizableFrame
      axis={axis as "width" | "height" | "both"}
      disabled={state === "disabled"}
      nudge={false}
      defaultSize={{ width: 240, height: 120 }}
    >
      <div style={{ height: 120, padding: 16 }}>Meeting notes</div>
    </ResizableFrame>
  ),
  layers: {
    ".ui-resizable-frame": { width: "fixed" },
    ".ui-resizable-frame__box": { name: "content", slot: "children" },
    ".ui-resizable-frame__size": { skip: true },
  },
});
