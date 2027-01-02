import type { LazyModule } from "../../registry/ui/lazy-module";
import { chatCode } from "./chat-code";
import { demos, isScreen, type Demo } from "./demos";
import type { SiteSide } from "./groups";
import { pageCode } from "./page-code";

export type PartView = "samples" | "props";

export const viewOf = (part: string | undefined): PartView =>
  part === "props" ? "props" : "samples";

// `alone` is a screen that fills the window, without the frame of the site.
export type Page =
  | { readonly kind: "opening" | "tokens" | "chat" | "screens" }
  | { readonly kind: "part"; readonly demo: Demo; readonly view: PartView }
  | { readonly kind: "screen" | "alone"; readonly demo: Demo };

export const propsCode = pageCode(() => import("./props-view"));

export function pageOf(route: string): Page {
  const [name, view] = route.split("/");
  if (name === "tokens" || name === "chat" || name === "screens")
    return { kind: name };
  const demo = demos.find((each) => each.name === name);
  if (demo === undefined) return { kind: "opening" };
  return isScreen(demo)
    ? { kind: view === "alone" ? "alone" : "screen", demo }
    : { kind: "part", demo, view: viewOf(view) };
}

// The same for all places within one page, whose address leads there without another page.
export function pageName(route: string): string {
  const page = pageOf(route);
  if (page.kind === "opening") return "";
  if (page.kind === "screen") return page.demo.name;
  if (page.kind === "alone") return `${page.demo.name}/alone`;
  return page.kind === "part"
    ? `${page.demo.name}${page.view === "props" ? "/props" : ""}`
    : page.kind;
}

export const sideOf = (route: string): SiteSide =>
  ["chat", "screens", "screen", "alone"].includes(pageOf(route).kind)
    ? "screens"
    : "components";

function codesOf(page: Page): readonly LazyModule<unknown>[] {
  if (page.kind === "chat") return [chatCode];
  if (page.kind === "screen" || page.kind === "alone") return [page.demo.code];
  if (page.kind !== "part") return [];
  return page.view === "props" ? [page.demo.code, propsCode] : [page.demo.code];
}

export function codeFor(route: string): Promise<unknown> | undefined {
  const missing = codesOf(pageOf(route)).filter(
    (code) => code.loaded() === undefined,
  );
  return missing.length === 0
    ? undefined
    : Promise.all(missing.map((code) => code.preload()));
}
