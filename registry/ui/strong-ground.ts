import { classes } from "./part";
import "./strong-ground.css";

export type Emphasis = "quiet" | "strong";

export const strongGround = "ui-strong-ground";

// Ink and red are dark on either side of the page, so what lies on them takes the class `dark`.
export const isDeepGround = (tone: string) =>
  tone === "warning" || tone === "danger";

export const insideStrongGround = (tone: string) =>
  classes("ui-strong-ground__inside", isDeepGround(tone) && "dark");
