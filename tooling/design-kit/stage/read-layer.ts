import type {
  LayerNote,
  SetDescription,
  Sizing,
  Variant,
} from "../description";
import type {
  SeenGround,
  SeenIconSize,
  SeenLayer,
  SeenLayout,
  SeenText,
  SeenUse,
} from "../seen";
import { drawingOf, outlineOf } from "./drawing";
import { isClear, keywordOf, lengthOf, px, shadeOf, shadowsOf } from "./values";

export interface Known {
  readonly sets: readonly SetDescription[];
  /** The names of the icons by their outline. */
  readonly icons: ReadonlyMap<string, string>;
}

type Box = readonly [x: number, y: number, width: number, height: number];

const sides = ["top", "right", "bottom", "left"] as const;
const near = (a: number, b: number) => Math.abs(a - b) < 0.6;

const nameOf = (element: Element) => {
  const own = [...element.classList].find((name) => name.startsWith("ui-"));
  return own === undefined
    ? element.tagName.toLowerCase()
    : own.replace(/^ui-/, "").replace(/^.*__/, "");
};

function boxIn(element: Element, origin: DOMRect): Box {
  const box = element.getBoundingClientRect();
  const scale = Number(getComputedStyle(element).scale) || 1;
  const [width, height] = [box.width / scale, box.height / scale];
  return [
    box.x - origin.x - (width - box.width) / 2,
    box.y - origin.y - (height - box.height) / 2,
    width,
    height,
  ];
}

function groundOf(element: Element, pseudo?: string): SeenGround {
  const style = getComputedStyle(element, pseudo);
  const shadows = shadowsOf(style.boxShadow);
  const lined =
    pseudo === undefined ? getComputedStyle(element, "::after") : style;
  const isLined = pseudo === undefined && element.matches(".ui-lined");
  const line = [
    ...(isLined ? shadowsOf(lined.boxShadow) : []),
    ...shadows,
  ].find((each) => each.isInset && each.blur === 0);
  const outer = shadows.find(
    (each) => !each.isInset && each.blur === 0 && each.spread > 0,
  );
  const borderWidth = px(style.borderTopWidth);
  const hasBorder = borderWidth > 0 && !isClear(style.borderTopColor);
  const cast = shadows.some((each) => each.blur > 0);
  return {
    background: isClear(style.backgroundColor)
      ? undefined
      : style.backgroundColor,
    shade: shadeOf(style.backgroundImage),
    line: hasBorder
      ? { color: style.borderTopColor, width: borderWidth }
      : line && { color: line.color, width: line.spread },
    outerLine: outer && { color: outer.color, width: outer.spread },
    shadow: cast ? style.boxShadow : undefined,
    // A thumb that is stretched on its way divides its corners by the stretch.
    radius: px(style.borderTopLeftRadius) * new DOMMatrix(style.transform).a,
    isSquircle: style.getPropertyValue("corner-shape") !== "round",
  };
}

/** A text and the switch that shows it are two properties and need two names. */
const switchOf = ({ shown, text, slot }: LayerNote) =>
  shown !== undefined && (shown === text || shown === slot)
    ? `show ${shown}`
    : shown;

const isSeen = ({ background, shade, line, outerLine, shadow }: SeenGround) =>
  [background, shade, line, outerLine, shadow].some(
    (each) => each !== undefined,
  );

function textOf(element: Element, characters: string): SeenText {
  const style = getComputedStyle(element);
  const isField = element.matches("input, textarea");
  const isEmpty =
    isField && (element as HTMLInputElement).value === "" && characters !== "";
  const line = lengthOf(element, "line-height");
  const isCut = style.textOverflow === "ellipsis";
  return {
    characters,
    size: lengthOf(element, "font-size"),
    line,
    weight: Number(style.fontWeight),
    color: isEmpty
      ? getComputedStyle(element, "::placeholder").color
      : style.color,
    align:
      style.textAlign === "center"
        ? "center"
        : style.textAlign === "end" || style.textAlign === "right"
          ? "right"
          : "left",
    isCut,
    isOneLine:
      isCut ||
      style.whiteSpace === "nowrap" ||
      element.matches("input") ||
      element.getBoundingClientRect().height < line * 1.6,
  };
}

