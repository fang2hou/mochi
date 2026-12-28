import { BookOpen, FileText, Users } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../../registry/ui/navigation-menu";
import { PortalHost } from "../../../registry/ui/portal-host";
import { describePart, pressStates, yesOrNo } from "../description";

const inPlace = `
  [data-cell] .ui-navigation-menu__popup { width: max-content !important; height: auto !important; }
  [data-cell] .ui-navigation-menu__viewport { overflow: visible !important; }`;

export default describePart(
  {
    component: "NavigationName",
    code: "<NavigationMenuTrigger>{children}</NavigationMenuTrigger>",
    root: ".ui-navigation-menu__name",
    variants: {
      kind: ["trigger", "link"],
      state: ["rest", "hover", "pressed", "focus", "open", "current"],
    },
    omit: ({ kind, state }) =>
      (kind === "link" && state === "open") ||
      (kind === "trigger" && state === "current"),
    marks: ({ state }): Record<string, string> =>
      state === "open"
        ? { "data-popup-open": "" }
        : state === "current"
          ? { "aria-current": "page" }
          : {},
    recognise: (element) => ({
      kind:
        element.querySelector(".ui-navigation-menu__chevron") === null
          ? "link"
          : "trigger",
      state: element.matches("[data-popup-open]")
        ? "open"
        : element.matches("[aria-current]")
          ? "current"
          : "rest",
    }),
    render: ({ kind }) => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            {kind === "trigger" ? (
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            ) : (
              <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
            )}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
    layers: {
      ".ui-navigation-menu__name": { text: "children" },
      ".ui-navigation-menu__chevron": { name: "arrow" },
    },
  },
  {
    component: "NavigationMenuLink",
    code: '<NavigationMenuLink icon={icon} description="{description text}" href="…">{children}</NavigationMenuLink>',
    root: ".ui-navigation-menu__link",
    variants: { description: yesOrNo, state: pressStates },
    omit: ({ state }) => state === "disabled",
    width: 264,
    recognise: (element) => ({
      description: String(
        element.querySelector(".ui-navigation-menu__description") !== null,
      ),
    }),
    render: ({ description }, cell) => (
      <PortalHost container={cell}>
        <NavigationMenu value="help">
          <NavigationMenuList>
            <NavigationMenuItem value="help">
              <NavigationMenuTrigger>Help</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink
                  href="#guides"
                  icon={BookOpen}
                  description={
                    description === "true"
                      ? "Steps for common tasks"
                      : undefined
                  }
                >
                  Guides
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </PortalHost>
    ),
    sheet: inPlace,
    restsAfter: 500,
    layers: {
      ".ui-navigation-menu__link": { width: "fixed" },
      ".ui-navigation-menu__link > .ui-icon": { name: "icon", shown: "icon" },
      ".ui-navigation-menu__title": { text: "children" },
      ".ui-navigation-menu__description": { text: "description text" },
    },
  },
  {
    component: "NavigationMenuContent",
    code: "<NavigationMenuContent columns={columns}>…</NavigationMenuContent>",
    root: ".ui-navigation-menu__popup",
    variants: { columns: ["1", "2"] },
    sheet: inPlace,
    restsAfter: 500,
    render: ({ columns }, cell) => (
      <PortalHost container={cell}>
        <NavigationMenu value="help">
          <NavigationMenuList>
            <NavigationMenuItem value="help">
              <NavigationMenuTrigger>Help</NavigationMenuTrigger>
              <NavigationMenuContent columns={Number(columns)}>
                <NavigationMenuLink
                  href="#guides"
                  icon={BookOpen}
                  description="Steps for common tasks"
                >
                  Guides
                </NavigationMenuLink>
                <NavigationMenuLink
                  href="#templates"
                  icon={FileText}
                  description="Start from a ready page"
                >
                  Templates
                </NavigationMenuLink>
                <NavigationMenuLink
                  href="#community"
                  icon={Users}
                  description="Ask other teams"
                >
                  Community
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </PortalHost>
    ),
    layers: {
      ".ui-navigation-menu__popup": { width: "fixed" },
      ".ui-navigation-menu__links": { name: "links", slot: "children" },
      ".ui-navigation-menu__link": { width: "fixed" },
    },
  },
  {
    component: "NavigationMenu",
    code: "<NavigationMenu><NavigationMenuList><NavigationMenuItem>…</NavigationMenuItem></NavigationMenuList></NavigationMenu>",
    root: ".ui-navigation-menu",
    variants: {},
    width: 480,
    restsAfter: 500,
    about:
      "The head of a site: names in a row, some of which open a panel of links.",
    render: () => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Help</NavigationMenuTrigger>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
    layers: {
      ".ui-navigation-menu": { width: "fixed" },
      ".ui-navigation-menu__list": {
        name: "names",
        slot: "children",
        width: "hug",
      },
    },
  },
);
