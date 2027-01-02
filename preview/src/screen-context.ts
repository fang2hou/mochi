import { type ComponentType, createContext, type RefObject } from "react";
import type { Demo } from "./demos";
import type { ExampleProps } from "./example";

interface ScreenFrame {
  readonly screen: Demo | undefined;
  // In pixels; undefined takes all the room.
  readonly width: number | undefined;
  readonly onWidthChange: (width: number | undefined) => void;
  // The code of the screen, for the button at its head.
  readonly code: RefObject<string>;
}

export const ScreenContext = createContext<ScreenFrame>({
  screen: undefined,
  width: undefined,
  onWidthChange: () => undefined,
  code: { current: "" },
});

interface SheetProps {
  // The first one is the screen itself, and the others show its states.
  readonly examples: readonly ExampleProps[];
}

// What a page of a screen makes of the examples of its file.
export const ScreenSheet = createContext<ComponentType<SheetProps> | undefined>(
  undefined,
);
