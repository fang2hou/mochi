var e={texts:{changelog:`변경 내역`,v3Title:`백그라운드 내보내기 지원`,v3a:`대용량 파일을 준비하는 동안 다른 작업을 계속할 수 있습니다`,v3b:`완료된 파일은 7일 동안 내려받을 수 있습니다`,v2Title:`링크로 청구서 공유`,v2a:`링크마다 만료일을 지정할 수 있습니다`,v1Title:`더 빨라진 검색`,v1a:`입력하는 즉시 결과가 나타납니다`,comments:`답변이 달린 댓글`,anna:`김서연`,ben:`박준호`,clara:`이지은`,me:`최민수`,comment1:`3번 문항에서 두 가지를 한꺼번에 묻고 있는데, 나누는 게 어떨까요?`,reply1:`좋은 생각이에요. 두 문항으로 나누어 두었어요.`,comment2:`마감일이 공휴일이라 하루 미루면 좋겠어요.`,reply:`답변`,write:`답변 입력`,post:`등록`,history:`레코드 변경 이력`,created:`님이 이 고객을 등록했습니다`,owner:`님이 담당자를 박준호 님으로 변경했습니다`,limit:`님이 신용 한도를 30,000,000원으로 상향했습니다`,file:`님이 서명된 계약서를 첨부했습니다`,ticket:`고객 문의 티켓`,ask:`오늘 아침부터 월간 보고서가 내려받아지지 않고 빈 페이지만 열립니다.`,internal:`내부 메모`,note:`다른 계정 2곳에서도 같은 오류가 발생했고, 어젯밤 업데이트 이후 시작됐어요.`,priority:`우선순위가 높음으로 설정됨`,answer:`원인을 파악하여 조치 중이며, 정오 전까지 다시 내려받으실 수 있습니다.`,incident:`장애 현황`,resolved:`해결됨`,resolvedText:`30분 동안 로그인이 정상적으로 작동하고 있습니다.`,found:`원인 파악됨`,foundText:`만료된 인증서로 인해 로그인이 차단되어 현재 교체하고 있습니다.`,looking:`조사 중`,lookingText:`일부 사용자가 로그인하지 못하는 현상을 확인하고 있습니다.`},code:{changelog:`import { Badge } from "./ui/badge";
import { DateLabel } from "./ui/date-label";
import { Prose } from "./ui/prose";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Changelog() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        title={<h3>백그라운드 내보내기 지원</h3>}
        at={<DateLabel at={new Date(2026, 11, 14).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.2</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>대용량 파일을 준비하는 동안 다른 작업을 계속할 수 있습니다</li>
            <li>완료된 파일은 7일 동안 내려받을 수 있습니다</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>링크로 청구서 공유</h3>}
        at={<DateLabel at={new Date(2026, 11, 1).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.1</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>링크마다 만료일을 지정할 수 있습니다</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>더 빨라진 검색</h3>}
        at={<DateLabel at={new Date(2026, 10, 12).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.0</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>입력하는 즉시 결과가 나타납니다</li>
          </ul>
        </Prose>
      </TimelineItem>
    </Timeline>
  );
}`,comments:`import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Comments() {
  const [draft, setDraft] = useState("");
  const [answers, setAnswers] = useState<
    readonly { readonly text: string; readonly at: number }[]
  >([]);
  return (
    <div style={{ width: 520 }}>
      <Timeline line={false}>
        <TimelineItem
          by="김서연"
          face="strawberry"
          at={new Date(2026, 11, 17, 10, 24).getTime()}
          replies={
            <>
              <TimelineItem
                by="박준호"
                face="mugwort"
                at={new Date(2026, 11, 17, 11, 5).getTime()}
              >
                좋은 생각이에요. 두 문항으로 나누어 두었어요.
              </TimelineItem>
              {answers.map((answer) => (
                <TimelineItem
                  key={answer.at}
                  by="최민수"
                  face="plain"
                  at={answer.at}
                >
                  {answer.text}
                </TimelineItem>
              ))}
            </>
          }
        >
          3번 문항에서 두 가지를 한꺼번에 묻고 있는데, 나누는 게 어떨까요?
        </TimelineItem>
        <TimelineItem
          by="이지은"
          face="yuzu"
          at={new Date(2026, 11, 17, 14, 40).getTime()}
        >
          마감일이 공휴일이라 하루 미루면 좋겠어요.
        </TimelineItem>
      </Timeline>
      <form
        style={{
          display: "flex",
          gap: "var(--space-4)",
          marginTop: "var(--space-12)",
        }}
        onSubmit={(event) => {
          event.preventDefault();
          if (draft.trim() === "") return;
          setAnswers([...answers, { text: draft.trim(), at: Date.now() }]);
          setDraft("");
        }}
      >
        <Input
          aria-label="답변 입력"
          placeholder="답변 입력"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" tone="secondary">
          등록
        </Button>
      </form>
    </div>
  );
}`,history:`import { FilePlus2, Gauge, UserRoundCheck, UserRoundPlus } from "lucide-react";
import { Timeline, TimelineItem } from "./ui/timeline";

export function History() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        icon={FilePlus2}
        by="김서연"
        title="님이 서명된 계약서를 첨부했습니다"
        at={new Date(2026, 11, 16, 16, 12).getTime()}
      />
      <TimelineItem
        icon={Gauge}
        by="이지은"
        title="님이 신용 한도를 30,000,000원으로 상향했습니다"
        at={new Date(2026, 11, 9, 9, 30).getTime()}
      />
      <TimelineItem
        icon={UserRoundCheck}
        by="이지은"
        title="님이 담당자를 박준호 님으로 변경했습니다"
        at={new Date(2026, 10, 27, 13, 8).getTime()}
      />
      <TimelineItem
        icon={UserRoundPlus}
        by="김서연"
        title="님이 이 고객을 등록했습니다"
        at={new Date(2026, 10, 24, 10, 45).getTime()}
      />
    </Timeline>
  );
}`,ticket:`import { Flag } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Surface } from "./ui/surface";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Ticket() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        by="김서연"
        face="strawberry"
        at={new Date(2026, 11, 17, 8, 52).getTime()}
        actions={
          <Button tone="secondary" size="compact">
            답변
          </Button>
        }
      >
        오늘 아침부터 월간 보고서가 내려받아지지 않고 빈 페이지만 열립니다.
      </TimelineItem>
      <TimelineItem
        icon={Flag}
        title="우선순위가 높음으로 설정됨"
        at={new Date(2026, 11, 17, 8, 58).getTime()}
      />
      <TimelineItem
        by="박준호"
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 10).getTime()}
        trailing={<Badge>내부 메모</Badge>}
      >
        <Surface
          tone="sunken"
          radius="control"
          style={{ padding: "var(--space-5) var(--space-6)" }}
        >
          다른 계정 2곳에서도 같은 오류가 발생했고, 어젯밤 업데이트 이후
          시작됐어요.
        </Surface>
      </TimelineItem>
      <TimelineItem
        by="박준호"
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 24).getTime()}
      >
        원인을 파악하여 조치 중이며, 정오 전까지 다시 내려받으실 수 있습니다.
      </TimelineItem>
    </Timeline>
  );
}`,incident:`import { Timeline, TimelineItem } from "./ui/timeline";

export function Incident() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        tone="success"
        title="해결됨"
        at={new Date(2026, 11, 17, 11, 40).getTime()}
      >
        30분 동안 로그인이 정상적으로 작동하고 있습니다.
      </TimelineItem>
      <TimelineItem
        tone="warning"
        title="원인 파악됨"
        at={new Date(2026, 11, 17, 10, 55).getTime()}
      >
        만료된 인증서로 인해 로그인이 차단되어 현재 교체하고 있습니다.
      </TimelineItem>
      <TimelineItem
        tone="danger"
        title="조사 중"
        at={new Date(2026, 11, 17, 10, 32).getTime()}
      >
        일부 사용자가 로그인하지 못하는 현상을 확인하고 있습니다.
      </TimelineItem>
    </Timeline>
  );
}`}};export{e as default};