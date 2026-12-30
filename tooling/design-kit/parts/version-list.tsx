import { VersionList } from "../../../registry/ui/version-list";
import { describePart } from "../description";

const ignore = () => undefined;
const at = Date.UTC(2026, 2, 12, 14, 20);

const versions = [
  {
    id: "3",
    name: "Shorter opening",
    at,
    byAgent: true,
    extent: "4 pages, 7 places",
  },
  {
    id: "2",
    name: "After review",
    at: at - 3_600_000,
    extent: "1 page, 2 places",
  },
  { id: "1", name: "First draft", at: at - 86_400_000 },
];

export default describePart(
  {
    component: "VersionListItem",
    page: "version-list",
    code: "<VersionList versions={versions} shown={shown} onShow={show} onReturn={restore} />",
    // An earlier version is one only below the newest, which the stage leaves out of sight.
    root: "li:not([data-beside] li:first-child) > .ui-version-list__item",
    sheet: `[data-cell] [data-beside] li:first-child { display: none; }`,
    variants: {
      version: ["current", "other", "shown"],
      state: ["rest", "hover", "focus"],
    },
    omit: ({ version, state }) => version !== "other" && state === "focus",
    width: 320,
    target: ".ui-version-list__item",
    recognise: (element) => ({
      version: element.hasAttribute("data-current")
        ? "current"
        : element.hasAttribute("data-shown")
          ? "shown"
          : "other",
    }),
    render: ({ version }) => (
      <VersionList
        versions={versions.slice(0, version === "current" ? 1 : 2)}
        {...(version !== "current" && { "data-beside": true })}
        shown={version === "shown" ? "2" : "none"}
        onShow={ignore}
      />
    ),
    layers: {
      ".ui-version-list__item": { width: "fixed" },
      ".ui-version-list__name > span": { text: "name" },
      ".ui-version-list__time": { text: "time" },
      ".ui-version-list__extent": { text: "extent", shown: "extent" },
    },
  },
  {
    component: "VersionList",
    code: "<VersionList versions={versions} shown={shown} onShow={show} onReturn={restore} />",
    root: ".ui-version-list",
    variants: {},
    width: 320,
    render: () => (
      <VersionList
        versions={versions}
        shown="2"
        onShow={ignore}
        onReturn={ignore}
      />
    ),
    layers: {
      ".ui-version-list": { width: "fixed" },
      ".ui-version-list__versions": { slot: "versions" },
    },
  },
);
