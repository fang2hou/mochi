import type { SeenDrawing } from "../seen";
import { isClear, px } from "./values";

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
      return [
        {
          d,
          stroke: paint(style.stroke),
          fill: paint(style.fill),
          width: px(style.strokeWidth) * scale,
        },
      ];
    }),
  };
}

/** What makes two drawings the same, whatever their size and colour. */
export const outlineOf = (svg: SVGSVGElement) =>
  [...svg.querySelectorAll(shapes)].map(pathOf).join(" ");
