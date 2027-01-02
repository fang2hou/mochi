var e={texts:{basic:`基本用法`,basicNote:`採用等寬數字排印，秒數跳動時寬度不會晃動。`,hours:`超過一小時`,stopped:`停止計時`,stoppedNote:`傳入 until 指定結束時間戳記，計時器即停在該時間差。`,minutes:`經過分鐘數`,minutesNote:`設定 unit="minutes" 後會顯示整數分鐘，並每滿一分鐘更新一次。`,languages:`多語言顯示`,scene:`錄音計時器`,sceneNote:``,paused:`已暫停`,recording:`錄音中`,resume:`繼續`,pause:`暫停`},code:{basic:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}`,hours:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}`,stopped:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}`,minutes:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <ElapsedTime since={since} unit="minutes" />;
}`,"other-languages":`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";
import { UiTextProvider } from "./ui/ui-text";

export function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
    </div>
  );
}`,recording:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { TextMorph } from "./ui/text-morph";

export function Recording() {
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <TextMorph
          text={paused ? "已暫停" : "錄音中"}
          variants={["已暫停", "錄音中"]}
        />{" "}
        <ElapsedTime since={since} until={pausedAt} />
      </Badge>
      <Button
        tone="ghost"
        size="small"
        leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
        onClick={toggle}
      >
        <TextMorph
          text={paused ? "繼續" : "暫停"}
          variants={["繼續", "暫停"]}
          align="center"
        />
      </Button>
    </div>
  );
}`}};export{e as default};