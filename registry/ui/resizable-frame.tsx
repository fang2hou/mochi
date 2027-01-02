"use client";

import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cornerLine, type CornerLine } from "./frame-handle";
import { FrameDrawing, type FrameOptions, type FrameSide } from "./frame-size";
import { nudgeOnce } from "./frame-nudge";
import { largeStepPx, stepPx } from "./panel-line";
import { classes } from "./part";
import { followPointer } from "./pointer-drag";
import { Tooltip } from "./tooltip";
import { type UiTexts, useUiText } from "./ui-text";
import "./resizable-frame.css";

export type { FrameSize, FrameSnaps } from "./frame-size";

export type FrameAxis = "width" | "height" | "both";

const texts: UiTexts<FrameAxis | "hint"> = {
  ja: {
    width: "幅を変更",
    height: "高さを変更",
    both: "幅と高さを変更",
    hint: "ドラッグしてサイズを変更",
  },
  zh: {
    width: "调整宽度",
    height: "调整高度",
    both: "调整宽度和高度",
    hint: "拖拽调整大小",
  },
  "zh-Hant": {
    width: "調整寬度",
    height: "調整高度",
    both: "調整寬度與高度",
    hint: "拖曳以調整大小",
  },
  ko: {
    width: "너비 조절",
    height: "높이 조절",
    both: "너비와 높이 조절",
    hint: "드래그하여 크기 조절",
  },
  fr: {
    width: "Ajuster la largeur",
    height: "Ajuster la hauteur",
    both: "Ajuster la largeur et la hauteur",
    hint: "Faire glisser pour redimensionner",
  },
  en: {
    width: "Resize width",
    height: "Resize height",
    both: "Resize width and height",
    hint: "Drag to resize",
  },
};

const sidesOf = {
  width: ["width"],
  height: ["height"],
  both: ["width", "height"],
} as const satisfies Record<FrameAxis, readonly FrameSide[]>;

const cursors = {
  width: "ew-resize",
  height: "ns-resize",
  both: "nwse-resize",
} as const satisfies Record<FrameAxis, string>;

const isRightToLeft = (element: Element) =>
  getComputedStyle(element).direction === "rtl";

// How long the size stays in view after a key.
const readingMs = 1200;
// The square the handle of a corner is drawn in, how far it runs outside the edge and how long it is.
const cornerSide = 56;
const cornerAway = 8;
const cornerReach = 34;
const ringAway = 5.5;

function moveByKey(
  event: KeyboardEvent<HTMLElement>,
  drawing: FrameDrawing,
): boolean {
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  const px = event.shiftKey ? largeStepPx : stepPx;
  const turned = isRightToLeft(event.currentTarget) ? -1 : 1;
  if (event.key === "ArrowRight") return drawing.step("width", px * turned);
  if (event.key === "ArrowLeft") return drawing.step("width", -px * turned);
  if (event.key === "ArrowDown") return drawing.step("height", px);
  if (event.key === "ArrowUp") return drawing.step("height", -px);
  if (event.key === "Home") drawing.toEnd("least");
  else if (event.key === "End") drawing.toEnd("most");
  else if (event.key === "Enter") drawing.toNormal();
  else return false;
  return true;
}

function CornerGrip() {
  const drawing = useRef<SVGSVGElement>(null);
  const [path, setPath] = useState<CornerLine>();
  useLayoutEffect(() => {
    const box = drawing.current?.closest(
      ".ui-resizable-frame",
    )?.firstElementChild;
    if (!box) return;
    const style = getComputedStyle(box);
    const isSquircle = CSS.supports("corner-shape", "squircle");
    const offset = Number.parseFloat(
      style.getPropertyValue("--squircle-offset"),
    );
    const radius = Number.parseFloat(style.borderEndEndRadius) || 0;
    const away = cornerAway * (isSquircle ? offset : 1);
    setPath(
      cornerLine(
        cornerSide - 4,
        radius + away,
        isSquircle ? 4 : 2,
        cornerReach,
        ringAway,
      ),
    );
  }, []);
  return (
    <svg
      ref={drawing}
      className="ui-resizable-frame__grip"
      viewBox={`0 0 ${cornerSide} ${cornerSide}`}
      aria-hidden
    >
      <path className="ui-resizable-frame__ring" d={path?.ring} />
      <path className="ui-resizable-frame__arc" d={path?.line} />
    </svg>
  );
}

export interface ResizableFrameProps
  extends ComponentProps<"div">, FrameOptions {
  /** The resizable axes: places the handle on the edge for a single axis, or in the corner for `both`. */
  readonly axis?: FrameAxis;
  /** Draws a border around the frame. */
  readonly outlined?: boolean;
  /** Briefly animates the first visible frame once per visit to hint that it can be resized. */
  readonly nudge?: boolean;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** The accessible name of the resize handle. */
  readonly label?: string;
  /** The tooltip text for the resize handle. */
  readonly hint?: string;
}

