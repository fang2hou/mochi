import { Bold, Italic, Link, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "../../../registry/ui/toolbar";
import { Icon } from "../../../registry/ui/icon";
import { describePart, pressStates, yesOrNo } from "../description";

const states = [...pressStates, "open"] as const;

export default describePart(
  {
    component: "ToolbarIconButton",
    code: '<ToolbarIconButton icon={icon} label="{label}"{pressed ? " pressed" : ""} />',
    root: ".ui-toolbar__tool",
    variants: { pressed: yesOrNo, state: pressStates },
    sheet: `
      [data-cell] .ui-toolbar:not(:has(.ui-toolbar__group, .ui-toolbar__separator)) {
        background: none !important;
      }`,
    recognise: (element) => ({
      pressed: String(element.getAttribute("aria-pressed") === "true"),
    }),
    render: ({ pressed, state }) => (
      <Toolbar>
        <ToolbarIconButton
          icon={Bold}
          label="Bold"
          pressed={pressed === "true"}
          disabled={state === "disabled"}
        />
      </Toolbar>
    ),
    layers: { ".ui-icon": { name: "icon", swap: "icon" } },
  },
  {
    component: "ToolbarButton",
    code: "<ToolbarButton leading={leading}>{children}</ToolbarButton>",
    root: ".ui-toolbar__button",
    variants: { state: states },
    marks: ({ state }): Record<string, string> =>
      state === "open" ? { "data-popup-open": "" } : {},
    recognise: (element) => ({
      state: element.matches("[data-popup-open]") ? "open" : "rest",
    }),
    render: ({ state }) => (
      <Toolbar>
        <ToolbarButton
          leading={<Icon icon={Link} />}
          disabled={state === "disabled"}
        >
          Add link
        </ToolbarButton>
      </Toolbar>
    ),
    layers: {
      ".ui-toolbar__button": { text: "children" },
      ".ui-toolbar__button > .ui-icon": { shown: "leading" },
    },
  },
  {
    component: "Toolbar",
    // Stretched and centred look the same here, and only a centre holds the short line in the middle.
    sheet:
      '[data-cell] .ui-toolbar[data-orientation="vertical"] { align-items: center !important; }',
    code: '<Toolbar aria-label="{label}" orientation="{orientation}">…</Toolbar>',
    root: ".ui-toolbar",
    variants: { orientation: ["horizontal", "vertical"] },
    about:
      "Tools for the thing below, on one quiet ground. Groups are parted by a line.",
    recognise: (element) => ({
      orientation: element.getAttribute("data-orientation") ?? "horizontal",
    }),
    render: ({ orientation }) => (
      <Toolbar
        aria-label="Formatting"
        orientation={orientation as "horizontal" | "vertical"}
      >
        <ToolbarGroup>
          <ToolbarIconButton icon={Bold} label="Bold" pressed />
          <ToolbarIconButton icon={Italic} label="Italic" pressed={false} />
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarIconButton icon={Undo2} label="Undo" />
          {orientation === "horizontal" && (
            <ToolbarButton leading={<Icon icon={Link} />}>
              Add link
            </ToolbarButton>
          )}
        </ToolbarGroup>
      </Toolbar>
    ),
    layers: {
      ".ui-toolbar": { slot: "children" },
      '.ui-toolbar[data-orientation="vertical"]': { width: "fixed" },
      '.ui-toolbar[data-orientation="vertical"] .ui-toolbar__tool': {
        width: "fixed",
      },
    },
  },
);
