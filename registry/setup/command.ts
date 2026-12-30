/** How the package is called and started. All that names the command takes it from here. */
export const packageName = "@fang2hou/mochi";

export const runners = {
  npm: "npx",
  pnpm: "pnpm dlx",
  bun: "bunx",
  yarn: "yarn dlx",
} as const;

export const mochiCommand = (
  manager: keyof typeof runners,
  ...given: readonly string[]
) => [runners[manager], `${packageName}@latest`, ...given].join(" ");
