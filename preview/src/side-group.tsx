import { ChevronDown, type LucideIcon } from "lucide-react";
import {
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { still } from "../../registry/ui/glide";
import { Icon } from "../../registry/ui/icon";
import { tokenMs } from "../../registry/ui/presence";
import { pressClass } from "../../registry/ui/press";
import { revealRow } from "../../registry/ui/reveal-row";
import { SidebarGroup } from "../../registry/ui/sidebar";
import "./side-group.css";

interface Place {
  readonly height: number;
  readonly marginTop: number;
}

const pixels = ({ height, marginTop }: Place) => ({
  height: `${height}px`,
  marginTop: `${marginTop}px`,
});

export interface SideRow {
  readonly name: string;
  readonly link: ReactNode;
}

interface SideGroupProps {
  readonly heading: string;
  readonly icon: LucideIcon;
  readonly rows: readonly SideRow[];
  // The name of the open page.
  readonly current: string | undefined;
  readonly open: boolean;
  readonly onToggle: () => void;
}

// A group of the list that folds at its heading. The row of the open page stays in view under a folded one.
export function SideGroup({
  heading,
  icon,
  rows,
  current,
  open,
  onToggle,
}: SideGroupProps) {
  const folded = !open;
  const [moving, setMoving] = useState(false);
  const [shownAs, setShownAs] = useState(folded);
  if (shownAs !== folded) {
    setShownAs(folded);
    setMoving(!still());
  }
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const from = useRef<Place>(undefined);
  const motions = useRef<readonly Animation[]>([]);
  const keptHeight = useRef(0);
  const wasFolded = useRef(folded);

  const press = () => {
    if (panel.current === null || list.current === null) return;
    from.current = {
      height: panel.current.offsetHeight,
      marginTop: Number.parseFloat(getComputedStyle(list.current).marginTop),
    };
    onToggle();
  };

  useLayoutEffect(() => {
    const isPressed = from.current !== undefined;
    const start = from.current ?? { height: 0, marginTop: 0 };
    const box = panel.current;
    const column = list.current;
    from.current = undefined;
    if (wasFolded.current === folded || box === null || column === null) return;
    wasFolded.current = folded;
    const view = box.closest(".ui-scroll-area__viewport");
    const head = section.current?.firstElementChild;
    // What has passed under the heading goes at once, so the heading stays under the pointer.
    const passed =
      folded && view !== null && head && section.current
        ? head.getBoundingClientRect().top -
          section.current.getBoundingClientRect().top
        : 0;
    const wasMoving = motions.current.length > 0;
    for (const motion of motions.current) motion.cancel();
    motions.current = [];
    if (moving) {
      const row = column.querySelector<HTMLElement>("[aria-current=page]");
      const away: Place = {
        height: row?.offsetHeight ?? 0,
        marginTop: -(row?.offsetTop ?? 0),
      };
      const whole: Place = { height: column.offsetHeight, marginTop: 0 };
      const before: Place = {
        height: Math.max(start.height - passed, away.height),
        marginTop:
          folded || wasMoving ? start.marginTop - passed : away.marginTop,
      };
      const after = folded ? away : whole;
      const timing: KeyframeAnimationOptions = {
        duration: tokenMs("--duration-screen", document),
        easing: getComputedStyle(box).getPropertyValue("--ease-move").trim(),
        fill: "both",
      };
      const [one, other] = [pixels(before), pixels(after)];
      const height = box.animate(
        [{ height: one.height }, { height: other.height }],
        timing,
      );
      const margin = column.animate(
        [{ marginTop: one.marginTop }, { marginTop: other.marginTop }],
        timing,
      );
      motions.current = [height, margin];
      height.addEventListener("finish", () => {
        setMoving(false);
        if (row !== null && !isPressed) revealRow(row, false);
      });
    }
    if (passed > 0 && view !== null) view.scrollTop -= passed;
  }, [folded, moving]);

  // The row of the page that was left goes from a folded group, and what stands below it keeps its place.
  const keeps = folded && !moving && rows.some(({ name }) => name === current);
  useLayoutEffect(() => {
    if (moving) return;
    for (const motion of motions.current) motion.cancel();
    motions.current = [];
    const lost = keptHeight.current;
    keptHeight.current = keeps ? (panel.current?.offsetHeight ?? 0) : 0;
    const own = section.current;
    const view = own?.closest(".ui-scroll-area__viewport");
    const next = view?.querySelector("[aria-current=page]");
    if (lost === 0 || keeps || !folded || !own || !view || !next) return;
    if (own.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING)
      view.scrollTop -= lost;
  }, [keeps, moving, folded]);

  const shown =
    folded && !moving ? rows.filter(({ name }) => name === current) : rows;
  return (
    <SidebarGroup ref={section} aria-labelledby={id} className="pv-side-group">
      <h3 className="pv-side-group__head">
        <button
          type="button"
          className={`pv-side-group__button ${pressClass}`}
          aria-expanded={!folded}
          data-sidebar-item=""
          onClick={press}
          onKeyDown={(event) => {
            const wanted = folded ? "ArrowRight" : "ArrowLeft";
            if (event.key !== wanted) return;
            event.preventDefault();
            press();
          }}
        >
          <Icon icon={icon} className="pv-side-group__mark" />
          <span id={id} className="pv-side-group__label ui-shortened">
            {heading}
          </span>
          <span className="pv-side-group__count ui-tabular">{rows.length}</span>
          <Icon icon={ChevronDown} className="pv-side-group__sign" />
        </button>
      </h3>
      <div
        ref={panel}
        className="pv-side-group__panel"
        data-moving={moving || undefined}
      >
        <div ref={list} className="pv-side-group__list">
          {shown.map(({ link }) => link)}
        </div>
      </div>
    </SidebarGroup>
  );
}
