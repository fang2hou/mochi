import { Link } from "lucide-react";
import { animate, type AnimationPlaybackControls } from "motion/react";
import {
  Children,
  type ComponentType,
  createContext,
  type CSSProperties,
  isValidElement,
  type ReactElement,
  type ReactNode,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button } from "../../registry/ui/button";
import { CopyButton } from "../../registry/ui/copy-button";
import { Icon } from "../../registry/ui/icon";
import { DisableOverlays } from "../../registry/ui/portal-host";
import { PageContents } from "../../registry/ui/page-contents";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { fadeShown } from "../../registry/ui/scroll-fade";
import { TextMorph } from "../../registry/ui/text-morph";
import { type Step, together, watchSize } from "../../registry/ui/together";
import { setupCommand } from "../../tooling/brand";
import { packageCommand } from "../../tooling/package-managers";
import { painted } from "./code-block";
import { DemoCompare } from "./compare";
import { Code } from "./demo";
import { demos, screensWith } from "./demos";
import { useTexts, type Texts } from "./language";
import { Later } from "./later";
import { usePackageManager } from "./package-manager";
import { PageLinks } from "./page-links";
import { useRoute } from "./route";
import { ScreenSheet } from "./screen-context";
import { screenTexts } from "./screen-texts";
import { frameTexts } from "./texts";
import "./example.css";

// As high as the fade below the names of the examples.
const contentsEdge = 32;

const Alone = createContext(false);

// The examples up to this one are built with the page, the others follow.
const BuiltFirst = createContext<ReadonlySet<string>>(new Set());
const firstExamples = 2;

// The part the page is about.
export const PageName = createContext<string | undefined>(undefined);

// Where a page is only a small picture of itself, its examples stand there without frame, name or code, and nothing
// they open leaves the picture.
export function ExamplesAlone({ children }: { readonly children: ReactNode }) {
  return (
    <Alone value>
      <DisableOverlays>{children}</DisableOverlays>
    </Alone>
  );
}

// Rows without the imports. What folds hides six rows at the least, or the press would not be worth it.
const wholeUpTo = 16;
const rowsAtFirst = 9;
const unfolding = { duration: 0.24, ease: [0.65, 0, 0.35, 1] } as const;

const importsOf = (code: string) =>
  /^(?:import [^;]*;\n+)*/.exec(code)?.[0] ?? "";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollTo(section: Element, glides: boolean) {
  section.scrollIntoView({
    block: "start",
    behavior: glides && !reduced() ? "smooth" : "instant",
  });
}

interface CodeProps {
  readonly code: string;
  readonly fileName: string;
}

