import { Button } from "../../../registry/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../../registry/ui/popover";
import { describePart } from "../description";

export default describePart({
  component: "PopoverContent",
  code: '<PopoverContent{padded ? " padded" : ""}>…</PopoverContent>',
  root: ".ui-popover",
  variants: {
    padded: ["true", "false"],
  },
  about:
    "A panel 6 px from its trigger. Padded for text and fields, or hugging rows as a menu does.",
  render: ({ padded }, cell) => (
    <Popover open>
      <PopoverTrigger render={<Button tone="secondary">Filter</Button>} />
      <PopoverContent
        container={cell}
        padded={padded === "true"}
        initialFocus={false}
        style={{ width: 280 }}
      >
        {padded === "true" ? (
          <>
            <PopoverTitle>Share this view</PopoverTitle>
            <PopoverDescription>
              Everyone in the team sees the same filters.
            </PopoverDescription>
          </>
        ) : (
          <>
            <Button tone="ghost">This month</Button>
            <Button tone="ghost">Last month</Button>
          </>
        )}
      </PopoverContent>
    </Popover>
  ),
  layers: {
    ".ui-popover": { width: "fixed", slot: "children" },
    ".ui-popover__title": { text: "title" },
    ".ui-popover__description": { text: "description" },
  },
});
