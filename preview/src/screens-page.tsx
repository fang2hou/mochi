import { useRef } from "react";
import { ContentTransition } from "../../registry/ui/content-transition";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SkeletonGroup } from "../../registry/ui/skeleton-shape";
import { demosIn, groupNames, screenTopics } from "./demos";
import { useTexts } from "./language";
import { PageEnd } from "./page-end";
import { TilesShape } from "./page-skeletons";
import { usePurposes } from "./purposes";
import { useRoom } from "./room";
import { screenTexts } from "./screen-texts";
import { ScreenTiles } from "./screen-tiles";
import "./opening-page.css";
import "./screens-page.css";

// Where the sheets of the tiles change.
const widths = [820, 480, 400] as const;

export function ScreensPage() {
  const t = useTexts(screenTexts);
  const names = useTexts(groupNames);
  const { own } = usePurposes();
  const page = useRef<HTMLDivElement>(null);
  useRoom(page, widths);
  return (
    <ScrollArea className="pv-main pv-main--screens pv-ends">
      <div ref={page} className="pv-opening pv-screens">
        <header className="pv-screens__head">
          <h1>{t.allScreens}</h1>
          <p>{t.allScreensText}</p>
        </header>
        <ContentTransition
          value="topics"
          loading={own === undefined}
          animateHeight={false}
          skeleton={
            <SkeletonGroup>
              <TilesShape />
            </SkeletonGroup>
          }
        >
          {screenTopics.map((topic) => (
            <section key={topic} className="pv-opening__group">
              <h2 className="ui-chrome">{names[topic]}</h2>
              <ScreenTiles demos={demosIn(topic)} />
            </section>
          ))}
        </ContentTransition>
      </div>
      <PageEnd />
    </ScrollArea>
  );
}
