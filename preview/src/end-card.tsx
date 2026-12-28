import { ArrowRight, House, SwatchBook } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { repositoryAddress } from "./agent-prompt";
import { type Demo, demos, groups } from "./demos";
import { GitHubMark } from "./github-mark";
import { JointedText } from "./jointed-text";
import { textsIn, useLanguage, useTexts } from "./language";
import type { EndProps } from "./page-end";
import { PeekingMochi } from "./peeking-mochi";
import { StarLink } from "./repository-link";
import { useRoute } from "./route";
import { frameTexts } from "./texts";
import "./end-card.css";

const inOrder = groups.flatMap((group) =>
  demos.filter((demo) => demo.group === group),
);

const nextAfter = (demo: Demo | undefined) =>
  inOrder[
    (demo === undefined ? 0 : inOrder.indexOf(demo) + 1) % inOrder.length
  ];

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
  const [route] = useRoute().split("/");
  const next = nextAfter(after);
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
          {route === "tokens" ? null : (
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
