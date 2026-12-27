import { Coffee } from "lucide-react";
import { useRef, useState } from "react";
import { ElapsedTime } from "../../registry/ui/elapsed-time";
import { still } from "../../registry/ui/glide";
import { IconPieces } from "../src/icon-pieces";
import { defineTexts, useTexts } from "../src/language";
import { useRestsSince } from "../src/rest";
import { Scene } from "../src/scene";
import "./elapsed-time.css";

export const texts = defineTexts({
  ja: "コーヒーを淹れています",
  zh: "正在冲泡咖啡",
  en: "Coffee is brewing",
});

const brewedMs = 167_000;

export default function ElapsedTimeScene() {
  const t = useTexts(texts);
  const [now] = useState(Date.now);
  const brewing = useRef<HTMLDivElement>(null);
  const restsSince = useRestsSince(brewing);
  return (
    <Scene name="elapsed-time" ground="gold">
      <div ref={brewing} className="pv-brewing">
        <ElapsedTime
          since={now - brewedMs}
          until={still() ? now : restsSince}
        />
        <p>
          <IconPieces icon={Coffee} size={24} pieces={4} />
          <span>{t}</span>
        </p>
      </div>
    </Scene>
  );
}
