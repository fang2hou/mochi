var e={texts:{basic:`기본`,basicNote:`고정폭 숫자를 사용하므로 초가 바뀌어도 너비가 흔들리지 않습니다.`,hours:`1시간 이상`,stopped:`정지 상태`,stoppedNote:`종료 시각을 until로 전달하면 해당 시점에 타이머가 멈춥니다.`,minutes:`분 단위 경과`,minutesNote:`unit="minutes"로 설정하면 정수 분만 표시하고 1분마다 갱신됩니다.`,languages:`다국어 표기`,scene:`녹음 타이머`,sceneNote:``,paused:`일시정지됨`,recording:`녹음 중`,resume:`이어서 녹음`,pause:`일시정지`},code:{basic:`import { useState } from "react";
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
          text={paused ? "일시정지됨" : "녹음 중"}
          variants={["일시정지됨", "녹음 중"]}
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
          text={paused ? "이어서 녹음" : "일시정지"}
          variants={["이어서 녹음", "일시정지"]}
          align="center"
        />
      </Button>
    </div>
  );
}`}};export{e as default};