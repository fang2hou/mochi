import { FileText } from "lucide-react";
import { FileDrop } from "../../registry/ui/file-drop";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./file-drop.css";

export const texts = defineTexts({
  ja: { scan: "領収書.pdf" },
  zh: { scan: "发票.pdf" },
  en: { scan: "Receipt.pdf" },
});

const stay = () => undefined;

export default function FileDropScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 900);
  return (
    <Scene name="file-drop" beat={beat} ground="desk">
      <div className="pv-handing">
        <FileDrop multiple onFiles={stay} />
        <span className="pv-handing__file">
          <Icon icon={FileText} />
          {t.scan}
        </span>
      </div>
    </Scene>
  );
}
