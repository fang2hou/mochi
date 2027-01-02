var e={texts:{agenda:`회의 안건`,agendaNote:`손잡이를 끌거나, 손잡이에 포커스를 두고 화살표 키로 옮깁니다.`,fixedRow:`고정된 행`,fixedRowNote:`고정된 행은 그대로 있고 나머지 행끼리 자리를 바꿉니다.`,controls:`높이가 다른 행과 버튼`,scrolling:`스크롤되는 목록`,scrollingNote:`행을 가장자리 가까이 끌면 목록이 계속 스크롤됩니다.`,agendaName:`안건`,budget:`다음 분기 예산`,hiring:`채용 현황`,office:`사무실 이전`,questions:`질의응답`,min5:`5분`,min10:`10분`,min15:`15분`,min20:`20분`,columnsName:`내보낼 열`,name:`이름`,team:`부서`,mail:`이메일 주소`,joined:`입사일`,firstDayName:`첫 출근일`,laptop:`노트북 받기`,laptopNote:`3층 안내 데스크에서`,tour:`사무실 둘러보기`,lunch:`팀 점심`,lunchNote:`정오에 1층에서`,required:e=>`“${e}” 필수로 지정`,remove:e=>`“${e}” 삭제`,visitName:`오늘 방문할 곳`,station:`역 앞 서점`,bakery:`언덕 위 빵집`,clinic:`중앙 의원`,school:`푸른초등학교`,library:`시립 도서관`,florist:`모퉁이 꽃집`,museum:`향토 박물관`,cafe:`강변 카페`},code:{agenda:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function Agenda() {
  const [topics, setTopics] = useState([
    { id: "budget", title: "다음 분기 예산", length: "20분" },
    { id: "hiring", title: "채용 현황", length: "10분" },
    { id: "office", title: "사무실 이전", length: "15분" },
    { id: "questions", title: "질의응답", length: "5분" },
  ]);
  return (
    <SortableList
      label="안건"
      items={topics}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setTopics}
      style={{ width: 360 }}
    >
      {({ title, length }) => (
        <>
          <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              whiteSpace: "nowrap",
            }}
          >
            {length}
          </span>
        </>
      )}
    </SortableList>
  );
}`,"fixed-row":`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function FixedRow() {
  const [columns, setColumns] = useState([
    { id: "name", title: "이름" },
    { id: "team", title: "부서" },
    { id: "mail", title: "이메일 주소" },
    { id: "joined", title: "입사일" },
  ]);
  return (
    <SortableList
      label="내보낼 열"
      items={columns}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      isFixed={({ id }) => id === "name"}
      onItemsChange={setColumns}
      style={{ width: 280 }}
    >
      {({ title }) => title}
    </SortableList>
  );
}`,"with-controls":`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SortableList } from "./ui/sortable-list";
import { Switch } from "./ui/switch";

export function WithControls() {
  const [steps, setSteps] = useState([
    {
      id: "laptop",
      title: "노트북 받기",
      note: "3층 안내 데스크에서",
      isRequired: true,
    },
    { id: "tour", title: "사무실 둘러보기", isRequired: false },
    {
      id: "lunch",
      title: "팀 점심",
      note: "정오에 1층에서",
      isRequired: false,
    },
  ]);
  return (
    <SortableList
      label="첫 출근일"
      items={steps}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setSteps}
      style={{ width: 360 }}
    >
      {({ id, title, note, isRequired }) => (
        <>
          <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
            <span>{title}</span>
            {note !== undefined && (
              <span
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {note}
              </span>
            )}
          </span>
          <Switch
            size="small"
            label={\`“\${title}” 필수로 지정\`}
            checked={isRequired}
            onCheckedChange={(checked) =>
              setSteps((all) =>
                all.map((each) =>
                  each.id === id ? { ...each, isRequired: checked } : each,
                ),
              )
            }
          />
          <IconButton
            label={\`“\${title}” 삭제\`}
            size="compact"
            tone="plain"
            tooltip={false}
            disabled={steps.length === 1}
            onClick={() =>
              setSteps((all) => all.filter((each) => each.id !== id))
            }
          >
            <Icon icon={Trash2} />
          </IconButton>
        </>
      )}
    </SortableList>
  );
}`,scrolling:`import { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { SortableList } from "./ui/sortable-list";

export function Scrolling() {
  const [visits, setVisits] = useState([
    { id: "station", title: "역 앞 서점" },
    { id: "bakery", title: "언덕 위 빵집" },
    { id: "clinic", title: "중앙 의원" },
    { id: "school", title: "푸른초등학교" },
    { id: "library", title: "시립 도서관" },
    { id: "florist", title: "모퉁이 꽃집" },
    { id: "museum", title: "향토 박물관" },
    { id: "cafe", title: "강변 카페" },
  ]);
  return (
    <ScrollArea style={{ width: 320, height: 240 }}>
      <SortableList
        label="오늘 방문할 곳"
        items={visits}
        itemKey={({ id }) => id}
        itemName={({ title }) => title}
        onItemsChange={setVisits}
        style={{ padding: "var(--space-4) var(--space-8) var(--space-8)" }}
      >
        {({ title }, index) => (
          <>
            <span
              className="ui-tabular"
              style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
            >
              {index + 1}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          </>
        )}
      </SortableList>
    </ScrollArea>
  );
}`}};export{e as default};