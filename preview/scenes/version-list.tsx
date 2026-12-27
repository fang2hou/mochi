import { VersionList } from "../../registry/ui/version-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./version-list.css";

export const texts = defineTexts({
  ja: { shorter: "短く整理", nicer: "少し柔らかい表現に", first: "初稿" },
  zh: { shorter: "精简文字", nicer: "语气更亲切", first: "初稿" },
  en: { shorter: "Shorter", nicer: "Warmer tone", first: "First draft" },
});

const at = (minute: number) => new Date(2027, 0, 14, 10, minute).getTime();

export default function VersionListScene() {
  const t = useTexts(texts);
  const beat = useBeats(600, 1100);
  return (
    <Scene name="version-list" beat={beat}>
      <VersionList
        shown={["3", "2", "1"][beat]}
        onShow={() => undefined}
        onReturn={() => undefined}
        versions={[
          { id: "3", name: t.shorter, at: at(42), byAgent: true },
          { id: "2", name: t.nicer, at: at(35) },
          { id: "1", name: t.first, at: at(20), byAgent: true },
        ]}
      />
    </Scene>
  );
}
