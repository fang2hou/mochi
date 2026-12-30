import { Suggestion } from "../../registry/ui/suggestion";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./document-making.css";

export const texts = defineTexts({
  ja: { title: "注文がそのまま届きます", ask: "3つに絞って" },
  zh: { title: "订单直接进入系统", ask: "精简成三点" },
  en: { title: "Orders arrive by themselves", ask: "Cut it to three" },
});

export default function DocumentMakingScene() {
  const t = useTexts(texts);
  const beat = useBeats(300, 900);
  return (
    <Scene name="document-making" beat={beat} ground="desk">
      <div className="pv-slide">
        <strong>{t.title}</strong>
        <div className="pv-slide__points" aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="pv-slide__columns" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <Suggestion>{t.ask}</Suggestion>
      </div>
    </Scene>
  );
}
