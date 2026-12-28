import { CodeBlock, CodeCommand } from "../../../registry/ui/code-block";
import { describePart } from "../description";

const code = `const total = lines
  .filter((line) => line.approved)
  .reduce((sum, line) => sum + line.amount, 0);`;

// Code has a line of 20 px and its text style one of 18: each line is a text of its own, as a highlighter would mark it,
// with the difference around it.
const lines = `
  [data-cell] .kit-line { display: block; line-height: var(--leading-label); margin-block: calc((var(--leading-note) - var(--leading-label)) / 2); white-space: pre; }`;

export default describePart(
  {
    component: "CodeCommand",
    code: '<CodeCommand command="{command}" />',
    root: ".ui-code-command",
    variants: {},
    width: 360,
    render: () => <CodeCommand command="mise run check" />,
    layers: {
      ".ui-code-command": { width: "fixed" },
      ".ui-code-command__text": { text: "command", width: "hug" },
      // A button of its own size with a sign in it, drawn here.
      ".ui-copy-button": { inPlace: true, name: "copy" },
    },
  },
  {
    component: "CodeBlock",
    code: '<CodeBlock code={code} fileName="{file}" />',
    root: ".ui-code-block",
    variants: {},
    width: 480,
    about:
      "Code with its file name and a button that copies it. Colour it with the tokens of code.",
    sheet: lines,
    render: () => (
      <CodeBlock code={code} fileName="totals.ts">
        {code.split("\n").map((line) => (
          <span
            key={line}
            className="kit-line"
            style={{
              paddingInlineStart: `${line.length - line.trimStart().length}ch`,
            }}
          >
            {line.trimStart()}
          </span>
        ))}
      </CodeBlock>
    ),
    layers: {
      ".ui-code-block": { width: "fixed" },
      ".ui-code-block__name": { text: "file" },
      // A button of its own size with a sign in it, drawn here.
      ".ui-copy-button": { inPlace: true, name: "copy" },
    },
  },
);
