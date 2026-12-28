export type Refusal = "tooLarge" | "wrongKind" | "onlyOne";

export interface FileLimits {
  readonly accept?: string | undefined;
  readonly maxBytes?: number | undefined;
  readonly multiple?: boolean | undefined;
}

const kindsIn = (accept: string): readonly string[] =>
  accept
    .split(",")
    .map((kind) => kind.trim().toLowerCase())
    .filter((kind) => kind !== "");

type FileFacts = Pick<File, "name" | "type" | "size">;

// As the browser reads `accept`, which it keeps to in its own window alone and not for what is dropped.
export function isAccepted(
  { name, type }: Pick<File, "name" | "type">,
  accept = "",
): boolean {
  const kinds = kindsIn(accept);
  return (
    kinds.length === 0 ||
    kinds.some((kind) =>
      kind.startsWith(".")
        ? name.toLowerCase().endsWith(kind)
        : kind.endsWith("/*")
          ? type.toLowerCase().startsWith(kind.slice(0, -1))
          : type.toLowerCase() === kind,
    )
  );
}

export interface SortedFiles<Each> {
  readonly taken: readonly Each[];
  readonly refused: readonly { readonly file: Each; readonly why: Refusal }[];
}

export function sortFiles<Each extends FileFacts>(
  files: readonly Each[],
  { accept, maxBytes = Infinity, multiple = false }: FileLimits,
): SortedFiles<Each> {
  const taken: Each[] = [];
  const refused: { file: Each; why: Refusal }[] = [];
  for (const file of files)
    if (!isAccepted(file, accept)) refused.push({ file, why: "wrongKind" });
    else if (file.size > maxBytes) refused.push({ file, why: "tooLarge" });
    else if (!multiple && taken.length > 0)
      refused.push({ file, why: "onlyOne" });
    else taken.push(file);
  return { taken, refused };
}

export type MediaKind = "image" | "audio" | "video";

const isMedia = (kind: string): kind is MediaKind =>
  ["image", "audio", "video"].includes(kind);

// What `accept` takes in words: PDF for .pdf and application/pdf, and a name for all pictures. What has no short name is
// left out.
export function namesOfKinds(
  accept: string | undefined,
  media: Readonly<Record<MediaKind, string>>,
): readonly string[] {
  const names = kindsIn(accept ?? "").flatMap((kind) => {
    const [main = "", own = ""] = kind.split("/");
    if (own === "*") return isMedia(main) ? [media[main]] : [];
    const short = kind.startsWith(".") ? kind.slice(1) : own;
    return /^[a-z0-9]{2,5}$/.test(short) ? [short.toUpperCase()] : [];
  });
  return [...new Set(names)];
}