export function ExampleCode({ code, fileName }: CodeProps) {
  const t = useTexts(frameTexts);
  const id = useId();
  const part = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const lines = useRef<HTMLPreElement>(null);
  const running = useRef<AnimationPlaybackControls>(undefined);
  const rows = code.split("\n").length;
  const rowsOfImports = importsOf(code).split("\n").length - 1;
  const long = rows - rowsOfImports > wholeUpTo;
  useEffect(() => () => running.current?.stop(), []);
  const toggle = () => {
    const box = part.current;
    const text = lines.current;
    const page = box?.parentElement?.closest(".ui-scroll-area__viewport");
    const section = box?.closest("[data-example]");
    if (!box || !text || !page || !section) return;
    const from = Number(getComputedStyle(box).getPropertyValue("--unfolded"));
    const to = open ? 0 : 1;
    setOpen(!open);
    running.current?.stop();
    const heightOfImports = rowsOfImports * (text.offsetHeight / rows);
    const firstRow = () => text.getBoundingClientRect().top + heightOfImports;
    // Closed from far below, the reader would be left somewhere on the page.
    const isLeftBehind = open && firstRow() < page.getBoundingClientRect().top;
    const unfold = (share: number) => {
      const before = firstRow();
      box.style.setProperty("--unfolded", String(share));
      // The imports open upwards: the rows in view stay where they are on the screen.
      if (!isLeftBehind) page.scrollTop += firstRow() - before;
    };
    if (reduced()) unfold(to);
    else
      running.current = animate(from, to, { ...unfolding, onUpdate: unfold });
    if (isLeftBehind) scrollTo(section, true);
  };
  return (
    <div
      ref={part}
      className="pv-example__code"
      data-long={long || undefined}
      data-open={open || undefined}
      style={
        {
          "--rows": rows,
          "--rows-of-imports": rowsOfImports,
          "--rows-at-first": rowsAtFirst,
        } as CSSProperties
      }
    >
      <div className="pv-example__bar">
        <code className="ui-chrome">{fileName}</code>
        <CopyButton text={code} labelled />
      </div>
      <ScrollArea horizontal id={id} className="pv-example__lines">
        <pre ref={lines} translate="no">
          <code>{painted(code)}</code>
        </pre>
      </ScrollArea>
      {long && (
        <div className="pv-example__more">
          <Button
            tone="surface"
            size="compact"
            aria-expanded={open}
            aria-controls={id}
            onClick={toggle}
          >
            <TextMorph
              text={open ? t.foldCode : t.wholeCode(rows)}
              variants={[t.foldCode, t.wholeCode(rows)]}
              align="center"
            />
          </Button>
        </div>
      )}
    </div>
  );
}

interface NeedsProps {
  readonly parts: readonly string[];
  readonly packages: readonly string[];
}

// The parts and npm packages the install command of the page does not bring.
function Needs({ parts, packages }: NeedsProps) {
  const t = useTexts(frameTexts);
  const manager = usePackageManager();
  const commands = [
    ...(parts.length > 0 ? [setupCommand(manager, ...parts)] : []),
    ...(packages.length > 0 ? [packageCommand(manager, ...packages)] : []),
  ];
  return (
    <div className="pv-example__needs">
      <span className="ui-chrome">{t.alsoNeeds}</span>
      <ul>
        {parts.map((part) => (
          <li key={part}>
            {demos.some(({ name }) => name === part) ? (
              <a href={`#/${part}`} className="ui-touch">
                <Code>{part}</Code>
              </a>
            ) : (
              <Code>{part}</Code>
            )}
          </li>
        ))}
        {packages.map((name) => (
          <li key={name}>
            <Code>{name}</Code>
          </li>
        ))}
      </ul>
      <CopyButton text={commands.join("\n")} label={t.copyInstall} />
    </div>
  );
}

// Under a heading of their own the examples stand one level lower.
export const Nested = createContext(false);

interface SectionProps {
  readonly id: string;
  readonly title: string;
  // One sentence, only where the example does not say it itself.
  readonly note?: string;
  readonly children: ReactNode;
}

export function Section({ id, title, note, children }: SectionProps) {
  const part = use(PageName);
  const Heading = use(Nested) ? "h3" : "h2";
  return (
    <section id={`${part}-${id}`} className="pv-example" data-example={id}>
      <header className="pv-example__head">
        <Heading className="pv-example__title ui-chrome">
          <a
            href={`#/${part}/${id}`}
            className="ui-touch"
            // Back in the window, the browser would show a ring where nobody used a key.
            onClick={(event) => {
              if (event.detail > 0) event.currentTarget.blur();
            }}
          >
            {title}
            <Icon icon={Link} size={16} />
          </a>
        </Heading>
        {note ? <p>{note}</p> : null}
      </header>
      {children}
    </section>
  );
}

// The code is as high as its rows; how high the example itself is, only a guess can say.
const usualStage = 200;
const barAndPad = 64;
const rowHeight = 20;

function roomOf(code: string | undefined): number {
  if (code === undefined) return usualStage;
  const rows = code.split("\n").length;
  const own = rows - importsOf(code).split("\n").length + 1;
  return (
    usualStage + barAndPad + rowHeight * (own > wholeUpTo ? rowsAtFirst : rows)
  );
}

