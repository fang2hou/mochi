"use client";

import { Bookmark } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./button";
import { InlineMeta } from "./metadata";
import { Marker } from "./marker";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./checkpoint.css";

export interface CheckpointProps extends Omit<
  ComponentProps<"div">,
  "children" | "role"
> {
  // What was done up to here, in a few words.
  readonly name: string;
  readonly at?: ReactNode;
  // Takes the conversation back to this point. Do it at once and offer the undo in a `toast`.
  readonly onReturn?: () => void;
  readonly returnLabel?: string;
}

// A point between two turns one can return to.
export function Checkpoint({
  name,
  at,
  onReturn,
  returnLabel,
  className,
  ...rest
}: CheckpointProps) {
  const text = useUiText(
    {
      ja: { return: "ここに戻る" },
      zh: { return: "回到这里" },
      "zh-Hant": { return: "回到這裡" },
      ko: { return: "이 지점으로 되돌리기" },
      fr: { return: "Restaurer" },
      en: { return: "Restore" },
    },
    { return: returnLabel },
  );
  return (
    <Marker
      line
      icon={Bookmark}
      role="group"
      aria-label={name}
      {...rest}
      className={classes("ui-checkpoint", className)}
      action={
        onReturn !== undefined && (
          <Button
            tone="quiet"
            size="compact"
            aria-label={`${text.return} ${name}`}
            onClick={onReturn}
          >
            {text.return}
          </Button>
        )
      }
    >
      <InlineMeta items={at === undefined ? [name] : [name, at]} />
    </Marker>
  );
}
