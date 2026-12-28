import { Paperclip } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../../registry/ui/accordion";
import { Icon } from "../../../registry/ui/icon";
import { describePart, pressStates, yesOrNo } from "../description";

const looks = ["surfaces", "lines"] as const;
type Look = (typeof looks)[number];

const lookOf = (element: Element) =>
  element.closest(".ui-accordion")?.getAttribute("data-variant") ?? "surfaces";

export default describePart(
  {
    component: "AccordionItem",
    code: "<AccordionItem><AccordionTrigger>{title}</AccordionTrigger><AccordionPanel>…</AccordionPanel></AccordionItem>",
    root: ".ui-accordion__item",
    variants: { variant: looks, open: yesOrNo, state: pressStates },
    omit: ({ open, state }) => open === "true" && state !== "rest",
    rows: ["variant", "open"],
    width: 360,
    target: ".ui-accordion__trigger",
    recognise: (element) => ({
      variant: lookOf(element),
      open: String(element.matches("[data-open]")),
    }),
    render: ({ variant, open, state }) => (
      <Accordion
        variant={variant as Look}
        value={open === "true" ? ["item"] : []}
      >
        <AccordionItem value="item" disabled={state === "disabled"}>
          <AccordionTrigger
            leading={<Icon icon={Paperclip} />}
            trailing={<span className="ui-tabular">3</span>}
          >
            Travel
          </AccordionTrigger>
          <AccordionPanel>
            Trains in second class, booked a week ahead.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    ),
    layers: {
      ".ui-accordion__item": { width: "fixed" },
      ".ui-accordion__label": { text: "title" },
      ".ui-accordion__trigger > .ui-icon": { shown: "leading" },
      ".ui-accordion__trigger > .ui-tabular": {
        text: "trailing",
        shown: "trailing",
      },
      ".ui-accordion__content": { name: "panel", slot: "children" },
    },
  },
  {
    component: "Accordion",
    code: '<Accordion variant="{variant}">…</Accordion>',
    root: ".ui-accordion",
    variants: { variant: looks },
    width: 360,
    about:
      "Sections that open one below another. Copy an item to add one, and open the ones a reader should see.",
    recognise: (element) => ({ variant: lookOf(element) }),
    render: ({ variant }) => (
      <Accordion variant={variant as Look} value={["travel"]}>
        {(
          [
            [
              "travel",
              "Travel",
              "Trains in second class, booked a week ahead.",
            ],
            ["meals", "Meals", "Up to 30 dollars a day with receipts."],
            ["hotels", "Hotels", "Chosen from the list of the office."],
          ] as const
        ).map(([value, title, text]) => (
          <AccordionItem key={value} value={value}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionPanel>{text}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    ),
    layers: { ".ui-accordion": { slot: "items" } },
  },
);
