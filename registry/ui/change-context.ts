"use client";

import { type ComponentType, createContext, type KeyboardEvent } from "react";
import { isComposing } from "./is-composing";
import type { ProposedChangeProps } from "./proposed-change";

export type ChangeForm = "paragraph" | "card" | "bar";

export interface ChangesInText {
  // What a change is in the text. A change that stands alone does not load it.
  readonly Mark: ComponentType<ProposedChangeProps>;
  readonly form: ChangeForm;
  readonly showsKeys: boolean;
  readonly current: string | undefined;
  // Which of the places of the change in hand holds its buttons.
  readonly seat: string | undefined;
  readonly lit: string | undefined;
  readonly choose: (id: string | undefined, seat?: string) => void;
  readonly point: (id: string | undefined) => void;
  readonly slots: ReadonlyMap<string, HTMLElement>;
  readonly keepSlot: (id: string, slot: HTMLElement | null) => void;
}

export const ChangesInTextContext = createContext<ChangesInText | undefined>(
  undefined,
);

export interface ChangeKeyActions {
  readonly onNext?: () => void;
  readonly onPrevious?: () => void;
  readonly onTake?: () => void;
  readonly onLeave?: () => void;
  readonly onUndo?: () => void;
}

export const keysOfChange = {
  next: ["alt", "down"],
  previous: ["alt", "up"],
  take: ["mod", "enter"],
  leave: ["mod", "backspace"],
  undo: ["mod", "Z"],
} as const;

// For `onKeyDown` of everything around the text, its list and its bar. A field keeps the keys it has itself.
export const changeKeys =
  ({ onNext, onPrevious, onTake, onLeave, onUndo }: ChangeKeyActions) =>
  (event: KeyboardEvent) => {
    if (event.defaultPrevented || isComposing(event)) return;
    const { target, key, altKey, shiftKey } = event;
    const isMod = event.metaKey || event.ctrlKey;
    const isField =
      target instanceof Element && target.matches("input, textarea");
    const isWritten =
      isField || (target instanceof HTMLElement && target.isContentEditable);
    const action = ((): (() => void) | undefined => {
      if (altKey && !isMod && key === "ArrowDown") return onNext;
      if (altKey && !isMod && key === "ArrowUp") return onPrevious;
      if (!isMod || altKey || shiftKey) return undefined;
      if (key === "Enter" && !isField) return onTake;
      if (isWritten) return undefined;
      if (key === "Backspace") return onLeave;
      return key.toLowerCase() === "z" ? onUndo : undefined;
    })();
    if (action === undefined) return;
    event.preventDefault();
    action();
  };
