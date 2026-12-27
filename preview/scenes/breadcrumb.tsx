import { ChevronRight, Ellipsis } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/breadcrumb.css";
import "../../registry/ui/menu.css";
import "./breadcrumb.css";

export const texts = defineTexts({
  ja: {
    home: "ホーム",
    levels: ["営業部", "取引先", "2026年度"],
    page: "秋の展示会",
  },
  zh: { home: "首页", levels: ["销售部", "客户", "2026 年"], page: "秋季展会" },
  en: {
    home: "Home",
    levels: ["Sales", "Customers", "2026"],
    page: "Trade fair",
  },
});

export default function BreadcrumbScene() {
  const t = useTexts(texts);
  const beat = useBeats(320, 320, 700);
  const at = [1, 0, 1, 2][beat];
  return (
    <Scene name="breadcrumb" beat={beat}>
      <div className="pv-path">
        <span className="ui-breadcrumb__name ui-breadcrumb__link">
          {t.home}
        </span>
        <Icon icon={ChevronRight} className="ui-breadcrumb__arrow" />
        <IconButton label={t.page} tone="plain" tooltip={false} aria-expanded>
          <Icon icon={Ellipsis} size={20} />
        </IconButton>
        <Icon icon={ChevronRight} className="ui-breadcrumb__arrow" />
        <span className="ui-breadcrumb__name ui-breadcrumb__page">
          {t.page}
        </span>
        <div className="ui-menu ui-holder">
          {t.levels.map((level, depth) => (
            <div
              key={level}
              className="ui-menu__item ui-breadcrumb__folded ui-hover-fade"
              data-highlighted={depth === at ? "" : undefined}
              style={{ "--crumb-depth": depth } as React.CSSProperties}
            >
              {level}
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
