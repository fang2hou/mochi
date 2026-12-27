import {
  BookOpen,
  ChevronDown,
  GraduationCap,
  LifeBuoy,
  MousePointer2,
} from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { PhrasedText } from "../src/phrased-text";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/navigation-menu.css";
import "./navigation-menu.css";

export const texts = defineTexts({
  ja: {
    names: ["製品", "リソース"],
    items: ["ガイド", "講座", "ヘルプセンター"],
  },
  zh: { names: ["产品", "资源"], items: ["使用指南", "课程", "帮助中心"] },
  en: {
    names: ["Product", "Resources"],
    items: ["Guides", "Courses", "Help center"],
  },
});

const icons = [BookOpen, GraduationCap, LifeBuoy] as const;

export default function NavigationMenuScene() {
  const t = useTexts(texts);
  const beat = useBeats(900);
  const open = beat === 1 ? 0 : 1;
  return (
    <Scene name="navigation-menu" beat={beat}>
      <div className="pv-site">
        {t.names.map((name, index) => (
          <span
            key={name}
            className="ui-navigation-menu__name"
            data-popup-open={index === open ? "" : undefined}
          >
            {name}
            <Icon icon={ChevronDown} className="ui-navigation-menu__chevron" />
          </span>
        ))}
      </div>
      <div className="pv-site__panel" data-open={open}>
        {t.items.map((item, index) => (
          <div key={item} className="ui-navigation-menu__link">
            <Icon icon={icons[index] ?? BookOpen} size={20} />
            <span className="ui-navigation-menu__title">
              <PhrasedText text={item} />
            </span>
          </div>
        ))}
      </div>
      <MousePointer2 className="pv-scene__pointer" size={24} />
    </Scene>
  );
}
