import { partsReader } from "../preview/part-props";
import type { PropNotes } from "../preview/prop-notes";
import type { PropEntry } from "../preview/src/part-entry";
import { formerFiles } from "./former-names";

interface Found extends PropEntry {
  readonly file: string;
  readonly part: string;
}

function propsIn(files: ReadonlyMap<string, string>): readonly Found[] {
  const { partsOf } = partsReader(files);
  const former = formerFiles(files);
  return [...files.keys()]
    .filter((file) => /(?<!\.test)\.tsx$/.test(file))
    .filter((file) => !former.has(file.replace(/\.tsx$/, "")))
    .flatMap((file) =>
      partsOf(file).flatMap(({ name, props }) =>
        props.map((prop) => ({ ...prop, file, part: name })),
      ),
    );
}

// The props nobody has explained in a comment of the form `/** … */` beside them.
export const unexplainedProps = (
  files: ReadonlyMap<string, string>,
): readonly string[] =>
  propsIn(files)
    .filter(({ note }) => note === undefined)
    .map(
      ({ file, name, part }) =>
        `registry/ui/${file}: \`${name}\` of ${part} needs a /** sentence */ on what it does`,
    );

const codeIn = (note: string) =>
  [...new Set(note.match(/`[^`]+`/g))].sort().join(" ");

// The sentences on props that a language lacks, no longer needs, or has with other code in them.
export function propNoteProblems(
  files: ReadonlyMap<string, string>,
  notes: PropNotes,
): readonly string[] {
  const places = new Map(
    propsIn(files).map(({ part, name, note = "" }) => [
      note,
      `${part}.${name}`,
    ]),
  );
  return [
    ...[...places].flatMap(([note, place]) => {
      const words = notes[note];
      if (words === undefined) return [`${place} is missing: “${note}”`];
      return codeIn(words) === codeIn(note)
        ? []
        : [`${place} has other code in it than “${note}”`];
    }),
    ...Object.keys(notes)
      .filter((note) => !places.has(note))
      .map((note) => `belongs to no prop: “${note}”`),
  ];
}
