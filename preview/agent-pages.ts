import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { llmsText } from "../tooling/llms";

const references = join(import.meta.dirname, "../skill/references");

/** Puts llms.txt and the pages of the skill, one for each part, beside the page as plain Markdown. */
export function agentPages(): Plugin {
  return {
    name: "agent-pages",
    apply: "build",
    transformIndexHtml: () => [
      {
        tag: "link",
        attrs: { rel: "describedby", type: "text/markdown", href: "llms.txt" },
      },
    ],
    generateBundle() {
      const read = (file: string) =>
        readFileSync(join(references, file), "utf8");
      const pages = readdirSync(references, {
        recursive: true,
        encoding: "utf8",
      }).filter((file) => file.endsWith(".md"));
      for (const fileName of pages)
        this.emitFile({ type: "asset", fileName, source: read(fileName) });
      this.emitFile({
        type: "asset",
        fileName: "llms.txt",
        source: llmsText(read("catalogue.md")),
      });
    },
  };
}
