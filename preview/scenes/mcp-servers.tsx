import { SegmentedControl } from "../../registry/ui/segmented-control";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./mcp-servers.css";

export const texts = defineTexts({
  ja: {
    search: "ページを検索",
    remove: "ページを削除",
    always: "許可",
    ask: "確認",
    never: "禁止",
  },
  zh: {
    search: "搜索页面",
    remove: "删除页面",
    always: "允许",
    ask: "询问",
    never: "禁止",
  },
  en: {
    search: "Search pages",
    remove: "Delete a page",
    always: "Allow",
    ask: "Ask",
    never: "Deny",
  },
});

const stay = () => undefined;

export default function McpServersScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  const options = [
    { value: "always", label: t.always },
    { value: "ask", label: t.ask },
    { value: "never", label: t.never },
  ];
  return (
    <Scene name="mcp-servers" beat={beat} ground="desk">
      <div className="pv-permissions">
        <strong>{t.search}</strong>
        <SegmentedControl
          fill
          size="compact"
          widths="own"
          label={t.search}
          options={options}
          value="always"
          onValueChange={stay}
        />
        <strong>{t.remove}</strong>
        <SegmentedControl
          fill
          size="compact"
          widths="own"
          label={t.remove}
          options={options}
          value={beat === 1 ? "never" : "ask"}
          onValueChange={stay}
        />
      </div>
    </Scene>
  );
}
