import { $ } from "bun";
import { appendFile } from "node:fs/promises";
import { packageName } from "../registry/setup/command";
import { distTagOf, isEarlier } from "../registry/setup/versions";

const semver =
  /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-z-][\da-z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-z-][\da-z-]*))*))?$/i;

/** What npm says about the package. */
export interface OnNpm {
  readonly "dist-tags": { readonly [tag: string]: string };
  readonly versions: {
    readonly [version: string]: {
      readonly source?: { readonly commit: string };
      readonly dist?: { readonly tarball: string };
    };
  };
}

export class Refused extends Error {}

export function versionOf(tag: string) {
  const version = tag.replace(/^v/, "");
  const [, test] = semver.exec(version) ?? [];
  if (tag === version || !semver.test(version))
    throw new Refused(
      `${tag} is no version. Tag v1.2.3, or v1.2.3-alpha.1 for a test version.`,
    );
  // One letter, such as x, can be a range of versions, which npm takes for no tag.
  if (
    test !== undefined &&
    (!/^[a-z]{2,}(?:[.-]|$)/.test(test) || distTagOf(version) === "latest")
  )
    throw new Refused(
      `${tag} names no channel for a test version. Begin with a word in small letters such as alpha, beta or rc, but not latest: v1.2.3-alpha.1.`,
    );
  return { version, distTag: distTagOf(version), isTest: test !== undefined };
}

export function planOf(tag: string, commit: string, npm: OnNpm) {
  const { version, distTag, isTest } = versionOf(tag);
  const latest = npm["dist-tags"]["latest"];
  const isBelowLatest =
    !isTest && latest !== undefined && isEarlier(version, latest);
  const there = npm.versions[version];
  if (there !== undefined && there.source?.commit !== commit)
    throw new Refused(
      `${version} is on npm already, from ${there.source?.commit ?? "an unknown commit"} and not from ${commit}. Take the next version.`,
    );
  if (there === undefined && isBelowLatest)
    throw new Refused(
      `${version} is below ${latest}, which is the latest. Take a later version.`,
    );
  const since = Object.keys(npm.versions)
    .filter((each) => !each.includes("-") && isEarlier(each, version))
    .reduce<string | undefined>(
      (last, each) =>
        last === undefined || isEarlier(last, each) ? each : last,
      undefined,
    );
  return {
    version,
    distTag,
    isTest,
    isLatest: !isTest && !isBelowLatest,
    isPublished: there !== undefined,
    /** The tag of the stable version before, from which the notes tell the changes. */
    since: since === undefined ? "" : `v${since}`,
  };
}

const minute = 60_000;

/** Asks until there is an answer, or gives up after so many minutes. */
async function waitFor(isDone: () => Promise<boolean>, minutes: number) {
  const end = Date.now() + minutes * minute;
  while (!(await isDone())) {
    if (Date.now() > end) return false;
    await Bun.sleep(minute / 4);
  }
  return true;
}

const registry = `https://registry.npmjs.org/${packageName.replace("/", "%2f")}`;

async function askNpm(accept = "application/json"): Promise<OnNpm> {
  const answer = await fetch(registry, { headers: { accept } });
  if (!answer.ok) throw new Error(`npm answers ${answer.status}.`);
  return (await answer.json()) as OnNpm;
}

/** Whether npm shows a version to all who ask, those who install it included. */
async function isServed(version: string): Promise<boolean> {
  try {
    const [whole, short] = await Promise.all([
      askNpm(),
      askNpm("application/vnd.npm.install-v1+json"),
    ]);
    const tarball = short.versions[version]?.dist?.tarball;
    if (whole.versions[version] === undefined || tarball === undefined)
      return false;
    return (await fetch(tarball, { method: "HEAD" })).ok;
  } catch {
    return false;
  }
}

const headCommit = async () => (await $`git rev-parse HEAD`.text()).trim();

const repository = () => process.env["GITHUB_REPOSITORY"] ?? "fang2hou/mochi";

async function refuseOffMain(commit: string) {
  const { status } =
    (await $`gh api ${`repos/${repository()}/compare/main...${commit}`}`.json()) as {
      readonly status: string;
    };
  if (status !== "identical" && status !== "behind")
    throw new Refused(`${commit} is not on main. Merge it, then tag it there.`);
}

/** Whether the checks have passed for this commit on main; those still running are waited for. */
async function hasPassedOnMain(commit: string): Promise<boolean> {
  const path = `repos/${repository()}/actions/workflows/ci.yml/runs?branch=main&event=push&head_sha=${commit}`;
  const runs = async () =>
    (
      (await $`gh api ${path}`.json()) as {
        readonly workflow_runs: readonly {
          readonly status: string;
          readonly conclusion: string | null;
        }[];
      }
    ).workflow_runs;
  await waitFor(
    async () => (await runs()).every(({ status }) => status === "completed"),
    10,
  );
  return (await runs()).some(({ conclusion }) => conclusion === "success");
}

async function plan(tag: string) {
  versionOf(tag);
  const commit = await headCommit();
  await refuseOffMain(commit);
  const planned = planOf(tag, commit, await askNpm());
  const needsChecks = !planned.isPublished && !(await hasPassedOnMain(commit));
  const lines = Object.entries({ ...planned, needsChecks })
    .map(([name, value]) => `${name}=${value}\n`)
    .join("");
  console.log(lines);
  const outputs = process.env["GITHUB_OUTPUT"];
  if (outputs !== undefined) await appendFile(outputs, lines);
}

async function publish(tag: string, file: string) {
  const commit = await headCommit();
  const { version, distTag, isPublished } = planOf(tag, commit, await askNpm());
  if (isPublished) console.log(`${version} is on npm already.`);
  else {
    const { exitCode, stderr } =
      await $`npm publish ${file} --access public --tag ${distTag}`.nothrow();
    // An earlier try may have got through before npm shows it; whose it is comes out below.
    const isTaken =
      /previously published|cannot publish over|E409|EPUBLISHCONFLICT/i.test(
        stderr.toString(),
      );
    if (exitCode !== 0 && !isTaken) process.exit(exitCode);
  }
  if (!(await waitFor(() => isServed(version), 15)))
    throw new Refused(
      `npm does not show ${version} after 15 minutes. Run the failed jobs again later; nothing is published twice.`,
    );
  planOf(tag, commit, await askNpm());
  console.log(`${version} is on npm as ${distTag}.`);
}

if (import.meta.main) {
  const [what, tag, file] = process.argv.slice(2);
  try {
    if (what === "plan" && tag !== undefined) await plan(tag);
    else if (what === "publish" && tag !== undefined && file !== undefined)
      await publish(tag, file);
    else
      throw new Refused(
        "Usage: mise run release plan <tag> | publish <tag> <file>",
      );
  } catch (error) {
    if (!(error instanceof Refused)) throw error;
    console.error(
      `${process.env["GITHUB_ACTIONS"] === undefined ? "" : "::error::"}${error.message}`,
    );
    process.exit(1);
  }
}
