import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "../../../registry/ui/button-pair";
import { describePart } from "../description";

const widths = { wide: 360, narrow: 220, stacked: 140 } as const;
type Form = keyof typeof widths;

export default describePart({
  component: "ButtonPair",
  code: "<ButtonPair first={first} second={second} />",
  root: ".ui-button-pair",
  variants: { form: ["wide", "narrow", "stacked"] },
  restsAfter: 800,
  about:
    "Back and next in one row. Where the texts do not fit, the first shows its arrow alone.",
  recognise: (element) => ({
    form: element.getAttribute("data-form") ?? "wide",
  }),
  render: ({ form }) => (
    <div style={{ width: widths[form as Form] }}>
      <ButtonPair
        first={{ label: "Back to cart", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Place order", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  ),
  layers: {
    ".ui-button-pair": { width: "fixed" },
    // The words and the arrow move apart from the button, so it is drawn here.
    ".ui-button": { inPlace: true },
    ".ui-button__label, .ui-shortened": { name: "label" },
    ".ui-button-pair__text": { name: "words", height: "hug" },
    '.ui-button-pair[data-form="narrow"] > .ui-button:first-child': {
      width: "fixed",
    },
  },
});
