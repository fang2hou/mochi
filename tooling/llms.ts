import { basics, proof } from "../registry/setup/mochi.mjs";
import { brand, setupCommand, skillCommand } from "./brand";
import { packageManagers } from "./package-managers";

const firstSentence = (text: string) =>
  /^.*?\.(?=\s|$)/.exec(text)?.[0] ?? text;

// The groups of the catalogue, each part as a link to its page with the first sentence of its use.
const partList = (catalogue: string) =>
  catalogue
    .slice(catalogue.indexOf("\n## "))
    .trim()
    .replace(
      /^- `([\w-]+)`: (.*)$/gm,
      (_, name: string, use: string) =>
        `- [${name}](parts/${name}.md): ${firstSentence(use)}`,
    );

/** The page of llmstxt.org for the site; the pages it links to are those of the skill, beside it. */
export const llmsText = (catalogue: string) => `# ${brand.name}

> A design system of React 19 components on Base UI with plain CSS. A project gets the source of its parts, not a package: the shadcn CLI copies them from ${brand.repository} into one folder, and they belong to the project.

Base URL: ${brand.site}

### Install

A project with Tailwind v4: one command in its root adds the parts it names, connects them with the sheet and leaves a note for agents in AGENTS.md. It may be run again to add more.

\`\`\`sh
${packageManagers.map((manager) => setupCommand(manager, "button", "card")).join("\n")}
\`\`\`

A project without Tailwind takes the steps of [take](take.md). An agent that knows skills gets all of this by \`${skillCommand("bun")}\`.

### Always

${basics}

### Check

${proof}

## Guides

- [Which part](pick.md): By what somebody has to do, with the frames of pages such as settings, and the sizes of dialogs.
- [Design](design.md): The rules, each with a right and a wrong example.
- [Tailwind](tailwind.md): The setup, the utilities, dark, and what the check names.
- [Take](take.md): Installing by hand, fonts, light and dark.
- [Themes](themes.md): Choosing the colors or making them.
- [Change](change.md): Changing a part and updating it.
- [Review](review.md): Judging a page or a diff.

${partList(catalogue)}

## Optional

- [Catalogue](catalogue.md): Every part with all of its use and what it is not for.
- [Source](https://github.com/${brand.repository}): The repository.
`;
