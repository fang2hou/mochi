import { ArrowRight } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import type { Demo } from "./demos";
import { textsIn, useLanguage } from "./language";
import { loadsAhead } from "./loading";
import { usePurposes } from "./purposes";
import { ReviewedBadge } from "./reviewed-badge";
import { ScreenPicture } from "./screen-picture";
import "./tile.css";
import "./screen-tiles.css";

interface ScreenTileProps {
  readonly demo: Demo;
  readonly whole: boolean;
}

function ScreenTile({ demo, whole }: ScreenTileProps) {
  const language = useLanguage();
  const { own } = usePurposes();
  return (
    <div
      className={`pv-tile pv-screen-tile ${pressClass}`}
      data-whole={whole || undefined}
      {...loadsAhead(demo.code)}
    >
      <div className="pv-tile__stage">
        <ScreenPicture demo={demo} whole={whole} />
      </div>
      <a className="pv-tile__name ui-chrome" href={`#/${demo.name}`}>
        <strong>{textsIn(demo.title, language)}</strong>
        <code>{demo.name}</code>
        <Icon icon={ArrowRight} size={16} />
        <ReviewedBadge screen={demo.name} />
      </a>
      <p className="pv-screen-tile__note">{own?.[demo.name]?.use}</p>
    </div>
  );
}

// Two in a row, and the first over the whole width where one would be left over.
export function ScreenTiles({ demos }: { readonly demos: readonly Demo[] }) {
  const isOdd = demos.length % 2 === 1;
  return (
    <div className="pv-screen-tiles">
      {demos.map((demo, at) => (
        <ScreenTile key={demo.name} demo={demo} whole={isOdd && at === 0} />
      ))}
    </div>
  );
}
