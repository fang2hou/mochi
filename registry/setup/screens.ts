// The whole screens: one file for each, in a folder of its own beside the components of the app. It belongs to the app
// from the moment it is there, so no later version changes it.
import { dirname, relative } from "node:path";

/** The parts as a screen names them in the registry, in the form that the shadcn CLI puts right as well. */
export const partsAlias = "@/registry/mochi/ui/";

const place = "@components/";

export const isScreenFile = (target: string) => target.startsWith(place);

export const screenFileIn = (components: string, target: string) =>
  `${components}/${target.slice(place.length)}`;

export const screenTarget = (name: string) =>
  `${place}screens/${name}/${name}.tsx`;

export function withPartsAt(code: string, file: string, parts: string): string {
  const way = relative(dirname(file), parts).replaceAll("\\", "/");
  return code.replaceAll(
    `"${partsAlias}`,
    `"${way.startsWith(".") ? way : `./${way}`}/`,
  );
}

/** The name of the component that is the screen. */
export const componentIn = (code: string) =>
  /^export function (\w+)/m.exec(code)?.[1] ?? "";
