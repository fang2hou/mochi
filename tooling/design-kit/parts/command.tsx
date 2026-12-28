import { Calculator, CalendarDays, FileText, UserPlus } from "lucide-react";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "../../../registry/ui/command";
import { describePart, yesOrNo } from "../description";

export default describePart(
  {
    component: "CommandItem",
    code: '<CommandItem icon={icon} description="{description text}">{children}</CommandItem>',
    // The palette always marks its first row, so one that is not read stands before the one that is.
    root: ".ui-command__item:not([data-dummy])",
    variants: { highlighted: yesOrNo },
    width: 400,
    recognise: (element) => ({
      highlighted: String(element.matches("[data-highlighted]")),
    }),
    marks: ({ highlighted }): Record<string, string> =>
      highlighted === "true" ? { "data-highlighted": "" } : {},
    sheet: "[data-cell] [data-dummy] { display: none !important; }",
    render: ({ highlighted }) => (
      <Command>
        <CommandList>
          {highlighted === "false" && (
            <CommandItem {...{ "data-dummy": "" }}>First</CommandItem>
          )}
          <CommandItem
            icon={FileText}
            description="Draft a new report"
            shortcut={["mod", "n"]}
            page="reports"
          >
            New report
          </CommandItem>
        </CommandList>
      </Command>
    ),
    layers: {
      ".ui-command__item": { width: "fixed" },
      ".ui-command__name": { text: "children" },
      ".ui-option__description": {
        text: "description text",
        shown: "description",
      },
      ".ui-command__icon": { name: "sign", shown: "icon" },
      ".ui-shortcut": { name: "shortcut", shown: "shortcut" },
      ".ui-command__more": { name: "arrow", shown: "page" },
    },
  },
  {
    component: "Command",
    code: '<Command><CommandInput /><CommandList><CommandGroup heading="…"><CommandItem>…</CommandItem></CommandGroup></CommandList></Command>',
    root: ".ui-command",
    variants: {},
    width: 480,
    restsAfter: 300,
    about:
      "A field over a list of commands, by itself or in a dialog that a key opens.",
    render: () => (
      <Command>
        <CommandInput placeholder="Search commands" />
        <CommandList>
          <CommandGroup heading="Suggested">
            <CommandItem icon={FileText}>New report</CommandItem>
            <CommandItem icon={CalendarDays}>Book a room</CommandItem>
            <CommandItem icon={UserPlus}>Invite a teammate</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Tools">
            <CommandItem icon={Calculator}>Calculator</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
    layers: {
      ".ui-command": { width: "fixed" },
      ".ui-command__input": { text: "placeholder" },
      ".ui-command__lead > .ui-icon-button": { skip: true },
      ".ui-command__lead": { name: "lead", height: "fixed" },
      ".ui-command__item": { height: "fixed" },
      ".ui-command__rows": { name: "results", slot: "children" },
      ".ui-option-group__label": { text: "heading" },
    },
  },
);
