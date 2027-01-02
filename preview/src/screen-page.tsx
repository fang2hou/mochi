import {
  Monitor,
  Smartphone,
  SquareArrowOutUpRight,
  Tablet,
} from "lucide-react";
import { type ComponentType, use, useMemo, useRef, useState } from "react";
import { IconButton } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SkeletonGroup } from "../../registry/ui/skeleton-shape";
import { TextMorph } from "../../registry/ui/text-morph";
import { DemoBoundary } from "./demo-boundary";
import type { Demo } from "./demos";
import { textsIn, useLanguage, useTexts } from "./language";
import { PageEnd } from "./page-end";
import { ScreenShape } from "./page-skeletons";
import { pageOf } from "./pages";
import { ReviewedBadge } from "./reviewed-badge";
import { ScreenContext, ScreenSheet } from "./screen-context";
import { ScreenDetails } from "./screen-details";
import { screenTexts } from "./screen-texts";
import { UseScreen } from "./use-screen";
import "./screen-page.css";

const widths = { desktop: undefined, tablet: 768, phone: 390 } as const;
const leastTablet = 600;

const deviceOf = (width: number | undefined): keyof typeof widths =>
  width === undefined ? "desktop" : width < leastTablet ? "phone" : "tablet";

function WidthControl() {
  const t = useTexts(screenTexts);
  const { width, onWidthChange } = use(ScreenContext);
  return (
    <SegmentedControl
      className="pv-screen-width"
      label={t.width}
      iconOnly
      options={[
        { value: "desktop", label: t.desktop, icon: Monitor },
        { value: "tablet", label: t.tablet, icon: Tablet },
        { value: "phone", label: t.phone, icon: Smartphone },
      ]}
      value={deviceOf(width)}
      onValueChange={(device) => onWidthChange(widths[device])}
    />
  );
}

function ScreenHead({ screen }: { readonly screen: Demo }) {
  const t = useTexts(screenTexts);
  return (
    <header className="pv-top">
      <div className="pv-top__text">
        <TextMorph
          render={<h1 />}
          className="pv-top__title"
          text={textsIn(screen.title, useLanguage())}
        />
        <TextMorph
          render={<code />}
          className="pv-top__name"
          text={screen.name}
        />
        <ReviewedBadge screen={screen.name} />
      </div>
      <div className="pv-top__tools">
        <WidthControl />
        <IconButton
          label={t.alone}
          tone="quiet"
          nativeButton={false}
          role="link"
          render={
            <a href={`#/${screen.name}/alone`} target="_blank" rel="noopener" />
          }
        >
          <Icon icon={SquareArrowOutUpRight} size={16} />
        </IconButton>
        <UseScreen screen={screen} />
      </div>
    </header>
  );
}

interface ScreenPageProps {
  readonly demo: Demo;
  // Its name is known before it is here.
  readonly Samples: ComponentType | undefined;
  readonly asked: string;
  readonly leaves: boolean;
}

// The screen itself is the page: it stands large below its name, and what is said about it follows. The head stays for
// all screens, and so does the width somebody has chosen.
export function ScreenPage({ demo, Samples, asked, leaves }: ScreenPageProps) {
  const language = useLanguage();
  const [width, onWidthChange] = useState<number>();
  const code = useRef("");
  const frame = useMemo(
    () => ({ screen: demo, width, onWidthChange, code }),
    [demo, width],
  );
  const page = pageOf(asked);
  return (
    <ScreenContext value={frame}>
      <div className="pv-main pv-part-page pv-screen-page">
        <div className="pv-part-page__head">
          <ScreenHead screen={page.kind === "screen" ? page.demo : demo} />
        </div>
        <ContentTransition
          value={demo.name}
          loading={leaves || Samples === undefined}
          skeleton={
            <SkeletonGroup className="pv-fill pv-page-skeleton">
              <ScreenShape />
            </SkeletonGroup>
          }
          className="pv-part-page__view"
          data-leaving={leaves || undefined}
        >
          <ScrollArea className="pv-fill pv-ends">
            <article className="pv-page">
              <DemoBoundary name={demo.name}>
                <ScreenSheet value={ScreenDetails}>
                  {Samples && <Samples key={language} />}
                </ScreenSheet>
              </DemoBoundary>
            </article>
            <PageEnd after={demo} />
          </ScrollArea>
        </ContentTransition>
      </div>
    </ScreenContext>
  );
}
