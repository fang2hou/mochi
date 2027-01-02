import { Download } from "lucide-react";
import { type ComponentType, useRef, useState } from "react";
import { setupCommand } from "../../tooling/brand";
import { Button } from "../../registry/ui/button";
import { TextMorph } from "../../registry/ui/text-morph";
import { ContentTransition } from "../../registry/ui/content-transition";
import { Icon } from "../../registry/ui/icon";
import { useLazyModule } from "../../registry/ui/lazy-module";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { presenceProps, usePresence } from "../../registry/ui/presence";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Tooltip } from "../../registry/ui/tooltip";
import { CopyCommandWithChoice } from "./copy-command";
import { DemoBoundary } from "./demo-boundary";
import { Code } from "./demo";
import { demos, type Demo } from "./demos";
import { textsIn, useLanguage, useTexts } from "./language";
import { BuiltWhole } from "./later";
import { loadsAhead, nothingToLoad } from "./loading";
import { usePackageManager } from "./package-manager";
import { PageEnd } from "./page-end";
import { ViewSkeleton } from "./page-skeletons";
import { partLists } from "./part-lists";
import { pageOf, type PartView, propsCode } from "./pages";
import { frameTexts } from "./texts";

function Install({ demo }: { readonly demo: Demo }) {
  const t = useTexts(frameTexts);
  const manager = usePackageManager();
  const name = useRef<HTMLSpanElement>(null);
  const { item } = demo;
  if (item === undefined) return null;
  const others = item.items.filter((each) => each !== "theme");
  return (
    <Popover>
      <Tooltip
        label={t.install}
        align="end"
        onOpenChange={(opens, { cancel }) => {
          if (opens && name.current?.clientWidth !== 0) cancel();
        }}
      >
        <PopoverTrigger
          render={
            <Button
              tone="primary"
              className="pv-install-button"
              leading={<Icon icon={Download} size={16} />}
            />
          }
        >
          <span ref={name} className="pv-install-button__name">
            <span>{t.install}</span>
          </span>
        </PopoverTrigger>
      </Tooltip>
      <PopoverContent padded align="end" className="pv-install">
        <PopoverTitle>{t.install}</PopoverTitle>
        <CopyCommandWithChoice command={setupCommand(manager, demo.name)} />
        <dl className="pv-install__facts">
          <dt>{t.files}</dt>
          <dd>
            {item.files.map((file) => (
              <Code key={file}>{file}</Code>
            ))}
          </dd>
          {others.length === 0 ? null : (
            <>
              <dt>{t.comesWith}</dt>
              <dd>
                {others.map((each) =>
                  demos.some((other) => other.name === each) ? (
                    <a key={each} className="ui-touch" href={`#/${each}`}>
                      <Code>{each}</Code>
                    </a>
                  ) : (
                    <Code key={each}>{each}</Code>
                  ),
                )}
              </dd>
            </>
          )}
          {item.packages.length === 0 ? null : (
            <>
              <dt>{t.packages}</dt>
              <dd>
                {item.packages.map((each) => (
                  <Code key={each}>{each}</Code>
                ))}
              </dd>
            </>
          )}
        </dl>
      </PopoverContent>
    </Popover>
  );
}

interface PartHeadProps {
  readonly demo: Demo;
  readonly view: PartView;
}

function PartHead({ demo, view }: PartHeadProps) {
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const views = usePresence(
    demo.item?.files.some((file) => file.endsWith(".tsx")) ?? false,
    "--duration-screen",
  );
  return (
    <header className="pv-top">
      <div className="pv-top__text">
        <TextMorph
          render={<h1 />}
          className="pv-top__title"
          text={textsIn(demo.title, language)}
        />
        <TextMorph
          render={<code />}
          className="pv-top__name"
          text={demo.name}
        />
      </div>
      <div className="pv-top__tools">
        {views.mounted && (
          <div className="pv-fades" {...presenceProps(views.closing)}>
            <SegmentedControl
              label={t.view}
              options={[
                { value: "samples", label: t.samples },
                { value: "props", label: t.props },
              ]}
              value={view}
              onValueChange={(next) => {
                location.hash = `#/${demo.name}${next === "props" ? "/props" : ""}`;
              }}
              {...loadsAhead(propsCode, partLists[language])}
            />
          </div>
        )}
        <Install demo={demo} />
      </div>
    </header>
  );
}

function SamplesIn({ Samples }: { readonly Samples: ComponentType }) {
  const language = useLanguage();
  const [first] = useState(language);
  return (
    <BuiltWhole value={language !== first}>
      <Samples key={language} />
    </BuiltWhole>
  );
}

interface PartPageProps extends PartHeadProps {
  // Its name is known before its samples are here.
  readonly Samples: ComponentType | undefined;
  // The name of the page the address points to, a moment before that page is there.
  readonly asked: string;
  readonly leaves: boolean;
}

// The head stays for all parts, and only the letters of the name that differ change. It names the part that was asked
// for at once.
export function PartPage({
  demo,
  view,
  Samples,
  asked,
  leaves,
}: PartPageProps) {
  const Props = useLazyModule(view === "props" ? propsCode : nothingToLoad);
  const words = partLists[useLanguage()];
  const list = useLazyModule(view === "props" ? words : nothingToLoad);
  const page = pageOf(asked);
  const next = page.kind === "part" ? page : { demo, view };
  return (
    <div className="pv-main pv-part-page">
      <div className="pv-part-page__head">
        <PartHead demo={next.demo} view={next.view} />
      </div>
      <ContentTransition
        value={`${demo.name} ${view}`}
        loading={
          leaves ||
          Samples === undefined ||
          (view === "props" && (Props === undefined || list === undefined))
        }
        skeleton={
          <ScrollArea className="pv-fill">
            <ViewSkeleton demo={next.demo} view={next.view} />
          </ScrollArea>
        }
        className="pv-part-page__view"
        data-leaving={leaves || undefined}
      >
        <ScrollArea className="pv-fill pv-ends">
          <article className="pv-page">
            <DemoBoundary name={demo.name}>
              {view === "samples"
                ? Samples && <SamplesIn Samples={Samples} />
                : Props && list && <Props page={list[demo.name]} />}
            </DemoBoundary>
          </article>
          <PageEnd after={demo} />
        </ScrollArea>
      </ContentTransition>
    </div>
  );
}
