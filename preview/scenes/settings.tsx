import { AtSign, CalendarDays, Moon } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { Switch } from "../../registry/ui/switch";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./settings.css";

export const texts = defineTexts({
  ja: {
    mentions: "メンション",
    night: "夜間は通知しない",
    weekly: "毎週のまとめ",
  },
  zh: {
    mentions: "提及",
    night: "夜间免打扰",
    weekly: "每周邮件摘要",
  },
  en: {
    mentions: "Mentions",
    night: "Quiet at night",
    weekly: "Weekly summary",
  },
});

export default function SettingsScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="settings" beat={beat} ground="sunken">
      <div className="pv-wishes">
        <div className="pv-wishes__row">
          <Icon icon={AtSign} size={20} />
          <span className="pv-wishes__name">{t.mentions}</span>
          <Switch label={t.mentions} checked />
        </div>
        <div className="pv-wishes__row">
          <Icon icon={Moon} size={20} />
          <span className="pv-wishes__name">{t.night}</span>
          <Switch label={t.night} checked={beat === 1} />
        </div>
        <div className="pv-wishes__row pv-wishes__spare">
          <Icon icon={CalendarDays} size={20} />
          <span className="pv-wishes__name">{t.weekly}</span>
          <Switch label={t.weekly} checked={false} />
        </div>
      </div>
    </Scene>
  );
}
