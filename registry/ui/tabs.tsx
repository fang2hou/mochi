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

type Styled<Props> = Omit<Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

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
  /** The controlled input value. Update it in `onValueChange`. */
  readonly value?: Value;
  /** The initial input value, when uncontrolled. */
  readonly defaultValue?: Value;
  /** Called with the next value whenever the selection changes. */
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
  /** The accessible name describing the tab group. */
  readonly label: string;
  /** Use `regular` in most layouts, `large` for top-level page navigation, or `compact` in toolbars and panels. */
  readonly size?: SegmentedSize;
  /** Expands the tab list to fill the available width rather than sizing to its labels. */
  readonly fill?: boolean;
  /**
   * Column sizing mode: `equal` matches every item to the widest one, while `own` sizes each item to its label. Use
   * `own` when label lengths vary widely.
   */
  readonly widths?: SegmentWidths;
  /**
   * Controls which labels collapse to their short form until hovered: `auto` when space runs out, `others` for
   * unselected items, or `all`.
   */
  readonly shorten?: SegmentShortening;
  /**
   * A shared identifier across tab lists, such as across views, allowing the active background to animate between them.
   */
  readonly thumbGroup?: string;
  /** Maps vertical mouse wheel movement to horizontal scrolling. */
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
  /** The tab label. */
  readonly children: string;
  /** The compact form used by `shorten`: shorter text, or an icon that also appears beside the full label. */
  readonly short: SegmentShort;
  /** A brand or product color applied to the icon while the tab is selected. */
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
