import { runners } from "../registry/setup/command";

export { runners };

export const packageManagers = ["npm", "pnpm", "bun"] as const;

export type PackageManager = (typeof packageManagers)[number];

export const defaultManager: PackageManager = "npm";

// The documents of shadcn run it in Bun itself.
export const shadcnRunners: Readonly<Record<PackageManager, string>> = {
  npm: runners.npm,
  pnpm: runners.pnpm,
  bun: "bunx --bun",
};

const adding: Readonly<Record<PackageManager, string>> = {
  bun: "bun add",
  pnpm: "pnpm add",
  npm: "npm install",
};

export const packageCommand = (
  manager: PackageManager,
  ...packages: readonly string[]
) => [adding[manager], ...packages].join(" ");
