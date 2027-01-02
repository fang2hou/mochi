"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useState,
} from "react";
import { chosenBy, needsTag, shortNameOf } from "./avatar-initials";
import { type MochiFace, mochiFaces } from "./avatar-mochi";
import { classes } from "./part";
import "./avatar.css";

export type AvatarSize = "tiny" | "compact" | "small" | "regular" | "large";
export type AvatarTone =
  "neutral" | "accent" | "success" | "warning" | "danger" | "ai";

export type AvatarFaces = Readonly<Record<string, ReactNode>>;
export type AvatarFace = MochiFace | (string & {});

const FacesContext = createContext<AvatarFaces>(mochiFaces);

export interface AvatarFacesProviderProps {
  /**
   * Named avatar illustrations available to descendants: `{ ...mochiFaces, fox: <Fox /> }` extends the built-in set,
   * while omitting `mochiFaces` replaces it.
   */
  readonly faces: AvatarFaces;
  /** Descendant elements that consume the provided illustrations, such as the root app. */
  readonly children: ReactNode;
}

export function AvatarFacesProvider({
  faces,
  children,
}: AvatarFacesProviderProps) {
  return <FacesContext value={faces}>{children}</FacesContext>;
}

export interface AvatarProps extends Omit<BaseAvatar.Root.Props, "className"> {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /**
   * The person's full name, read by screen readers and abbreviated to initials when no image or illustration is shown.
   */
  readonly name?: string;
  /** The image URL; falls back to the illustration while loading or on error. */
  readonly src?: string;
  /**
   * A stable identifier, such as a user ID, used to deterministically pick an illustration. Defaults to hashing the
   * name.
   */
  readonly identity?: string;
  /** Selects a specific illustration by name, overriding `identity`. */
  readonly face?: AvatarFace;
  /**
   * The fallback style when no image is available: `face` shows an illustration, and `name` shows initials. Use `name`
   * when the person's name is not displayed nearby.
   */
  readonly variant?: "face" | "name";
  /**
   * The avatar dimensions from 24 to 48 px (`tiny`, `compact`, `small`, `regular`, or `large`). Use `large` on profile
   * pages.
   */
  readonly size?: AvatarSize;
  /** The background color behind initials to reflect status or role; use `ai` for agents. */
  readonly tone?: AvatarTone;
}

export function Avatar({
  name,
  src,
  identity,
  face,
  variant = "face",
  size = "regular",
  tone = "neutral",
  className,
  children,
  ...rest
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const faces = use(FacesContext);
  const written = typeof children === "string";
  const drawing =
    children == null && variant === "face"
      ? (faces[face ?? ""] ??
        faces[chosenBy(identity ?? name ?? "", Object.keys(faces)) ?? ""])
      : undefined;
  const text = written ? children : shortNameOf(name ?? "");
  const pictured = !written && src !== undefined && !failed;
  const tag =
    drawing === undefined && (written || children == null) && needsTag(text);
  return (
    <BaseAvatar.Root
      role={name === undefined ? undefined : "img"}
      aria-label={name}
      data-letters={
        tag && !pictured ? Math.min([...text].length, 4) : undefined
      }
      {...rest}
      className={classes(
        "ui-avatar ui-chrome",
        `ui-avatar--${size}`,
        `ui-avatar--${tone}`,
        tag && !pictured && "ui-avatar--tag",
        className,
      )}
    >
      {written ? (
        <AvatarFallback>{text}</AvatarFallback>
      ) : (
        (children ?? (
          <>
            {src !== undefined && (
              <AvatarImage
                src={src}
                alt=""
                onLoadingStatusChange={(status) =>
                  setFailed(status === "error")
                }
              />
            )}
            {drawing !== undefined
              ? // Nobody is seen as a mochi for a moment before the picture is there.
                !pictured && (
                  <AvatarFallback className="ui-avatar__face">
                    {drawing}
                  </AvatarFallback>
                )
              : // A name would be cut in the square that waits for its picture.
                !(tag && pictured) && <AvatarFallback>{text}</AvatarFallback>}
          </>
        ))
      )}
    </BaseAvatar.Root>
  );
}

export function AvatarImage({
  className,
  ...rest
}: Omit<BaseAvatar.Image.Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}) {
  return (
    <BaseAvatar.Image
      {...rest}
      className={classes("ui-avatar__image", className)}
    />
  );
}

export function AvatarFallback({
  className,
  ...rest
}: Omit<BaseAvatar.Fallback.Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}) {
  return (
    <BaseAvatar.Fallback
      {...rest}
      className={classes("ui-avatar__fallback", className)}
    />
  );
}

export function AvatarGroup({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span
      role="group"
      {...rest}
      className={classes("ui-avatar-group", className)}
    />
  );
}
