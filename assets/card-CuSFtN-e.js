var e={texts:{basic:`기본`,actions:`헤더 버튼`,footer:`하단 버튼`,accent:`강조`,danger:`주의`,sizes:`크기`,sizesNote:`large 크기는 안쪽 여백이 넓어지고 제목이 더 크게 표시됩니다.`,lines:`줄 수 제한`,linesNote:`lines에 1 이상의 값을 지정하면 넘치는 글이 말줄임표로 줄어들고, 전체 글은 툴팁으로 볼 수 있습니다.`,moveTitle:`디자인팀과 고객지원팀, 총무팀의 3층 새 사무실 이전 일정과 준비 사항`,moveText:`상자는 목요일에 도착합니다. 이름과 층을 적어 금요일 저녁까지 복도에 내놓아 주세요.`,minutesTitle:`회의록`,shared:`공유됨`,updated:`12월 17일 수정`,rename:`이름 변경`,minutesText:`결정 사항 3건과 할 일 5건이 정리되어 있습니다. 참석자는 누구나 편집할 수 있습니다.`,notices:`알림`,noticesText:`원할 때 언제든 알림 항목을 바꿀 수 있습니다`,digest:`매일 오전 9시에 오늘 예정된 회의와 다가오는 마감 일정을 받아 보세요.`,later:`나중에`,accept:`켜기`,nextQuestion:`다음 질문`,skip:`건너뛰기`,checked:`완료`,question:`계약 시작일은 언제로 희망하시나요?`,open:`미해결`,mismatch:`견적서 유효기간이 고객사가 요청한 날짜와 다릅니다.`,scene:`회의 안건`,sceneNote:``,agendaTitle:`회의 안건`,addItem:`안건 추가`,count:e=>`${e}건`,minutes:e=>`${e}분`,i1:`지난 회의 할 일 점검`,i2:`출시 일정 확정`,i3:`요금제와 계약 조건 협의`,i4:`기술 지원 창구 지정`,i5:`보안성 검토 답변 확인`,i6:`다음 회의 일정 조율`,sato:`서연`,suzuki:`지훈`,tanaka:`우진`,takahashi:`수빈`,ito:`유진`,goods:`상품`,goodsNote:`제목의 CardLink는 카드 전체를 클릭할 수 있게 하며 내부 버튼도 그대로 작동합니다.`,shirt:`릴랙스 리넨 셔츠`,save:`관심 상품 등록`,amount:68e3,before:85e3,article:`기사`,articleTitle:`눈이 피로하지 않은 스탠드 조명 배치법`,articleDate:`12월 12일`,articleTime:`읽는 시간 6분`,event:`행사`,eventTitle:`내 손으로 고치는 빈티지 조명`,eventAt:`1월 22일 (목) 오후 6:30`,eventPlace:`성수동 수리 공방`,eventSeats:`4석 남음`,eventJoin:`참가 신청`,currency:`KRW`,stays:`항상 보이는 하단 버튼`,staysNote:`sticky를 지정하면 긴 카드를 스크롤해도 하단 버튼이 계속 보입니다.`,start:`신규 입사자 맞이 준비`,startText:`1월 11일(월) 첫 출근`,share:`목록 공유`,laptop:`노트북 신청하기`,mail:`이메일과 캘린더 설정하기`,key:`출입증 준비하기`,desk:`창가 자리 배정하기`,pay:`급여 계좌를 회계팀에 전달하기`,buddy:`적응을 도울 동료 정하기`,lunch:`팀 점심 식당 예약하기`,tour:`사무실 안내 순서 정하기`,way:`오시는 길과 출근 시간 보내기`,first:`첫 일대일 면담 잡기`,ofAll:(e,t)=>`${t}개 중 ${e}개 완료`},code:{basic:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Basic() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>회의록</CardTitle>
        <CardDescription>12월 17일 수정</CardDescription>
      </CardHeader>
      결정 사항 3건과 할 일 5건이 정리되어 있습니다. 참석자는 누구나 편집할 수
      있습니다.
    </Card>
  );
}`,"header-actions":`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

