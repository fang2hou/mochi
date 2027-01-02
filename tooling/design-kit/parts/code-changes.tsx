import { CodeChanges } from "../../../registry/ui/code-changes";
import { describePart } from "../description";

const ignore = () => undefined;

const code = `const share = 0.15;
if (isMember) pay(total);
send(receipt);
`;

// Numbers and signs are drawn from attributes and the frame by a layer of its own; a designer gets them as words and as a
// border.
const sheet = `
  [data-cell] .ui-code-changes__gutter > *::before { content: none; }
  [data-cell] .ui-code-changes__ground { display: none; }
  [data-cell] .ui-code-changes__change[data-hand] { margin: var(--space-2) 0.5px; padding-block: 2.5px 0; border: 1.5px solid var(--color-hit-current); border-radius: var(--surface-radius-inside); }
  [data-cell] :is(.ui-code-changes__head, .ui-code-changes__foot) { width: 100%; margin: 0; background: none; }
  [data-cell] .ui-change-card__end { justify-content: space-between; }
  [data-cell] .ui-change-card__end > * { flex: none; margin: 0; }
  [data-cell] .ui-change-card__buttons > * { flex: none; }`;

const withWords = (box: HTMLElement | null) => {
  for (const each of box?.querySelectorAll<HTMLElement>(
    "[data-number], [data-sign]",
  ) ?? [])
    each.textContent = each.dataset["number"] ?? each.dataset["sign"] ?? "";
};

export default describePart({
  component: "CodeChanges",
  code: '<CodeChanges code={code} changes={changes} current="{id}" onTake={take} onLeave={leave} />',
  root: ".ui-code-changes",
  variants: { state: ["rest", "current"] },
  width: 480,
  sheet,
  about:
    "What an agent changes in a file, with its reason above the lines. The change in hand has the buttons.",
  render: ({ state }) => (
    <CodeChanges
      ref={withWords}
      code={code}
      changes={[
        {
          id: "down",
          reason: "Members pay 15% less",
          edits: [
            {
              line: 2,
              remove: 1,
              add: "const discount = total * share;\npay(total - discount);\n",
            },
          ],
        },
      ]}
      current={state === "current" ? "down" : undefined}
      onTake={ignore}
      onLeave={ignore}
    />
  ),
  layers: {
    ".ui-code-changes": { width: "fixed" },
    ".ui-code-changes__scroll": { inPlace: true },
    ".ui-code-changes__gutter": { width: "fixed" },
    ".ui-code-changes__gutter > *": { width: "fixed" },
    ".ui-code-changes__reason": { name: "reason" },
    ".ui-change-card": { inPlace: true },
    ".ui-change-card__tools": { name: "tools" },
  },
});
