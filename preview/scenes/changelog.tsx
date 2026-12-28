import { Badge } from "../../registry/ui/badge";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./changelog.css";

export const texts = defineTexts({
  ja: {
    dark: "ダークモード",
    search: "検索の高速化",
    drafts: "下書きの共有",
    isNew: "新着",
  },
  zh: {
    dark: "深色模式",
    search: "搜索提速",
    drafts: "共享草稿",
    isNew: "新功能",
  },
  en: {
    dark: "Dark mode",
    search: "Faster search",
    drafts: "Shared drafts",
    isNew: "New",
  },
});

export default function ChangelogScene() {
  const t = useTexts(texts);
  const beat = useBeats(500, 300);
  return (
    <Scene name="changelog" beat={beat}>
      <Timeline className="pv-releases">
        <TimelineItem
          title={
            <>
              {t.dark}
              <Badge tone="info" leading={null} className="pv-releases__new">
                {t.isNew}
              </Badge>
            </>
          }
          at="4.2"
        />
        <TimelineItem title={t.search} at="4.1" />
        <TimelineItem title={t.drafts} at="4.0" />
      </Timeline>
    </Scene>
  );
}