// The elements in the flow as the browser lays them out: those without a box of their own give way to their children.
function childrenOf(element: Element): readonly (Element | Text)[] {
  return [...element.childNodes].flatMap((child): (Element | Text)[] => {
    if (child instanceof Text)
      return child.data.replace(/\u200b/g, "").trim() === "" ? [] : [child];
    if (!(child instanceof Element)) return [];
    const { display } = getComputedStyle(child);
    if (display === "contents") return [...childrenOf(child)];
    return display === "none" ? [] : [child];
  });
}

const isHidden = (element: Element) => {
  const style = getComputedStyle(element);
  const { width, height } = element.getBoundingClientRect();
  return (
    style.visibility === "hidden" ||
    style.opacity === "0" ||
    element.matches(".ui-spoken, input[aria-hidden='true']") ||
    (width <= 1 && height <= 1)
  );
};

const parentIsColumn = ({ parentElement }: Element) =>
  parentElement !== null &&
  getComputedStyle(parentElement).flexDirection === "column";

/** A row at the end of a column: here it fills the column and begins at its end. */
const isAtEnd = (element: Element) => {
  const { alignSelf, display } = getComputedStyle(element);
  return (
    ["end", "flex-end", "flow-end"].includes(alignSelf) &&
    !display.startsWith("inline")
  );
};

const isAbsolute = (element: Element) =>
  ["absolute", "fixed"].includes(getComputedStyle(element).position);

