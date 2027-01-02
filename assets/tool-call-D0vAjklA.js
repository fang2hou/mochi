var e={texts:{done:`완료됨`,doneNote:`완료된 호출을 클릭하면 입력값과 실행 결과를 확인할 수 있습니다.`,running:`실행 중`,failed:`실패`,failedNote:`실패한 호출은 오류 원인을 바로 볼 수 있도록 자동으로 펼쳐집니다.`,simple:`상세 정보 없음`,scene:`실행부터 완료까지`,again:`다시 재생`,looking:`다음 주 예약 가능한 회의실 조회 중`,looked:`다음 주 예약 가능한 회의실 조회 완료`,daysLabel:`기간`,days:`1월 4일(월)부터 1월 8일(금)까지`,peopleLabel:`인원`,people:`8명 이상`,timeLabel:`시간`,time:`오후 1시부터 5시까지`,free:`수요일 오후 1시부터 5시까지 대회의실 예약 가능. 나머지 회의실은 정원 미달.`,contacts:`거래처 원장에서 담당자 연락처 조회 완료`,companyLabel:`거래처`,company:`타래모루`,departmentLabel:`부서`,department:`구매팀`,found:`구매팀 담당자는 조현우 과장입니다. 오전 10시 이후 전화 연결이 가장 원활합니다.`,mail:`조현우 과장에게 메일 발송 실패`,toLabel:`받는 사람`,to:`타래모루 조현우 과장`,subjectLabel:`제목`,subject:`타래모루 견적서 송부의 건`,refused:`첨부 파일 용량이 25MB를 초과하여 상대방 메일 서버에서 수신을 거부했습니다.`},code:{done:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="거래처 원장에서 담당자 연락처 조회 완료"
      durationMs={1400}
      input={[
        ["거래처", "타래모루"],
        ["부서", "구매팀"],
      ]}
      output="구매팀 담당자는 조현우 과장입니다. 오전 10시 이후 전화 연결이 가장 원활합니다."
      style={{ width: 560 }}
    />
  );
}`,"line-alone":`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall
      state="done"
      text="다음 주 예약 가능한 회의실 조회 완료"
      durationMs={3200}
    />
  );
}`,running:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="다음 주 예약 가능한 회의실 조회 중"
      since={since}
      input={[
        ["기간", "1월 4일(월)부터 1월 8일(금)까지"],
        ["인원", "8명 이상"],
        ["시간", "오후 1시부터 5시까지"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="조현우 과장에게 메일 발송 실패"
      durationMs={5200}
      input={[
        ["받는 사람", "타래모루 조현우 과장"],
        ["제목", "타래모루 견적서 송부의 건"],
      ]}
      error="첨부 파일 용량이 25MB를 초과하여 상대방 메일 서버에서 수신을 거부했습니다."
      style={{ width: 560 }}
    />
  );
}`,lookup:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        다시 재생
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done
            ? "다음 주 예약 가능한 회의실 조회 완료"
            : "다음 주 예약 가능한 회의실 조회 중"
        }
        since={since}
        durationMs={done ? 3200 : undefined}
        input={[
          ["기간", "1월 4일(월)부터 1월 8일(금)까지"],
          ["인원", "8명 이상"],
          ["시간", "오후 1시부터 5시까지"],
        ]}
        output={
          done
            ? "수요일 오후 1시부터 5시까지 대회의실 예약 가능. 나머지 회의실은 정원 미달."
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`}};export{e as default};