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
   * The drawings to choose from, by name: `{ ...mochiFaces, fox: <Fox /> }` adds one, and a set without `mochiFaces`
   * replaces them.
   */
  readonly faces: AvatarFaces;
  /** Everything that is to use these drawings, such as the whole app. */
  readonly children: ReactNode;
}

export function AvatarFacesProvider({
  faces,
  children,
}: AvatarFacesProviderProps) {
  return <FacesContext value={faces}>{children}</FacesContext>;
}

export interface AvatarProps extends Omit<BaseAvatar.Root.Props, "className"> {
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** The name of the person, read out and written short where there is neither a picture nor a drawing. */
  readonly name?: string;
  /** The address of the picture. Until it is loaded, and if it fails, the drawing stands there. */
  readonly src?: string;
  /** What stays the same about the person, such as an id. It chooses the drawing; without it the name does. */
  readonly identity?: string;
  /** The name of one drawing, instead of the one chosen by `identity`. */
  readonly face?: AvatarFace;
  /** What stands there without a picture: `face` a drawing, `name` the short name, for where no name stands near. */
  readonly variant?: "face" | "name";
  /** From 24 to 48 px: `tiny`, `compact`, `small`, `regular` and `large`. `large` is for a page about the person. */
  readonly size?: AvatarSize;
  /** The colour of the ground behind the letters, for a person or thing in a state; `ai` is for an agent. */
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
  /** Adds classes to its outermost element. */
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
  /** Adds classes to its outermost element. */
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
