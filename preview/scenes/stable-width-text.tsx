import { Button } from "../../registry/ui/button";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./stable-width-text.css";

export const texts = defineTexts({
  ja: ["保存", "保存しています", "保存しました"],
  zh: ["保存", "正在保存", "已保存"],
  en: ["Save", "Saving now", "Saved"],
});

export default function StableWidthTextScene() {
  const words = useTexts(texts);
  const beat = useBeats(1000, 1000);
  return (
    <Scene name="stable-width-text" beat={beat}>
      <div className="pv-steady">
        <Button tone="primary">
          <StableWidthText
            current={words[beat] ?? ""}
            variants={words}
            align="center"
          />
        </Button>
      </div>
    </Scene>
  );
}
