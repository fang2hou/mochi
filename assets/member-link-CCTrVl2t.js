var e={texts:{link:`카드 연동하기`,linkNote:`아무 숫자나 16자리를 입력하거나 스캔 버튼을 눌러 보세요. 자릿수를 모두 채우면 onCheck가 실행됩니다.`,problems:`연동되지 않을 때`,problemsNote:`오류가 나도 입력한 번호가 그대로 남아 다시 입력할 필요가 없습니다.`,checkDigit:`오타 확인`,checkDigitNote:`검증 숫자 계산법이 공개된 멤버십에만 rule의 check를 설정하세요. 이 예제에서는 끝자리가 8이어야 맞습니다.`,unlinking:`연동 해제와 되돌리기`,advice:`원인을 구체적으로 알리기`,adviceDo:`연동되지 않은 이유를 알려 주고 입력한 번호는 그대로 남겨 둡니다.`,adviceDont:`모호한 안내만 띄우고 입력창까지 비우면 무엇이 잘못됐는지 알 수 없습니다.`,vague:`문제가 발생했습니다.`,heading:`멤버십 카드 연동`,programme:`태성포인트`,second:`코스모아`,shop:`태성마트`,linkIt:`이 카드 연동하기`,linkedCards:`연동된 멤버십 카드`,linkedSince:`2026년 5월 12일 연동`,linkedLater:`2026년 9월 3일 연동`,unlinked:`연동 해제됨`,unlink:`연동 해제`,undo:`되돌리기`,digits:16,number:`2906284017359462`,currency:`KRW`,points:3200,worth:3200},code:{"link-a-card":`import { useRef, useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { MemberCard } from "./ui/member-card";
import { MemberLink, type MemberLinkState } from "./ui/member-link";

export function LinkACard() {
  const [number, setNumber] = useState("");
  const [state, setState] = useState<MemberLinkState>("idle");
  const asked = useRef(0);
  const { state: linking, run } = useFeedback();
  const check = () => {
    asked.current += 1;
    const question = asked.current;
    setState("checking");
    setTimeout(() => {
      if (question === asked.current) setState("found");
    }, 1100);
  };
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>멤버십 카드 연동</CardTitle>
      </CardHeader>
      <MemberLink
        name="태성포인트"
        value={number}
        rule={{ digits: 16 }}
        state={state}
        onValueChange={(next) => {
          asked.current += 1;
          setNumber(next);
          setState("idle");
        }}
        onCheck={check}
        onScan={() => {
          setNumber("2906284017359462");
          check();
        }}
      >
        <MemberCard
          name="태성포인트"
          color="var(--color-warning)"
          number={number}
          points={3200}
          worth={3200}
          currency="KRW"
        />
        <FeedbackButton
          tone="primary"
          feedback={linking}
          onClick={() =>
            void run(() => new Promise<void>((done) => setTimeout(done, 900)))
          }
        >
          이 카드 연동하기
        </FeedbackButton>
      </MemberLink>
    </Card>
  );
}`,problems:`import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function Problems() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberLink
        state="taken"
        name="태성포인트"
        value="2906284017359462"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="missing"
        name="태성포인트"
        value="2906284017359462"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="down"
        name="태성포인트"
        value="2906284017359462"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
    </div>
  );
}`,"check-digit":`import { useState } from "react";
import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function CheckDigit() {
  const [number, setNumber] = useState("2938105746091");
  return (
    <MemberLink
      name="태성마트"
      value={number}
      rule={{ digits: 13, groups: [1, 6, 6], check: "ean" }}
      state="idle"
      onValueChange={setNumber}
      onCheck={nothing}
      style={{ width: 360 }}
    />
  );
}`,unlink:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Unlink() {
  const [unlinked, setUnlinked] = useState<readonly string[]>(["second"]);
  const cards = [
    { id: "first", name: "태성포인트", note: "2026년 5월 12일 연동" },
    { id: "second", name: "코스모아", note: "2026년 9월 3일 연동" },
  ];
  return (
    <List divided aria-label="연동된 멤버십 카드" style={{ width: 400 }}>
      {cards.map(({ id, name, note }) => {
        const isUnlinked = unlinked.includes(id);
        return (
          <ListItem key={id}>
            <ListRow render={<div />}>
              <ListText
                title={name}
                description={isUnlinked ? "연동 해제됨" : note}
              />
              <Button
                tone={isUnlinked ? "secondary" : "ghost"}
                size="small"
                style={{ minWidth: 88 }}
                onClick={() =>
                  setUnlinked(
                    isUnlinked
                      ? unlinked.filter((each) => each !== id)
                      : [...unlinked, id],
                  )
                }
              >
                {isUnlinked ? "되돌리기" : "연동 해제"}
              </Button>
            </ListRow>
          </ListItem>
        );
      })}
    </List>
  );
}`}};export{e as default};