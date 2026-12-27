import { ListHighlight } from "../../registry/ui/list-highlight";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./list-highlight.css";

export const texts = defineTexts({
  ja: { day: ["朝会", "昼休み", "おやつ"] },
  zh: { day: ["早会", "午饭", "下午茶"] },
  en: { day: ["Stand-up", "Lunch", "Coffee"] },
});

export default function ListHighlightScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 800);
  const at = [1, 2, 0][beat];
  return (
    <Scene name="list-highlight" beat={beat} ground="desk">
      <div className="pv-hours">
        <ListHighlight />
        {t.day.map((name, index) => (
          <div
            key={name}
            className="ui-highlight-row"
            data-selected={index === at ? "" : undefined}
          >
            <span className="ui-bold-room" data-text={name}>
              {name}
            </span>
          </div>
        ))}
      </div>
    </Scene>
  );
}
