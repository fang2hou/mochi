import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./article.css";

export const texts = defineTexts({
  ja: { title: "街灯を減らして戻った星空", minutes: "読了5分" },
  zh: { title: "路灯暗下来，星星亮起来", minutes: "5分钟读完" },
  en: { title: "Fewer lamps, more stars", minutes: "5 min read" },
});

export default function ArticleScene() {
  const t = useTexts(texts);
  const beat = useBeats(900);
  return (
    <Scene name="article" beat={beat}>
      <div className="pv-story">
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden
        >
          <path fill="#2c3b52" d="M-80-120h480v300H-80Z" />
          <path
            className="pv-story__stars"
            fill="none"
            stroke="#f3e3bd"
            strokeWidth="4"
            strokeLinecap="round"
            d="M34 28h0M70 48h0M104 20h0M138 42h0M172 18h0M250 30h0M284 52h0M300 18h0M22 70h0M122 66h0M268 74h0M60-20h0M150-34h0M240-14h0"
          />
          <circle
            className="pv-story__glare"
            cx="192"
            cy="68"
            r="104"
            fill="#fff6d8"
            opacity="0.42"
          />
          <path
            fill="#1c2738"
            d="M0 180v-62h20V96l24-18 24 18v22h22v-16h36v78ZM246 180v-72l24-18 24 18v14h26v58Z"
          />
          <path
            fill="#f3c969"
            d="M36 104h7v10h-7ZM47 104h7v10h-7ZM102 114h8v11h-8ZM264 114h7v10h-7ZM276 114h7v10h-7Z"
          />
          <path fill="#f0c664" opacity="0.26" d="M172 76h36l44 104H128Z" />
          <path
            fill="none"
            stroke="#121a26"
            strokeWidth="5"
            strokeLinecap="round"
            d="M218 178V72q0-14-14-14h-14"
          />
          <path fill="#f6dc93" d="M180 60h20l8 16h-36Z" />
          <path fill="#121a26" d="M-80 172h480v8H-80Z" />
        </svg>
        <div className="pv-story__words">
          <strong>{t.title}</strong>
          <span>{t.minutes}</span>
        </div>
      </div>
    </Scene>
  );
}
