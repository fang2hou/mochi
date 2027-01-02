import type { LucideIcon } from "lucide-react";
import { Icon, type IconColor } from "./icon";
import type { SegmentShortening } from "./segment-forms";
import type { SegmentedSize } from "./segmented";

// A shorter text, or an icon that also stays beside the full name.
export type SegmentShort = string | LucideIcon;

export const segmentIconSize = (size: SegmentedSize | undefined) =>
  size === "compact" ? 14 : 16;

interface SegmentNameProps {
  /** The full name, which a screen reader always reads. */
  readonly name: string;
  /** The short form: a shorter text, or an icon, which also stays beside the full name. */
  readonly short?: SegmentShort | undefined;
  /** The colour of a maker or a product, which the icon has while the item is chosen. */
  readonly iconColor?: IconColor | undefined;
  /**
   * Which names are shortened until they are pointed at: `auto` once there is no room, `others` all but the chosen one,
   * or `all`.
   */
  readonly shorten?: SegmentShortening | undefined;
  /** The size of the segments around it, which the icon follows. */
  readonly size?: SegmentedSize | undefined;
}

// The name of an item. Both forms of it are there at any time and `segment-movement` shows one of them, so a screen
// reader always finds the full one.
export function SegmentName({
  name,
  short,
  iconColor,
  shorten = "never",
  size,
}: SegmentNameProps) {
  const icon =
    short === undefined || typeof short === "string" ? undefined : short;
  return (
    <>
      {icon && (
        <Icon icon={icon} size={segmentIconSize(size)} color={iconColor} />
      )}
      {short === undefined || shorten === "never" ? (
        <span className="ui-bold-room" data-text={name}>
          {name}
        </span>
      ) : (
        <span className="ui-segmented__names">
          <span className="ui-segmented__name ui-bold-room" data-text={name}>
            {name}
          </span>
          {typeof short === "string" && (
            <span
              className="ui-segmented__short ui-bold-room"
              data-text={short}
              aria-hidden
            >
              {short}
            </span>
          )}
          <span
            className="ui-segmented__passage ui-text-morph__passage"
            aria-hidden
          />
        </span>
      )}
    </>
  );
}
