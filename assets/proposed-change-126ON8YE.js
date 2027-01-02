var e={texts:{inText:`글 안에서 제안을 하나씩 고르기`,inTextNote:`열린 제안은 하나뿐이고, 나머지는 밑줄과 여백 표시만 있어 글을 그대로 읽을 수 있습니다.`,thanks:`평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.`,thanksAfter:`늘 이용해 주셔서 감사합니다.`,thanksReason:`틀에 박힌 인사를 평소 쓰는 말로 바꿨습니다.`,hours:`다음 달부터 상담 시간이 1시간 늘어납니다. 토요일에도 `,hoursWord:`전화 상담을 실시합니다`,hoursWordAfter:`전화하실 수 있습니다`,hoursWordReason:`말할 때 쓰는 표현에 더 가깝습니다.`,hoursEnd:`.`,omitted:`아울러 이번 변경의 상세 경위는 지면 관계상 생략함을 양해하여 주시기 바랍니다.`,omittedReason:`생략한다는 말만 있는 단락이라 없어도 괜찮습니다.`,left:e=>`제안 ${e}개`,screen:`편집 화면에서 보기`,basic:`수정안 반영과 유지`,own:`직접 작성한 문장`,ownNote:`own을 지정하면 일괄 반영에서 보호되며, 해당 제안을 직접 눌러야만 바뀝니다.`,words:`단어 단위와 값 단위 비교`,wordsNote:`기본은 단어별로 비교하고, whole을 넘기면 값 전체를 한 덩어리로 맞바꿉니다.`,added:`문장 추가와 삭제`,together:`연관된 수정 한꺼번에 처리`,togetherNote:`상단 바에 바뀌는 위치와 결과가 한눈에 요약됩니다.`,before:`워크숍은 화요일 오전 9시에 4회의실에서 열립니다.`,after:`워크숍은 목요일 오전 9시에 4회의실에서 열립니다.`,reason:`화요일에는 두 명이 출장 중입니다.`,ownBefore:`커피는 내려 두었으니 개인 컵만 챙겨 오세요.`,ownAfter:`회의실에 커피와 다과용 컵이 준비되어 있습니다.`,ownReason:`바뀐 회의실에는 탕비실이 붙어 있습니다.`,price:`120,000원`,priceAfter:`98,000원`,lunch:`점심 식사가 제공됩니다.`,taxi:`택시는 미리 호출해 둡니다.`,title:`목요일로 일정 변경`,date:`일시`,invitation:`안내문`,dateBefore:`3월 9일 화요일`,dateAfter:`3월 11일 목요일`,invitationBefore:`금요일까지 참석 여부를 알려 주세요.`,invitationAfter:`월요일까지 참석 여부를 알려 주세요.`,outcome:`전원 참석 가능`},code:{"in-text":`import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { Icon } from "./ui/icon";
import { Prose } from "./ui/prose";
import { changeKeys, ProposedChanges } from "./ui/change-in-text";
import { ProposedChange } from "./ui/proposed-change";
import { ScrollArea } from "./ui/scroll-area";

export function InText() {
  const [current, setCurrent] = useState<string | undefined>("thanks");
  const [states, setStates] = useState<
    Readonly<Record<string, "open" | "taken" | "left">>
  >({ thanks: "open", hours: "open", omitted: "open" });
  const open = [
    { id: "thanks", label: "늘 이용해 주셔서 감사합니다." },
    { id: "hours", label: "전화하실 수 있습니다" },
    {
      id: "omitted",
      label: "생략한다는 말만 있는 단락이라 없어도 괜찮습니다.",
    },
  ].filter(({ id }) => states[id] === "open");
  const settle = (id: string, state: "taken" | "left") => {
    const at = open.findIndex((each) => each.id === id);
    setStates({ ...states, [id]: state });
    setCurrent((open[at + 1] ?? open.find((each) => each.id !== id))?.id);
  };
  const step = (by: 1 | -1) => {
    const at = open.findIndex(({ id }) => id === current);
    setCurrent(open[(Math.max(at, 0) + by + open.length) % open.length]?.id);
  };
  return (
    <ScrollArea
      style={{ height: 400 }}
      foot={
        <ChangeBar
          showsKeys
          title={\`제안 \${open.length}개\`}
          places={open}
          current={current}
          onCurrentChange={setCurrent}
          onTakeAll={() => {
            setStates({ thanks: "taken", hours: "taken", omitted: "taken" });
            setCurrent(undefined);
          }}
          onLeaveAll={() => {
            setStates({ thanks: "left", hours: "left", omitted: "left" });
            setCurrent(undefined);
          }}
        />
      }
      onKeyDown={changeKeys({
        onNext: () => step(1),
        onPrevious: () => step(-1),
        onTake: () => current !== undefined && settle(current, "taken"),
        onLeave: () => current !== undefined && settle(current, "left"),
      })}
    >
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: "var(--space-12) 0",
        }}
      >
        <ProposedChanges
          showsKeys
          current={current}
          onCurrentChange={setCurrent}
          style={{ paddingInline: "42px 16px" }}
        >
          <Prose>
            <p>
              <ProposedChange
                id="thanks"
                unit="sentence"
                before="평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다."
                after="늘 이용해 주셔서 감사합니다."
                reason="틀에 박힌 인사를 평소 쓰는 말로 바꿨습니다."
                state={states["thanks"] ?? "open"}
                onTake={() => settle("thanks", "taken")}
                onLeave={() => settle("thanks", "left")}
              />
            </p>
            <p>
              {"다음 달부터 상담 시간이 1시간 늘어납니다. 토요일에도 "}
              <ProposedChange
                id="hours"
                unit="word"
                before="전화 상담을 실시합니다"
                after="전화하실 수 있습니다"
                reason="말할 때 쓰는 표현에 더 가깝습니다."
                state={states["hours"] ?? "open"}
                onTake={() => settle("hours", "taken")}
                onLeave={() => settle("hours", "left")}
              />
              .
            </p>
            <p>
              <ProposedChange
                id="omitted"
                unit="paragraph"
                before="아울러 이번 변경의 상세 경위는 지면 관계상 생략함을 양해하여 주시기 바랍니다."
                after=""
                reason="생략한다는 말만 있는 단락이라 없어도 괜찮습니다."
                state={states["omitted"] ?? "open"}
                onTake={() => settle("omitted", "taken")}
                onLeave={() => settle("omitted", "left")}
              />
            </p>
          </Prose>
        </ProposedChanges>
        <div style={{ padding: "var(--space-10) 42px 0" }}>
          <Button
            tone="secondary"
            size="small"
            trailing={<Icon icon={ArrowRight} />}
            nativeButton={false}
            render={<a href="#/writing-with-agent" />}
          >
            편집 화면에서 보기
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}`,"take-or-leave":`import { useState } from "react";
import { ProposedChange } from "./ui/proposed-change";

export function TakeOrLeave() {
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          before="워크숍은 화요일 오전 9시에 4회의실에서 열립니다."
          after="워크숍은 목요일 오전 9시에 4회의실에서 열립니다."
          reason="화요일에는 두 명이 출장 중입니다."
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>
          {state === "taken"
            ? "워크숍은 목요일 오전 9시에 4회의실에서 열립니다."
            : "워크숍은 화요일 오전 9시에 4회의실에서 열립니다."}
        </p>
      )}
    </div>
  );
}`,"own-words":`import { useState } from "react";
import { ProposedChange } from "./ui/proposed-change";

export function OwnWords() {
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          own
          before="커피는 내려 두었으니 개인 컵만 챙겨 오세요."
          after="회의실에 커피와 다과용 컵이 준비되어 있습니다."
          reason="바뀐 회의실에는 탕비실이 붙어 있습니다."
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>
          {state === "taken"
            ? "회의실에 커피와 다과용 컵이 준비되어 있습니다."
            : "커피는 내려 두었으니 개인 컵만 챙겨 오세요."}
        </p>
      )}
    </div>
  );
}`,"words-and-values":`import { ChangedText } from "./ui/proposed-change";

export function WordsAndValues() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText
        before="워크숍은 화요일 오전 9시에 4회의실에서 열립니다."
        after="워크숍은 목요일 오전 9시에 4회의실에서 열립니다."
      />
      <ChangedText whole before="120,000원" after="98,000원" />
    </div>
  );
}`,"added-and-removed":`import { ChangedText } from "./ui/proposed-change";

export function AddedAndRemoved() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText before="" after="점심 식사가 제공됩니다." />
      <ChangedText before="택시는 미리 호출해 둡니다." after="" />
    </div>
  );
}`,together:`import { useState } from "react";
import { ChangeSummary, ProposedChange } from "./ui/proposed-change";

export function Together() {
  const [open, setOpen] = useState<readonly string[]>(["date", "invitation"]);
  const [taken, setTaken] = useState<readonly string[]>([]);
  const settle = (id: string, isTaken: boolean) => {
    setOpen(open.filter((each) => each !== id));
    if (isTaken) setTaken([...taken, id]);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 480 }}>
      {open.includes("date") ? (
        <ProposedChange
          before="3월 9일 화요일"
          after="3월 11일 목요일"
          onTake={() => settle("date", true)}
          onLeave={() => settle("date", false)}
        />
      ) : (
        <span>
          {taken.includes("date") ? "3월 11일 목요일" : "3월 9일 화요일"}
        </span>
      )}
      {open.includes("invitation") ? (
        <ProposedChange
          before="금요일까지 참석 여부를 알려 주세요."
          after="월요일까지 참석 여부를 알려 주세요."
          onTake={() => settle("invitation", true)}
          onLeave={() => settle("invitation", false)}
        />
      ) : (
        <span>
          {taken.includes("invitation")
            ? "월요일까지 참석 여부를 알려 주세요."
            : "금요일까지 참석 여부를 알려 주세요."}
        </span>
      )}
      {open.length > 0 && (
        <ChangeSummary
          title="목요일로 일정 변경"
          places={[
            { id: "date", label: "일시" },
            { id: "invitation", label: "안내문" },
          ].filter(({ id }) => open.includes(id))}
          outcome="전원 참석 가능"
          onTakeAll={() => {
            setTaken([...taken, ...open]);
            setOpen([]);
          }}
          onLeaveAll={() => setOpen([])}
        />
      )}
    </div>
  );
}`}};export{e as default};