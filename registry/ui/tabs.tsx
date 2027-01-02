"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { useRender } from "@base-ui/react/use-render";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import { layerClass } from "./content-transition";
import { type LayerStage, layerStage } from "./content-transition-layers";
import { plainText } from "./option-list";
import type { IconColor } from "./icon";
import { classes } from "./part";
import type { SegmentShortening } from "./segment-forms";
import { SegmentName, type SegmentShort } from "./segment-name";
import { segmentRowClass, type SegmentWidths } from "./segment-layout";
import { segmentClass, segmentedClass, type SegmentedSize } from "./segmented";
import { SelectionIndicator } from "./selection-indicator";
import { useSidewaysWheel } from "./use-sideways-wheel";
import "./tabs.css";

type Styled<Props> = Omit<Props, "className"> & { readonly className?: string };

interface ListLook {
  readonly size?: SegmentedSize | undefined;
  readonly shorten?: SegmentShortening | undefined;
}

const ListContext = createContext<ListLook>({});

const StageContext = createContext<RefObject<LayerStage | null> | undefined>(
  undefined,
);

export interface TabsProps<Value extends string> extends Styled<
  Omit<
    ComponentProps<typeof BaseTabs.Root>,
    "value" | "defaultValue" | "onValueChange"
  >
> {
  readonly value?: Value;
  readonly defaultValue?: Value;
  readonly onValueChange?: (value: Value) => void;
}

export function Tabs<Value extends string>({
  className,
  onValueChange,
  ...rest
}: TabsProps<Value>) {
  const stage = useRef<LayerStage>(null);
  useLayoutEffect(
    () => () => {
      stage.current?.stop();
      stage.current = null;
    },
    [],
  );
  return (
    <StageContext value={stage}>
      <BaseTabs.Root
        className={classes("ui-tabs", className)}
        onValueChange={(next: Value | null) => {
          if (next !== null) onValueChange?.(next);
        }}
        {...rest}
      />
    </StageContext>
  );
}

export interface TabsListProps extends Styled<
  ComponentProps<typeof BaseTabs.List>
> {
  readonly label: string;
  readonly size?: SegmentedSize;
  readonly fill?: boolean;
  // Each item as wide as its own name instead of the widest: for names of clearly unequal length.
  readonly widths?: SegmentWidths;
  // Which tabs stand there in their short form until they are pointed at or have the focus: all of them once there
  // is no room for the names, all but the chosen one, or all.
  readonly shorten?: SegmentShortening;
  // Lists with the same name on different screens let the background glide from one to the other.
  readonly thumbGroup?: string;
  // An ordinary wheel, which only goes up and down, moves the row where it is wider than its room.
  readonly wheelSideways?: boolean;
}

export function TabsList({
  label,
  size,
  fill,
  widths,
  shorten,
  thumbGroup,
  wheelSideways = true,
  activateOnFocus = true,
  className,
  children,
  ...rest
}: TabsListProps) {
  const shortening = shorten === "never" ? undefined : shorten;
  const row = useRef<HTMLDivElement>(null);
  useSidewaysWheel(row, wheelSideways);
  const look = useMemo(() => ({ size, shorten }), [size, shorten]);
  return (
    <BaseTabs.List
      className={segmentedClass({ size, fill, className })}
      aria-label={label}
      activateOnFocus={activateOnFocus}
      {...rest}
    >
      <div
        ref={row}
        className={segmentRowClass}
        data-widths={widths}
        data-shorten={shortening}
      >
        <SelectionIndicator key={shortening} group={thumbGroup} />
        <ListContext value={look}>{children}</ListContext>
      </div>
    </BaseTabs.List>
  );
}

interface TabWithName {
  readonly short?: undefined;
  readonly iconColor?: undefined;
}

interface TabWithShortName {
  readonly children: string;
  // What `shorten` may leave of the name: a shorter text, or an icon, which also stays beside the full name.
  readonly short: SegmentShort;
  // The colour of a maker or a product, which the icon has while the tab is chosen. An `Icon` in the content of a tab
  // takes it as its `color`.
  readonly iconColor?: IconColor | undefined;
}

export type TabsTabProps = Styled<ComponentProps<typeof BaseTabs.Tab>> &
  (TabWithName | TabWithShortName);

export function TabsTab({
  short,
  iconColor,
  className,
  children,
  ...rest
}: TabsTabProps) {
  const { size, shorten } = use(ListContext);
  const text = plainText(children);
  return (
    <BaseTabs.Tab className={segmentClass(className)} {...rest}>
      {text === undefined ? (
        children
      ) : (
        <SegmentName
          name={text}
          short={short}
          iconColor={iconColor}
          shorten={shorten}
          size={size}
        />
      )}
    </BaseTabs.Tab>
  );
}

export type TabsPanelProps = Styled<ComponentProps<typeof BaseTabs.Panel>>;

interface PanelLayerProps extends useRender.ComponentProps<"div"> {
  readonly shown: boolean;
}

// The effects of a panel run before those of the tabs around it, so the first one makes the stage.
function PanelLayer({ shown, render, ref, ...rest }: PanelLayerProps) {
  const stage = use(StageContext);
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!shown || panel.current === null || stage === undefined) return;
    stage.current ??= layerStage();
    stage.current.show(panel.current);
  }, [shown, stage]);
  return useRender({
    defaultTagName: "div",
    render,
    ref: ref === undefined ? panel : [ref, panel],
    props: rest,
  });
}

// The panel that goes fades out over the one that comes.
export function TabsPanel({ className, render, ...rest }: TabsPanelProps) {
  return (
    <BaseTabs.Panel
      className={classes("ui-tabs__panel", layerClass, className)}
      render={(props, { hidden, transitionStatus }) => (
        <PanelLayer
          {...props}
          render={render as useRender.RenderProp | undefined}
          shown={!hidden && transitionStatus !== "ending"}
        />
      )}
      {...rest}
    />
  );
}
