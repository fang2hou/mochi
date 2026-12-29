// The files of earlier builds by the day on which a publish replaced them.
export type EarlierFiles = Readonly<Record<string, string>>;

export interface Room {
  readonly files: number;
  readonly bytes: number;
}

// The host takes 1 GB and is slow to bring many files live; the present build counts too.
export const siteLimit: Room = { files: 15_000, bytes: 250_000_000 };

const daysKept = 14;
const dayMs = 24 * 60 * 60 * 1000;

// A tab that is still open, or an index from a cache, asks for the files of the build it came with. What one publish
// replaced stays or goes as a whole, the latest first, for a build with gaps helps nobody.
export function filesToKeep(
  // The size of each published file.
  published: ReadonlyMap<string, number>,
  built: ReadonlySet<string>,
  earlier: EarlierFiles,
  now: Date,
  room: Room,
): EarlierFiles {
  const replacedAt = Map.groupBy(
    [...published.keys()].filter((file) => !built.has(file)),
    (file) => earlier[file] ?? now.toISOString(),
  );
  const kept: Record<string, string> = {};
  let { files: filesLeft, bytes: bytesLeft } = room;
  for (const [replaced, files] of [...replacedAt].sort(
    ([a], [b]) => Date.parse(b) - Date.parse(a),
  )) {
    filesLeft -= files.length;
    for (const file of files) bytesLeft -= published.get(file) ?? 0;
    const isOld = now.getTime() - Date.parse(replaced) > daysKept * dayMs;
    if (isOld || filesLeft < 0 || bytesLeft < 0) break;
    for (const file of files) kept[file] = replaced;
  }
  return kept;
}
