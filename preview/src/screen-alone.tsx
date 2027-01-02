import type { ComponentType } from "react";
import { ContentTransition } from "../../registry/ui/content-transition";
import { SkeletonGroup } from "../../registry/ui/skeleton-shape";
import { DemoBoundary } from "./demo-boundary";
import type { Demo } from "./demos";
import { useLanguage } from "./language";
import { LiveScreen } from "./live-screen";
import { LiveShape } from "./page-skeletons";
import { ScreenSheet } from "./screen-context";
import type { ExampleProps } from "./example";

const WholeWindow = ({
  examples: [screen],
}: {
  readonly examples: readonly ExampleProps[];
}) => screen && <LiveScreen {...screen} />;

interface ScreenAloneProps {
  readonly demo: Demo;
  readonly Samples: ComponentType | undefined;
}

// A screen that has the window to itself, as it would in an app.
export function ScreenAlone({ demo, Samples }: ScreenAloneProps) {
  const language = useLanguage();
  return (
    <ContentTransition
      value={demo.name}
      loading={Samples === undefined}
      skeleton={
        <SkeletonGroup className="pv-fill">
          <LiveShape />
        </SkeletonGroup>
      }
      animateHeight={false}
      className="pv-fill pv-screen-alone"
    >
      <DemoBoundary name={demo.name}>
        <ScreenSheet value={WholeWindow}>
          {Samples && <Samples key={language} />}
        </ScreenSheet>
      </DemoBoundary>
    </ContentTransition>
  );
}