// A box whose size one draws by hand, to see how what is in it answers. Its props belong to the box, and the handle
// stands outside of it, in room the frame keeps for it.
export function ResizableFrame({
  axis = "width",
  defaultSize,
  minSize,
  maxSize,
  size,
  onSizeChange,
  onSizeCommitted,
  snaps,
  outlined = true,
  nudge = true,
  disabled = false,
  label,
  hint,
  className,
  ...rest
}: ResizableFrameProps) {
  const text = useUiText(texts, { [axis]: label, hint });
  const root = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const shownSize = useRef<HTMLSpanElement>(null);
  const drawing = useRef<FrameDrawing>(null);
  const reading = useRef<number>(undefined);
  const [saysSize, setSaysSize] = useState(false);
  const options = {
    defaultSize,
    minSize,
    maxSize,
    size,
    onSizeChange,
    onSizeCommitted,
    snaps,
  };
  const latest = useRef<FrameOptions>(options);
  useLayoutEffect(() => {
    latest.current = options;
  });
  useLayoutEffect(() => {
    const box = root.current?.firstElementChild;
    if (
      !root.current ||
      !handle.current ||
      !shownSize.current ||
      !(box instanceof HTMLElement)
    )
      return undefined;
    drawing.current = new FrameDrawing(
      {
        root: root.current,
        box,
        handle: handle.current,
        label: shownSize.current,
      },
      sidesOf[axis],
      () => latest.current,
    );
    return drawing.current.watch();
  }, [axis]);
  useLayoutEffect(() => {
    drawing.current?.heed();
  }, [size?.width, size?.height]);
  useEffect(
    () =>
      nudge && !disabled && handle.current !== null
        ? nudgeOnce(handle.current, axis)
        : undefined,
    [nudge, disabled, axis],
  );
  useEffect(() => () => window.clearTimeout(reading.current), []);

  // The drawing writes the size from then on, so the page never says it again.
  const [first] = useState(() => {
    const { width, height } = { ...defaultSize, ...size };
    return {
      ...(width !== undefined && { "--frame-width": `${width}px` }),
      ...(height !== undefined && { "--frame-height": `${height}px` }),
    } as CSSProperties;
  });
  const read = (holds: boolean) => {
    window.clearTimeout(reading.current);
    setSaysSize(true);
    if (!holds)
      reading.current = window.setTimeout(() => setSaysSize(false), readingMs);
  };
  return (
    <div
      ref={root}
      className="ui-resizable-frame"
      data-axis={axis}
      style={first}
    >
      <div
        className={classes(
          "ui-resizable-frame__box",
          outlined && "ui-lined",
          className,
        )}
        {...rest}
      />
      <Tooltip label={text.hint} disabled={saysSize || disabled}>
        <div
          ref={handle}
          role="slider"
          tabIndex={disabled ? undefined : 0}
          aria-label={text[axis]}
          aria-orientation={axis === "height" ? "vertical" : "horizontal"}
          aria-disabled={disabled || undefined}
          aria-valuenow={(size ?? defaultSize)?.[sidesOf[axis][0]] ?? 0}
          className="ui-resizable-frame__handle"
          onFocus={() => drawing.current?.look()}
          onPointerDown={(event) => {
            const isTaken = !disabled && event.button === 0 && event.isPrimary;
            if (!isTaken || drawing.current === null) return;
            const isMirrored =
              axis === "both" && isRightToLeft(event.currentTarget);
            const hold = drawing.current.take();
            read(true);
            followPointer(event, {
              cursor: isMirrored ? "nesw-resize" : cursors[axis],
              draw: hold.draw,
              drop: () => {
                hold.drop();
                setSaysSize(false);
              },
            });
          }}
          onMouseDown={(event) => {
            // Neither text is marked from here nor does a field lose the focus.
            event.preventDefault();
          }}
          onDoubleClick={() => {
            if (!disabled) drawing.current?.toNormal();
          }}
          onKeyDown={(event) => {
            if (disabled || drawing.current === null) return;
            if (!moveByKey(event, drawing.current)) return;
            event.preventDefault();
            read(false);
          }}
        >
          {axis === "both" ? (
            <CornerGrip />
          ) : (
            <span aria-hidden className="ui-resizable-frame__grip" />
          )}
        </div>
      </Tooltip>
      <span
        ref={shownSize}
        aria-hidden
        className="ui-resizable-frame__size ui-chrome ui-tabular"
        data-shown={saysSize || undefined}
      />
    </div>
  );
}
