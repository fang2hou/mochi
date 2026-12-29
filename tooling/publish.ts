import { $ } from "bun";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { brand } from "./brand";
import { type EarlierFiles, filesToKeep, siteLimit } from "./earlier-files";
import { cleanTree, hasPassed } from "./passed-trees";
import { writeSetup } from "./setup-package";

const root = join(import.meta.dir, "..");
const site = join(root, "preview/dist");
const branch = "gh-pages";
const record = "earlier-files.json";
// GitHub Pages reads the domain of the site from this file; a publish without it takes the domain away.
const domainFile = "CNAME";
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");

function stop(reason: string): never {
  console.error(reason);
  process.exit(1);
}

const git = (...given: readonly string[]) => $`git ${given}`.cwd(root);
const blobOf = async (content: string) =>
  (
    await $`git hash-object -w --stdin < ${new Response(content)}`
      .cwd(root)
      .text()
  ).trim();
const isClean = async () =>
  (await git("status", "--porcelain").text()).trim() === "";

if (args.some((each) => each !== "--dry-run"))
  stop("Usage: mise run publish [--dry-run]");
if (!(await isClean())) stop("The tree has changes; commit them first.");
await git("fetch", "--quiet", "origin", "main");
const head = (await git("rev-parse", "HEAD").text()).trim();
const main = (await git("rev-parse", "FETCH_HEAD").text()).trim();
if (head !== main) stop("The site is built from the commit of origin/main.");

const tree = await cleanTree();
if (await hasPassed(tree)) {
  console.log(`Tree ${tree?.slice(0, 8)} has passed the whole check already.`);
  await $`mise run build`.cwd(root);
} else await $`mise run check`.cwd(root);
if (!(await isClean())) stop("The build changed files of the tree.");
await writeSetup(site);

await git("fetch", "--quiet", "origin", branch);
const published = (await git("rev-parse", "FETCH_HEAD").text()).trim();
const filesOf = async (tree: string, ...paths: readonly string[]) =>
  new Map(
    (await git("ls-tree", "-r", "-l", tree, ...paths).text())
      .trim()
      .split("\n")
      .map((line) => {
        const [entry = "", file = ""] = line.split("\t");
        const [, , blob = "", bytes] = entry.split(/ +/);
        return [file, { blob, bytes: Number(bytes) }] as const;
      }),
  );
const bytesOf = (files: Awaited<ReturnType<typeof filesOf>>) =>
  files.values().reduce((sum, { bytes }) => sum + bytes, 0);
const earlierAssets = await filesOf(published, "assets/");
const recorded = await git("show", `${published}:${record}`).nothrow().quiet();
const earlier = (
  recorded.exitCode === 0 ? recorded.json() : {}
) as EarlierFiles;

const scratch = await mkdtemp(join(tmpdir(), "mochi-site-"));
try {
  // An index of its own, so neither the tree nor what is staged in it is touched.
  const ofSite = (...given: readonly string[]) =>
    $`git --work-tree=${site} -c core.autocrlf=false ${given}`
      .cwd(site)
      .env({ ...process.env, GIT_INDEX_FILE: join(scratch, "index") });
  await ofSite("add", "--all", "--force", ".", ":(exclude,glob)**/.DS_Store");
  const built = await filesOf((await ofSite("write-tree").text()).trim());
  const kept = filesToKeep(
    new Map([...earlierAssets].map(([file, { bytes }]) => [file, bytes])),
    new Set(built.keys()),
    earlier,
    new Date(),
    {
      files: siteLimit.files - built.size,
      bytes: siteLimit.bytes - bytesOf(built),
    },
  );
  const added = [
    ...Object.keys(kept).map((file) => [earlierAssets.get(file)?.blob, file]),
    [await blobOf(JSON.stringify(kept, null, 2)), record],
    [await blobOf(`${new URL(brand.site).hostname}\n`), domainFile],
  ].map(([blob, file]) => `100644 ${blob}\t${file}\n`);
  await $`git update-index --add --index-info < ${new Response(added.join(""))}`
    .cwd(root)
    .env({ ...process.env, GIT_INDEX_FILE: join(scratch, "index") });
  const tree = (await ofSite("write-tree").text()).trim();
  const source = (await git("rev-parse", "--short", head).text()).trim();
  const message = `chore: publish the preview of ${source}`;
  const commit = (await git("commit-tree", tree, "-m", message).text()).trim();
  const all = await filesOf(commit);
  console.log(
    `${commit}  ${message}, ${all.size} files of ${Math.round(bytesOf(all) / 1e6)} MB, ${Object.keys(kept).length} of them from earlier builds`,
  );
  if (dryRun) console.log(`Dry run: ${branch} was not pushed.`);
  // The hook would check once more what has just been checked.
  else
    await git(
      "push",
      "--no-verify",
      "--force",
      "origin",
      `${commit}:refs/heads/${branch}`,
    );
} finally {
  await rm(scratch, { recursive: true, force: true });
}
