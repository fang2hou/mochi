export const packageManagers = ["bun", "pnpm", "npm"] as const;

export type PackageManager = (typeof packageManagers)[number];

export const defaultManager: PackageManager = "bun";

export const runners: Readonly<Record<PackageManager, string>> = {
  bun: "bunx",
  pnpm: "pnpm dlx",
  npm: "npx",
};

// The documents of shadcn run it in Bun itself.
export const shadcnRunners: typeof runners = { ...runners, bun: "bunx --bun" };

const adding: Readonly<Record<PackageManager, string>> = {
  bun: "bun add",
  pnpm: "pnpm add",
  npm: "npm install",
};

export const packageCommand = (
  manager: PackageManager,
  ...packages: readonly string[]
) => [adding[manager], ...packages].join(" ");
