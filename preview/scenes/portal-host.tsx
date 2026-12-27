import {
  ChevronDown,
  PictureInPicture2,
  SquareArrowOutUpLeft,
  X,
} from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { brand } from "../../tooling/brand";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/menu.css";
import "./portal-host.css";

export const texts = defineTexts({
  ja: { rest: "休憩", later: ["5分延長", "10分延長"], more: "延長" },
  zh: { rest: "休息", later: ["加 5 分钟", "加 10 分钟"], more: "延长" },
  en: { rest: "Break", later: ["5 minutes", "10 minutes"], more: "Add" },
});

const host = new URL(brand.site).host;

export default function PortalHostScene() {
  const t = useTexts(texts);
  const beat = useBeats(560, 760);
  return (
    <Scene name="portal-host" beat={beat} ground="sunken">
      <div className="pv-big-window">
        <div className="pv-big-window__bar">
          <i />
          <i />
          <i />
        </div>
        <div className="pv-big-window__lines">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="pv-left-place">
        <Icon icon={PictureInPicture2} size={24} />
      </div>
      <div className="pv-small-window">
        <div className="pv-small-window__bar">
          <span>{host}</span>
          <Icon icon={SquareArrowOutUpLeft} size={12} />
          <Icon icon={X} size={14} />
        </div>
        <div className="pv-small-window__page">
          <span>{t.rest}</span>
          <strong className="ui-tabular">14:20</strong>
          <Button
            size="small"
            tone="secondary"
            trailing={<Icon icon={ChevronDown} />}
            aria-expanded
          >
            {t.more}
          </Button>
          <div
            className="ui-menu ui-holder ui-pop"
            data-side="bottom"
            data-open={beat === 0 ? "" : undefined}
          >
            {t.later.map((name, index) => (
              <div
                key={name}
                className="ui-menu__item"
                data-highlighted={index === 0 ? "" : undefined}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}
