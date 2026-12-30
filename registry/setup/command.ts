/** How the package is called and started. All that names the command takes it from here. */
export const packageName = "@fang2hou/mochi";

export const runners = {
  npm: "npx",
  pnpm: "pnpm dlx",
  bun: "bunx",
  yarn: "yarn dlx",
} as const;

export const commandUnder = (
  distTag: string,
  manager: keyof typeof runners,
  ...given: readonly string[]
) => [runners[manager], `${packageName}@${distTag}`, ...given].join(" ");

// Written in when the package is built: a test version names itself, for the latest one may know less than it does.
declare const packageTag: string | undefined;

export const mochiCommand = (
  manager: keyof typeof runners,
  ...given: readonly string[]
) =>
  commandUnder(
    typeof packageTag === "undefined" ? "latest" : packageTag,
    manager,
    ...given,
  );
