import { Badge } from "../../registry/ui/badge";
import { Checkbox } from "../../registry/ui/checkbox";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./orders.css";

export const texts = defineTexts({
  ja: {
    bowl: "青いボウル",
    cup: "石肌のカップ",
    pack: "梱包待ち",
    way: "配送中",
  },
  zh: {
    bowl: "青釉碗",
    cup: "粗陶杯",
    pack: "待打包",
    way: "配送中",
  },
  en: {
    bowl: "Blue bowl",
    cup: "Stone cup",
    pack: "To pack",
    way: "On the way",
  },
});

export default function OrdersScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 1500);
  const isChosen = beat === 1;
  const isGone = beat === 2;
  const state = (
    <span className="pv-shipping__state">
      <Badge tone="warning" data-shown={!isGone}>
        {t.pack}
      </Badge>
      <Badge data-shown={isGone}>{t.way}</Badge>
    </span>
  );
  return (
    <Scene name="orders" beat={beat} ground="desk">
      <div className="pv-shipping">
        <div className="pv-shipping__row">
          <Checkbox label={t.bowl} checked={isChosen} readOnly tabIndex={-1} />
          <svg viewBox="0 0 40 40" aria-hidden>
            <rect width="40" height="40" fill="#efe6d6" />
            <path
              fill="#5f7f9c"
              d="M7 17h26a13 12 0 0 1-9 12h-8a13 12 0 0 1-9-12Z"
            />
            <path fill="#466481" d="M16 29h8v3h-8Z" />
          </svg>
          <strong>{t.bowl}</strong>
          {state}
        </div>
        <div className="pv-shipping__row">
          <Checkbox label={t.cup} checked={isChosen} readOnly tabIndex={-1} />
          <svg viewBox="0 0 40 40" aria-hidden>
            <rect width="40" height="40" fill="#efe6d6" />
            <path fill="#9a8f80" d="M12 11h16l-1.5 20h-13Z" />
            <path fill="#7d7264" d="M12 11h16l-.4 5H12.4Z" />
          </svg>
          <strong>{t.cup}</strong>
          {state}
        </div>
      </div>
    </Scene>
  );
}
