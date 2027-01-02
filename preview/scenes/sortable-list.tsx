import { MousePointer2 } from "lucide-react";
import { SortableList } from "../../registry/ui/sortable-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./sortable-list.css";

export const texts = defineTexts({
  ja: ["朝のあいさつ", "新しい仲間の紹介", "ケーキ"],
  zh: ["早会问候", "介绍新同事", "吃蛋糕"],
  en: ["Good morning", "Meet the new team", "Cake"],
});

const stay = () => undefined;

// The best point of the agenda goes to the top for a moment.
export default function SortableListScene() {
  const points = useTexts(texts);
  const beat = useBeats(1300);
  return (
    <Scene name="sortable-list" beat={beat} ground="desk">
      <div className="pv-agenda">
        <SortableList
          label={points[0] ?? ""}
          items={points}
          itemKey={(point) => point}
          itemName={(point) => point}
          onItemsChange={stay}
        >
          {(point) => point}
        </SortableList>
        <MousePointer2 className="pv-scene__pointer" size={24} />
      </div>
    </Scene>
  );
}
