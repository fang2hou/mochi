import { ArrowRight } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { MessageRating } from "../../registry/ui/message";
import { Surface } from "../../registry/ui/surface";
import { TextMorph } from "../../registry/ui/text-morph";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./guide.css";

export const texts = defineTexts({
  ja: {
    question: "役立ちましたか？",
    thanks: "送信しました",
    next: "次へ",
    nextPage: "返金処理",
  },
  zh: {
    question: "有帮助吗？",
    thanks: "感谢反馈",
    next: "下一篇",
    nextPage: "退款处理",
  },
  en: {
    question: "Did this help?",
    thanks: "Thank you",
    next: "Next",
    nextPage: "Refunds",
  },
});

export default function GuideScene() {
  const t = useTexts(texts);
  const beat = useBeats(260, 1400);
  const isRated = beat > 0;
  return (
    <Scene name="guide" beat={beat} ground="desk">
      <Surface radius="section" className="pv-guide">
        <i />
        <i />
        <div className="pv-guide__rating">
          <TextMorph text={isRated ? t.thanks : t.question} />
          <MessageRating
            value={isRated ? "good" : undefined}
            onValueChange={() => undefined}
          />
        </div>
        <Surface outlined radius="control" className="pv-guide__next">
          <span>
            <small>{t.next}</small>
            <strong>{t.nextPage}</strong>
          </span>
          <Icon icon={ArrowRight} />
        </Surface>
      </Surface>
    </Scene>
  );
}
