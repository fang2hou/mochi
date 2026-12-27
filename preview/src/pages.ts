import type { LazyModule } from "../../registry/ui/lazy-module";
import { demos, type Demo } from "./demos";
import { pageCode } from "./page-code";

export type PartView = "samples" | "props";

export const viewOf = (part: string | undefined): PartView =>
  part === "props" ? "props" : "samples";

export type Page =
  | { readonly kind: "opening" | "tokens" | "chat" }
  | { readonly kind: "part"; readonly demo: Demo; readonly view: PartView };

export const chatCode = pageCode(
  () => import("./chat-page"),
  "chat",
  "chat-expenses",
  "chat-supplier",
  "chat-trip",
  "chat-meeting",
  "chat-shopping",
  "chat-proposal",
);

export const propsCode = pageCode(() => import("./props-view"));

export function pageOf(route: string): Page {
  const [name, view] = route.split("/");
  if (name === "tokens" || name === "chat") return { kind: name };
  const demo = demos.find((each) => each.name === name);
  return demo === undefined
    ? { kind: "opening" }
    : { kind: "part", demo, view: viewOf(view) };
}

// The same for all places within one page, whose address leads there without another page.
export function pageName(route: string): string {
  const page = pageOf(route);
  return page.kind === "part"
    ? `${page.demo.name}${page.view === "props" ? "/props" : ""}`
    : page.kind === "opening"
      ? ""
      : page.kind;
}

function codesOf(page: Page): readonly LazyModule<unknown>[] {
  if (page.kind === "chat") return [chatCode];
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
