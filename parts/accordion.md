# accordion

Stacked collapsible sections with headings. Multiple can expand by default, or one at a time with `multiple={false}`. Set `width` in shrink-to-fit parents.

Not for: content most people need; show it.

```sh
npx @fang2hou/mochi@latest add accordion
```

Files: `accordion.tsx`, `accordion.css`. Comes with: `icon`, `part`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Accordion](https://base-ui.com/react/components/accordion).

## Components

- `Accordion`: plus the props of Base UI [`Accordion.Root`](https://base-ui.com/react/components/accordion#root)
  - `variant?: "surfaces" | "lines"`: Sets the item style: `surfaces` gives each item its own card, and `lines` separates rows with borders. Use `lines` inside a card.
  - `multiple?: boolean`: Allows multiple items to stay open at once. When `false`, opening an item closes the current one and shifts content below.
  - `className?: string`: Adds CSS classes to the root element.
  - `value?: Value[]`, from Base UI: The controlled value of the item(s) that should be expanded.
  - `defaultValue?: Value[]`, from Base UI: The uncontrolled value of the item(s) that should be initially expanded.
  - `onValueChange?: (value: Value[], eventDetails: Accordion.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when an accordion item is expanded or collapsed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `AccordionItem`: plus the props of Base UI [`Accordion.Item`](https://base-ui.com/react/components/accordion#item)
  - `className?: string`: Adds CSS classes to the root element.
  - `value?: any`, from Base UI: A unique value that identifies this accordion item.
  - `onOpenChange?: (open: boolean, eventDetails: Accordion.Item.ChangeEventDetails) => void`, from Base UI: Event handler called when the panel is opened or closed.
- `AccordionTrigger`: plus the props of Base UI [`Accordion.Trigger`](https://base-ui.com/react/components/accordion#trigger)
  - `leading?: ReactNode`: Content placed before the title, such as an icon.
  - `trailing?: ReactNode`: Content placed after the title and before the arrow, such as a count.
  - `className?: string`: Adds CSS classes to the root element.
- `AccordionPanel`: plus the props of Base UI [`Accordion.Panel`](https://base-ui.com/react/components/accordion#panel)
  - `className?: string`: Adds CSS classes to the root element.

## Sample

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./accordion";

<Accordion defaultValue={["invite"]} style={{ width: 560 }}>
  <AccordionItem value="invite">
    <AccordionTrigger>What can invited members do?</AccordionTrigger>
    <AccordionPanel>
      They can read shared documents and comment on them. To let them edit,
      change their role in the list of members.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="payment">
    <AccordionTrigger>Can I change how I pay?</AccordionTrigger>
    <AccordionPanel>
      Anytime. The new method applies starting with your next bill.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="leave">
    <AccordionTrigger>What happens to my data if I leave?</AccordionTrigger>
    <AccordionPanel>
      You can restore it for 30 days. After that, everything is deleted.
    </AccordionPanel>
  </AccordionItem>
</Accordion>;
```