export function HeaderActions() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">공유됨</Badge>}>
          회의록
        </CardTitle>
        <CardDescription>12월 17일 수정</CardDescription>
        <CardActions>
          <IconButton label="이름 변경" tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      결정 사항 3건과 할 일 5건이 정리되어 있습니다. 참석자는 누구나 편집할 수
      있습니다.
    </Card>
  );
}`,"with-footer":`import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export function WithFooter() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>알림</CardTitle>
        <CardDescription>
          원할 때 언제든 알림 항목을 바꿀 수 있습니다
        </CardDescription>
      </CardHeader>
      매일 오전 9시에 오늘 예정된 회의와 다가오는 마감 일정을 받아 보세요.
      <CardFooter>
        <Button tone="ghost">나중에</Button>
        <Button tone="primary">켜기</Button>
      </CardFooter>
    </Card>
  );
}`,"sticky-footer":`import { useState } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

export function StickyFooter() {
  const [done, setDone] = useState(["laptop", "mail", "key"]);
  return (
    <ScrollArea style={{ width: 420, height: 400 }}>
      <Card>
        <CardHeader>
          <CardTitle>신규 입사자 맞이 준비</CardTitle>
          <CardDescription>1월 11일(월) 첫 출근</CardDescription>
        </CardHeader>
        <CheckboxGroup
          aria-label="신규 입사자 맞이 준비"
          value={done}
          onValueChange={setDone}
        >
          <FormControlLabel control={<Checkbox value="laptop" />}>
            노트북 신청하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="mail" />}>
            이메일과 캘린더 설정하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="key" />}>
            출입증 준비하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="desk" />}>
            창가 자리 배정하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="pay" />}>
            급여 계좌를 회계팀에 전달하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="buddy" />}>
            적응을 도울 동료 정하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="lunch" />}>
            팀 점심 식당 예약하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="tour" />}>
            사무실 안내 순서 정하기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="way" />}>
            오시는 길과 출근 시간 보내기
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="first" />}>
            첫 일대일 면담 잡기
          </FormControlLabel>
        </CheckboxGroup>
        <Separator />
        <CardFooter sticky>
          <span className="ui-tabular">{\`\${10}개 중 \${done.length}개 완료\`}</span>
          <Button tone="primary">목록 공유</Button>
        </CardFooter>
      </Card>
    </ScrollArea>
  );
}`,sizes:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Card size="regular">
        <CardHeader>
          <CardTitle>알림</CardTitle>
          <CardDescription>
            원할 때 언제든 알림 항목을 바꿀 수 있습니다
          </CardDescription>
        </CardHeader>
        매일 오전 9시에 오늘 예정된 회의와 다가오는 마감 일정을 받아 보세요.
      </Card>
      <Card size="small">
        <CardHeader>
          <CardTitle>알림</CardTitle>
          <CardDescription>
            원할 때 언제든 알림 항목을 바꿀 수 있습니다
          </CardDescription>
        </CardHeader>
        매일 오전 9시에 오늘 예정된 회의와 다가오는 마감 일정을 받아 보세요.
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>알림</CardTitle>
          <CardDescription>
            원할 때 언제든 알림 항목을 바꿀 수 있습니다
          </CardDescription>
        </CardHeader>
        매일 오전 9시에 오늘 예정된 회의와 다가오는 마감 일정을 받아 보세요.
      </Card>
    </div>
  );
}`,lines:`import { Badge } from "./ui/badge";
import { Card, CardDescription, CardTitle } from "./ui/card";

