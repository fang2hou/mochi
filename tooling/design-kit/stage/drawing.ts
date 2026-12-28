import { closedPath, movedPath } from "../kit/paths";
import type { SeenDrawing, SeenGradient } from "../seen";
import { patternIn } from "./grain";
import { faded, isClear, px, withoutClear } from "./values";

const attribute = (shape: Element, name: string) =>
  px(shape.getAttribute(name) ?? "0");

// The outline of a basic shape as path data, so that a drawing is one kind of layer.
function pathOf(shape: Element): string | undefined {
  const at = (name: string) => attribute(shape, name);
  switch (shape.tagName) {
    case "path":
      return shape.getAttribute("d") ?? undefined;
    case "line":
      return `M${at("x1")} ${at("y1")}L${at("x2")} ${at("y2")}`;
    case "polyline":
    case "polygon": {
      const points = (shape.getAttribute("points") ?? "").trim();
      return `M${points.replace(/\s+/g, " ")}${shape.tagName === "polygon" ? "Z" : ""}`;
    }
    case "circle":
    case "ellipse": {
      const rx = at(shape.tagName === "circle" ? "r" : "rx");
      const ry = at(shape.tagName === "circle" ? "r" : "ry");
      const [x, y] = [at("cx"), at("cy")];
      return `M${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}Z`;
    }
    case "rect": {
      const [x, y, width, height] = [
        at("x"),
        at("y"),
        at("width"),
        at("height"),
      ];
      const r = Math.min(at("rx") || at("ry"), width / 2, height / 2);
      if (r === 0) return `M${x} ${y}H${x + width}V${y + height}H${x}Z`;
      const turn = (to: string) => `A${r} ${r} 0 0 1 ${to}`;
      return [
        `M${x + r} ${y}H${x + width - r}`,
        turn(`${x + width} ${y + r}`),
        `V${y + height - r}`,
        turn(`${x + width - r} ${y + height}`),
        `H${x + r}`,
        turn(`${x} ${y + height - r}`),
        `V${y + r}`,
        turn(`${x + r} ${y}`),
        "Z",
      ].join("");
    }
    default:
      return undefined;
  }
}

const shapes = "path, line, polyline, polygon, circle, ellipse, rect";

export function drawingOf(svg: SVGSVGElement): SeenDrawing {
  const grid = svg.viewBox.baseVal.width || 24;
  const box = getComputedStyle(svg);
  const ground = px(box.paddingLeft) + px(box.paddingRight);
  const scale = (svg.getBoundingClientRect().width - ground) / grid;
  return {
    grid,
    paths: [...svg.querySelectorAll(shapes)].flatMap((shape) => {
      const style = getComputedStyle(shape);
      const d = pathOf(shape);
      if (
        d === undefined ||
        style.opacity === "0" ||
        shape.closest("defs, mask, clipPath") !== null
      )
        return [];
      const paint = (value: string) =>
        value === "none" || isClear(value) ? undefined : value;
      const [stroke, fill] = [paint(style.stroke), paint(style.fill)];
      return [
        {
          d: stroke === undefined ? closedPath(d) : d,
          stroke,
          fill,
          width: px(style.strokeWidth) * scale,
          ...(style.fillRule === "evenodd" && { hasHoles: true as const }),
        },
      ];
    }),
  };
}

const namedIn = (value: string | null) => {
  const id = /^url\("?#(.*?)"?\)/.exec(value ?? "")?.[1];
  return id === undefined ? null : document.getElementById(id);
};

/** A line has the first colour of its gradient. */
function paintOf(value: string, share: number) {
  if (value === "none") return undefined;
  if (!value.startsWith("url("))
    return isClear(value) ? undefined : faded(value, share);
  const stop = /Gradient$/.test(namedIn(value)?.tagName ?? "")
    ? namedIn(value)?.querySelector("stop")
    : null;
  if (stop === null || stop === undefined) return undefined;
  const { stopColor, stopOpacity } = getComputedStyle(stop);
  return faded(stopColor, Number(stopOpacity) * share);
}

function gradientOf(
  value: string,
  shape: SVGGraphicsElement,
  share: number,
): SeenGradient | undefined {
  const found = namedIn(value);
  if (!(found instanceof SVGLinearGradientElement)) return undefined;
  const { x, y, width, height } = shape.getBBox();
  const isOnPage =
    found.gradientUnits.baseVal === SVGUnitTypes.SVG_UNIT_TYPE_USERSPACEONUSE;
  const point = (across: SVGAnimatedLength, down: SVGAnimatedLength) => {
    const [a, b] = [across.baseVal.value, down.baseVal.value];
    return isOnPage
      ? ([(a - x) / width, (b - y) / height] as const)
      : ([a, b] as const);
  };
  return {
    from: point(found.x1, found.y1),
    to: point(found.x2, found.y2),
    stops: withoutClear(
      [...found.querySelectorAll("stop")].map((stop) => {
        const { stopColor, stopOpacity } = getComputedStyle(stop);
        return {
          color: faded(stopColor, Number(stopOpacity) * share),
          at: stop.offset.baseVal,
        };
      }),
    ),
  };
}

