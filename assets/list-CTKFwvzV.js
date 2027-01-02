var e={texts:{unread:`읽지 않은 항목`,notices:`알림`,comment:`김서연 님이 예산안에 댓글을 남겼습니다`,commentLine:`출장비를 3월로 옮길 수 있을까요?`,approved:`휴가 신청이 승인되었습니다`,approvedLine:`2월 9일부터 2월 13일까지`,invited:`박지훈 님이 회의에 초대했습니다`,invitedLine:`내일 오전 10:00`,markRead:`모두 읽음으로 표시`,basic:`기본`,compact:`조밀한 행`,busy:`불러오는 행`,columns:`열과 헤더`,rowActions:`행 작업 버튼`,columnsNote:`헤더와 각 행이 같은 열 그리드를 공유합니다.`,rowActionsNote:`작업 버튼이 별도 열에 자리하므로 본문 텍스트를 가리지 않습니다.`,actions:`문서 목록`,actionsNote:``,choosing:`항목 선택`,own:`설정 행`,ownNote:`행 안에 스위치, 버튼, 링크를 바로 넣을 수 있습니다.`,documents:`문서`,name:`이름`,updated:`수정일`,owner:`작성자`,state:`상태`,move:`이동`,remove:`삭제`,undo:`실행 취소`,recent:`최근 문서`,weekly:`주간 리포트`,weeklyNote:`매주 월요일 오전에 발송`,change:`변경`,language:`언어`,japanese:`한국어`,terms:`이용약관`,termsNote:`행 전체가 링크로 동작`,d1:`2분기 운영 계획안`,d2:`채용 페이지 문구와 사진 개편`,d3:`고객 만족도 조사 결과`,d4:`사무실 이전 계획`,d5:`신입 온보딩 자료`,day1:`12월 17일`,day2:`12월 16일`,day3:`12월 14일`,day4:`12월 9일`,day5:`12월 4일`,sato:`김서연`,suzuki:`박지훈`,takahashi:`이수빈`,tanaka:`정우진`,ito:`최유진`,public:`게시됨`,draft:`초안`,check:`검토 필요`,planning:`기획`,dev:`개발`,press:`홍보`},code:{basic:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Basic() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="김서연" description="기획" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="박지훈" description="개발" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="이수빈" description="홍보" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,compact:`import { FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";

export function Compact() {
  return (
    <div style={{ width: 320 }}>
      <ListLabel>최근 문서</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="2분기 운영 계획안" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="채용 페이지 문구와 사진 개편" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="고객 만족도 조사 결과" />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,selected:`import { useState } from "react";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Selected() {
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title="김서연" description="기획" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title="박지훈" description="개발" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title="이수빈" description="홍보" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,notifications:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Notifications() {
  const [read, setRead] = useState<readonly string[]>(["approved"]);
  const open = (id: string) => setRead([...read, id]);
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", width: 360 }}>
      <Button
        tone="ghost"
        size="small"
        style={{ justifySelf: "end" }}
        onClick={() => setRead(["comment", "invited", "approved"])}
      >
        모두 읽음으로 표시
      </Button>
      <List aria-label="알림">
        <ListItem>
          <ListRow
            unread={!read.includes("comment")}
            onClick={() => open("comment")}
          >
            <ListText
              title="김서연 님이 예산안에 댓글을 남겼습니다"
              description="출장비를 3월로 옮길 수 있을까요?"
            />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("invited")}
            onClick={() => open("invited")}
          >
            <ListText
              title="박지훈 님이 회의에 초대했습니다"
              description="내일 오전 10:00"
            />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("approved")}
            onClick={() => open("approved")}
          >
            <ListText
              title="휴가 신청이 승인되었습니다"
              description="2월 9일부터 2월 13일까지"
            />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,busy:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Busy() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title="2분기 운영 계획안" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="고객 만족도 조사 결과" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,columns:`import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

export function Columns() {
  return (
    <div style={{ width: 640 }}>
      <ListHeader {...layout}>
        <span>이름</span>
        <span>수정일</span>
        <span>작성자</span>
      </ListHeader>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title="2분기 운영 계획안" />
            <ListCell className="ui-tabular">12월 17일</ListCell>
            <ListCell>김서연</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="고객 만족도 조사 결과" />
            <ListCell className="ui-tabular">12월 14일</ListCell>
            <ListCell>이수빈</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="사무실 이전 계획" />
            <ListCell className="ui-tabular">12월 9일</ListCell>
            <ListCell>정우진</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,actions:`import { Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";

export function Actions() {
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="2분기 운영 계획안" />
        </ListRow>
        <ListRowActions>
          <IconButton label="삭제" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="채용 페이지 문구와 사진 개편" />
        </ListRow>
        <ListRowActions>
          <IconButton label="삭제" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}`,settings:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText
              title="주간 리포트"
              description="매주 월요일 오전에 발송"
            />
            <Button tone="ghost" size="small">
              변경
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="언어" description="한국어" />
            <Button tone="ghost" size="small">
              변경
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText title="이용약관" description="행 전체가 링크로 동작" />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}`,documents:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 112px",
  actions: 2,
  arrow: true,
};

export function Documents() {
  const documents = [
    {
      title: "2분기 운영 계획안",
      date: "12월 17일",
      owner: "김서연",
      state: "게시됨",
      tone: "success" as const,
    },
    {
      title: "채용 페이지 문구와 사진 개편",
      date: "12월 16일",
      owner: "박지훈",
      state: "초안",
      tone: "neutral" as const,
    },
    {
      title: "고객 만족도 조사 결과",
      date: "12월 14일",
      owner: "이수빈",
      state: "검토 필요",
      tone: "warning" as const,
    },
    {
      title: "사무실 이전 계획",
      date: "12월 9일",
      owner: "정우진",
      state: "초안",
      tone: "neutral" as const,
    },
    {
      title: "신입 온보딩 자료",
      date: "12월 4일",
      owner: "최유진",
      state: "게시됨",
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>문서</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHeader {...documentColumns}>
              <span>이름</span>
              <span>수정일</span>
              <span>작성자</span>
              <span>상태</span>
            </ListHeader>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <ListCell>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </ListCell>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label="이동" tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label="삭제"
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        실행 취소
      </Button>
    </div>
  );
}`}};export{e as default};