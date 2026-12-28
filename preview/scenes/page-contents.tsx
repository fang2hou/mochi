import { ListHighlight } from "../../registry/ui/list-highlight";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/page-contents.css";
import "./page-contents.css";

export const texts = defineTexts({
  ja: { courses: ["前菜", "メイン料理", "デザート", "コーヒー"] },
  zh: { courses: ["前菜", "主菜", "甜品", "咖啡"] },
  en: { courses: ["Starters", "Main dishes", "Dessert", "Coffee"] },
});

export default function PageContentsScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 700, 900);
  return (
    <Scene name="page-contents" beat={beat} ground="desk">
      <div className="pv-courses">
        <div className="ui-page-contents__list">
          <ListHighlight />
          {t.courses.map((name, index) => (
            <div
              key={name}
              className="ui-page-contents__row ui-highlight-row"
              data-selected={index === beat ? "" : undefined}
            >
              <span className="ui-page-contents__words" data-text={name}>
                <span>{name}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="pv-courses__page">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </Scene>
  );
}