/** A blur of the browser spreads twice as far as its number says, and a design tool names how far. */
const blurOf = (shape: Element) =>
  2 *
  px(
    namedIn(getComputedStyle(shape).filter)
      ?.querySelector("feGaussianBlur")
      ?.getAttribute("stdDeviation") ?? "0",
  );

const opacityWithin = (shape: Element, svg: Element) => {
  let all = 1;
  for (
    let each: Element | null = shape;
    each !== null && each !== svg.parentElement;
    each = each.parentElement
  )
    all *= Number(getComputedStyle(each).opacity);
  return all;
};

// Of a long film only the picture in the window is drawn.
function seenOutline(d: string, width: number, height: number) {
  const probe = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  document.body.append(probe);
  const seen = d.split(/(?=M)/).filter((piece) => {
    const path = document.createElementNS(probe.namespaceURI, "path");
    path.setAttribute("d", piece);
    probe.append(path);
    const box = (path as SVGPathElement).getBBox();
    return (
      box.x < width - 0.01 &&
      box.y < height - 0.01 &&
      box.x + box.width > 0.01 &&
      box.y + box.height > 0.01
    );
  });
  probe.remove();
  return seen.join("");
}

const boundsOf = (d: string) => {
  const probe = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const path = document.createElementNS(probe.namespaceURI, "path");
  path.setAttribute("d", d);
  probe.append(path);
  document.body.append(probe);
  const box = (path as SVGPathElement).getBBox();
  probe.remove();
  return box;
};

const clipOf = (shape: Element) =>
  namedIn(shape.closest("[clip-path]")?.getAttribute("clip-path") ?? null)
    ?.querySelector("path")
    ?.getAttribute("d");

// What covers its clip on every side is cut to the outline of the clip, also where it is the rim around a hole.
function clipped(d: string, shape: Element) {
  const outline = clipOf(shape);
  if (!outline) return d;
  const [first = "", ...rest] = d.split(/(?=M)/);
  const [outer, inner] = [boundsOf(first), boundsOf(outline)];
  const slack = 0.5;
  const covers =
    outer.x <= inner.x + slack &&
    outer.y <= inner.y + slack &&
    outer.x + outer.width >= inner.x + inner.width - slack &&
    outer.y + outer.height >= inner.y + inner.height - slack;
  return covers ? outline + rest.join("") : d;
}

// A dashed outline is the pieces of it that are drawn.
function dashed(d: string, shape: SVGGraphicsElement) {
  const given = getComputedStyle(shape).strokeDasharray;
  if (given === "none" || !(shape instanceof SVGPathElement)) return d;
  const length = shape.getTotalLength();
  const unit = shape.hasAttribute("pathLength")
    ? length / Number(shape.getAttribute("pathLength"))
    : 1;
  const dashes = given.split(/[ ,]+/).map((each) => px(each) * unit);
  const start = -px(getComputedStyle(shape).strokeDashoffset) * unit;
  const all = dashes.reduce((sum, each) => sum + each, 0);
  if (all <= 0) return d;
  const pieces: string[] = [];
  let at = start - Math.ceil(start / all) * all;
  for (let index = 0; at < length; index++) {
    const end = at + (dashes[index % dashes.length] ?? 0);
    const [from, to] = [Math.max(0, at), Math.min(length, end)];
    if (index % 2 === 0 && to >= from && end > 0) {
      const steps = Math.max(1, Math.ceil((to - from) / 2));
      const points = Array.from({ length: steps + 1 }, (_, step) => {
        const { x, y } = shape.getPointAtLength(
          from + ((to - from) * step) / steps,
        );
        return `${x.toFixed(2)} ${y.toFixed(2)}`;
      });
      pieces.push(`M${points.join("L")}`);
    }
    at = end;
  }
  return pieces.join("");
}

/** The shapes up to a line from top to bottom; the one it crosses ends there. */
function cutAt(d: string, right: number) {
  const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return d
    .split(/(?=M)/)
    .flatMap((piece) => {
      const { x, width } = boundsOf(piece);
      if (x >= right - 0.01) return [];
      if (x + width <= right + 0.01) return [piece];
      probe.setAttribute("d", piece);
      const length = probe.getTotalLength();
      const steps = Math.ceil(length * 2);
      const points = Array.from({ length: steps }, (_, step) =>
        probe.getPointAtLength((length * step) / steps),
      );
      const last = points.findLastIndex((each) => each.x > right);
      const kept = [...points.slice(last + 1), ...points.slice(0, last)].filter(
        (each) => each.x <= right,
      );
      return [
        `M${kept.map((at) => `${at.x.toFixed(2)} ${at.y.toFixed(2)}`).join("L")}`,
      ];
    })
    .join("");
}

