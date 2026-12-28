import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./landing-page.css";

export const texts = defineTexts({
  ja: {
    headline: "朝までに整理",
  },
  zh: {
    headline: "明早整理好",
  },
  en: {
    headline: "Sorted by morning",
  },
});

export default function LandingPageScene() {
  const t = useTexts(texts);
  const beat = useBeats(1100);
  return (
    <Scene name="landing-page" beat={beat} ground="desk">
      <strong className="pv-promise">{t.headline}</strong>
      <svg
        className="pv-sill"
        viewBox="0 0 320 130"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden
      >
        <rect width="320" height="130" fill="#f3ead9" />
        <rect className="pv-sill__dark" width="320" height="130" />
        <rect x="70" y="14" width="180" height="92" rx="6" fill="#d9c7a6" />
        <rect x="78" y="22" width="164" height="84" rx="2" fill="#cfe3e2" />
        <g className="pv-sill__night">
          <rect x="78" y="22" width="164" height="84" rx="2" fill="#2f3b55" />
          <path
            fill="#f3e6bf"
            d="M213 34a14 14 0 1 0 12 22 16 16 0 0 1-12-22Z"
          />
          <g fill="#f3e6bf">
            <circle cx="98" cy="42" r="1.8" />
            <circle cx="122" cy="58" r="1.8" />
            <circle cx="140" cy="36" r="1.8" />
            <circle cx="104" cy="76" r="1.8" />
          </g>
        </g>
        <circle
          className="pv-sill__sun"
          cx="204"
          cy="48"
          r="14"
          fill="#f4c95d"
        />
        <path stroke="#d9c7a6" strokeWidth="6" d="M160 20v88M76 66h168" />
        <rect y="106" width="320" height="24" fill="#d9c7a6" />
        <g fill="#fffdf8" stroke="#d9c7a6" strokeWidth="1.5">
          <path d="M184 99h50v7h-50ZM184 92h50v7h-50ZM184 85h50v7h-50ZM184 78h50v7h-50Z" />
        </g>
        <path
          fill="none"
          stroke="#c96f4a"
          strokeWidth="5"
          d="M128 84h8a7 7 0 0 1 0 14h-8"
        />
        <path
          fill="#c96f4a"
          d="M100 77h30v18a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11Z"
        />
      </svg>
    </Scene>
  );
}