export function Lines() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "var(--space-8)",
      }}
    >
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={1} trailing={<Badge leading={null}>3</Badge>}>
          디자인팀과 고객지원팀, 총무팀의 3층 새 사무실 이전 일정과 준비 사항
        </CardTitle>
        <CardDescription lines={1}>
          상자는 목요일에 도착합니다. 이름과 층을 적어 금요일 저녁까지 복도에
          내놓아 주세요.
        </CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={2}>
          디자인팀과 고객지원팀, 총무팀의 3층 새 사무실 이전 일정과 준비 사항
        </CardTitle>
        <CardDescription lines={2}>
          상자는 목요일에 도착합니다. 이름과 층을 적어 금요일 저녁까지 복도에
          내놓아 주세요.
        </CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines="free">
          디자인팀과 고객지원팀, 총무팀의 3층 새 사무실 이전 일정과 준비 사항
        </CardTitle>
        <CardDescription>
          상자는 목요일에 도착합니다. 이름과 층을 적어 금요일 저녁까지 복도에
          내놓아 주세요.
        </CardDescription>
      </Card>
    </div>
  );
}`,accent:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Accent() {
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>다음 질문</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            건너뛰기
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            완료
          </Button>
        </CardActions>
      </CardHeader>
      계약 시작일은 언제로 희망하시나요?
    </Card>
  );
}`,danger:`import { Card, CardHeader, CardTitle } from "./ui/card";

export function Danger() {
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>미해결</CardTitle>
      </CardHeader>
      견적서 유효기간이 고객사가 요청한 날짜와 다릅니다.
    </Card>
  );
}`,product:`import { Heart } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { Card, CardActions, CardLink, CardMedia, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { Price } from "./ui/price";
import { Rating } from "./ui/rating";
import { Toggle } from "./ui/toggle";

function Shirt({ color }: { readonly color: string }) {
  return (
    <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="160" fill="var(--color-subtle)" />
      <path
        fill={color}
        d="M82 30 58 42 36 74l20 14 8-10v58h72V78l8 10 20-14-22-32-24-12c-4 8-10 12-18 12s-14-4-18-12Z"
      />
      <path
        fill="none"
        stroke="#00000038"
        strokeWidth="2"
        strokeLinecap="round"
        d="M100 42v94M82 30l18 26 18-26M64 78l2-14M136 78l-2-14"
      />
    </svg>
  );
}

export function Product() {
  return (
    <Card size="small" outlined style={{ width: 220 }}>
      <CardMedia ratio={5 / 4}>
        <Shirt color="#a9b9a0" />
        <CardActions>
          <Toggle
            label="관심 상품 등록"
            size="small"
            pressedIcon={<Icon icon={HeartFilled} />}
          >
            <Icon icon={Heart} />
          </Toggle>
        </CardActions>
      </CardMedia>
      <CardTitle>
        <CardLink href="#/card/product">릴랙스 리넨 셔츠</CardLink>
      </CardTitle>
      <Rating value={4.3} count={128} size="small" />
      <Price amount={68000} before={85000} currency="KRW" />
    </Card>
  );
}`,article:`import { Card, CardLink, CardMedia } from "./ui/card";
import { InlineMeta } from "./ui/metadata";

function Desk() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="180" fill="#35404a" />
      <path fill="#f3d07d" opacity="0.34" d="M176 62 92 180h190Z" />
      <path fill="#1f262c" d="M0 142h320v38H0Z" />
      <path
        fill="none"
        stroke="#d9d3c5"
        strokeWidth="5"
        strokeLinecap="round"
        d="M242 140V92l-52-38"
      />
      <path
        fill="#d9d3c5"
        d="M160 58c4-18 34-26 44-10l-22 26ZM222 140h40v5h-40Z"
      />
    </svg>
  );
}

export function Article() {
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={16 / 9}>
        <Desk />
      </CardMedia>
      <h3
        style={{
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-subtitle)",
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        <CardLink href="#/card/article">
          눈이 피로하지 않은 스탠드 조명 배치법
        </CardLink>
      </h3>
      <InlineMeta items={["12월 12일", "읽는 시간 6분"]} />
    </Card>
  );
}`,"event-card":`import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardLink,
  CardMedia,
  CardTitle,
} from "./ui/card";

function Lamps() {
  return (
    <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="160" fill="#c96f4a" />
      <g fill="none" stroke="#3e2c18" strokeWidth="4">
        <path d="M80 0v52M160 0v82M240 0v40" />
      </g>
      <path
        fill="#f6e6c0"
        d="M52 80a28 28 0 0 1 56 0ZM126 116a34 34 0 0 1 68 0ZM216 64a24 24 0 0 1 48 0Z"
      />
    </svg>
  );
}

export function EventCard() {
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={2}>
        <Lamps />
      </CardMedia>
      <CardHeader>
        <CardTitle>
          <CardLink href="#/card/event-card">
            내 손으로 고치는 빈티지 조명
          </CardLink>
        </CardTitle>
        <CardDescription>1월 22일 (목) 오후 6:30</CardDescription>
        <CardDescription>성수동 수리 공방</CardDescription>
      </CardHeader>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Badge>4석 남음</Badge>
        <Button tone="primary" size="small">
          참가 신청
        </Button>
      </div>
    </Card>
  );
}`,agenda:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function Agenda() {
  const agenda = [
    { title: "지난 회의 할 일 점검", person: "서연", length: 10 },
    { title: "출시 일정 확정", person: "지훈", length: 20 },
    { title: "요금제와 계약 조건 협의", person: "우진", length: 15 },
    { title: "기술 지원 창구 지정", person: "수빈", length: 15 },
    { title: "보안성 검토 답변 확인", person: "유진", length: 10 },
    { title: "다음 회의 일정 조율", person: "서연", length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{\`\${agenda.length}건\`}</Badge>
          }
        >
          회의 안건
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            안건 추가
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{\`\${length}분\`}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}`}};export{e as default};