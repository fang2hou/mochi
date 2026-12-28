import { Checkbox } from "../../registry/ui/checkbox";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./files.css";

export const texts = defineTexts({
  ja: {
    photo: "屋上テラス.jpg",
    plan: "平面図.pdf",
  },
  zh: {
    photo: "屋顶露台.jpg",
    plan: "平面图.pdf",
  },
  en: {
    photo: "Rooftop.jpg",
    plan: "Plan.pdf",
  },
});

export default function FilesScene() {
  const t = useTexts(texts);
  const beat = useBeats(400, 500, 900);
  return (
    <Scene name="files" beat={beat} ground="desk">
      <div className="pv-kept-files">
        <div className="pv-paper">
          <svg viewBox="0 0 160 120" aria-hidden>
            <path fill="#dfe7ec" d="M0 0h160v120H0Z" />
            <path
              fill="#fffdf8"
              stroke="#4a5b69"
              strokeWidth="4"
              d="M26 20h108v80H26Z"
            />
            <path
              fill="none"
              stroke="#4a5b69"
              strokeWidth="3"
              d="M78 20v28M78 64v36M78 64h22M116 64h18"
            />
            <path
              fill="#efc263"
              d="M36 32h12v8H36ZM54 32h12v8H54ZM36 48h12v8H36ZM54 48h12v8H54ZM92 34h28v14H92Z"
            />
            <path fill="#a7bda0" d="M36 78h30v12H36ZM92 78h32v12H92Z" />
          </svg>
          <span className="pv-paper__name">{t.plan}</span>
          <Checkbox label={t.plan} checked={beat !== 1} />
        </div>
        <div className="pv-paper">
          <svg viewBox="0 0 160 120" aria-hidden>
            <path fill="#f4c9a0" d="M0 0h160v120H0Z" />
            <circle cx="112" cy="50" r="17" fill="#fbe7a8" />
            <path
              fill="#b9776a"
              d="M0 70h22V54h20v22h18V46h16v30h26V60h22v18h36v42H0Z"
            />
            <path fill="#5b4650" d="M0 94h160v26H0Z" />
            <path fill="#7b9a58" d="M14 84h30v10H14ZM118 84h28v10h-28Z" />
            <path fill="#8e5d3c" d="M12 92h34v8H12ZM116 92h32v8h-32Z" />
          </svg>
          <span className="pv-paper__name">{t.photo}</span>
          <Checkbox label={t.photo} checked={beat === 0 || beat === 3} />
        </div>
      </div>
    </Scene>
  );
}
