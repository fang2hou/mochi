import { Avatar } from "../../registry/ui/avatar";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./tabs.css";

export const texts = defineTexts({
  ja: {
    label: "打ち合わせ",
    plan: "予定",
    people: "参加者",
    items: [
      ["10:00", "開会"],
      ["10:15", "新商品"],
      ["11:00", "質問"],
    ],
  },
  zh: {
    label: "会议",
    plan: "议程",
    people: "名单",
    items: [
      ["10:00", "开场"],
      ["10:15", "看新样品"],
      ["11:00", "提问"],
    ],
  },
  en: {
    label: "Meeting",
    plan: "Plan",
    people: "Team",
    items: [
      ["10:00", "Welcome"],
      ["10:15", "Samples"],
      ["11:00", "Q & A"],
    ],
  },
});

const faces = ["strawberry", "matcha", "yuzu"] as const;

export default function TabsScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="tabs" beat={beat} ground="sunken">
      <div className="pv-folder">
        <Tabs value={beat === 1 ? "people" : "plan"}>
          <TabsList label={t.label} fill>
            <TabsTab value="plan">{t.plan}</TabsTab>
            <TabsTab value="people">{t.people}</TabsTab>
          </TabsList>
          <TabsPanel value="plan">
            <dl className="pv-folder__plan">
              {t.items.map(([time, what]) => (
                <div key={time}>
                  <dt className="ui-tabular">{time}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </TabsPanel>
          <TabsPanel value="people">
            <div className="pv-folder__people">
              {faces.map((face) => (
                <Avatar key={face} size="large" face={face} />
              ))}
            </div>
          </TabsPanel>
        </Tabs>
      </div>
    </Scene>
  );
}
