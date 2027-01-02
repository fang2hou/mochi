import { ArrowDown, ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ContentTransition } from "../../registry/ui/content-transition";
import { Icon } from "../../registry/ui/icon";
import { useLazyModule } from "../../registry/ui/lazy-module";
import { pressClass } from "../../registry/ui/press";
import { DemoBoundary } from "./demo-boundary";
import { demos } from "./demos";
import { useLanguage, useTexts } from "./language";
import { nothingToLoad } from "./loading";
import { SceneSkeleton } from "./page-skeletons";
import { ScreenPicture } from "./screen-picture";
import { screenTexts } from "./screen-texts";
import "./ways-in.css";

// Where the tiles of the components begin on the opening page.
export const componentsPlace = "components";

const shownParts = ["button", "switch", "segmented-control", "avatar"];
const pageOf = (name: string) => demos.find((demo) => demo.name === name);

const shownScreen = pageOf("dashboard");

function PartPicture({ name }: { readonly name: string }) {
  const Drawn = useLazyModule(pageOf(name)?.scene ?? nothingToLoad);
  const language = useLanguage();
  return (
    <ContentTransition
      value={name}
      loading={!Drawn}
      skeleton={<SceneSkeleton />}
      className="pv-way__part"
    >
      {Drawn ? <Drawn key={language} /> : null}
    </ContentTransition>
  );
}

interface WayProps {
  readonly href: string;
  readonly title: string;
  readonly text: string;
  readonly icon: LucideIcon;
  readonly picture: "parts" | "screen";
  readonly children: ReactNode;
}

const Way = ({ href, title, text, icon, picture, children }: WayProps) => (
  <div className={`pv-way-in ${pressClass}`}>
    <div className="pv-way-in__picture" data-of={picture} aria-hidden inert>
      <DemoBoundary name={picture}>{children}</DemoBoundary>
    </div>
    <div className="pv-way-in__words">
      <h2 className="ui-chrome">
        <a href={href}>
          {title}
          <Icon icon={icon} size={20} />
        </a>
      </h2>
      <p>{text}</p>
    </div>
  </div>
);

// The two kinds of things there are here, and where each begins.
export function WaysIn() {
  const t = useTexts(screenTexts);
  return (
    <section className="pv-ways-in">
      <Way
        href={`#${componentsPlace}`}
        title={t.components}
        text={t.componentsWay}
        icon={ArrowDown}
        picture="parts"
      >
        {shownParts.map((name) => (
          <PartPicture key={name} name={name} />
        ))}
      </Way>
      <Way
        href="#/screens"
        title={t.screens}
        text={t.screensWay}
        icon={ArrowRight}
        picture="screen"
      >
        {shownScreen && <ScreenPicture demo={shownScreen} />}
      </Way>
    </section>
  );
}
