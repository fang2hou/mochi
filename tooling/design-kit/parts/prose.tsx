import { Prose, type ProseSize } from "../../../registry/ui/prose";
import { describePart } from "../description";

// A list marker is no element to read: the same point is drawn as one.
const points = `
  [data-cell] .ui-prose ul { list-style: none; padding-left: 0; }
  [data-cell] .ui-prose li { display: flex; align-items: center; gap: var(--space-4); padding-left: var(--space-3); }
  [data-cell] .kit-point { flex: none; width: 6px; height: 6px; border-radius: 3px; background: var(--color-text-2); }`;

export default describePart({
  component: "Prose",
  code: "<Prose size={size}>…</Prose>",
  // The words of a message are its own.
  root: ".ui-prose:not(.ui-message__content)",
  variants: { size: ["regular", "compact"] satisfies readonly ProseSize[] },
  width: 520,
  sheet: points,
  about:
    "Running text of plain elements, for an article or an answer in a chat.",
  render: ({ size }) => (
    <Prose size={size as ProseSize}>
      <h2>Meeting notes</h2>
      <p>
        The team agreed to move the release by one week, so that the review can
        be finished first.
      </p>
      <ul>
        <li>
          <span className="kit-point" />
          <span>Finance sends the figures on Monday.</span>
        </li>
        <li>
          <span className="kit-point" />
          <span>Design shares the new screens on Wednesday.</span>
        </li>
      </ul>
      <blockquote>Keep the first version small and clear.</blockquote>
    </Prose>
  ),
  layers: {
    ".ui-prose": { width: "fixed", slot: "children" },
    ".ui-prose :is(p, li > span, blockquote)": { ownLine: true },
  },
});
