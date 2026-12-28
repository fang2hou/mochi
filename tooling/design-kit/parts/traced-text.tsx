import { FileText } from "lucide-react";
import {
  SourceQuote,
  Statement,
  TracedText,
} from "../../../registry/ui/traced-text";
import { describePart } from "../description";

export default describePart(
  {
    component: "Statement",
    code: '<Statement id="seats">{children}</Statement>',
    root: ".ui-statement",
    variants: {
      certainty: ["sourced", "assumed", "missing"],
      state: ["rest", "hover", "focus"],
    },
    recognise: (element) => ({
      certainty: element.getAttribute("data-certainty") ?? "sourced",
    }),
    render: ({ certainty }) => (
      <TracedText>
        <Statement
          id="seats"
          certainty={certainty as "sourced" | "assumed" | "missing"}
        >
          twenty-four
        </Statement>
      </TracedText>
    ),
    layers: {
      ".ui-statement__end > .ui-statement__words": { text: "words" },
      ".ui-statement__flag": { inPlace: true },
    },
  },
  {
    component: "SourceQuote",
    code: '<SourceQuote title="Room plan" place="Page 3" words="…" />',
    root: ".ui-source-quote",
    variants: {},
    width: 360,
    layers: { ".ui-source-quote__title": { height: "fixed" } },
    render: () => (
      <SourceQuote
        icon={FileText}
        title="Room plan"
        place="Page 3"
        words="Seating for twenty-four at two long tables."
      />
    ),
  },
);