export const noCode: Texts<string> = { ja: "", zh: "", en: "" };

export interface ExampleProps {
  readonly title: string;
  readonly note?: string;
  // A function of the same file. The build takes its source for the code, so it has to stand on its own.
  readonly of: ComponentType;
  // The desk is for what is a white surface itself, such as a card.
  readonly ground?: "surface" | "desk";
  // Without room around it, for what fills a window.
  readonly flush?: boolean;
  // The build fills in these three.
  readonly id?: string;
  readonly code?: Texts<string>;
  readonly needs?: NeedsProps;
}

export function Example({
  title,
  note,
  of: Shown,
  ground = "surface",
  flush = false,
  id = "",
  code,
  needs,
}: ExampleProps) {
  const whole = useTexts(code ?? noCode);
  const stage = (
    <div
      className="pv-example__stage"
      data-ground={ground}
      data-flush={flush || undefined}
    >
      <Shown />
    </div>
  );
  const isFirst = use(BuiltFirst).has(id);
  if (use(Alone)) return stage;
  return (
    <Section id={id} title={title} note={note}>
      <div className="pv-example__frame ui-lined">
        <Later height={roomOf(code && whole)} atOnce={isFirst}>
          {stage}
          {code && <ExampleCode code={whole} fileName={`src/${id}.tsx`} />}
          {needs && needs.parts.length + needs.packages.length > 0 && (
            <Needs {...needs} />
          )}
        </Later>
      </div>
    </Section>
  );
}

interface AdviceProps {
  readonly title: string;
  readonly note?: string;
  readonly id?: string;
  // Pairs of `DemoDo` and `DemoDont`.
  readonly children: ReactNode;
}

const adviceId = "advice";
const usedInId = "screens";

// What to do and what not to do, at the end of a page.
export function Advice({ title, note, id = adviceId, children }: AdviceProps) {
  if (use(Alone)) return null;
  return (
    <Section id={id} title={title} note={note}>
      <DemoCompare>{children}</DemoCompare>
    </Section>
  );
}

interface VariantsProps {
  // The prop by which the samples differ; its value names each of them.
  readonly by: string;
  // For what is as wide as a field.
  readonly wide?: boolean;
  readonly children: ReactNode;
}

// Samples side by side, each with its name. In the code they stand in a plain row.
export function Variants({ by, wide = false, children }: VariantsProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const grid = ref.current;
    if (grid === null || wide) return undefined;
    const samples = [
      ...grid.querySelectorAll<HTMLElement>(
        ":scope > .pv-variant > .pv-variant__sample",
      ),
    ];
    const measure: Step = () => {
      const widest = Math.max(...samples.map((each) => each.offsetWidth));
      return () => {
        // `offsetWidth` may have rounded down.
        grid.style.setProperty("--widest-sample", `${widest + 1}px`);
        return undefined;
      };
    };
    together([measure]);
    const watch = watchSize(measure);
    for (const sample of samples) watch.observe(sample);
    return watch.disconnect;
  }, [wide, children]);
  return (
    <div ref={ref} className="pv-variants" data-wide={wide || undefined}>
      {Children.map(children, (child) => {
        const value = isValidElement<Readonly<Record<string, unknown>>>(child)
          ? child.props[by]
          : undefined;
        if (
          typeof value !== "string" &&
          typeof value !== "number" &&
          value !== null
        )
          throw new Error(`Every one of the variants needs its \`${by}\``);
        return (
          <div className="pv-variant">
            <div className="pv-variant__sample">{child}</div>
            <code className="ui-chrome">{String(value)}</code>
          </div>
        );
      })}
    </div>
  );
}

interface Place {
  readonly id: string;
  readonly title: string;
}

