import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "../../../registry/ui/menubar";
import { describePart } from "../description";

export default describePart(
  {
    component: "MenubarTrigger",
    code: "<MenubarTrigger>{children}</MenubarTrigger>",
    root: ".ui-menubar__trigger",
    variants: {
      state: ["rest", "hover", "pressed", "focus", "open", "disabled"],
    },
    marks: ({ state }): Record<string, string> =>
      state === "open" ? { "data-popup-open": "" } : {},
    recognise: (element) => ({
      state: element.matches("[data-popup-open]")
        ? "open"
        : element.matches("[data-disabled]")
          ? "disabled"
          : "rest",
    }),
    render: ({ state }) => (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger disabled={state === "disabled"}>File</MenubarTrigger>
        </MenubarMenu>
      </Menubar>
    ),
    // The button centres its words, which the file says by a row.
    sheet:
      "[data-cell] .ui-menubar__trigger { display: inline-flex; align-items: center; }",
    layers: { ".ui-menubar__trigger": { text: "children" } },
  },
  {
    component: "Menubar",
    code: "<Menubar><MenubarMenu><MenubarTrigger>…</MenubarTrigger><MenubarContent>…</MenubarContent></MenubarMenu></Menubar>",
    root: ".ui-menubar",
    variants: {},
    about:
      "The commands of an app in a row of menus. A menu below a trigger is a MenuContent.",
    render: () => (
      <Menubar>
        {["File", "Edit", "View", "Insert"].map((name) => (
          <MenubarMenu key={name}>
            <MenubarTrigger>{name}</MenubarTrigger>
          </MenubarMenu>
        ))}
      </Menubar>
    ),
    layers: { ".ui-menubar": { slot: "children" } },
  },
);
