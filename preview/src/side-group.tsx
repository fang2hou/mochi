import { ChevronDown } from "lucide-react";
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
import { recall, remember, useRemembered } from "../../registry/ui/remembered";
import { SidebarGroup } from "../../registry/ui/sidebar";
import { foldedIn, toggled } from "./folded-groups";
import "./side-group.css";

const storageKey = "preview-folded-groups";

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
  readonly group: string;
  readonly heading: string;
  readonly rows: readonly SideRow[];
  // The name of the open page.
  readonly current: string | undefined;
}

// A group of the list that folds at its heading. The row of the open page stays in view under a folded one.
export function SideGroup({ group, heading, rows, current }: SideGroupProps) {
  const [text] = useRemembered(storageKey);
  const folded = foldedIn(text).includes(group);
  const [moving, setMoving] = useState(false);
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const from = useRef<Place>(undefined);
  const motions = useRef<readonly Animation[]>([]);
  const keptHeight = useRef(0);

  const press = () => {
    if (panel.current === null || list.current === null) return;
    from.current = {
      height: panel.current.offsetHeight,
      marginTop: Number.parseFloat(getComputedStyle(list.current).marginTop),
    };
    setMoving(!still());
    remember(
      storageKey,
      JSON.stringify(toggled(foldedIn(recall(storageKey)), group)),
    );
  };

  useLayoutEffect(() => {
    const start = from.current;
    const box = panel.current;
    const column = list.current;
    from.current = undefined;
    if (start === undefined || box === null || column === null) return;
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
      height.addEventListener("finish", () => setMoving(false));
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
      <h2 className="pv-side-group__head">
        <button
          type="button"
          className={`pv-side-group__button ${pressClass}`}
          aria-expanded={!folded}
          onClick={press}
        >
          <span id={id} className="pv-side-group__label ui-shortened">
            {heading}
          </span>
          <span className="pv-side-group__count ui-tabular">{rows.length}</span>
          <Icon icon={ChevronDown} className="pv-side-group__sign" />
        </button>
      </h2>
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