const placesOf = (children: ReactNode): readonly Place[] =>
  Children.toArray(children)
    .filter((child): child is ReactElement<ExampleProps | AdviceProps> =>
      isValidElement(child),
    )
    .map(({ props }) => ({ id: props.id ?? adviceId, title: props.title }));

const examplesIn = (children: ReactNode): readonly ExampleProps[] =>
  Children.toArray(children)
    .filter((child) => isValidElement<ExampleProps>(child))
    .map(({ props }) => props);

// The page of a part: its examples one under the other, and their names to jump to.
export function Examples(props: ExamplesProps) {
  const Sheet = use(ScreenSheet);
  if (use(Alone)) return props.children;
  return Sheet === undefined ? (
    <ExamplesPage {...props} />
  ) : (
    <Sheet examples={examplesIn(props.children)} />
  );
}

interface ExamplesProps {
  // Marks of payment services are seen on it, about which the end of the page says a word.
  readonly showsMarks?: boolean;
  readonly children: ReactNode;
}

function ExamplesPage({ showsMarks = false, children }: ExamplesProps) {
  const t = useTexts(frameTexts);
  const page = useRef<HTMLDivElement>(null);
  const arrived = useRef(false);
  const [part, asked] = useRoute().split("/");
  // The page that is left stays there for a moment beside the next one.
  const [prefix] = useState(part);
  const { usedIn } = useTexts(screenTexts);
  const own = demos.find(({ name }) => name === prefix);
  const users = own === undefined ? [] : screensWith(own);
  const places = [
    ...placesOf(children),
    ...(users.length > 0 ? [{ id: usedInId, title: usedIn }] : []),
  ];
  const first = new Set(
    places
      .slice(
        0,
        Math.max(firstExamples, places.findIndex(({ id }) => id === asked) + 1),
      )
      .map(({ id }) => id),
  );

  const goTo = (id: string | undefined, glides: boolean) => {
    const section = [
      ...(page.current?.querySelectorAll<HTMLElement>("[data-example]") ?? []),
    ].find((each) => each.dataset["example"] === id);
    if (section !== undefined) scrollTo(section, glides);
  };
  useEffect(() => {
    goTo(asked, arrived.current);
    arrived.current = true;
  }, [asked]);

  // The fade below the line that stays shows as much as lies hidden behind it.
  useLayoutEffect(() => {
    const line = page.current?.querySelector<HTMLElement>(
      ".pv-examples__contents",
    );
    const view = page.current?.closest(".ui-scroll-area__viewport");
    if (!line || !view) return undefined;
    let written = "";
    const look = () => {
      const shown = `${fadeShown(view.scrollTop, contentsEdge)}`;
      if (shown === written) return;
      written = shown;
      line.style.setProperty("--contents-edge", shown);
    };
    look();
    view.addEventListener("scroll", look, { passive: true });
    return () => view.removeEventListener("scroll", look);
  }, []);

  return (
    <div
      ref={page}
      className="pv-examples"
      onClick={(event) => {
        const link =
          event.target instanceof Element
            ? event.target.closest("a[href^='#/']")
            : null;
        // The address does not change when its own link is pressed again.
        if (link?.getAttribute("href") === location.hash)
          goTo(location.hash.split("/")[2], true);
      }}
    >
      {places.length > 1 && (
        <PageContents
          className="pv-examples__contents"
          label={t.onThisPage}
          items={places.map(({ id, title }) => ({
            id: `${prefix}-${id}`,
            label: title,
            href: `#/${prefix}/${id}`,
          }))}
        />
      )}
      <div className="pv-examples__list">
        <PageName value={prefix}>
          <BuiltFirst value={first}>{children}</BuiltFirst>
        </PageName>
        {users.length > 0 && (
          <PageName value={prefix}>
            <Section id={usedInId} title={usedIn}>
              <PageLinks pages={users} />
            </Section>
          </PageName>
        )}
        {showsMarks && <p className="pv-examples__marks">{t.marksNotice}</p>}
      </div>
    </div>
  );
}