/** How much of its width a row filled up to a share, such as one of stars, shows. */
const shownShare = (svg: SVGSVGElement) =>
  1 -
  Number(
    /^inset\(\S+ ([\d.]+)%/.exec(getComputedStyle(svg).clipPath)?.[1] ?? 0,
  ) /
    100;

/** Everything drawn in a box, in its pixels: as it is moved, turned and stretched by its place on the page. */
export function drawingIn(element: Element): SeenDrawing {
  const box = element.getBoundingClientRect();
  const svgs =
    element instanceof SVGSVGElement
      ? [element]
      : [...element.querySelectorAll("svg")];
  const isClipped = svgs.some(
    (svg) => svg.getBoundingClientRect().width > box.width + 1,
  );
  const paths: {
    -readonly [
      Key in keyof SeenDrawing["paths"][number]
    ]: SeenDrawing["paths"][number][Key];
  }[] = [];
  for (const svg of svgs)
    for (const shape of svg.querySelectorAll<SVGGraphicsElement>(shapes)) {
      const style = getComputedStyle(shape);
      const own = pathOf(shape);
      const matrix = shape.getScreenCTM();
      const opacity = opacityWithin(shape, svg);
      if (
        own === undefined ||
        matrix === null ||
        opacity === 0 ||
        style.visibility === "hidden" ||
        shape.closest("defs, mask, clipPath, pattern") !== null
      )
        continue;
      const { a, b, c, d, e, f } = matrix;
      const place = (path: string) =>
        movedPath(path, [a, b, c, d, e - box.x, f - box.y]);
      const spread = Math.sqrt(Math.abs(a * d - b * c));
      const pattern = namedIn(style.fill);
      if (pattern?.tagName === "pattern") {
        for (const grain of patternIn(pattern, shape as SVGGeometryElement))
          paths.push({
            ...grain,
            d: place(grain.d),
            width: grain.width * spread,
          });
        continue;
      }
      const blur = blurOf(shape) * spread;
      const within = blur > 0 ? clipOf(shape) : undefined;
      const moved = place(within ? own : dashed(clipped(own, shape), shape));
      const shown = shownShare(svg);
      const inBox = isClipped
        ? seenOutline(moved, box.width, box.height)
        : moved;
      const outline = shown < 1 ? cutAt(inBox, box.width * shown) : inBox;
      const stroke = paintOf(
        style.stroke,
        opacity * Number(style.strokeOpacity),
      );
      const share = opacity * Number(style.fillOpacity);
      const gradient = gradientOf(style.fill, shape, share);
      const fill =
        gradient === undefined ? paintOf(style.fill, share) : undefined;
      if (outline === "" || (stroke ?? fill ?? gradient) === undefined)
        continue;
      const scale = style.vectorEffect === "non-scaling-stroke" ? 1 : spread;
      const width = stroke === undefined ? 0 : px(style.strokeWidth) * scale;
      const drawn = stroke === undefined ? closedPath(outline) : outline;
      const isRimBelow =
        style.paintOrder.startsWith("stroke") &&
        stroke !== undefined &&
        fill !== undefined;
      if (isRimBelow) paths.push({ d: drawn, stroke, fill: undefined, width });
      // A shape that ends at the cut has no line there, and what is open has no ground.
      const isCut =
        shown < 1 &&
        outline !== inBox &&
        stroke !== undefined &&
        fill !== undefined;
      if (isCut)
        paths.push({
          d: closedPath(outline),
          stroke: undefined,
          fill,
          width: 0,
        });
      const last = paths.at(-1);
      // Many lines of one colour are one layer. Areas are not: where two overlap they would cut a hole.
      const hasHoles = style.fillRule === "evenodd";
      if (
        last !== undefined &&
        fill === undefined &&
        gradient === undefined &&
        last.gradient === undefined &&
        !hasHoles &&
        last.hasHoles === undefined &&
        within === undefined &&
        last.isBlunt === undefined &&
        last.stroke === stroke &&
        last.fill === fill &&
        Math.abs(last.width - width) < 0.01
      )
        last.d += drawn;
      else
        paths.push({
          d: drawn,
          stroke: isRimBelow ? undefined : stroke,
          fill: isCut ? undefined : fill,
          width: isRimBelow ? 0 : width,
          ...(gradient !== undefined && { gradient }),
          ...(hasHoles && { hasHoles }),
          ...(within && { soft: { blur, within: place(within) } }),
        });
    }
  return { grid: box.width, paths };
}

/** What makes two drawings the same, whatever their size and colour. */
export const outlineOf = (svg: SVGSVGElement) =>
  [...svg.querySelectorAll(shapes)].map(pathOf).join(" ");
