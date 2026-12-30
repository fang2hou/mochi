import { gunzipSync } from "node:zlib";

const block = 512;

const textIn = (header: Buffer, from: number, length: number) =>
  header.toString("utf8", from, from + length).replace(/\0[\s\S]*$/, "");

/** The files of a package as npm packs it, by their paths in it. */
export function filesOfPackage(
  packed: Uint8Array,
): ReadonlyMap<string, string> {
  const tar = gunzipSync(packed);
  const files = new Map<string, string>();
  for (let at = 0; at + block <= tar.length;) {
    const header = tar.subarray(at, at + block);
    const name = textIn(header, 0, 100);
    if (name === "") break;
    const size = Number.parseInt(textIn(header, 124, 12).trim(), 8) || 0;
    const isFile = ["0", ""].includes(textIn(header, 156, 1));
    const folder = textIn(header, 345, 155);
    const from = at + block;
    if (isFile)
      files.set(
        (folder === "" ? name : `${folder}/${name}`).replace(/^[^/]+\//, ""),
        tar.toString("utf8", from, from + size),
      );
    at = from + Math.ceil(size / block) * block;
  }
  return files;
}
