import type { LucideIcon } from "lucide-react";
import { type ReactNode, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import * as agentIcons from "../../../registry/ui/agent-icons";
import * as paymentIcons from "../../../registry/ui/payment-icons";
import * as stateSigns from "../../../registry/ui/state-sign";
import { Icon, PauseGlyph, StopGlyph } from "../../../registry/ui/icon";
import "../../../registry/ui/base.css";
import "../../../registry/ui/fonts.css";
import "../../../registry/ui/theme-ink.css";
import "../../../registry/ui/theme-matcha.css";
import "../../../registry/ui/theme-sesame.css";
import "../../../registry/ui/theme-strawberry.css";
import "../../../registry/ui/theme-technology.css";
import "../../../registry/ui/tokens.css";
import type { SetDescription, Variant } from "../description";
import type { SeenIcon, SeenSet } from "../seen";
import { drawingOf, outlineOf } from "./drawing";
import { createReader } from "./read-layer";
import { readTokens } from "./tokens";

type Parts = Readonly<Record<string, readonly SetDescription[]>>;

const allVariants = ({ variants, omit }: SetDescription) =>
  Object.entries(variants)
    .reduce<readonly Variant[]>(
      (found, [property, values]) =>
        found.flatMap((variant) =>
          values.map((value) => ({ ...variant, [property]: value })),
        ),
      [{}],
    )
    .filter((variant) => omit?.(variant) !== true);

const forced: Readonly<Record<string, string>> = {
  hover: "hover",
  pressed: "hover active",
  focus: "focus focus-visible",
};

function Cell({
  set,
  variant,
}: {
  readonly set: SetDescription;
  readonly variant: Variant;
}) {
  const [cell, setCell] = useState<HTMLElement | null>(null);
  return (
    <div
      data-cell={set.component}
      ref={setCell}
      style={{ width: set.width ?? "max-content" }}
    >
      {cell !== null && set.render(variant, cell)}
    </div>
  );
}

const nextFrame = () =>
  new Promise((done) => requestAnimationFrame(() => done(undefined)));

export function start(
  parts: Parts,
  lucide: Readonly<Record<string, LucideIcon>>,
) {
  const host = document.createElement("div");
  host.dataset["stage"] = "";
  document.body.append(host);
  const marks = document.createElement("style");
  const own = document.createElement("style");
  document.head.append(marks, own);
  let root: Root | undefined;
  let holding: readonly SetDescription[] = [];
  let shown: {
    readonly set: SetDescription;
    readonly variant: Variant;
    readonly cell: Element;
  }[] = [];

  const draw = (tree: ReactNode) => {
    root?.unmount();
    root = createRoot(host);
    flushSync(() => root?.render(tree));
  };

  const agents = Object.fromEntries(
    Object.entries({ ...agentIcons, ...stateSigns, ...paymentIcons }).filter(
      ([name]) => /^[A-Z]/.test(name) && name !== "StateSign",
    ),
  ) as unknown as typeof lucide;
  const icons = new Map<string, string>();
  const seenIcons: SeenIcon[] = [];
  draw(
    <>
      {Object.entries({ ...lucide, ...agents }).map(([name, icon]) => (
        <span key={name} data-icon={name}>
          <Icon icon={icon} />
        </span>
      ))}
      <span data-icon="Stop">
        <StopGlyph size={16} />
      </span>
      <span data-icon="Pause">
        <PauseGlyph size={16} />
      </span>
    </>,
  );
  for (const holder of host.querySelectorAll<HTMLElement>("[data-icon]")) {
    const svg = holder.querySelector("svg");
    const name = holder.dataset["icon"];
    if (svg === null || name === undefined) continue;
    const outline = outlineOf(svg);
    if (icons.has(outline)) continue;
    icons.set(outline, name);
    seenIcons.push({ name, drawing: drawingOf(svg) });
  }
  const known = { sets: Object.values(parts).flat(), icons };

  window.stage = {
    parts: Object.keys(parts),
    owners: () =>
      Object.fromEntries(
        Object.entries(parts).flatMap(([part, sets]) =>
          sets.map(({ component }) => [component, part]),
        ),
      ),
    icons: () => seenIcons,
    tokens: readTokens,
    async show(part) {
      const sets = parts[part];
      if (sets === undefined) throw new Error(`There is no part ${part}`);
      holding = sets;
      // Each sheet speaks to its own set alone.
      own.textContent = sets
        .map(({ component, sheet = "" }) =>
          sheet.replaceAll("[data-cell]", `[data-cell="${component}"]`),
        )
        .join("\n");
      const cells = sets.flatMap((set) =>
        allVariants(set).map((variant) => ({ set, variant })),
      );
      draw(
        cells.map(({ set, variant }, index) => (
          <Cell key={index} set={set} variant={variant} />
        )),
      );
      await document.fonts.ready;
      await nextFrame();
      await nextFrame();
      await new Promise((done) =>
        setTimeout(
          done,
          Math.max(...sets.map(({ restsAfter = 0 }) => restsAfter)),
        ),
      );
      const found = [...host.querySelectorAll("[data-cell]")];
      shown = cells.map((each, index) => ({
        ...each,
        cell: found[index] as Element,
      }));
      const asked = new Set<string>();
      for (const { set, variant, cell } of shown) {
        // Words in a line say how high their letters are, and a component is as high as its line.
        const top = cell.querySelector<HTMLElement>(set.root);
        if (top !== null && getComputedStyle(top).display === "inline")
          top.style.display = "inline-block";
        const force = forced[variant["state"] ?? ""];
        const marked = Object.entries(set.marks?.(variant) ?? {});
        const { target: asks = set.root } = set;
        const targets = typeof asks === "string" ? asks : asks(variant);
        for (const target of cell.querySelectorAll(targets)) {
          for (const [name, value] of marked) target.setAttribute(name, value);
          if (force === undefined) continue;
          target.setAttribute("data-force", force);
          asked.add(force);
        }
      }
      return [...asked];
    },
    mark(sheet) {
      marks.textContent = sheet;
    },
    look(theme, isDark) {
      document.documentElement.className = `ui-theme-${theme} ${isDark ? "dark" : "light"}`;
    },
    read() {
      const sets = new Map<SetDescription, SeenSet>();
      const readers = new Map<
        SetDescription,
        ReturnType<typeof createReader>
      >();
      for (const { set, variant, cell } of shown) {
        const reader =
          readers.get(set) ??
          // What two descriptions fit is the one of the part on show.
          createReader({ ...known, sets: [...holding, ...known.sets] }, set);
        readers.set(set, reader);
        const before = sets.get(set)?.seen ?? [];
        sets.set(set, {
          component: set.component,
          variants: set.variants,
          rows: set.rows ?? [],
          about: set.about,
          page: set.page,
          keepsSize: set.keepsSize ?? false,
          code: set.code,
          seen: [
            ...before,
            {
              variant,
              isOnDesk: set.isOnDesk?.(variant) ?? false,
              layer: reader(cell, variant),
            },
          ],
        });
      }
      return [...sets.values()];
    },
    places: () =>
      shown.map(({ set, variant, cell }) => {
        const { x, y, width, height } =
          cell.querySelector(set.root)?.getBoundingClientRect() ??
          cell.getBoundingClientRect();
        return {
          component: set.component,
          variant,
          box: [x + scrollX, y + scrollY, width, height],
        };
      }),
  };
}
