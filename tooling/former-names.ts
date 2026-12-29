// The files that carry on a former name, known by the mark of all they export:
// /** @deprecated Use `Select` of `select`, with `options`. */
export interface FormerName {
  readonly name: string;
  readonly instead: string;
}

const marked =
  /\/\*\* @deprecated ([^*]+?) \*\/\s*export (?:function (\w+)|\{([^}]*)\} from)/g;
const exported = /^export (?:async )?(?:function|const|class|\{|\*)/gm;

/** Nothing for a file with anything in it that is not a former name. */
export function formerNamesIn(source: string): readonly FormerName[] {
  const former = [...source.matchAll(marked)];
  if (former.length < [...source.matchAll(exported)].length) return [];
  return former.flatMap(([, instead = "", name, list]) =>
    name === undefined
      ? (list ?? "")
          .split(",")
          .map((each) => each.trim())
          .filter((each) => /^[A-Z]/.test(each))
          .map((each) => ({ name: each, instead }))
      : [{ name, instead }],
  );
}

export function formerFiles(
  files: ReadonlyMap<string, string>,
): ReadonlyMap<string, readonly FormerName[]> {
  return new Map(
    [...files].flatMap(([file, source]) => {
      const names = /\.tsx?$/.test(file) ? formerNamesIn(source) : [];
      return names.length === 0
        ? []
        : [[file.replace(/\.tsx?$/, ""), names] as const];
    }),
  );
}

/** Names a use of a former file, which only the code of a project may import. */
export function formerUses(
  sources: ReadonlyMap<string, string>,
  former: ReadonlyMap<string, readonly FormerName[]>,
): readonly string[] {
  return [...sources].flatMap(([path, source]) =>
    [...source.matchAll(/from "(?:\.\/|(?:\.\.\/)+registry\/ui\/)([\w-]+)"/g)]
      .filter(([, name = ""]) => former.has(name))
      .map(([, name = ""]) => {
        const instead = former.get(name)?.[0]?.instead ?? "";
        return `${path}: ./${name} is a former name. ${instead}`;
      }),
  );
}

export const formerTable = (
  former: ReadonlyMap<string, readonly FormerName[]>,
): string =>
  [
    "| Former name | Its file | Now |",
    "| --- | --- | --- |",
    ...[...former]
      .flatMap(([file, names]) =>
        names.map(
          ({ name, instead }) => `| \`${name}\` | \`${file}\` | ${instead} |`,
        ),
      )
      .sort(),
  ].join("\n");
