import { FileText, Mail, CalendarDays } from "lucide-react";
import { Suggestion, SuggestionList } from "../../../registry/ui/suggestion";
import { describePart, pressStates } from "../description";

export default describePart(
  {
    component: "Suggestion",
    code: "<Suggestion icon={icon}>{children}</Suggestion>",
    root: ".ui-suggestion",
    variants: { state: pressStates },
    render: ({ state }) => (
      <Suggestion icon={FileText} disabled={state === "disabled"}>
        Summarize this contract
      </Suggestion>
    ),
    layers: {
      ".ui-shortened": { text: "children" },
      ".ui-icon": { name: "icon", shown: "icon" },
    },
  },
  {
    component: "SuggestionList",
    code: '<SuggestionList layout="{layout}">…</SuggestionList>',
    root: ".ui-suggestion-list",
    variants: { layout: ["wrap", "grid"] },
    width: 520,
    // A stretched item says no least height to the file.
    sheet:
      "[data-cell] .ui-suggestion-list--grid .ui-suggestion { height: 48px; }",
    render: ({ layout }) => (
      <SuggestionList layout={layout as "wrap" | "grid"}>
        <Suggestion icon={FileText}>Summarize this contract</Suggestion>
        <Suggestion icon={Mail}>Draft a reply</Suggestion>
        <Suggestion icon={CalendarDays}>Find a free hour</Suggestion>
      </SuggestionList>
    ),
    layers: {
      ".ui-suggestion-list": { width: "fixed" },
      // Rows that break are rows of the file, which a slot would lay side by side.
      ".ui-suggestion-list--grid": { slot: "children" },
      // An instance centres its words; in the grid they begin at the start.
      ".ui-suggestion-list--grid .ui-suggestion": { inPlace: true },
    },
  },
);
