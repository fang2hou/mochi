import { CalendarDays, FileText, Inbox, Plus, Star } from "lucide-react";
import { Button } from "../../../registry/ui/button";
import { Icon } from "../../../registry/ui/icon";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSearch,
} from "../../../registry/ui/sidebar";
import { describePart, yesOrNo } from "../description";

export default describePart(
  {
    component: "SidebarItem",
    code: '<SidebarItem icon={icon} trailing="{count}" current={current}>{children}</SidebarItem>',
    root: ".ui-sidebar__item",
    variants: {
      current: yesOrNo,
      state: ["rest", "hover", "pressed", "focus"],
    },
    width: 240,
    recognise: (element) => ({
      current: String(element.matches("[aria-current]")),
    }),
    render: ({ current }) => (
      <SidebarProvider>
        {/* What a row has from the list around it. */}
        <div
          style={
            {
              "--sidebar-row": "32px",
              "--sidebar-radius": "var(--radius-button)",
            } as object
          }
        >
          <SidebarItem icon={Inbox} trailing="12" current={current === "true"}>
            Inbox
          </SidebarItem>
        </div>
      </SidebarProvider>
    ),
    layers: {
      ".ui-sidebar__item": { width: "fixed", height: "fixed" },
      ".ui-sidebar__item > .ui-icon": { name: "icon", shown: "icon" },
      ".ui-sidebar__label": { text: "children" },
      ".ui-sidebar__trailing": { text: "count", shown: "count" },
    },
  },
  {
    component: "SidebarBranch",
    code: '<SidebarBranch icon={icon} label="{label}"><SidebarItem>…</SidebarItem></SidebarBranch>',
    root: ".ui-sidebar__item[aria-expanded]",
    variants: { open: yesOrNo, state: ["rest", "hover", "pressed", "focus"] },
    width: 240,
    recognise: (element) => ({
      open: String(element.matches('[aria-expanded="true"]')),
    }),
    render: ({ open }) => (
      <SidebarProvider>
        <div
          style={
            {
              "--sidebar-row": "32px",
              "--sidebar-radius": "var(--radius-button)",
            } as object
          }
        >
          <SidebarBranch icon={FileText} label="Guides" open={open === "true"}>
            <SidebarItem>First steps</SidebarItem>
          </SidebarBranch>
        </div>
      </SidebarProvider>
    ),
    layers: {
      ".ui-sidebar__item": { width: "fixed", height: "fixed" },
      ".ui-sidebar__item > .ui-icon:first-child": {
        name: "icon",
        shown: "icon",
      },
      ".ui-sidebar__label": { text: "label" },
    },
  },
  {
    component: "Sidebar",
    code: '<Sidebar><SidebarContent><SidebarGroup heading="…"><SidebarItem>…</SidebarItem></SidebarGroup></SidebarContent></Sidebar>',
    root: ".ui-sidebar",
    variants: {},
    width: 272,
    restsAfter: 600,
    // The button that clears the field is unseen while it is empty.
    sheet:
      "[data-cell] .ui-sidebar__search .ui-field-box__side--end { display: none !important; } [data-cell] .ui-sidebar .ui-sidebar__scroll { margin-block-start: 0 !important; } [data-cell] .ui-sidebar .ui-sidebar__content { padding-block-start: 0 !important; }",
    about:
      "The way through an app: a search field, groups of places and a foot. In a narrow window it is a drawer.",
    render: () => (
      <SidebarProvider>
        <Sidebar style={{ height: 420 }}>
          <SidebarHeader>Office</SidebarHeader>
          <SidebarSearch placeholder="Search" />
          <SidebarContent>
            <SidebarGroup>
              <SidebarItem icon={Inbox} trailing="12" current>
                Inbox
              </SidebarItem>
              <SidebarItem icon={CalendarDays}>Calendar</SidebarItem>
              <SidebarItem icon={FileText}>Documents</SidebarItem>
            </SidebarGroup>
            <SidebarGroup heading="Favorites">
              <SidebarItem icon={Star}>Quarterly plan</SidebarItem>
              <SidebarItem icon={Star}>Hiring notes</SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <Button tone="secondary" leading={<Icon icon={Plus} />}>
              New page
            </Button>
          </SidebarFooter>
        </Sidebar>
      </SidebarProvider>
    ),
    layers: {
      ".ui-sidebar": { width: "fixed", height: "fixed" },
      ".ui-sidebar__header": { name: "header", slot: "header" },
      ".ui-sidebar__search": { name: "search", shown: "search" },
      ".ui-sidebar__content": { height: "fill" },
      ".ui-sidebar__list": { name: "groups", slot: "children" },
      ".ui-sidebar__heading": { text: "heading" },
      ".ui-sidebar__footer": { name: "footer", slot: "footer" },
      ".ui-list-highlight--spare, .ui-list-highlight--hover": { skip: true },
      ".ui-list-highlight": { name: "ground of the chosen" },
    },
  },
);
