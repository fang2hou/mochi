import {
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useEffect,
  useRef,
  useState,
} from "react";
import { classes } from "../../registry/ui/part";
import { Skeleton } from "../../registry/ui/skeleton";
import "./font-sample.css";

export interface FontInUse {
  readonly lang: string;
  // The one that has to be there; the others of the stack only stand in for it.
  readonly family: string;
  readonly stack: string;
  readonly weights: readonly number[];
  readonly text: string;
}

type State = "waiting" | "ready" | "missing";

const Fonts = createContext<ReadonlyMap<string, State>>(new Map());

const nearBy = "400px";

async function stateOf({
  family,
  stack,
  weights,
  text,
}: FontInUse): Promise<State> {
  try {
    const loaded = await Promise.all(
      weights.map((weight) =>
        document.fonts.load(`${weight} 16px ${stack}`, text),
      ),
    );
    const isThere = loaded.every((faces) =>
      faces.some((face) => face.family.replaceAll(/["']/g, "") === family),
    );
    return isThere ? "ready" : "missing";
  } catch {
    return "missing";
  }
}

interface FontsNearProps extends ComponentProps<"div"> {
  readonly fonts: readonly FontInUse[];
}

// Asks for the fonts of the samples in it once they come near, and shows each when its own is there.
export function FontsNear({ fonts, ...rest }: FontsNearProps) {
  const [states, setStates] = useState<ReadonlyMap<string, State>>(new Map());
  const ref = useRef<HTMLDivElement>(null);
  const asked = useRef(fonts);
  useEffect(() => {
    const place = ref.current;
    if (place === null) return undefined;
    let isGone = false;
    const load = async (font: FontInUse) => {
      const state = await stateOf(font);
      if (!isGone) setStates((all) => new Map(all).set(font.lang, state));
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting !== true) return;
        watch.disconnect();
        for (const font of asked.current) void load(font);
      },
      {
        root: place.closest(".ui-scroll-area__viewport"),
        rootMargin: nearBy,
      },
    );
    watch.observe(place);
    return () => {
      isGone = true;
      watch.disconnect();
    };
  }, []);
  return (
    <Fonts value={states}>
      <div ref={ref} {...rest} />
    </Fonts>
  );
}

interface FontSampleProps extends ComponentProps<"span"> {
  readonly lang: string;
  readonly lines?: number;
  readonly children: ReactNode;
}

export function FontSample({
  lang,
  lines = 1,
  className,
  children,
  ...rest
}: FontSampleProps) {
  const state = use(Fonts).get(lang) ?? "waiting";
  return (
    <span
      {...rest}
      lang={lang}
      className={classes("pv-font-sample", className)}
      data-fonts={state}
    >
      <span className="pv-font-sample__words">{children}</span>
      {state === "waiting" ? (
        <span className="pv-font-sample__bars">
          {Array.from({ length: lines }, (_, line) => (
            <Skeleton key={line} line="1lh" />
          ))}
        </span>
      ) : null}
    </span>
  );
}
