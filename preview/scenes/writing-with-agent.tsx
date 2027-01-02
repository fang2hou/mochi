import { Check } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { ChangedText } from "../../registry/ui/proposed-change";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./writing-with-agent.css";

export const texts = defineTexts({
  ja: {
    before: "平素は格別のお引き立てを賜り、御礼申し上げます。",
    after: "いつもありがとうございます。",
    take: "この文に変更",
  },
  zh: {
    before: "承蒙惠顾，谨致谢忱。",
    after: "谢谢您一直以来的支持。",
    take: "改用这句话",
  },
  en: {
    before: "We remain most grateful for your patronage.",
    after: "Thank you for being with us.",
    take: "Take this sentence",
  },
});

export default function WritingWithAgentScene() {
  const t = useTexts(texts);
  const beat = useBeats(260, 1500);
  return (
    <Scene name="writing-with-agent" beat={beat} ground="desk">
      <div className="pv-plain-words">
        <p className="pv-plain-words__before">
          <ChangedText before={t.before} after="" />
        </p>
        <p className="pv-plain-words__after">{t.after}</p>
        <Button
          tone="secondary"
          size="compact"
          tabIndex={-1}
          leading={<Icon icon={Check} size={14} />}
        >
          {t.take}
        </Button>
      </div>
    </Scene>
  );
}
