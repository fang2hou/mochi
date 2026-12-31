import { Building2 } from "lucide-react";
import {
  Avatar,
  type AvatarSize,
  type AvatarTone,
} from "../../../registry/ui/avatar";
import { Icon } from "../../../registry/ui/icon";
import { describePart } from "../description";

const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="96" height="96"><rect width="48" height="48" fill="#c9a27e"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}`;

const iconSizes = {
  large: 24,
  regular: 20,
  small: 16,
  compact: 16,
  tiny: 14,
} as const;

export default describePart({
  component: "Avatar",
  code: '<Avatar name="…" size={size} tone={tone} />',
  root: ".ui-avatar",
  variants: {
    content: ["initials", "short name", "icon", "picture"],
    tone: [
      "neutral",
      "accent",
      "success",
      "warning",
      "danger",
      "ai",
    ] satisfies readonly AvatarTone[],
    size: [
      "regular",
      "large",
      "small",
      "compact",
      "tiny",
    ] satisfies readonly AvatarSize[],
  },
  omit: ({ content, tone }) =>
    tone !== "neutral" && (content === "picture" || content === "short name"),
  rows: ["content", "tone"],
  recognise: (element) => ({
    content:
      element.querySelector("img") !== null
        ? "picture"
        : element.querySelector("svg") !== null
          ? "icon"
          : element.matches(".ui-avatar--tag")
            ? "short name"
            : "initials",
  }),
  render: ({ content, tone, size }) => {
    const look = { size: size as AvatarSize, tone: tone as AvatarTone };
    if (content === "icon")
      return (
        <Avatar name="Company" {...look}>
          <Icon icon={Building2} size={iconSizes[look.size]} />
        </Avatar>
      );
    if (content === "picture")
      return <Avatar name="Owen Clarke" src={portrait} {...look} />;
    return (
      <Avatar name="Maya Reed" variant="name" {...look}>
        {content === "short name" ? "Reed" : undefined}
      </Avatar>
    );
  },
  layers: {
    ".ui-avatar--tag": { width: "hug" },
    ".ui-avatar__fallback": { text: "initials" },
    ".ui-avatar__image": { name: "picture" },
    ".ui-icon": { name: "icon", swap: "icon" },
  },
});
