import {
  CodeVersions,
  CommandVersions,
} from "../../../registry/ui/code-versions";
import { describePart } from "../description";

const copy = { inPlace: true, name: "copy" } as const;
const names = { inPlace: true, name: "versions" } as const;

export default describePart(
  {
    component: "CommandVersions",
    page: "code-block",
    code: '<CommandVersions label="…" storageKey="…" versions={versions} />',
    root: ".ui-command-versions",
    variants: {},
    width: 360,
    render: () => (
      <CommandVersions
        label="Package manager"
        versions={[
          { value: "npm", label: "npm", code: "npm install motion" },
          { value: "bun", label: "bun", code: "bun add motion" },
        ]}
      />
    ),
    layers: {
      ".ui-command-versions": { width: "fixed" },
      ".ui-code-command__text": { text: "command", width: "hug" },
      ".ui-code-versions__names": names,
      ".ui-copy-button": copy,
    },
  },
  {
    component: "CodeVersions",
    page: "code-block",
    code: '<CodeVersions label="…" storageKey="…" versions={versions} />',
    root: ".ui-code-block",
    variants: {},
    width: 480,
    about: "The same code in several languages, as high as the longest.",
    render: () => (
      <CodeVersions
        label="Total"
        versions={[
          { value: "ts", label: "TypeScript", code: "const total = 3;" },
          { value: "py", label: "Python", code: "total = 3" },
        ]}
      />
    ),
    layers: {
      ".ui-code-block": { width: "fixed" },
      ".ui-code-block__code": { text: "code" },
      ".ui-code-versions__names": names,
      ".ui-copy-button": copy,
    },
  },
);
