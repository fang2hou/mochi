import { mochiCommand } from "../registry/setup/command";
import { basics, proof } from "../registry/setup/mochi.mjs";
import { brand, setupCommand, skillCommand } from "./brand";
import { defaultManager, packageManagers } from "./package-managers";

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

> A design system of React 19 components on Base UI with plain CSS. A project gets the source of its parts, not a package: one command copies them from ${brand.repository} into one folder, and they belong to the project.

Base URL: ${brand.site}

### Install

One command in the root of a React 19 app, with Tailwind v4 or without, adds the parts it names, connects their styles and leaves a note for agents in AGENTS.md. It may be run again to add more; \`${mochiCommand(defaultManager, "update")}\` brings all of them up to date and keeps what was changed.

\`\`\`sh
${packageManagers.map((manager) => setupCommand(manager, "button", "card")).join("\n")}
\`\`\`

What it does in detail, its options and the way with the shadcn CLI stand in [take](take.md). An agent that knows skills gets all of this by \`${skillCommand(defaultManager)}\`.

### Always

${basics}

### Check

${proof(mochiCommand(defaultManager, "check"))}

## Guides

- [Which part](pick.md): A whole screen or single parts, by what somebody has to do, with the frames of pages such as settings, and the sizes of dialogs.
- [Design](design.md): The rules, each with a right and a wrong example.
- [Take](take.md): Installing parts and whole screens, what to change in a screen, fonts, light and dark.
- [Tailwind](tailwind.md): The utilities, dark, and what the check names.
- [Themes](themes.md): Choosing the colors or making them.
- [Change](change.md): Changing a part and updating it.
- [Changes](changes.md): What a later version asks for in the code of a project.
- [Review](review.md): Judging a page or a diff.

${partList(catalogue)}

## Optional

- [Catalogue](catalogue.md): Every part and screen, with all of its use and what it is not for.
- [Source](https://github.com/${brand.repository}): The repository.
`;
