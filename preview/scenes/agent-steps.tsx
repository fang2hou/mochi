import { ActivityRow } from "../../registry/ui/activity-row";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/agent-steps.css";
import "./agent-steps.css";

export const texts = defineTexts({
  ja: {
    before: ["招待を送りました", "名簿を整えました", "席を決めました"],
    now: "名札を印刷中",
    then: "名札を印刷済み",
  },
  zh: {
    before: ["发出了邀请", "核对了名单", "排好了座位"],
    now: "正在打印名牌",
    then: "打印好了名牌",
  },
  en: {
    before: ["Sent the invites", "Checked the list", "Planned the seats"],
    now: "Printing the tags",
    then: "Printed the tags",
  },
});

export default function AgentStepsScene() {
  const t = useTexts(texts);
  const beat = useBeats(1400);
  const done = beat === 1;
  return (
    <Scene name="agent-steps" beat={beat} ground="sunken">
      <ol className="ui-agent-steps__list">
        {t.before.map((text) => (
          <li key={text} className="ui-agent-steps__step">
            <ActivityRow state="done" text={text} />
          </li>
        ))}
        <li className="ui-agent-steps__step">
          <ActivityRow
            state={done ? "done" : "running"}
            text={done ? t.then : t.now}
            variants={[t.now, t.then]}
          />
        </li>
      </ol>
    </Scene>
  );
}