export function createReader({ sets, icons }: Known, own: SetDescription) {
  const layers = Object.entries(own.layers ?? {});
  const noteOf = (element: Element, notes = layers): LayerNote =>
    notes
      .filter(([selector]) => element.matches(selector))
      .reduce<LayerNote>((all, [, note]) => ({ ...all, ...note }), {});

  function partIn(element: Element): SeenUse | undefined {
    const set = sets.find((each) => each !== own && element.matches(each.root));
    if (set === undefined) return undefined;
    const block = [...element.classList].find((name) =>
      set.root.includes(`.${name}`),
    );
    const known = set.recognise?.(element) ?? {};
    const variant: Record<string, string> = {};
    for (const [property, values] of Object.entries(set.variants))
      variant[property] =
        known[property] ??
        (property === "state" && element.matches(":disabled, [data-disabled]")
          ? "disabled"
          : (values.find((value) =>
              element.classList.contains(`${block}--${value}`),
            ) ??
            values[0] ??
            ""));
    const texts: Record<string, string> = {};
    const shown: Record<string, boolean> = {};
    const swaps: Record<string, string> = {};
    const sizes: Record<string, SeenIconSize> = {};
    for (const [selector, note] of Object.entries(set.layers ?? {})) {
      const found = [...element.querySelectorAll(selector)].find(
        (each) => !isHidden(each),
      );
      const property = switchOf(note);
      if (property !== undefined) shown[property] ||= found !== undefined;
      if (found === undefined) continue;
      if (note.text !== undefined)
        texts[note.text] = found.textContent?.trim() ?? "";
      const swap =
        note.swap ??
        (found instanceof SVGSVGElement && note.shown !== undefined
          ? `${note.shown} icon`
          : undefined);
      if (swap !== undefined && found instanceof SVGSVGElement) {
        swaps[swap] = icons.get(outlineOf(found)) ?? "";
        sizes[swap] = {
          size: found.getBoundingClientRect().width,
          stroke: drawingOf(found).paths[0]?.width ?? 0,
        };
      }
    }
    return {
      component: set.component,
      variant,
      texts,
      shown,
      icons: swaps,
      sizes,
    };
  }

  function sizingOf(
    element: Element,
    parent: Element | undefined,
    isRoot: boolean,
  ): readonly [Sizing, Sizing] {
    const style = getComputedStyle(element);
    const asked = (["width", "height"] as const).map((property) =>
      keywordOf(element, property),
    );
    const isShaped = style.aspectRatio !== "auto";
    const hugs = (keyword: string | undefined) =>
      ["auto", "fit-content", "max-content"].includes(keyword ?? "");
    if (isRoot || parent === undefined || isAbsolute(element))
      return [
        hugs(asked[0]) && (own.width === undefined || asked[0] !== "auto")
          ? "hug"
          : "fixed",
        hugs(asked[1]) && !isShaped ? "hug" : "fixed",
      ];
    const around = getComputedStyle(parent);
    const isFlex = around.display.endsWith("flex");
    const isGrid = around.display.endsWith("grid");
    const isRow = isFlex && around.flexDirection.startsWith("row");
    const grows = isFlex && Number(style.flexGrow) > 0;
    const across = (own: string, given: string) => {
      const value = own === "auto" ? given : own;
      return value === "normal" || value === "stretch";
    };
    const stretches = across(style.alignSelf, around.alignItems);
    // Nothing fills a box that is as high as what is in it.
    const isAroundHugging = hugs(keywordOf(parent, "height"));
    const along = (keyword: string | undefined, isMain: boolean): Sizing => {
      if (keyword === "percent") return "fill";
      if (keyword === "length") return isMain && grows ? "fill" : "fixed";
      if (isShaped) return "fixed";
      if (isMain) return grows ? "fill" : "hug";
      return stretches ? "fill" : "hug";
    };
    if (element.matches(".ui-ink-box"))
      return [isRow ? along(asked[0], true) : "fill", "hug"];
    if (isFlex)
      return isRow
        ? [along(asked[0], true), along(asked[1], false)]
        : [
            isAtEnd(element) ? "fill" : along(asked[0], false),
            grows && isAroundHugging ? "hug" : along(asked[1], true),
          ];
    if (isGrid) {
      const wide = across(style.justifySelf, around.justifyItems);
      return [
        asked[0] === "length" ? "fixed" : wide ? "fill" : "hug",
        asked[1] === "length" ? "fixed" : "hug",
      ];
    }
    if (isShaped) return ["fixed", "fixed"];
    const isBlock = !style.display.startsWith("inline");
    return [
      asked[0] === "length" ? "fixed" : isBlock ? "fill" : "hug",
      asked[1] === "length" ? "fixed" : "hug",
    ];
  }

  // The room beside a child that only this child brings: it goes when the child is hidden, so it belongs to a box
  // around it.
  const margins = new WeakMap<SeenLayer, readonly number[]>();
  const hasSideRoom = (layer: SeenLayer, isRow: boolean) =>
    (isRow ? layer.height : layer.width) === "fill" &&
    (isRow ? [0, 2] : [1, 3]).some(
      (side) => (margins.get(layer)?.[side] ?? 0) > 0,
    );
  function withRoom(layer: SeenLayer, isRow: boolean): SeenLayer {
    const given = margins.get(layer);
    const [start = 0, end = 0] = isRow
      ? [given?.[3], given?.[1]]
      : [given?.[0], given?.[2]];
    if (hasSideRoom(layer, isRow)) return withRoomAround(layer, given ?? []);
    if (start === 0 && end === 0) return layer;
    const [x, y, width, height] = layer.box;
    const { shownProperty, slotProperty, ...child } = layer;
    const isInside = start < 0 || end < 0;
    const around: Box = isRow
      ? [x - start, y, width + start + end, height]
      : [x, y - start, width, height + start + end];
    return {
      ...plain,
      name: `${layer.name} room`,
      box: around,
      width:
        isInside && isRow
          ? "fixed"
          : layer.width === "fixed"
            ? "hug"
            : layer.width,
      height:
        isInside && !isRow
          ? "fixed"
          : layer.height === "fixed"
            ? "hug"
            : layer.height,
      layout: {
        direction: isRow ? "horizontal" : "vertical",
        gap: 0,
        padding: isInside
          ? [0, 0, 0, 0]
          : isRow
            ? [0, end, 0, start]
            : [start, 0, end, 0],
        border: [0, 0, 0, 0],
        main: isInside ? "center" : "min",
        cross: "min",
      },
      ...(shownProperty !== undefined && { shownProperty }),
      ...(slotProperty !== undefined && { slotProperty }),
      children: [
        {
          ...child,
          box: isRow ? [start, 0, width, height] : [0, start, width, height],
        },
      ],
    };
  }

  function withRoomAround(
    layer: SeenLayer,
    room: readonly number[],
  ): SeenLayer {
    const [top = 0, right = 0, bottom = 0, left = 0] = room;
    const [x, y, width, height] = layer.box;
    return {
      ...plain,
      name: `${layer.name} room`,
      box: [x - left, y - top, width + left + right, height + top + bottom],
      width: layer.width,
      height: layer.height,
      layout: {
        direction: "vertical",
        gap: 0,
        padding: room,
        border: [0, 0, 0, 0],
        main: "min",
        cross: "min",
      },
      children: [{ ...layer, box: [left, top, width, height] }],
    };
  }

  function layoutOf(
    element: Element,
    flow: readonly SeenLayer[],
    hasRooms = false,
  ): SeenLayout | undefined {
    const style = getComputedStyle(element);
    const isFlex = style.display.endsWith("flex");
    const isGrid = style.display.endsWith("grid");
    const [first, second] = flow;
    const isBeside =
      first !== undefined &&
      second !== undefined &&
      second.box[0] >= first.box[0] + first.box[2] - 1;
    const isRow = isFlex
      ? style.flexDirection.startsWith("row")
      : isBeside ||
        (second === undefined && (isGrid || first?.width === "fixed"));
    const ends: Record<string, "center" | "max"> = {
      center: "center",
      "flex-end": "max",
      "flow-end": "max",
      end: "max",
    };
    const along = isGrid ? style.justifyItems : style.justifyContent;
    const [only] = flow;
    const isLast =
      style.display === "block" &&
      second === undefined &&
      only !== undefined &&
      only.width === "fixed" &&
      only.box[0] > element.clientWidth / 4;
    const main =
      isLast || (parentIsColumn(element) && isAtEnd(element))
        ? "max"
        : along === "space-between"
          ? "spaceBetween"
          : ends[along];
    const cross =
      style.alignItems === "baseline" ? "baseline" : ends[style.alignItems];
    // A border without a style still has the width it would have.
    const border = sides.map((side) =>
      style.getPropertyValue(`border-${side}-style`) === "none"
        ? 0
        : lengthOf(element, `border-${side}-width`),
    );
    const gaps = flow.slice(1).map((each, index) => {
      const before = flow[index];
      if (before === undefined) return 0;
      const at = isRow ? 0 : 1;
      return each.box[at] - before.box[at] - before.box[at === 0 ? 2 : 3];
    });
    const asked = lengthOf(element, isRow ? "column-gap" : "row-gap");
    if (!hasRooms && flow.some((each) => hasSideRoom(each, isRow)))
      return undefined;
    const [real = asked] = gaps;
    if (main !== "spaceBetween" && gaps.some((gap) => !near(gap, real)))
      return undefined;
    // Margins at both ends belong to the room of the box, as they do in a layout without margins.
    const room = sides.map((side) => lengthOf(element, `padding-${side}`));
    if (
      !hasRooms &&
      (!isFlex ||
        style.justifyContent === "normal" ||
        element.matches(".ui-ink-box"))
    ) {
      const elements = childrenOf(element).filter(
        (each) =>
          each instanceof Element && !isAbsolute(each) && !isHidden(each),
      ) as Element[];
      const [head, tail] = [elements[0], elements.at(-1)];
      const [start, end] = isRow ? [3, 1] : [0, 2];
      if (head !== undefined)
        room[start] =
          (room[start] ?? 0) +
          lengthOf(head, isRow ? "margin-left" : "margin-top");
      if (tail !== undefined)
        room[end] =
          (room[end] ?? 0) +
          lengthOf(tail, isRow ? "margin-right" : "margin-bottom");
    }
    return {
      direction: isRow ? "horizontal" : "vertical",
      gap: near(real, asked) ? asked : Math.round(real * 2) / 2,
      padding: room.map((each) => (Math.abs(each) < 0.75 ? 0 : each)),
      border,
      main:
        main === "spaceBetween" &&
        flow.some((each) => (isRow ? each.width : each.height) === "fill")
          ? "min"
          : (main ?? "min"),
      cross: cross ?? "min",
    };
  }

  function placeOf(element: Element): NonNullable<SeenLayer["absolute"]> {
    const set = Object.fromEntries(
      sides.map((side) => [side, keywordOf(element, side) !== "auto"]),
    );
    return {
      horizontal:
        set["left"] && set["right"]
          ? "stretch"
          : set["right"]
            ? "right"
            : "left",
      vertical:
        set["top"] && set["bottom"]
          ? "stretch"
          : set["bottom"]
            ? "bottom"
            : "top",
    };
  }

  const plain = {
    opacity: 1,
    clips: false,
    children: [],
  } as const;

  function lettersOf(letters: readonly SeenLayer[], gap: number): SeenLayer {
    const [head] = letters;
    const tail = letters.at(-1);
    if (head === undefined || tail === undefined) throw new Error("No letters");
    const [x, y, , height] = head.box;
    return {
      ...plain,
      name: "words",
      box: [x, y, tail.box[0] + tail.box[2] - x, height],
      width: "hug",
      height: "hug",
      layout: {
        direction: "horizontal",
        gap,
        padding: [0, 0, 0, 0],
        border: [0, 0, 0, 0],
        main: "min",
        cross: "baseline",
      },
      children: letters.map((each) => ({
        ...each,
        box: [each.box[0] - x, each.box[1] - y, each.box[2], each.box[3]],
      })),
    };
  }

  function readText(
    element: Element,
    characters: string,
    box: Box,
    sizing: readonly [Sizing, Sizing],
    note: LayerNote,
  ): SeenLayer {
    const most = keywordOf(element, "max-width");
    return {
      ...plain,
      ...(sizing[0] === "fill" &&
        most === "length" && { maxWidth: lengthOf(element, "max-width") }),
      name: note.name ?? note.text ?? nameOf(element),
      box,
      width: note.width ?? sizing[0],
      height: "hug",
      text: textOf(element, characters),
      ...(note.text !== undefined && { textProperty: note.text }),
      ...(note.shown !== undefined && {
        shownProperty: switchOf(note),
      }),
    };
  }

  // The ring lies outside the control and takes no room; a part may hand it to its `::before`.
  function ringOf(element: Element, box: Box): SeenLayer | undefined {
    for (const pseudo of [undefined, "::before"]) {
      const style = getComputedStyle(element, pseudo);
      if (style.outlineStyle === "none" || isClear(style.outlineColor))
        continue;
      const width = px(style.outlineWidth);
      const inset = pseudo === undefined ? 0 : -px(style.top);
      const reach =
        px(style.outlineOffset) +
        width +
        (pseudo === undefined
          ? 0
          : inset - px(getComputedStyle(element).borderTopWidth));
      return {
        ...plain,
        name: "focus ring",
        box: [-reach, -reach, box[2] + 2 * reach, box[3] + 2 * reach],
        width: "fixed",
        height: "fixed",
        absolute: { horizontal: "stretch", vertical: "stretch" },
        ground: {
          background: undefined,
          shade: undefined,
          line: { color: style.outlineColor, width },
          outerLine: undefined,
          shadow: undefined,
          radius:
            Math.min(
              px(getComputedStyle(element).borderTopLeftRadius),
              box[2] / 2,
              box[3] / 2,
            ) +
            reach *
              px(
                getComputedStyle(element).getPropertyValue("--squircle-offset"),
              ),
          isSquircle: true,
        },
      };
    }
    return undefined;
  }

  // A `::before` with a ground of its own in the flow, such as the point of a badge.
  function pointOf(element: Element): SeenLayer | undefined {
    const style = getComputedStyle(element, "::before");
    if (
      style.content === "none" ||
      style.position === "absolute" ||
      isClear(style.backgroundColor)
    )
      return undefined;
    const ground = groundOf(element, "::before");
    const start = px(getComputedStyle(element).paddingLeft);
    const height = element.getBoundingClientRect().height;
    const size = px(style.height);
    return {
      ...plain,
      name: "point",
      box: [start, (height - size) / 2, px(style.width), size],
      width: "fixed",
      height: "fixed",
      ground: { ...ground, isSquircle: false },
    };
  }

  function iconOf(
    element: SVGSVGElement,
    box: Box,
    common: Omit<SeenLayer, "box">,
    note: LayerNote,
  ): SeenLayer {
    const icon = icons.get(outlineOf(element));
    const drawing = drawingOf(element);
    const swap =
      note.swap ??
      (note.shown === undefined ? undefined : `${note.shown} icon`);
    const [path] = drawing.paths;
    return {
      ...common,
      box,
      width: "fixed",
      height: "fixed",
      ...(icon === undefined
        ? { drawing }
        : {
            icon: {
              name: icon,
              size: box[2],
              color:
                path?.stroke ?? path?.fill ?? getComputedStyle(element).color,
              stroke: path?.stroke === undefined ? 0 : path.width,
            },
            ...(swap !== undefined && { swapProperty: swap }),
          }),
    };
  }

  // A line between two rows, which the lower one draws in the gap above it.
  function dividerOf(element: Element, box: Box): SeenLayer | undefined {
    const style = getComputedStyle(element, "::before");
    const width = px(style.borderTopWidth);
    if (
      style.content === "none" ||
      style.position !== "absolute" ||
      width === 0 ||
      px(style.borderBottomWidth) > 0 ||
      isClear(style.borderTopColor)
    )
      return undefined;
    const [left, right] = [px(style.left), px(style.right)];
    return {
      ...plain,
      name: "divider",
      box: [left, px(style.top), box[2] - left - right, width],
      width: "fixed",
      height: "fixed",
      absolute: { horizontal: "stretch", vertical: "top" },
      shownProperty: "divider",
      ground: {
        background: style.borderTopColor,
        shade: undefined,
        line: undefined,
        outerLine: undefined,
        shadow: undefined,
        radius: 0,
        isSquircle: false,
      },
    };
  }

  function acrossParent(layer: SeenLayer, parent: Element): SeenLayer {
    const [x, y, , height] = layer.box;
    const left =
      lengthOf(parent, "padding-left") +
      px(getComputedStyle(parent).borderLeftWidth);
    const right =
      lengthOf(parent, "padding-right") +
      px(getComputedStyle(parent).borderRightWidth);
    return {
      ...layer,
      box: [
        left,
        y,
        parent.getBoundingClientRect().width - left - right,
        height,
      ],
      children: layer.children.map((each) => ({
        ...each,
        box: [each.box[0] + x - left, each.box[1], each.box[2], each.box[3]],
      })),
    };
  }

  function read(
    element: Element,
    origin: DOMRect,
    parent?: Element,
  ): SeenLayer | undefined {
    const found = readLayer(element, origin, parent);
    const layer =
      found !== undefined &&
      parent !== undefined &&
      parentIsColumn(element) &&
      isAtEnd(element)
        ? acrossParent(found, parent)
        : found;
    if (layer !== undefined)
      margins.set(
        layer,
        sides.map((side) => lengthOf(element, `margin-${side}`)),
      );
    return layer;
  }

  function readLayer(
    element: Element,
    origin: DOMRect,
    parent?: Element,
  ): SeenLayer | undefined {
    const isRoot = parent === undefined;
    const note = noteOf(element);
    if (note.skip || (!isRoot && note.unseen !== true && isHidden(element)))
      return undefined;
    const style = getComputedStyle(element);
    const box = boxIn(element, origin);
    const [askedWidth, askedHeight] = sizingOf(element, parent, isRoot);
    const width = note.width ?? askedWidth;
    const height = note.height ?? askedHeight;
    const common = {
      name: note.name ?? nameOf(element),
      box,
      width,
      height,
      opacity: Number(style.opacity),
      clips: false,
      ...(isHidden(element) && !isRoot && { opacity: 0 }),
      ...(!isRoot && isAbsolute(element) && { absolute: placeOf(element) }),
      ...(note.shown !== undefined && {
        shownProperty: switchOf(note),
      }),
      ...(note.slot !== undefined && { slotProperty: note.slot }),
      ...(isRoot &&
        width === "fixed" &&
        keywordOf(element, "width") !== "length" && { isSampleWidth: true }),
      children: [] as readonly SeenLayer[],
    };

    if (element instanceof SVGSVGElement && !isRoot) {
      const inset = lengthOf(element, "padding-left");
      const around = groundOf(element);
      if (inset > 0 && isSeen(around))
        return {
          ...common,
          width: "fixed",
          height: "fixed",
          ground: around,
          layout: {
            direction: "horizontal",
            gap: 0,
            padding: [inset, inset, inset, inset],
            border: [0, 0, 0, 0],
            main: "center",
            cross: "center",
          },
          children: [
            iconOf(
              element,
              [inset, inset, box[2] - 2 * inset, box[3] - 2 * inset],
              { ...plain, name: "icon", width: "fixed", height: "fixed" },
              note,
            ),
          ],
        };
      return iconOf(element, box, common, note);
    }

    const use = isRoot ? undefined : partIn(element);
    if (use !== undefined)
      return {
        ...common,
        use,
        ground: groundOf(element),
        ...(note.minWidth !== undefined && { minWidth: note.minWidth }),
      };

    const ownBox = element.getBoundingClientRect();
    if (element.matches("input")) {
      const field = element;
      return readText(
        element,
        field.value || field.placeholder,
        box,
        ["fill", "hug"],
        note,
      );
    }

    const ground = groundOf(
      note.groundOf === undefined
        ? element
        : (element.closest("[data-cell]")?.querySelector(note.groundOf) ??
            element),
    );
    const nodes = childrenOf(element);
    const elements = nodes.filter((each) => each instanceof Element);
    const isField = element.matches("textarea");
    const isWords = isField || (nodes.length > 0 && elements.length === 0);
    const point = pointOf(element);
    const padding = sides.map((side) => lengthOf(element, `padding-${side}`));
    const isBare =
      !isSeen(ground) &&
      padding.every((each) => each === 0) &&
      point === undefined;
    const words = isField
      ? element.value || element.placeholder
      : (element.textContent ?? "").trim();

    if (isWords && isBare && !isRoot && note.slot === undefined)
      return {
        ...readText(element, words, box, [width, height], note),
        opacity: common.opacity,
      };

    let children: SeenLayer[];
    if (isWords) {
      const range = document.createRange();
      range.selectNodeContents(element);
      const inside = range.getBoundingClientRect();
      const isBlock =
        !style.display.endsWith("flex") || style.flexDirection === "column";
      const isFilling = isBlock && width !== "hug";
      children = [
        readText(
          element,
          words,
          isField
            ? [
                padding[3] ?? 0,
                padding[0] ?? 0,
                ownBox.width - (padding[1] ?? 0) - (padding[3] ?? 0),
                lengthOf(element, "line-height"),
              ]
            : isFilling
              ? [
                  padding[3] ?? 0,
                  inside.y - ownBox.y,
                  ownBox.width - (padding[1] ?? 0) - (padding[3] ?? 0),
                  inside.height,
                ]
              : [
                  inside.x - ownBox.x,
                  inside.y - ownBox.y,
                  inside.width,
                  inside.height,
                ],
          [isFilling ? "fill" : "hug", "hug"],
          {
            name: note.text ?? "text",
            ...(note.text !== undefined && { text: note.text }),
          },
        ),
      ];
    } else {
      children = elements.flatMap((each) => {
        const child = read(each, ownBox, element);
        return child === undefined ? [] : [child];
      });
      if (note.column !== undefined) {
        const { name, of } = note.column;
        const members = elements.filter((each) =>
          of.some((selector) => each.matches(selector)),
        );
        const inside = members.flatMap((each) => {
          const child = read(each, ownBox, element);
          return child === undefined ? [] : [child];
        });
        const [head] = inside;
        if (head !== undefined) {
          const place = children.findIndex((each) => each.name === head.name);
          const top = Math.min(...inside.map((each) => each.box[1]));
          const left = Math.min(...inside.map((each) => each.box[0]));
          const right = Math.max(
            ...inside.map((each) => each.box[0] + each.box[2]),
          );
          const bottom = Math.max(
            ...inside.map((each) => each.box[1] + each.box[3]),
          );
          const names = new Set(inside.map((each) => each.name));
          children = children.filter((each) => !names.has(each.name));
          children.splice(place, 0, {
            ...plain,
            name,
            box: [left, top, right - left, bottom - top],
            width: "fill",
            height: "hug",
            layout: {
              direction: "vertical",
              gap: lengthOf(element, "row-gap"),
              padding: [0, 0, 0, 0],
              border: [0, 0, 0, 0],
              main: "min",
              cross: "min",
            },
            children: inside.map((each) => ({
              ...each,
              width: "fill" as const,
              box: [
                each.box[0] - left,
                each.box[1] - top,
                each.box[2],
                each.box[3],
              ],
            })),
          });
        }
      }
    }
    if (point !== undefined) children = [point, ...children];

    const [only] = children;
    // A box that only holds another one of the same size says nothing to a designer.
    if (
      !isRoot &&
      isBare &&
      children.length === 1 &&
      only !== undefined &&
      note.slot === undefined &&
      note.shown === undefined &&
      note.name === undefined &&
      near(only.box[2], box[2]) &&
      near(only.box[3], box[3])
    )
      return {
        ...only,
        ...(note.text !== undefined && {
          name: note.text,
          textProperty: note.text,
        }),
        box: [
          box[0] + only.box[0],
          box[1] + only.box[1],
          only.box[2],
          only.box[3],
        ],
        width: only.width === "fixed" ? "fixed" : width,
        height:
          only.height === "fixed" || only.text !== undefined
            ? only.height
            : height,
        opacity: only.opacity * common.opacity,
      };

    let flow = children.filter((each) => each.absolute === undefined);
    // A row of a fixed height would hang its letters from the top: they get a box of their own, and that is centred.
    const isOnBaseline = style.alignItems === "baseline" && height !== "hug";
    const letters = flow.filter((each) => each.text !== undefined);
    if (
      isOnBaseline &&
      letters.length > 1 &&
      letters.every((each, index) => flow.at(index - letters.length) === each)
    ) {
      const words = lettersOf(letters, lengthOf(element, "column-gap"));
      children = children.flatMap((each) =>
        each === letters[0] ? [words] : letters.includes(each) ? [] : [each],
      );
      flow = children.filter((each) => each.absolute === undefined);
    }
    const over = [dividerOf(element, box), ringOf(element, box)].filter(
      (each) => each !== undefined,
    );
    const least = (property: string) => {
      const value = lengthOf(element, property);
      return value > 0 ? value : undefined;
    };
    const minHeight = height === "hug" ? least("min-height") : undefined;
    const minWidth = width === "hug" ? least("min-width") : undefined;
    let layout: SeenLayout | undefined;
    if (flow.length > 0 || note.slot !== undefined) {
      layout = layoutOf(element, flow);
      if (layout === undefined) {
        const [first, second] = flow;
        const isRow =
          first !== undefined &&
          second !== undefined &&
          second.box[0] >= first.box[0] + first.box[2] - 1;
        const roomy = new Map(
          flow.map((each) => [each, withRoom(each, isRow)]),
        );
        children = children.map((each) => roomy.get(each) ?? each);
        layout = layoutOf(element, [...roomy.values()], true);
      }
      if (layout === undefined)
        throw new Error(
          `${own.component}: the gaps in "${nameOf(element)}" differ; give it a \`column\``,
        );
    }
    // The program has no component that is a slot itself.
    if (isRoot && layout !== undefined && note.slot !== undefined) {
      const { slotProperty } = common;
      const holder: SeenLayer = {
        ...plain,
        name: "content",
        box: [0, 0, box[2], box[3]],
        width: width === "hug" ? "hug" : "fill",
        height: height === "hug" ? "hug" : "fill",
        layout: { ...layout, padding: [0, 0, 0, 0], border: [0, 0, 0, 0] },
        ...(slotProperty !== undefined && { slotProperty }),
        children,
      };
      children = [holder];
      delete (common as { slotProperty?: string }).slotProperty;
    }
    if (isOnBaseline && layout !== undefined)
      layout = { ...layout, cross: "center" };
    return {
      ...common,
      clips: ["hidden", "clip"].includes(style.overflowX) && ground.radius > 0,
      ...(minHeight !== undefined && { minHeight }),
      ...(minWidth !== undefined && { minWidth }),
      ground,
      ...(layout !== undefined && { layout }),
      children: [...children, ...over],
    };
  }

  return (cell: Element, variant: Variant) => {
    const root = cell.querySelector(own.root);
    if (root === null)
      throw new Error(
        `${own.component}: "${own.root}" is not there for ${JSON.stringify(variant)}`,
      );
    const layer = read(root, root.getBoundingClientRect());
    if (layer === undefined) throw new Error(`${own.component} shows nothing`);
    return layer;
  };
}
