import { use, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ContentTransition } from "../../registry/ui/content-transition";
import { ResizableFrame } from "../../registry/ui/resizable-frame";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { useSidebar } from "../../registry/ui/sidebar";
import { type Demo, partsOf } from "./demos";
import {
  Example,
  ExampleCode,
  type ExampleProps,
  Nested,
  noCode,
  PageName,
  scrollTo,
  Section,
} from "./example";
import { useFittingHeight } from "./fitting-height";
import { textsIn, useLanguage, useTexts } from "./language";
import { Later } from "./later";
import { LiveScreen } from "./live-screen";
import { PageLinks } from "./page-links";
import { usePurposes } from "./purposes";
import { useRoute } from "./route";
import { ScreenContext } from "./screen-context";
import { screenTexts } from "./screen-texts";
import { ScreenWindow } from "./screen-window";

const leastWidth = 320;
// More than any window has: the frame takes the room there is and keeps taking it.
const allOfIt = 100_000;
const roomOfHandle = 16;
// The code folded, with its bar.
const codeHeight = 244;

interface StageProps {
  readonly demo: Demo;
  readonly screen: ExampleProps;
}

function Stage({ demo, screen }: StageProps) {
  const title = textsIn(demo.title, useLanguage());
  const t = useTexts(screenTexts);
  const { width, onWidthChange } = use(ScreenContext);
  const stage = useRef<HTMLDivElement>(null);
  const { narrow } = useSidebar();
  const { of, flush, ground } = screen;
  useFittingHeight(stage, width === undefined);
  const live =
    width === undefined ? (
      <LiveScreen of={of} flush={flush} ground={ground} />
    ) : (
      <ScreenWindow name={demo.name} title={title} />
    );
  if (narrow)
    return (
      <div ref={stage} className="pv-screen__stage">
        <div className="pv-screen__frame">{live}</div>
      </div>
    );
  return (
    <div ref={stage} className="pv-screen__stage">
      <ResizableFrame
        className="pv-screen__frame"
        label={t.width}
        minSize={{ width: leastWidth }}
        size={{ width: width ?? allOfIt }}
        onSizeChange={({ width: next = 0 }) => {
          const room = (stage.current?.clientWidth ?? 0) - roomOfHandle;
          onWidthChange(next < room - 1 ? next : undefined);
        }}
      >
        {live}
      </ResizableFrame>
    </div>
  );
}

interface FilesProps {
  readonly folder: string;
  readonly examples: readonly ExampleProps[];
}

function Files({ folder, examples }: FilesProps) {
  const t = useTexts(screenTexts);
  const language = useLanguage();
  const [chosen, setChosen] = useState(examples[0]?.id ?? "");
  const shown = examples.find(({ id }) => id === chosen);
  return (
    <>
      {examples.length > 1 && (
        <SegmentedControl
          label={t.file}
          widths="own"
          options={examples.map(({ id = "" }) => ({
            value: id,
            label: `${id}.tsx`,
          }))}
          value={chosen}
          onValueChange={setChosen}
        />
      )}
      <div className="pv-example__frame ui-lined">
        <Later height={codeHeight}>
          <ContentTransition value={chosen}>
            <ExampleCode
              key={chosen}
              code={textsIn(shown?.code ?? noCode, language)}
              fileName={`${folder}/${chosen}.tsx`}
            />
          </ContentTransition>
        </Later>
      </div>
    </>
  );
}

// What stands on the page of a screen: itself, what it shows, its parts, its states and its code.
export function ScreenDetails({
  examples,
}: {
  readonly examples: readonly ExampleProps[];
}) {
  const t = useTexts(screenTexts);
  const { screen: now, code } = use(ScreenContext);
  // The page that is left stays there for a moment beside the next one.
  const [own] = useState(now);
  const { own: purposes } = usePurposes();
  const [, asked] = useRoute().split("/");
  const page = useRef<HTMLDivElement>(null);
  const arrived = useRef(false);
  const [screen, ...states] = examples;
  const source = useTexts(screen?.code ?? noCode);
  useLayoutEffect(() => {
    code.current = source;
  }, [code, source]);
  useEffect(() => {
    const section = page.current?.querySelector(
      `[data-example="${CSS.escape(asked ?? "")}"]`,
    );
    if (section) scrollTo(section, arrived.current);
    arrived.current = true;
  }, [asked]);
  if (own === undefined || screen === undefined) return null;
  return (
    <PageName value={own.name}>
      <div ref={page} className="pv-screen">
        <Stage demo={own} screen={screen} />
        <div className="pv-screen__about">
          <p className="pv-screen__use">{purposes?.[own.name]?.use}</p>
          <Section id="components" title={t.madeOf}>
            <PageLinks pages={partsOf(own)} />
          </Section>
          {states.length > 0 && (
            <section className="pv-screen__states">
              <h2 className="pv-example__title ui-chrome">{t.states}</h2>
              <Nested value>
                {states.map(({ code: _, needs: __, ...state }) => (
                  <Example key={state.id} {...state} />
                ))}
              </Nested>
            </section>
          )}
          <Section id="code" title={t.code}>
            <Files
              folder={`components/screens/${own.name}`}
              examples={examples}
            />
          </Section>
        </div>
      </div>
    </PageName>
  );
}
