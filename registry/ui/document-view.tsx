"use client";

import { Maximize2, ZoomIn } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type CSSProperties,
  type ReactNode,
  use,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import { around, cameraFor, hiddenAround } from "./document-camera";
import { Icon } from "./icon";
import { classes } from "./part";
import { fadeShown } from "./scroll-fade";
import { watchSize } from "./together";
import { useUiText } from "./ui-text";
import "./document-view.css";

export type DocumentZoom = "whole" | "close";

interface Lighting {
  readonly place: string | undefined;
  readonly point: ((place: string | undefined) => void) | undefined;
}

const LightingContext = createContext<Lighting>({
  place: undefined,
  point: undefined,
});

export interface DocumentViewProps extends Omit<
  ComponentProps<"figure">,
  "children"
> {
  // Which document it is, for a screen reader.
  readonly label: string;
  // Document content, with a `DocumentRegion` for each region that can be highlighted.
  readonly children: ReactNode;
  // The id of the place that is lit. Where one value stands twice on the page, both are lit and both stay in view.
  readonly place?: string;
  // The pointer rests on a place, or has left it.
  readonly onPlacePoint?: (place: string | undefined) => void;
  // Up close it goes to the lit place; without one the page is whole.
  readonly zoom?: DocumentZoom;
  readonly defaultZoom?: DocumentZoom;
  readonly onZoomChange?: (zoom: DocumentZoom) => void;
  // How many times its size the page has up close.
  readonly magnification?: number;
  // Up close the words before the place stay in view with it, and the page comes only as close as they allow: for a form,
  // where the name of a value stands before it.
  readonly keepsLine?: boolean;
  // Leaves out the button that changes between the two.
  readonly hideZoom?: boolean;
  readonly closeLabel?: string;
  readonly wholeLabel?: string;
}

// A document in a frame of a fixed height. What is said about it lights up on the page, and the page comes closer.
export function DocumentView({
  label,
  children,
  place,
  onPlacePoint,
  zoom,
  defaultZoom = "whole",
  onZoomChange,
  magnification = 1.6,
  keepsLine = false,
  hideZoom = false,
  closeLabel,
  wholeLabel,
  className,
  ...rest
}: DocumentViewProps) {
  const text = useUiText(
    {
      ja: { close: "拡大表示", whole: "全体表示" },
      zh: { close: "放大", whole: "显示整页" },
      "zh-Hant": { close: "放大檢視", whole: "顯示整頁" },
      ko: { close: "확대", whole: "전체 보기" },
      fr: { close: "Zoomer", whole: "Afficher la page entière" },
      en: { close: "Zoom in", whole: "Show full page" },
    },
    { close: closeLabel, whole: wholeLabel },
  );
  const [own, setOwn] = useState(defaultZoom);
  const shown = zoom ?? own;
  const frame = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const look = useRef<() => (() => undefined) | undefined>(() => undefined);
  const target = shown === "close" ? place : undefined;

  useLayoutEffect(() => {
    look.current = () => {
      const [box, sheet] = [frame.current, page.current];
      if (box === null || sheet === null || sheet.offsetWidth === 0)
        return undefined;
      const spots =
        target === undefined
          ? []
          : [
              ...sheet.querySelectorAll(`[data-place="${CSS.escape(target)}"]`),
            ].map((spot) => spot.getBoundingClientRect());
      const drawn = sheet.getBoundingClientRect();
      const scale = drawn.width / sheet.offsetWidth;
      const room = { width: box.clientWidth, height: box.clientHeight };
      const size = { width: sheet.offsetWidth, height: sheet.offsetHeight };
      const camera = cameraFor(
        room,
        size,
        around(
          spots.map(({ x, y, width, height }) => ({
            x: (x - drawn.x) / scale,
            y: (y - drawn.y) / scale,
            width: width / scale,
            height: height / scale,
          })),
        ),
        magnification,
        keepsLine,
      );
      const hidden = Object.entries<number>({
        ...hiddenAround(room, size, camera),
      });
      return () => {
        sheet.style.transform = `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`;
        for (const [side, past] of hidden)
          box.style.setProperty(
            `--document-fade-${side}`,
            `${fadeShown(past, 0)}`,
          );
        return undefined;
      };
    };
    look.current()?.();
  }, [target, magnification, keepsLine]);

  // It travels only on the way to another place: in a frame of another size it stands right at once.
  useEffect(() => {
    const [box, sheet] = [frame.current, page.current];
    if (box === null || sheet === null) return undefined;
    let known = "";
    let timer = 0;
    const watch = watchSize(() => {
      const size = `${box.clientWidth} ${box.clientHeight} ${sheet.offsetWidth} ${sheet.offsetHeight}`;
      if (size === known) return undefined;
      known = size;
      box.removeAttribute("data-travels");
      cancelAnimationFrame(timer);
      timer = requestAnimationFrame(() => box.setAttribute("data-travels", ""));
      return look.current();
    });
    watch.observe(box);
    watch.observe(sheet);
    return () => {
      cancelAnimationFrame(timer);
      watch.disconnect();
    };
  }, []);

  const lighting = useMemo(
    () => ({ place, point: onPlacePoint }),
    [place, onPlacePoint],
  );
  const next = shown === "close" ? "whole" : "close";
  return (
    <figure
      aria-label={label}
      {...rest}
      className={classes("ui-document-view ui-lined", className)}
    >
      <div ref={frame} className="ui-document-view__frame">
        <div ref={page} className="ui-document-view__page">
          <LightingContext value={lighting}>{children}</LightingContext>
        </div>
      </div>
      {!hideZoom && (
        <IconButton
          label={text[next]}
          size="compact"
          tone="secondary"
          tooltipAlign="end"
          tooltipSide="top"
          disabled={place === undefined}
          className="ui-document-view__zoom"
          onClick={() => {
            setOwn(next);
            onZoomChange?.(next);
          }}
        >
          <Icon icon={next === "close" ? ZoomIn : Maximize2} size={14} />
        </IconButton>
      )}
    </figure>
  );
}

export interface DocumentPageProps extends ComponentProps<"div"> {
  // A sheet, or the narrow strip that comes out of a till.
  readonly shape?: "sheet" | "slip";
}

// Paper for a document that is drawn from data. It stays paper in the dark.
export function DocumentPage({
  shape = "sheet",
  className,
  ...rest
}: DocumentPageProps) {
  return (
    <div
      {...rest}
      className={classes("ui-document-page light", className)}
      data-shape={shape}
    />
  );
}

export interface DocumentRegionProps extends Omit<
  ComponentProps<"span">,
  "id"
> {
  // What `place` of the view calls it. One value can have several places.
  readonly id: string;
  // On a picture: left, top, width and height in percent of it. The element that holds both is `position: relative`.
  readonly box?: readonly [
    left: number,
    top: number,
    width: number,
    height: number,
  ];
}

// A place on the page that lights up: around words, or laid over a picture.
export function DocumentRegion({
  id,
  box,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: DocumentRegionProps) {
  const { place, point } = use(LightingContext);
  const [left, top, width, height] = box ?? [];
  const placed: CSSProperties | undefined = box && {
    left: `${left}%`,
    top: `${top}%`,
    width: `${width}%`,
    height: `${height}%`,
  };
  return (
    <span
      {...rest}
      className={classes("ui-document-place", className)}
      style={{ ...placed, ...style }}
      data-place={id}
      data-laid={box === undefined ? undefined : ""}
      data-lit={place === id || undefined}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        point?.(id);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        point?.(undefined);
      }}
    >
      {children !== undefined && (
        <span className="ui-document-place__words">{children}</span>
      )}
    </span>
  );
}
