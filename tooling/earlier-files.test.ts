import { expect, test } from "bun:test";
import { filesToKeep } from "./earlier-files";

const now = new Date("2026-03-20T00:00:00.000Z");
const today = now.toISOString();
const recent = "2026-03-10T00:00:00.000Z";
const older = "2026-03-09T00:00:00.000Z";
const ample = { files: 100, bytes: 1000 };
const sized = (...files: readonly string[]) =>
  new Map(files.map((file) => [file, 10]));

test("a file that the new build lacks stays for two weeks from then on", () => {
  expect(
    filesToKeep(
      sized("same.js", "gone.js", "recent.js", "old.js"),
      new Set(["same.js", "new.js"]),
      { "recent.js": recent, "old.js": "2026-03-01T00:00:00.000Z" },
      now,
      ample,
    ),
  ).toEqual({ "gone.js": today, "recent.js": recent });
});

test("a file that has come back is no longer an earlier one", () => {
  expect(
    filesToKeep(
      sized("a.js"),
      new Set(["a.js"]),
      { "a.js": "2026-01-01" },
      now,
      ample,
    ),
  ).toEqual({});
});

test("the limit wins over the age, and the latest builds stay whole", () => {
  const keptIn = (files: number, bytes: number) =>
    Object.keys(
      filesToKeep(
        sized("older.js", "recent-1.js", "recent-2.js", "gone.js"),
        new Set(),
        { "older.js": older, "recent-1.js": recent, "recent-2.js": recent },
        now,
        { files, bytes },
      ),
    );
  expect(keptIn(3, 1000)).toEqual(["gone.js", "recent-1.js", "recent-2.js"]);
  expect(keptIn(2, 1000)).toEqual(["gone.js"]);
  expect(keptIn(100, 30)).toEqual(["gone.js", "recent-1.js", "recent-2.js"]);
  expect(keptIn(100, 29)).toEqual(["gone.js"]);
});
