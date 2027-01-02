import { ArrowRight, House, PanelsTopLeft, SwatchBook } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { repositoryAddress } from "./agent-prompt";
import { type Demo, demos, isScreen } from "./demos";
import { GitHubMark } from "./github-mark";
import type { SiteSide } from "./groups";
import { JointedText } from "./jointed-text";
import { textsIn, useLanguage, useTexts } from "./language";
import type { EndProps } from "./page-end";
import { PeekingMochi } from "./peeking-mochi";
import { sideOf } from "./pages";
import { StarLink } from "./repository-link";
import { useRoute } from "./route";
import { screenTexts } from "./screen-texts";
import { frameTexts } from "./texts";
import "./end-card.css";

// The one that follows on the same side of the site.
function nextAfter(demo: Demo | undefined, side: SiteSide) {
  const own = demos.filter((each) => isScreen(each) === (side === "screens"));
  return own[(demo === undefined ? 0 : own.indexOf(demo) + 1) % own.length];
}

interface WayProps extends Pick<
  ComponentProps<"a">,
  "href" | "target" | "rel"
> {
  readonly icon: ComponentProps<typeof Icon>["icon"];
  readonly children: string;
}

function Way({ icon, children, ...link }: WayProps) {
  return (
    <Button
      tone="plain"
      size="small"
      nativeButton={false}
      role="link"
      render={<a {...link} />}
      leading={<Icon icon={icon} />}
    >
      {children}
    </Button>
  );
}

// A card one goes on from, with a mochi behind it that looks over its edge.
export function EndCard({ after }: EndProps) {
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const [route = ""] = useRoute().split("/");
  const { allScreens } = useTexts(screenTexts);
  const side = sideOf(route);
  const next = nextAfter(after, side);
  return (
    <div className="pv-end-card ui-chrome">
      <PeekingMochi />
      <div className="pv-end-card__sheet">
        <div className="pv-end-card__call">
          <p className="ui-ink-box ui-content">
            <JointedText text={t.closing} hasBrand />
          </p>
          <span data-delights>
            <StarLink withStar />
          </span>
        </div>
        <nav className="pv-end-card__ways">
          {route === "" ? null : (
            <Way icon={House} href="#/">
              {t.overview}
            </Way>
          )}
          {side === "screens"
            ? route !== "screens" && (
                <Way icon={PanelsTopLeft} href="#/screens">
                  {allScreens}
                </Way>
              )
            : route !== "tokens" && (
                <Way icon={SwatchBook} href="#/tokens">
                  {t.tokens}
                </Way>
              )}
          <Way
            icon={GitHubMark}
            href={repositoryAddress}
            target="_blank"
            rel="noopener"
          >
            {t.repository}
          </Way>
          {next === undefined ? null : (
            <Way icon={ArrowRight} href={`#/${next.name}`}>
              {textsIn(next.title, language)}
            </Way>
          )}
        </nav>
      </div>
    </div>
  );
}
