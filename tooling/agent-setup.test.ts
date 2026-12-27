import { expect, test } from "bun:test";
import { Glob } from "bun";
import { join } from "node:path";
import { agentPrompt } from "../preview/src/agent-prompt";
import {
  agentCommands,
  componentsJson,
  createCommand,
  listCommand,
  themeImports,
} from "./agent-setup";
import { installCommand, setupCommand } from "./brand";
import {
  defaultManager,
  packageManagers,
  shadcnRunners,
} from "./package-managers";

const readme = await Bun.file(join(import.meta.dir, "../README.md")).text();

test("every package manager has its form of a command", () => {
  expect(
    packageManagers.map((manager) => installCommand(manager, "button")),
  ).toEqual([
    "bunx --bun shadcn@latest add fang2hou/mochi/button",
    "pnpm dlx shadcn@latest add fang2hou/mochi/button",
    "npx shadcn@latest add fang2hou/mochi/button",
  ]);
});

test("the MCP server is started by the package manager", () => {
  const servers = packageManagers.map((manager) => {
    const { claude, other } = agentCommands(manager);
    const configuration = JSON.parse(other.mcp) as {
      mcpServers: { shadcn: { command: string; args: string[] } };
    };
    const { command, args } = configuration.mcpServers.shadcn;
    expect(claude.mcp).toEndWith(` -- ${[command, ...args].join(" ")}`);
    return [command, args];
  });
  expect(servers).toEqual([
    ["bunx", ["--bun", "shadcn@latest", "mcp"]],
    ["pnpm", ["dlx", "shadcn@latest", "mcp"]],
    ["npx", ["shadcn@latest", "mcp"]],
  ]);
});

test("the README and the skill name the command of the setup", async () => {
  const page = await Bun.file(
    join(import.meta.dir, "../skill/references/tailwind.md"),
  ).text();
  for (const manager of packageManagers) {
    const command = setupCommand(manager, "button", "card");
    expect(readme).toContain(command);
    expect(page).toContain(command);
  }
});

test("the README says the same as the home page", () => {
  const prompt = agentPrompt("en", defaultManager);
  expect(readme).toContain(prompt);
  const byHand = readme.replace(prompt, "");
  const commands = Object.values(agentCommands(defaultManager)).flatMap(
    ({ skill, mcp }) => [skill, mcp],
  );
  for (const text of [componentsJson, themeImports, ...commands])
    expect(byHand).toContain(text);
  for (const runner of Object.values(shadcnRunners))
    expect(byHand).toContain(`\`${runner} shadcn@latest …\``);
});

// By its path alone, for its types belong to the page.
const textsFolder = join(import.meta.dir, "../preview/texts");
const furtherPrompts = await Promise.all(
  [...new Glob("*/opening.ts").scanSync(textsFolder)].map(async (file) => {
    const { default: page } = (await import(join(textsFolder, file))) as {
      readonly default: {
        readonly prompts: (commands: object) => string;
      };
    };
    return page.prompts;
  }),
);

test("the prompt has every command in every language, for the chosen manager", () => {
  const blocks = (prompt: string) => prompt.match(/^```[\s\S]*?^```$/gm);
  for (const manager of packageManagers) {
    const commands = [
      setupCommand(manager, "button"),
      createCommand(manager),
      listCommand(manager),
      ...Object.values(agentCommands(manager)).flatMap(({ skill, mcp }) => [
        skill,
        mcp,
      ]),
    ];
    for (const prompt of [
      agentPrompt("ja", manager),
      agentPrompt("zh", manager),
      agentPrompt("en", manager),
      ...furtherPrompts.map((write) =>
        write({ manager, ...agentCommands(manager) }),
      ),
    ]) {
      expect(blocks(prompt)).toEqual(blocks(agentPrompt("en", manager)));
      for (const command of commands) expect(prompt).toContain(command);
    }
  }
});
