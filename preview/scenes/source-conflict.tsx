import { FileText, Mic } from "lucide-react";
import { SourceConflict } from "../../registry/ui/source-conflict";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./source-conflict.css";

export const texts = defineTexts({
  ja: {
    question: "夕食の人数は？",
    list: "名簿",
    call: "電話",
    twelve: "12名",
    fifteen: "15名",
    use: "採用",
  },
  zh: {
    question: "聚餐一共几人？",
    list: "名单",
    call: "电话",
    twelve: "12",
    fifteen: "15",
    use: "采用",
  },
  en: {
    question: "How many for dinner?",
    list: "List",
    call: "Call",
    twelve: "12",
    fifteen: "15",
    use: "Use this",
  },
});

export default function SourceConflictScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="source-conflict" beat={beat} ground="desk">
      <SourceConflict
        title={t.question}
        value={beat === 1 ? "15" : undefined}
        locked={beat === 1}
        sources={[
          {
            value: "12",
            label: t.twelve,
            icon: FileText,
            source: t.list,
            choose: t.use,
          },
          {
            value: "15",
            label: t.fifteen,
            icon: Mic,
            source: t.call,
            choose: t.use,
          },
        ]}
      />
    </Scene>
  );
}
