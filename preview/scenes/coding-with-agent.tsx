import { ActivityRow } from "../../registry/ui/activity-row";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./coding-with-agent.css";

export const texts = defineTexts({
  ja: {
    failed: "テストが1件失敗",
    fixed: "端数処理を直しました",
    now: "もう一度テスト中",
    then: "テストがすべて成功",
  },
  zh: {
    failed: "1 项测试失败",
    fixed: "改好了取整方式",
    now: "正在重新测试",
    then: "测试全部通过",
  },
  en: {
    failed: "1 test failed",
    fixed: "Fixed the rounding",
    now: "Testing again",
    then: "All tests passed",
  },
});

export default function CodingWithAgentScene() {
  const t = useTexts(texts);
  const beat = useBeats(1200);
  const isDone = beat === 1;
  return (
    <Scene name="coding-with-agent" beat={beat} ground="desk">
      <ol className="pv-second-try">
        <li>
          <ActivityRow state="failed" text={t.failed} />
        </li>
        <li>
          <ActivityRow state="done" text={t.fixed} />
        </li>
        <li>
          <ActivityRow
            state={isDone ? "done" : "running"}
            text={isDone ? t.then : t.now}
            variants={[t.now, t.then]}
          />
        </li>
      </ol>
    </Scene>
  );
}
