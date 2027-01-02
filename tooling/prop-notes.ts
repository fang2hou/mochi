import { partsReader } from "../preview/part-props";
import { formerFiles } from "./former-names";

// The props nobody has explained in a comment of the form `/** … */` beside them.
export function unexplainedProps(
  files: ReadonlyMap<string, string>,
): readonly string[] {
  const { partsOf } = partsReader(files);
  const former = formerFiles(files);
  return [...files.keys()]
    .filter((file) => /(?<!\.test)\.tsx$/.test(file))
    .filter((file) => !former.has(file.replace(/\.tsx$/, "")))
    .flatMap((file) =>
      partsOf(file).flatMap(({ name, props }) =>
        props
          .filter(({ from, note }) => from === undefined && note === undefined)
          .map(
            (prop) =>
              `registry/ui/${file}: \`${prop.name}\` of ${name} needs a /** sentence */ on what it does`,
          ),
      ),
    );
}
