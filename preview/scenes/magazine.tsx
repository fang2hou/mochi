import { JointedText } from "../src/jointed-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./magazine.css";

export const texts = defineTexts({
  ja: { name: "路地だより", ferry: "6時10分の連絡船" },
  zh: { name: "横街手记", ferry: "清晨6点10分的渡轮" },
  en: { name: "Side Streets", ferry: "The 6:10 ferry" },
});

export default function MagazineScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 60);
  return (
    <Scene name="magazine" beat={beat}>
      <div className="pv-cover">
        <strong className="pv-cover__name">{t.name}</strong>
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <path fill="#c9dedb" d="M0-40h320v260H0Z" />
          <circle cx="238" cy="62" r="26" fill="#f8e5b0" />
          <path fill="#3d7a83" d="M0 124h320v96H0Z" />
          <g className="pv-cover__ship">
            <path fill="#f8f4ea" d="M112 92h72v20h-72ZM128 76h34v16h-34Z" />
            <path fill="#d86a4b" d="M140 56h14v20h-14Z" />
            <path fill="#27474e" d="M84 110h136l-18 30H102Z" />
            <path
              fill="#27474e"
              d="M120 98h9v8h-9ZM136 98h9v8h-9ZM152 98h9v8h-9ZM168 98h9v8h-9Z"
            />
          </g>
          <path
            fill="none"
            stroke="#8fbabd"
            strokeWidth="4"
            strokeLinecap="round"
            d="M28 150h34M74 164h46M182 158h40M246 146h42M270 166h26"
          />
        </svg>
        <span className="pv-cover__story">
          <JointedText text={t.ferry} />
        </span>
      </div>
    </Scene>
  );
}
