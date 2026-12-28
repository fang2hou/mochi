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

interface FaceProps {
  readonly ground: string;
  readonly skin: string;
  readonly hair: string;
  readonly shirt: string;
  // The hair behind the head, and what of it falls over the forehead.
  readonly behind?: string;
  readonly over: string;
}

function Face({ ground, skin, hair, shirt, behind, over }: FaceProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      style={{ width: "100%", height: "100%" }}
    >
      <path fill={ground} d="M0 0h32v32H0Z" />
      {behind !== undefined && <path fill={hair} d={behind} />}
      <path fill={shirt} d="M4 32c0-6 5-9 12-9s12 3 12 9Z" />
      <path fill={skin} d="M13 18h6v5a3 3 0 0 1-6 0Z" />
      <circle cx="16" cy="14.5" r="6.5" fill={skin} />
      <path fill={hair} d={over} />
    </svg>
  );
}

const leo = (
  <Face
    ground="#e6dfc9"
    skin="#d9a57c"
    hair="#3a2a22"
    shirt="#7b9a58"
    over="M8.5 14a3.5 3.5 0 0 1 .5-5.5A4 4 0 0 1 14 5.5a4 4 0 0 1 5 .2 4 4 0 0 1 4.2 3.3A3.5 3.5 0 0 1 23.5 14c-1-1.5-1.5-2.5-3.5-3-2.5.8-5.5.8-8 0-2 .5-2.5 1.5-3.5 3Z"
  />
);

const nora = (
  <Face
    ground="#d9e4dc"
    skin="#efc9a4"
    hair="#7a4a2b"
    shirt="#3d7a83"
    behind="M8 15c0-6 3-9.5 8-9.5s8 3.5 8 9.5v9H8Z"
    over="M9 14.5C8.5 9 12 6.5 16 6.5s7.5 2.5 7 8c-1.5-1-2.5-2.5-3-4-2 1.5-6 2-8 1.5-.5 1-1.5 2-3 2.5Z"
  />
);

export default function CommentsScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 560);
  const isLiked = beat !== 1;
  return (
    <Scene name="comments" beat={beat} ground="desk">
      <div className="pv-remarks">
        <Avatar size="small" aria-hidden>
          {leo}
        </Avatar>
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
        <Avatar size="small" aria-hidden className="pv-remarks__answer">
          {nora}
        </Avatar>
        <p className="pv-remarks__answer">{t.answer}</p>
      </div>
    </Scene>
  );
}
