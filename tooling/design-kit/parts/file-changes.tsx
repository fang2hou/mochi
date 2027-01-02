import { FileChanges } from "../../../registry/ui/file-changes";
import { describePart, pressStates } from "../description";

const ignore = () => undefined;

const files = [
  {
    path: "reports/march.md",
    change: "edited" as const,
    added: 12,
    removed: 3,
  },
  { path: "reports/april.md", change: "added" as const, added: 40 },
  { path: "notes/draft.md", change: "deleted" as const, removed: 18 },
];

// The same places, said by the branch and not by each row, so that a row is one part at any depth.
const sheet = `
  [data-cell] .ui-file-changes { --added-letters: 3 !important; --removed-letters: 3 !important; }
  [data-cell] .ui-file-changes [data-lines] { display: flex; justify-content: flex-end; }
  [data-cell] .ui-file-changes__row[data-change] { padding-inline-start: 10px; height: 32px; align-items: center; line-height: var(--leading-note); }
  [data-cell] .ui-file-changes__branch .ui-file-changes__branch > li { padding-inline-start: 20px; }`;

const one = { edited: files[0]!, added: files[1]!, deleted: files[2]! };

export default describePart(
  {
    component: "FileChangesRow",
    page: "file-changes",
    code: "<FileChanges files={files} onOpenFile={open} />",
    root: ".ui-file-changes__row[data-change]",
    variants: {
      change: ["edited", "added", "deleted"],
      state: pressStates.filter((each) => each !== "disabled"),
    },
    width: 360,
    sheet,
    recognise: (element) => ({
      change: element.getAttribute("data-change") ?? "edited",
    }),
    render: ({ change }) => (
      <FileChanges
        files={[{ ...one[change as keyof typeof one], path: "march.md" }]}
        onOpenFile={ignore}
      />
    ),
    layers: {
      ".ui-file-changes__row": { width: "fixed" },
      "[class*='ui-collapsible']": { inPlace: true },
      ".ui-file-changes__start": { text: "name" },
      ".ui-file-changes__start + span": { text: "ending" },
      "[data-lines='added']": { text: "added", width: "fixed" },
      "[data-lines='removed']": { text: "removed", width: "fixed" },
    },
  },
  {
    component: "FileChanges",
    code: "<FileChanges files={files} onOpenFile={open} />",
    root: ".ui-file-changes",
    variants: {},
    width: 360,
    sheet,
    render: () => <FileChanges files={files} onOpenFile={ignore} />,
    layers: {
      ".ui-file-changes": { width: "fixed" },
      "[class*='ui-collapsible']": { inPlace: true },
      ".ui-file-changes__title": { text: "title" },
      ".ui-file-changes > .ui-file-changes__branch": {
        name: "files",
        slot: "files",
      },
    },
  },
);
