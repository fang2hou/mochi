import { FileText, Mail } from "lucide-react";
import { SourceConflict } from "../../../registry/ui/source-conflict";
import { describePart } from "../description";

const sources = [
  {
    value: "18",
    label: "18 seats",
    icon: FileText,
    source: "Room plan",
    place: "Page 3",
    quote: "Seating for eighteen at two long tables.",
    choose: "Use 18",
  },
  {
    value: "24",
    label: "24 seats",
    icon: Mail,
    source: "Email from Sam",
    quote: "We can fit twenty-four if we move the screen.",
    choose: "Use 24",
  },
];
const ignore = () => undefined;

export default describePart({
  component: "SourceConflict",
  code: '<SourceConflict title="…" sources={sources} value={value} onValueChange={setValue} />',
  root: ".ui-source-conflict",
  variants: { decided: ["false", "true"] },
  width: 560,
  restsAfter: 600,
  render: ({ decided }) => (
    <SourceConflict
      title="How many seats does the room have?"
      sources={sources}
      value={decided === "true" ? "24" : undefined}
      onValueChange={ignore}
    />
  ),
  layers: {
    ".ui-source-conflict": { width: "fixed" },
    ".ui-source-conflict__title": { text: "title" },
  },
});
