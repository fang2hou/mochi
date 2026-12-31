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
  // The drawings to choose from, by name: `{ ...mochiFaces, fox: <Fox /> }` adds one, and a set without `mochiFaces`
  // replaces them.
  readonly faces: AvatarFaces;
  readonly children: ReactNode;
}

export function AvatarFacesProvider({
  faces,
  children,
}: AvatarFacesProviderProps) {
  return <FacesContext value={faces}>{children}</FacesContext>;
}

export interface AvatarProps extends Omit<BaseAvatar.Root.Props, "className"> {
  readonly className?: string;
  readonly name?: string;
  readonly src?: string;
  // What stays the same about the person, such as an id: it chooses the drawing shown without a picture. Without it the
  // name does.
  readonly identity?: string;
  // One drawing by its name instead.
  readonly face?: AvatarFace;
  // `name` writes the short name in place of a drawing, for where no name stands near and it has to be read.
  readonly variant?: "face" | "name";
  readonly size?: AvatarSize;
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
