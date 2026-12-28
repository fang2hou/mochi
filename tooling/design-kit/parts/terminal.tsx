import { Terminal, TerminalOutput } from "../../../registry/ui/terminal";
import { describePart } from "../description";

const printed = "Checked 42 files";
const failed = "1 problem in totals.ts";
type State = "done" | "running" | "failed";

export default describePart(
  {
    component: "TerminalOutput",
    code: '<TerminalOutput command="{command}" output={output} state={state} />',
    root: ".ui-terminal-output",
    variants: { state: ["done", "running", "failed"] },
    width: 420,
    recognise: (element) => ({
      state:
        element.querySelector(".ui-terminal-output__exit") !== null
          ? "failed"
          : element.querySelector("[data-running]") !== null
            ? "running"
            : "done",
    }),
    render: ({ state }) => (
      <TerminalOutput
        command="mise run check"
        output={state === "failed" ? failed : printed}
        state={state as State}
        exitCode={state === "failed" ? 1 : undefined}
      />
    ),
    layers: {
      ".ui-terminal-output": { width: "fixed" },
      // The terminal restyles the command line, so it is drawn here.
      ".ui-code-command": { inPlace: true },
      ".ui-copy-button": { inPlace: true, name: "copy" },
      ".ui-code-command__text": { text: "command", width: "hug" },
      ".ui-terminal-output__output > samp": { text: "output" },
      ".ui-terminal-output__exit": { text: "exit" },
    },
  },
  {
    component: "Terminal",
    code: '<Terminal command="{command}" output={output} state={state} />',
    root: ".ui-terminal",
    variants: { open: ["true", "false"] },
    width: 420,
    about: "A command an agent ran, as one line that opens to what it printed.",
    render: ({ open }) => (
      <Terminal
        command="mise run check"
        output={printed}
        state="done"
        durationMs={4_000}
        open={open === "true"}
      />
    ),
    layers: {
      ".ui-terminal": { width: "fixed" },
      // The row with what it opens to, which an instance of it would not show.
      ".ui-activity-row": { inPlace: true, name: "line" },
      "[class*='ui-collapsible']": { inPlace: true },
      ".ui-text-morph": { text: "text" },
      ".ui-copy-button": { inPlace: true, name: "copy" },
    },
  },
);
