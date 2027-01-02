import { createLucideIcon, type LucideIcon } from "lucide-react";
import { AgentFilledIcon } from "./agent-icons";
import { Icon, type IconSize } from "./icon";
import { classes } from "./part";
import "./state-sign.css";

export type StateTone =
  "neutral" | "info" | "success" | "warning" | "danger" | "ai";

// Filled, on Lucide's grid. Each has an outline of its own, for a colour alone tells nobody anything, and its letter is a
// hole that shows the ground.
export const InfoSign = /* @__PURE__ */ createLucideIcon("info-sign", [
  [
    "path",
    {
      key: "sign",
      fill: "currentColor",
      fillRule: "evenodd",
      stroke: "none",
      d: "M2.25 12a9.75 9.75 0 1 0 19.5 0a9.75 9.75 0 1 0 -19.5 0ZM10.7 7.6a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0ZM10.95 11.4a1.05 1.05 0 0 1 2.1 0V16.6a1.05 1.05 0 0 1 -2.1 0Z",
    },
  ],
]);

export const SuccessSign = /* @__PURE__ */ createLucideIcon("success-sign", [
  [
    "path",
    {
      key: "sign",
      fill: "currentColor",
      fillRule: "evenodd",
      stroke: "none",
      d: "M2.25 12a9.75 9.75 0 1 0 19.5 0a9.75 9.75 0 1 0 -19.5 0ZM8.63 11.64L10.75 13.7L15.43 8.59A1.05 1.05 0 0 1 16.97 10.01L11.57 15.91A1.05 1.05 0 0 1 10.07 15.96L7.17 13.16A1.05 1.05 0 0 1 8.63 11.64Z",
    },
  ],
]);

export const WarningSign = /* @__PURE__ */ createLucideIcon("warning-sign", [
  [
    "path",
    {
      key: "sign",
      fill: "currentColor",
      fillRule: "evenodd",
      stroke: "none",
      d: "M13.47 4.04L21.47 17.74A1.7 1.7 0 0 1 20 20.3L4 20.3A1.7 1.7 0 0 1 2.53 17.74L10.53 4.04A1.7 1.7 0 0 1 13.47 4.04ZM10.95 9.2a1.05 1.05 0 0 1 2.1 0V13.6a1.05 1.05 0 0 1 -2.1 0ZM10.75 17a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z",
    },
  ],
]);

export const DangerSign = /* @__PURE__ */ createLucideIcon("danger-sign", [
  [
    "path",
    {
      key: "sign",
      fill: "currentColor",
      fillRule: "evenodd",
      stroke: "none",
      d: "M8.9 2.7L15.1 2.7A1.7 1.7 0 0 1 16.3 3.2L20.8 7.7A1.7 1.7 0 0 1 21.3 8.9L21.3 15.1A1.7 1.7 0 0 1 20.8 16.3L16.3 20.8A1.7 1.7 0 0 1 15.1 21.3L8.9 21.3A1.7 1.7 0 0 1 7.7 20.8L3.2 16.3A1.7 1.7 0 0 1 2.7 15.1L2.7 8.9A1.7 1.7 0 0 1 3.2 7.7L7.7 3.2A1.7 1.7 0 0 1 8.9 2.7ZM10.95 7.4a1.05 1.05 0 0 1 2.1 0V12.8a1.05 1.05 0 0 1 -2.1 0ZM10.7 16.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z",
    },
  ],
]);

const signs: Readonly<Record<StateTone, LucideIcon>> = {
  neutral: InfoSign,
  info: InfoSign,
  success: SuccessSign,
  warning: WarningSign,
  danger: DangerSign,
  ai: AgentFilledIcon,
};

export interface StateSignProps {
  /** The status indicator style: `info`, `success`, `warning`, `danger`, `ai` for an agent, or `neutral`. */
  readonly tone: StateTone;
  /** The size, in pixels. */
  readonly size?: IconSize;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

// The sign of a message. Say in words what it says.
export function StateSign({ tone, size = 16, className }: StateSignProps) {
  return (
    <Icon
      icon={signs[tone]}
      size={size}
      className={classes("ui-state-sign", `ui-state--${tone}`, className)}
    />
  );
}
