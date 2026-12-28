import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./holiday-stay.css";

export const texts = defineTexts({
  ja: {
    house: "湖畔の家",
    nights: "3泊",
  },
  zh: {
    house: "湖畔木屋",
    nights: "3 晚",
  },
  en: {
    house: "Lakefront house",
    nights: "3 nights",
  },
});

export default function HolidayStayScene() {
  const t = useTexts(texts);
  const beat = useBeats(1900);
  return (
    <Scene name="holiday-stay" beat={beat}>
      <svg
        className="pv-shore"
        viewBox="0 0 400 184"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <rect width="400" height="184" fill="#f3d9b8" />
        <rect className="pv-shore__dusk" width="400" height="184" />
        <circle
          className="pv-shore__sun"
          cx="296"
          cy="52"
          r="22"
          fill="#e8895a"
        />
        <path fill="#a9b79a" d="M0 102c50-32 94-36 150-12s120 6 250-16v50H0Z" />
        <path fill="#7f9478" d="M0 112c80-18 140-14 210-5s130 0 190-9v26H0Z" />
        <rect y="120" width="400" height="64" fill="#7fa3b0" />
        <path fill="#5b7457" d="M0 124c80-8 160-6 236 4l-32 12H0Z" />
        <path
          fill="#3f5a48"
          d="m42 44 17 38H25ZM42 62l21 44H21ZM42 86l24 42H18Z"
        />
        <path fill="#a5432f" d="M118 84h76v45h-76Z" />
        <path fill="#4a2f28" d="m110 86 46-32 46 32ZM176 56h9v20h-9Z" />
        <path fill="#fbeeda" d="M128 95h16v16h-16ZM168 95h16v16h-16Z" />
        <path
          className="pv-shore__windows"
          d="M130 97h12v12h-12ZM170 97h12v12h-12Z"
        />
        <path fill="#fbeeda" d="M150 98h12v31h-12Z" />
        <path
          fill="#6b4a3a"
          d="M194 129h70v5h-70ZM208 134h4v14h-4ZM234 134h4v14h-4ZM256 134h4v14h-4Z"
        />
        <g className="pv-shore__boat">
          <path fill="#fbeeda" d="M290 140h60l-9 13h-42Z" />
        </g>
        <path
          fill="none"
          stroke="#a9c3cb"
          strokeWidth="3"
          strokeLinecap="round"
          d="M40 160h46M120 174h60M250 168h40M340 172h36"
        />
      </svg>
      <p className="pv-shore__words">
        <strong>{t.house}</strong>
        <span>{t.nights}</span>
      </p>
    </Scene>
  );
}
