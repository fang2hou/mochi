import { Heart } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { Avatar } from "../../registry/ui/avatar";
import { Icon } from "../../registry/ui/icon";
import { Toggle } from "../../registry/ui/toggle";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./comments.css";

export const texts = defineTexts({
  ja: {
    comment: "400個数えてバスが出ました。",
    answer: "引用していいですか？",
    like: "いいね",
  },
  zh: {
    comment: "数到400颗星，班车就开了。",
    answer: "可以引用您的话吗？",
    like: "赞",
  },
  en: {
    comment: "400 stars, and then the bus leaves.",
    answer: "May I quote you?",
    like: "Like",
  },
});

export default function CommentsScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 560);
  const isLiked = beat !== 1;
  return (
    <Scene name="comments" beat={beat} ground="desk">
      <div className="pv-remarks">
        <Avatar size="small" face="matcha" />
        <div>
          <p>{t.comment}</p>
          <Toggle
            label={t.like}
            tone="plain"
            size="compact"
            count={isLiked ? 42 : 41}
            pressed={isLiked}
            leading={<Icon icon={Heart} />}
            pressedIcon={<Icon icon={HeartFilled} />}
          />
        </div>
        <Avatar size="small" face="sakura" className="pv-remarks__answer" />
        <p className="pv-remarks__answer">{t.answer}</p>
      </div>
    </Scene>
  );
}
