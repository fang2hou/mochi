import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "../../../registry/ui/breadcrumb";
import { describePart, pressStates } from "../description";

// The first level has no arrow, which an item alone shows. Its name keeps its room as every other one does, and the
// page's line is that of its letters with room around it.
const alone = `
  [data-cell] [data-item] .ui-breadcrumb__item[data-first] > .ui-breadcrumb__arrow { display: inline-block !important; }
  [data-cell] .ui-breadcrumb__item > .ui-breadcrumb__name { margin-inline-start: 0 !important; }
  [data-cell] .ui-breadcrumb__page { line-height: var(--leading-body) !important; padding-block: calc((28px - var(--leading-body)) / 2) !important; }`;

export default describePart(
  {
    component: "BreadcrumbItem",
    code: '<BreadcrumbItem><BreadcrumbLink href="…">{children}</BreadcrumbLink></BreadcrumbItem>',
    root: ".ui-breadcrumb__item:not([data-more])",
    variants: {
      current: ["false", "true"],
      state: pressStates,
    },
    omit: ({ current, state }) => current === "true" && state !== "rest",
    target: ".ui-breadcrumb__name",
    sheet: alone,
    recognise: (element) => ({
      current: String(element.querySelector(".ui-breadcrumb__page") !== null),
    }),
    render: ({ current, state }) => (
      <div data-item="">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              {current === "true" ? (
                <BreadcrumbPage>Meetings</BreadcrumbPage>
              ) : (
                <BreadcrumbLink
                  href="#meetings"
                  aria-disabled={state === "disabled"}
                >
                  Meetings
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    ),
    layers: {
      ".ui-breadcrumb__arrow": { name: "arrow", shown: "arrow" },
      ".ui-breadcrumb__name": { text: "children" },
    },
  },
  {
    component: "Breadcrumb",
    code: "<Breadcrumb><BreadcrumbList><BreadcrumbItem>…</BreadcrumbItem></BreadcrumbList></Breadcrumb>",
    root: ".ui-breadcrumb",
    sheet: alone,
    variants: { folded: ["false", "true"] },
    restsAfter: 500,
    about:
      "The way to the page one is on. What does not fit folds in the middle into a menu.",
    render: ({ folded }) => (
      <div style={{ width: folded === "true" ? 340 : 480 }}>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#home">Workspace</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="#teams">Teams</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="#sales">Sales</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>Quarterly plan</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    ),
    layers: {
      ".ui-breadcrumb": { width: "fixed" },
      ".ui-breadcrumb__list": {
        name: "levels",
        slot: "children",
        width: "hug",
      },
      ".ui-breadcrumb__item:last-child": { width: "fixed" },
    },
  },
);
