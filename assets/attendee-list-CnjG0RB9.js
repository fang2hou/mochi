var e={texts:{before:`초대장을 보내기 전`,beforeNote:`비어 있는 사람은 조용히 표시되고 busy, off, night 상태만 눈에 띄게 드러납니다.`,answers:`실시간 응답 확인`,answersNote:`응답 상태가 바뀌면 제자리에서 자연스럽게 전환되며 스크린 리더에도 전달됩니다.`,note:`메모가 달린 응답`,noteNote:`note가 있으면 도시와 현지 시각 자리에 대신 표시됩니다.`,again:`다시 요청`,priya:`김서연`,grace:`박지훈`,daniel:`이민수`,mateo:`정현우`,here:`서울`,london:`샌프란시스코`,tokyo:`베를린`,hereTime:`화 15:00`,londonTime:`월 22:00`,tokyoTime:`화 07:00`,leaves:`30분 뒤에 먼저 일어나야 합니다`},code:{"before-sending":`import { AttendeeList } from "./ui/attendee-list";

export function BeforeSending() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        {
          id: "priya",
          name: "김서연",
          place: "서울",
          time: "화 15:00",
          state: "free",
        },
        {
          id: "grace",
          name: "박지훈",
          place: "서울",
          time: "화 15:00",
          state: "busy",
        },
        {
          id: "daniel",
          name: "이민수",
          place: "베를린",
          time: "화 07:00",
          state: "off",
        },
        {
          id: "mateo",
          name: "정현우",
          face: "yuzu",
          place: "샌프란시스코",
          time: "월 22:00",
          state: "night",
        },
      ]}
    />
  );
}`,answers:`import { useEffect, useState } from "react";
import { AttendeeList } from "./ui/attendee-list";
import { Button } from "./ui/button";

export function Answers() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count === 3) return undefined;
    const timer = window.setTimeout(() => setCount(count + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <AttendeeList
        people={[
          {
            id: "priya",
            name: "김서연",
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "grace",
            name: "박지훈",
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "mateo",
            name: "정현우",
            face: "yuzu",
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
      <Button
        tone="quiet"
        onClick={() => setCount(0)}
        style={{ justifySelf: "start" }}
      >
        다시 요청
      </Button>
    </div>
  );
}`,"with-words":`import { AttendeeList } from "./ui/attendee-list";

export function WithWords() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        { id: "grace", name: "박지훈", state: "accepted" },
        {
          id: "daniel",
          name: "이민수",
          state: "declined",
          note: "30분 뒤에 먼저 일어나야 합니다",
        },
      ]}
    />
  );
}`}};export{e as default};