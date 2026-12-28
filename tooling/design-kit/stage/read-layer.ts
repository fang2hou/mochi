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
import { drawingIn, drawingOf, outlineOf } from "./drawing";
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

/** Its box, and that of words in a line as high as the line, where the browser says only how high the letters are. */
function boxOf(element: Element): DOMRect {
  const box = element.getBoundingClientRect();
  if (getComputedStyle(element).display !== "inline") return box;
  const more = lengthOf(element, "line-height") - box.height;
  return more > 0
    ? new DOMRect(box.x, box.y - more / 2, box.width, box.height + more)
    : box;
}

function boxIn(element: Element, origin: DOMRect): Box {
  const box = boxOf(element);
  const scale = Number(getComputedStyle(element).scale) || 1;
  const [width, height] = [box.width / scale, box.height / scale];
  return [
    box.x - origin.x - (width - box.width) / 2,
    box.y - origin.y - (height - box.height) / 2,
    width,
    height,
  ];
}

const isSquircle = (style: CSSStyleDeclaration) =>
  /squircle|superellipse\(2\)/.test(
    style.getPropertyValue("corner-top-left-shape"),
  );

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
  const borders = sides.map((side) => ({
    width: px(style.getPropertyValue(`border-${side}-width`)),
    color: style.getPropertyValue(`border-${side}-color`),
  }));
  const drawn = borders.map(({ width, color }) => width > 0 && !isClear(color));
  const border = borders[drawn.indexOf(true)];
  const cast = shadows.some((each) => each.blur > 0);
  return {
    background: isClear(style.backgroundColor)
      ? undefined
      : style.backgroundColor,
    // The light over words lies in the letters alone.
    shade: style.backgroundClip.includes("text")
      ? undefined
      : shadeOf(style.backgroundImage),
    line: border
      ? { ...border, ...(!drawn.every(Boolean) && { sides: drawn }) }
      : line && { color: line.color, width: line.spread },
    outerLine: outer && { color: outer.color, width: outer.spread },
    shadow: cast ? style.boxShadow : undefined,
    // A thumb that is stretched on its way divides its corners by the stretch.
    radius: px(style.borderTopLeftRadius) * new DOMMatrix(style.transform).a,
    isSquircle: isSquircle(style),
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

/** How high the words of a field are, which it does not say itself. */
function heightOf(field: Element, words: string, padding: readonly number[]) {
  const probe = document.createElement("div");
  const { font, lineHeight } = getComputedStyle(field);
  const width =
    field.getBoundingClientRect().width - (padding[1] ?? 0) - (padding[3] ?? 0);
  Object.assign(probe.style, {
    font,
    lineHeight,
    width: `${width}px`,
    whiteSpace: "pre-wrap",
    position: "absolute",
  });
  probe.textContent = words;
  document.body.append(probe);
  const { height } = probe.getBoundingClientRect();
  probe.remove();
  return height;
}

/** A picture no larger than twice its place, as a file. */
function pictureOf(image: HTMLImageElement): string {
  const { width, height } = image.getBoundingClientRect();
  const canvas = document.createElement("canvas");
  const share = Math.max(
    width / image.naturalWidth,
    height / image.naturalHeight,
  );
  const [wide, high] = [width / share, height / share];
  canvas.width = Math.round(width * 2);
  canvas.height = Math.round(height * 2);
  canvas
    .getContext("2d")
    ?.drawImage(
      image,
      (image.naturalWidth - wide) / 2,
      (image.naturalHeight - high) / 2,
      wide,
      high,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  return canvas.toDataURL("image/png");
}

function textOf(element: Element, characters: string): SeenText {
  const style = getComputedStyle(element);
  const isField = element.matches("input, textarea");
  const isEmpty =
    isField && (element as HTMLInputElement).value === "" && characters !== "";
  const line = lengthOf(element, "line-height");
  const isWrapped =
    element.matches("textarea") &&
    heightOf(
      element,
      characters,
      sides.map((side) => px(style.getPropertyValue(`padding-${side}`))),
    ) >
      line * 1.6;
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
      (element.matches("textarea")
        ? !isWrapped
        : element.getBoundingClientRect().height < line * 1.6),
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

/** The words that stand beside other elements, such as those of a label beside its note. */
const looseWords = (element: Element) => {
  const nodes = childrenOf(element);
  const words = nodes.filter((each) => each instanceof Text);
  return words.length > 0 && words.length < nodes.length
    ? words.map(({ data }) => data.trim()).join(" ")
    : undefined;
};

const fieldWords = (element: Element) =>
  element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement
    ? element.value || element.placeholder
    : undefined;

/** An arrow the sheet turns by a quarter is another icon here. */
const turned: Readonly<Record<string, string>> = {
  "ChevronDown -90deg": "ChevronRight",
  "ChevronDown 90deg": "ChevronLeft",
  "ChevronDown 180deg": "ChevronUp",
};

const isHidden = (element: Element) => {
  const style = getComputedStyle(element);
  const { width, height } = element.getBoundingClientRect();
  return (
    style.visibility === "hidden" ||
    style.opacity === "0" ||
    element.matches(
      ".ui-spoken, input[aria-hidden='true'], .ui-scroll-area__fade, .ui-scroll-area__track, [data-base-ui-focus-guard]",
    ) ||
    (width <= 1 && height <= 1)
  );
};

const wrong = "[data-invalid], [aria-invalid='true']";
/** What another part may say about its own state; hover and focus belong to a pointer nobody has there. */
const stateOf = (element: Element, states: readonly string[]) =>
  element.matches(":disabled, [data-disabled], :has(:disabled)")
    ? states.find((each) => each === "disabled")
    : element.matches(`:is(${wrong}), :has(${wrong})`)
      ? states.find((each) => each === "invalid")
      : undefined;

/** One text on its baseline beside signs that stand in the middle: here all of them do. */
const isMostlyCentred = (element: Element) =>
  childrenOf(element).filter(
    (each) =>
      each instanceof Text ||
      (!isHidden(each) &&
        !isAbsolute(each) &&
        getComputedStyle(each).alignSelf !== "center"),
  ).length === 1;

/** A sign in the middle of the row beside what is as high as the row. */
const hasSignInMiddle = (element: Element) =>
  [...element.children].some(
    (each) => getComputedStyle(each).alignSelf === "center",
  );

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
    // A part built on another one has its own class after that of the other.
    const depth = ({ root }: SetDescription) =>
      [...element.classList].findLastIndex((name) => root === `.${name}`);
    const [set] = sets
      .filter((each) => each !== own && element.matches(each.root))
      .toSorted((a, b) => depth(b) - depth(a));
    if (set === undefined) return undefined;
    const block = [...element.classList].find((name) =>
      set.root.includes(`.${name}`),
    );
    const known = set.recognise?.(element) ?? {};
    const variant: Record<string, string> = {};
    for (const [property, values] of Object.entries(set.variants))
      variant[property] =
        known[property] ??
        (property === "state" ? stateOf(element, values) : undefined) ??
        (values.includes("true") && element.matches(`[data-${property}]`)
          ? "true"
          : undefined) ??
        values.find((value) =>
          element.classList.contains(`${block}--${value}`),
        ) ??
        values[0] ??
        "";
    const texts: Record<string, string> = {};
    const shown: Record<string, boolean> = {};
    const swaps: Record<string, string> = {};
    const sizes: Record<string, SeenIconSize> = {};
    for (const [selector, note] of Object.entries(set.layers ?? {})) {
      const found = [
        ...(element.matches(selector) ? [element] : []),
        ...element.querySelectorAll(selector),
      ].find((each) => !isHidden(each));
      const property = switchOf(note);
      if (property !== undefined) shown[property] ||= found !== undefined;
      if (found === undefined) continue;
      if (note.text !== undefined)
        texts[note.text] = (
          fieldWords(found) ??
          looseWords(found) ??
          found.textContent ??
          ""
        ).trim();
      const swap =
        note.swap ??
        (found instanceof SVGSVGElement && note.shown !== undefined
          ? `${note.shown} icon`
          : undefined);
      if (swap !== undefined && found instanceof SVGSVGElement) {
        swaps[swap] = icons.get(outlineOf(found)) ?? "";
        const { paddingLeft, paddingRight } = getComputedStyle(found);
        sizes[swap] = {
          // The drawing alone, without the ground a sign has around it.
          size:
            found.getBoundingClientRect().width -
            parseFloat(paddingLeft) -
            parseFloat(paddingRight),
          stroke: drawingOf(found).paths[0]?.width ?? 0,
        };
      }
    }
    return {
      component: set.component,
      variant,
      inks: set.takesInk === true ? drawingIn(element).paths : [],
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
    if (!isRoot && isAbsolute(element)) {
      const { horizontal, vertical } = placeOf(element);
      return [
        hugs(asked[0]) && horizontal !== "stretch" ? "hug" : "fixed",
        hugs(asked[1]) && !isShaped && vertical !== "stretch" ? "hug" : "fixed",
      ];
    }
    if (isRoot || parent === undefined)
      return [
        hugs(asked[0]) && (own.width === undefined || asked[0] !== "auto")
          ? "hug"
          : "fixed",
        hugs(asked[1]) && !isShaped && style.display !== "table-cell"
          ? "hug"
          : "fixed",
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
    // The first cell of a row takes the room there is, and the others keep their columns.
    if (style.display === "table-cell")
      return [
        element.previousElementSibling === null ? "fill" : "fixed",
        "fixed",
      ];
    if (style.display.startsWith("table") && around.display.startsWith("table"))
      return ["fill", "hug"];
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
  const isPushed = new WeakSet<SeenLayer>();
  const pushGap = new WeakMap<SeenLayer, number>();
  const changed = (layer: SeenLayer, change: Partial<SeenLayer>): SeenLayer => {
    const copy = { ...layer, ...change };
    const given = margins.get(layer);
    if (given !== undefined) margins.set(copy, given);
    if (isPushed.has(layer)) isPushed.add(copy);
    pushGap.set(copy, pushGap.get(layer) ?? 0);
    return copy;
  };
  const inkWidth = new WeakMap<SeenLayer, number>();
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
      ["block", "table-cell"].includes(style.display) &&
      second === undefined &&
      only !== undefined &&
      only.width === "fixed" &&
      only.box[0] > element.clientWidth / 4;
    const main =
      isLast || (parentIsColumn(element) && isAtEnd(element))
        ? "max"
        : style.display === "table-cell" && !isRow
          ? "center"
          : along === "space-between"
            ? "spaceBetween"
            : ends[along];
    const middles = flow.map((each) => each.box[1] + each.box[3] / 2);
    const isLevel =
      middles.length > 1 &&
      middles.every((each) => Math.abs(each - (middles[0] ?? 0)) < 1.1);
    const cross =
      isFlex || isGrid
        ? style.alignItems === "baseline"
          ? isMostlyCentred(element)
            ? "center"
            : "baseline"
          : (ends[style.alignItems] ??
            (isRow && isLevel && hasSignInMiddle(element)
              ? "center"
              : undefined))
        : style.display === "table-cell" || (isRow && isLevel)
          ? "center"
          : undefined;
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
      const nodes = childrenOf(element).filter(
        (each) =>
          each instanceof Text || (!isAbsolute(each) && !isHidden(each)),
      );
      const [head, tail] = [nodes[0], nodes.at(-1)];
      const [start, end] = isRow ? [3, 1] : [0, 2];
      const margin = (node: Element | Text | undefined, side: string) =>
        node instanceof Element && keywordOf(node, `margin-${side}`) !== "auto"
          ? lengthOf(node, `margin-${side}`)
          : 0;
      room[start] = (room[start] ?? 0) + margin(head, isRow ? "left" : "top");
      room[end] = (room[end] ?? 0) + margin(tail, isRow ? "right" : "bottom");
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

  // What is pushed out of a box that cuts it, such as the fill of a bar, is as wide as what is seen of it.
  function cutAt(layer: SeenLayer, width: number): SeenLayer {
    const [x, y, wide, height] = layer.box;
    if (x > -1 || layer.children.length > 0) return layer;
    return {
      ...layer,
      width: "fixed",
      height: "fixed",
      isSampleWidth: true,
      absolute: { horizontal: "share", vertical: "stretch" },
      box: [0, y, Math.min(width, x + wide), height],
    };
  }

  // Nothing fills a column that is as wide as its content: the widest decides, and words are as wide as they are.
  function hugged(children: readonly SeenLayer[], width: number): SeenLayer[] {
    const flow = children.filter(({ absolute }) => absolute === undefined);
    if (flow.some((each) => each.width !== "fill") || flow.length === 0)
      return [...children];
    const widest = Math.max(...flow.map(({ box }) => box[2]));
    return children.map((each) => {
      if (each.absolute !== undefined) return each;
      const [x, y, own, height] = each.box;
      if (each.text !== undefined)
        return each.text.isOneLine
          ? changed(each, {
              width: "hug",
              box: [x, y, inkWidth.get(each) ?? own, height],
            })
          : each;
      return own >= Math.min(widest, width) - 0.6
        ? changed(each, {
            width: "hug",
            children: hugged(each.children, own),
          })
        : each;
    });
  }

  // What lies over another layer in the same place of a grid is centred over it.
  function stacked(element: Element, children: SeenLayer[]): SeenLayer[] {
    if (!getComputedStyle(element).display.endsWith("grid")) return children;
    const flow = children.filter(({ absolute }) => absolute === undefined);
    const largest = flow.toSorted((a, b) => b.box[2] - a.box[2])[0];
    const isOver = ({ box: [x, y, width, height] }: SeenLayer) =>
      largest !== undefined &&
      x + width / 2 > largest.box[0] &&
      x + width / 2 < largest.box[0] + largest.box[2] &&
      y + height / 2 > largest.box[1] &&
      y + height / 2 < largest.box[1] + largest.box[3];
    return children.map((each) =>
      each.absolute === undefined && each !== largest && isOver(each)
        ? changed(each, {
            absolute: { horizontal: "center", vertical: "center" },
          })
        : each,
    );
  }

  // Of the columns of a grid the widest takes the room there is, or all of them where they are equal.
  function onlyWidest(
    line: readonly SeenLayer[],
    isShared = false,
  ): SeenLayer[] {
    const widest = Math.max(...line.map(({ box }) => box[2]));
    return line.map((each) =>
      each.width === "fill" && each.box[2] < widest - 1
        ? changed(each, { width: isShared ? "fixed" : "hug" })
        : each,
    );
  }

  // A grid or a row that breaks has several lines: each with more than one layer becomes a row of its own.
  function inLines(element: Element, children: SeenLayer[]): SeenLayer[] {
    const style = getComputedStyle(element);
    if (!style.display.endsWith("grid") && style.flexWrap !== "wrap")
      return children;
    const lines: SeenLayer[][] = [];
    for (const each of children.filter(({ absolute }) => !absolute)) {
      const last = lines.at(-1);
      const bottom = Math.max(
        ...(last ?? []).map(({ box }) => box[1] + box[3]),
      );
      if (last === undefined || each.box[1] >= bottom - 1) lines.push([each]);
      else last.push(each);
    }
    if (lines.every((line) => line.length === 1)) return children;
    if (lines.length === 1)
      return style.display.endsWith("grid")
        ? onlyWidest(children, style.gridTemplateColumns.includes("subgrid"))
        : children;
    const rows = lines.map((line): SeenLayer => {
      const [only] = line;
      if (only !== undefined && line.length === 1) return only;
      const left = Math.min(...line.map(({ box }) => box[0]));
      const top = Math.min(...line.map(({ box }) => box[1]));
      const right = Math.max(...line.map(({ box }) => box[0] + box[2]));
      const bottom = Math.max(...line.map(({ box }) => box[1] + box[3]));
      const fills = line.filter(({ width }) => width === "fill").length > 0;
      return {
        ...plain,
        name: "line",
        box: [left, top, right - left, bottom - top],
        width: fills ? "fill" : "hug",
        height: "hug",
        layout: {
          direction: "horizontal",
          gap: lengthOf(element, "column-gap"),
          padding: [0, 0, 0, 0],
          border: [0, 0, 0, 0],
          main: "min",
          cross: style.alignItems === "baseline" ? "baseline" : "min",
        },
        children: onlyWidest(line).map((each) =>
          changed(each, {
            box: [
              each.box[0] - left,
              each.box[1] - top,
              each.box[2],
              each.box[3],
            ],
          }),
        ),
      };
    });
    return [...rows, ...children.filter(({ absolute }) => absolute)];
  }

  /** Words beside other elements, which have no element of their own. */
  function readLetters(
    words: Text,
    element: Element,
    origin: DOMRect,
    note: LayerNote,
  ): SeenLayer {
    const range = document.createRange();
    range.selectNodeContents(words);
    const at = range.getBoundingClientRect();
    const text = textOf(element, words.data.replace(/\s+/g, " ").trim());
    const isWrapped = at.height > text.line * 1.6;
    return {
      ...plain,
      name: note.text ?? "text",
      box: [at.x - origin.x, at.y - origin.y, at.width, at.height],
      width: isWrapped ? "fill" : "hug",
      height: "hug",
      text: { ...text, isOneLine: !isWrapped },
      ...(note.text !== undefined && { textProperty: note.text }),
    };
  }

  // What stands at the far end because its margin takes all room: here the layer before it takes that room.
  function pushedApart(
    children: readonly SeenLayer[],
    width: number,
    padding: readonly number[],
  ): SeenLayer[] {
    return children.map((each, index) => {
      const next = children[index + 1];
      if (next === undefined || !isPushed.has(next)) return each;
      const [x, y, , height] = each.box;
      const end = next.box[0] - (margins.get(next)?.[3] ?? 0);
      const gap = pushGap.get(next) ?? 0;
      if (end > width - (padding[1] ?? 0)) return each;
      return changed(each, {
        width: "fill",
        box: [x, y, end - gap - x, height],
      });
    });
  }

  function lettersOf(letters: readonly SeenLayer[], gap: number): SeenLayer {
    const [head] = letters;
    const tail = letters.at(-1);
    if (head === undefined || tail === undefined) throw new Error("No letters");
    const [x, y, , height] = head.box;
    // Without its first word the box goes too, or its gap would push the sign beside it out of the middle.
    const { shownProperty } = head;
    return {
      ...plain,
      ...(shownProperty !== undefined && { shownProperty }),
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
    const range = document.createRange();
    range.selectNodeContents(element);
    const layer: SeenLayer = {
      ...plain,
      ...(sizing[0] === "fill" &&
        most === "length" && { maxWidth: lengthOf(element, "max-width") }),
      name: note.name ?? note.text ?? nameOf(element),
      box,
      width: note.width ?? sizing[0],
      height: "hug",
      text: {
        ...textOf(element, characters),
        ...(note.ownLine && { hasOwnLine: true as const }),
      },
      ...(note.text !== undefined && { textProperty: note.text }),
      ...(note.shown !== undefined && {
        shownProperty: switchOf(note),
      }),
      opacity: isHidden(element)
        ? 0
        : Number(getComputedStyle(element).opacity),
    };
    inkWidth.set(layer, range.getBoundingClientRect().width);
    return layer;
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
              (isSquircle(getComputedStyle(element))
                ? px(
                    getComputedStyle(element).getPropertyValue(
                      "--squircle-offset",
                    ),
                  )
                : 1),
          isSquircle: isSquircle(getComputedStyle(element)),
        },
      };
    }
    return undefined;
  }

  // A `::before` or `::after` with a ground or a line of its own in the flow, such as the point of a badge.
  function pointOf(
    element: Element,
    pseudo: "::before" | "::after",
    isAlone: boolean,
  ): SeenLayer | undefined {
    const style = getComputedStyle(element, pseudo);
    const isLine = px(style.borderTopWidth) > 0;
    if (
      style.content === "none" ||
      style.position === "absolute" ||
      style.opacity === "0" ||
      isClear(isLine ? style.borderTopColor : style.backgroundColor)
    )
      return undefined;
    const ground = isLine
      ? {
          background: style.borderTopColor,
          shade: undefined,
          line: undefined,
          outerLine: undefined,
          shadow: undefined,
          radius: 0,
        }
      : groundOf(element, pseudo);
    const { width: wide, height: high } = element.getBoundingClientRect();
    const around = getComputedStyle(element);
    const width = px(style.width);
    const height = isLine ? px(style.borderTopWidth) : px(style.height);
    const x =
      isAlone && /flex|grid/.test(around.display)
        ? (wide - width) / 2
        : pseudo === "::before"
          ? px(around.paddingLeft)
          : wide - px(around.paddingRight) - width;
    return {
      ...plain,
      name: isLine ? "line" : "point",
      box: [x, (high - height) / 2, width, height],
      width: Number(style.flexGrow) > 0 ? "fill" : "fixed",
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
    const plainIcon = icons.get(outlineOf(element));
    const [turn] = [element, element.parentElement].flatMap((each) => {
      const { rotate } = getComputedStyle(each ?? element);
      return rotate === "none" || rotate === "0deg" ? [] : [rotate];
    });
    const other = turned[`${plainIcon} ${turn}`];
    const icon =
      other !== undefined && [...icons.values()].includes(other)
        ? other
        : plainIcon;
    const drawing = drawingOf(element);
    const swap =
      note.swap ??
      (note.shown === undefined ? undefined : `${note.shown} icon`);
    const [path] = drawing.paths;
    const size = icon === undefined ? undefined : Math.min(box[2], box[3]);
    return {
      ...common,
      box:
        size === undefined
          ? box
          : [
              box[0] + (box[2] - size) / 2,
              box[1] + (box[3] - size) / 2,
              size,
              size,
            ],
      width: "fixed",
      height: "fixed",
      ...(icon === undefined
        ? { drawing: drawingIn(element) }
        : {
            icon: {
              name: icon,
              size: size ?? box[2],
              color:
                path?.stroke ?? path?.fill ?? getComputedStyle(element).color,
              stroke: path?.stroke === undefined ? 0 : path.width,
            },
            ...(swap !== undefined && { swapProperty: swap }),
          }),
    };
  }

  // A ground behind an element that reaches out of it, such as that of an option under the pointer.
  function groundBehind(element: Element, box: Box): SeenLayer | undefined {
    for (const pseudo of ["::before", "::after"]) {
      const style = getComputedStyle(element, pseudo);
      if (
        style.content === "none" ||
        style.position !== "absolute" ||
        !(Number(style.zIndex) < 0) ||
        style.opacity === "0" ||
        isClear(style.backgroundColor)
      )
        continue;
      const [left, top] = [px(style.left), px(style.top)];
      return {
        ...plain,
        name: "ground",
        box: [
          left,
          top,
          box[2] - left - px(style.right),
          box[3] - top - px(style.bottom),
        ],
        width: "fixed",
        height: "fixed",
        absolute: { horizontal: "stretch", vertical: "stretch" },
        ground: groundOf(element, pseudo),
      };
    }
    return undefined;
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
    if (layer === undefined) return layer;
    const isAuto = keywordOf(element, "margin-left") === "auto";
    margins.set(
      layer,
      sides.map((side) =>
        isAuto && side === "left" ? 0 : lengthOf(element, `margin-${side}`),
      ),
    );
    if (isAuto && parent !== undefined) {
      isPushed.add(layer);
      pushGap.set(layer, lengthOf(parent, "column-gap"));
    }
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

    if (note.drawing === true) {
      const { width: wide, height: high, ...own } = common;
      return {
        ...own,
        width: isRoot ? "fixed" : wide,
        height: isRoot ? "fixed" : high,
        drawing: drawingIn(element),
      };
    }
    if (element instanceof HTMLImageElement)
      return {
        ...common,
        width: "fixed",
        height: "fixed",
        ground: groundOf(element),
        picture: pictureOf(element),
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

    const use = isRoot || note.inPlace === true ? undefined : partIn(element);
    if (use !== undefined)
      return {
        ...common,
        use,
        ground: groundOf(element),
        ...(note.minWidth !== undefined && { minWidth: note.minWidth }),
      };

    const ownBox = boxOf(element);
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
    const points = (["::before", "::after"] as const).map((pseudo) =>
      pointOf(element, pseudo, nodes.length === 0),
    );
    const padding = sides.map((side) => lengthOf(element, `padding-${side}`));
    const isBare =
      !isSeen(ground) &&
      padding.every((each) => each === 0) &&
      points.every((each) => each === undefined);
    const words = fieldWords(element) ?? (element.textContent ?? "").trim();

    if (isWords && isBare && !isRoot && note.slot === undefined) {
      const text = readText(element, words, box, [width, height], note);
      return common.absolute === undefined
        ? text
        : { ...text, absolute: common.absolute };
    }

    let children: SeenLayer[];
    if (isWords) {
      const range = document.createRange();
      range.selectNodeContents(element);
      const inside = range.getBoundingClientRect();
      const isBlock =
        !style.display.endsWith("flex") || style.flexDirection === "column";
      const isFilling = isBlock && width !== "hug";
      // The opacity of the element is on its frame, not once more on its words.
      const inner = readText(
        element,
        words,
        isField
          ? [
              padding[3] ?? 0,
              padding[0] ?? 0,
              ownBox.width - (padding[1] ?? 0) - (padding[3] ?? 0),
              heightOf(element, words, padding),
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
          ...(note.ownLine && { ownLine: true as const }),
          ...(note.text !== undefined && { text: note.text }),
        },
      );
      children = [isHidden(element) ? inner : changed(inner, { opacity: 1 })];
    } else {
      children = nodes.flatMap((each) => {
        const child =
          each instanceof Text
            ? readLetters(each, element, ownBox, note)
            : read(each, ownBox, element);
        return child === undefined ? [] : [child];
      });
      children = pushedApart(children, ownBox.width, padding);
      if (["hidden", "clip"].includes(style.overflowX))
        children = children.map((each) => cutAt(each, ownBox.width));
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
    const [before, after] = points;
    children = [before, ...children, after].filter(
      (each) => each !== undefined,
    );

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
        ...(common.absolute !== undefined && { absolute: common.absolute }),
      };

    children = inLines(element, stacked(element, children));
    // In a box with a least width its rows fill it.
    if (
      width === "hug" &&
      note.slot === undefined &&
      !(lengthOf(element, "min-width") > 0)
    )
      children = hugged(children, box[2]);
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
    const behind = groundBehind(element, box);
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
        // Between words in a line lies a space as well as the margin.
        if (!/(flex|grid)$/.test(style.display) && element.children.length > 1)
          for (const [index, each] of flow.entries()) {
            const before = flow[index - 1];
            const room =
              before === undefined
                ? 0
                : each.box[0] -
                  before.box[0] -
                  before.box[2] -
                  (margins.get(before)?.[1] ?? 0);
            if (room > 0)
              margins.set(each, [
                0,
                margins.get(each)?.[1] ?? 0,
                0,
                Math.round(room * 2) / 2,
              ]);
          }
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
          `${own.component}: the gaps in "${nameOf(element)}" differ (${flow.map(({ name, box: [x, y, w, h] }) => `${name} ${[x, y, w, h].map((each) => Math.round(each * 10) / 10).join(" ")}`).join(", ")}); give it a \`column\``,
        );
    }
    // The program has no component that is a slot itself.
    if (isRoot && layout !== undefined && note.slot !== undefined) {
      const { slotProperty } = common;
      const { padding: room, border: edge } = layout;
      const inside = (side: number) => (room[side] ?? 0) + (edge[side] ?? 0);
      const holder: SeenLayer = {
        ...plain,
        name: "content",
        box: [
          inside(3),
          inside(0),
          box[2] - inside(3) - inside(1),
          box[3] - inside(0) - inside(2),
        ],
        width: width === "hug" ? "hug" : "fill",
        height: height === "hug" ? "hug" : "fill",
        layout: { ...layout, padding: [0, 0, 0, 0], border: [0, 0, 0, 0] },
        ...(slotProperty !== undefined && { slotProperty }),
        children: children.map((each) => ({
          ...each,
          box: [
            each.box[0] - inside(3),
            each.box[1] - inside(0),
            each.box[2],
            each.box[3],
          ],
        })),
      };
      children = [holder];
      delete (common as { slotProperty?: string }).slotProperty;
    }
    if (isOnBaseline && layout !== undefined)
      layout = { ...layout, cross: "center" };
    // Lines that reach out of their box by their ink stay in its middle only when it keeps its height.
    const reachesOut =
      element.matches(".ui-ink-box") &&
      (layout?.padding.some((each) => each < 0) ?? false);
    if (reachesOut && layout !== undefined)
      layout = {
        ...layout,
        main: "center",
        // What stands higher than the middle has twice as much room below it.
        padding: [
          0,
          layout.padding[1] ?? 0,
          Math.max(
            0,
            box[3] -
              flow.reduce((all, each) => all + each.box[3], 0) -
              layout.gap * (flow.length - 1) -
              2 * (flow[0]?.box[1] ?? 0),
          ),
          layout.padding[3] ?? 0,
        ],
      };
    // The program centres nothing anew in a box that is stretched later: such a row is as high as what is in it.
    const [highest] = flow.toSorted((a, b) => b.box[3] - a.box[3]);
    if (
      common.absolute?.vertical === "stretch" &&
      !isSeen(ground) &&
      layout?.direction === "horizontal" &&
      layout.cross === "center" &&
      highest !== undefined
    ) {
      const [, top, , high] = highest.box;
      return {
        ...common,
        height: "hug",
        absolute: { ...common.absolute, vertical: "center" },
        box: [box[0], box[1] + top, box[2], high],
        layout,
        children: children.map((each) => ({
          ...each,
          box: [each.box[0], each.box[1] - top, each.box[2], each.box[3]],
        })),
      };
    }
    return {
      ...common,
      ...(!isRoot && element.matches(".dark") && { isDark: true as const }),
      ...(reachesOut && { height: "fixed" as const, isSampleWidth: true }),
      clips:
        (["hidden", "clip"].includes(style.overflowX) && ground.radius > 0) ||
        (style.overflowY !== "visible" &&
          children.some(
            (each) =>
              each.absolute === undefined &&
              each.box[1] + each.box[3] > box[3] + 1,
          )),
      ...(minHeight !== undefined && { minHeight }),
      ...(minWidth !== undefined && { minWidth }),
      ground,
      ...(layout !== undefined && { layout }),
      children: [...(behind ? [behind] : []), ...children, ...over],
    };
  }

  return (cell: Element, variant: Variant) => {
    const root = cell.querySelector(own.root);
    if (root === null)
      throw new Error(
        `${own.component}: "${own.root}" is not there for ${JSON.stringify(variant)}`,
      );
    const layer = read(root, boxOf(root));
    if (layer === undefined) throw new Error(`${own.component} shows nothing`);
    return layer;
  };
}
