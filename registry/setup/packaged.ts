// The parts as they lie in the npm package, so that neither git nor GitHub is needed. A later version compares the copies
// of a project with the version they came from, which npm still has.
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { packageName } from "./command";
import { type Library, partsFolder } from "./library";
import { filesOfPackage } from "./tarball";

export interface Edition {
  readonly version: string;
  readonly commit: string;
  readonly date: string;
  readonly textAt: (path: string) => string | undefined;
  readonly parts: readonly string[];
}

interface Manifest {
  readonly version: string;
  readonly source?: { readonly commit: string; readonly date: string };
}

function editionOf(
  textAt: (path: string) => string | undefined,
): Edition | undefined {
  const { version, source } = JSON.parse(
    textAt("package.json") ?? "{}",
  ) as Manifest;
  if (source === undefined) return undefined;
  const { items } = JSON.parse(textAt("registry.json") ?? '{"items":[]}') as {
    readonly items: readonly {
      readonly files?: readonly { readonly path: string }[];
    }[];
  };
  const parts = items.flatMap(({ files = [] }) =>
    files.flatMap(({ path }) =>
      path.startsWith(`${partsFolder}/`)
        ? [path.slice(partsFolder.length + 1)]
        : [],
    ),
  );
  return { version, ...source, textAt, parts: [...new Set(parts)] };
}

/** What came along with this script; nothing where it was fetched from the site or runs in the repository. */
export const ownEdition = (
  folder = dirname(fileURLToPath(import.meta.url)),
): Edition | undefined =>
  editionOf((path) => {
    const file = join(folder, path);
    return existsSync(file) ? readFileSync(file, "utf8") : undefined;
  });

/** An earlier version from npm, or nothing where it cannot be had. */
export async function editionFromNpm(
  version: string,
): Promise<Edition | undefined> {
  const registry =
    process.env["npm_config_registry"] ?? "https://registry.npmjs.org/";
  try {
    const about = await fetch(
      new URL(
        `${packageName.replace("/", "%2f")}/${version}`,
        registry.replace(/\/*$/, "/"),
      ),
    );
    const { dist } = (await about.json()) as {
      readonly dist: { readonly tarball: string; readonly integrity: string };
    };
    const packed = new Uint8Array(
      await (await fetch(dist.tarball)).arrayBuffer(),
    );
    const sum = createHash("sha512").update(packed).digest("base64");
    if (dist.integrity !== `sha512-${sum}`) return undefined;
    const files = filesOfPackage(packed);
    return editionOf((path) => files.get(path));
  } catch {
    return undefined;
  }
}

export function libraryOf(own: Edition, earlier?: Edition): Library {
  const editions = [own, ...(earlier === undefined ? [] : [earlier])];
  const at = (commit: string) =>
    editions.find((edition) => edition.commit === commit);
  const idOf = ({ commit }: Edition, name: string) => `${commit}:${name}`;
  const names = new Set(editions.flatMap(({ parts }) => parts));
  const read = (ids: Iterable<string>) =>
    new Map(
      [...ids].map((id) => {
        const [commit = "", name = ""] = id.split(":");
        return [id, at(commit)?.textAt(`${partsFolder}/${name}`) ?? ""];
      }),
    );
  return {
    version: own.version,
    commit: own.commit,
    date: own.date,
    filesAt: (commit) => {
      const edition = at(commit);
      return new Map(edition?.parts.map((name) => [name, idOf(edition, name)]));
    },
    history: new Map(
      [...names].map((name) => [
        name,
        editions
          .filter(({ parts }) => parts.includes(name))
          .map((edition) => ({
            id: idOf(edition, name),
            commit: edition.commit,
          })),
      ]),
    ),
    has: (commit) => at(commit) !== undefined,
    dateOf: (commit) => at(commit)?.date ?? own.date,
    // Asked only about changes from before there was a page of them, and no version is that old.
    subjectsTo: () => "",
    read,
    textAt: (commit, path) => at(commit)?.textAt(path),
    close: () => {},
  };
}
