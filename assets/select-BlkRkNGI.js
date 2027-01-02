var e={texts:{basic:`기본`,placeholder:`플레이스홀더`,invalid:`선택 오류`,disabled:`비활성화`,tag:`배지 포함`,sizes:`크기`,views:{week:`주간`,month:`월간`,quarter:`분기별`,year:`연간`},period:`조회 기간`,choosePeriod:`기간 선택`,iconText:`아이콘과 설명 포함`,mine:`나만 보기`,mineNote:`본인에게만 보입니다`,team:`팀 멤버`,teamNote:`모든 팀 멤버가 함께 편집할 수 있습니다`,link:`링크가 있는 모든 사람`,linkNote:`로그인하지 않아도 누구나 열람할 수 있습니다`,scope:`공개 범위`,long:`긴 항목 텍스트`,minutes:`회의록`,plan:`품의서`,report:`주간 업무 보고`,longReport:`고객사 분기 정기 미팅 후속 정리: 핵심 요약과 주요 결정 사항, 담당자별 할 일`,template:`양식`,usual:`기본`,groups:`그룹 구분`,zone:`시간대`,asia:`아시아`,europe:`유럽`,america:`북미`,tokyo:`도쿄, 오사카, 삿포로`,seoul:`서울`,shanghai:`베이징, 상하이, 홍콩`,singapore:`싱가포르, 쿠알라룸푸르`,london:`런던, 더블린`,paris:`파리, 베를린, 마드리드`,newyork:`뉴욕, 토론토`,losangeles:`로스앤젤레스, 밴쿠버`,many:`스크롤 가능한 긴 목록`,startTime:`시작 시각`,oclock:`:00`,scene:`다중 선택 필터`,sceneNote:`다중 선택 모드에서는 항목을 고르는 동안 메뉴가 닫히지 않고 열려 있습니다.`,filter:`유형별 필터`,all:`전체 유형`,comma:`, `,document:`문서`,event:`일정`,note:`메모`,noOptions:`선택 가능한 항목 없음`,place:`장소`,choosePlace:`장소 선택`,noPlace:`선택할 수 있는 장소가 없습니다`,north:`서관 3층 회의실`,south:`동관 1층 라운지`,online:`온라인 화상 회의`,light:`스타터`,standard:`스탠다드`,enterprise:`엔터프라이즈`,p3:`3명`,p20:`20명`,p100:`100명`,unlimited:`무제한`,perMonth:`월 요금`,price:`요금`,storage:`저장 공간`,people:`사용 인원`,nextBill:`다음 결제 금액`,prices:{light:`₩9,900`,standard:`₩24,000`,team:`₩79,000`,enterprise:`₩240,000`},compare:`요금제 비교 선택`,compareNote:`옵션 배열에 열 데이터를 함께 넘기면 인원수, 저장 공간, 요금 같은 수치를 줄 맞춰 보여 줄 수 있습니다.`,teamPlan:`팀`,contract:`요금제`,basicNote:`단순 목록은 options를, 그룹·다중·커스텀 행은 SelectItem을 씁니다.`},code:{basic:`import { useState } from "react";
import { Select } from "./ui/select";

export function Basic() {
  const rooms = [
    { value: "north", label: "서관 3층 회의실" },
    { value: "south", label: "동관 1층 라운지" },
    { value: "online", label: "온라인 화상 회의" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="장소"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,placeholder:`import { useState } from "react";
import { Select } from "./ui/select";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "서관 3층 회의실" },
    { value: "south", label: "동관 1층 라운지" },
    { value: "online", label: "온라인 화상 회의" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="장소"
        placeholder="장소 선택"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,"no-options":`import { Select } from "./ui/select";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 240 }}>
      <Select
        label="장소"
        placeholder="선택할 수 있는 장소가 없습니다"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,sizes:`import { useState } from "react";
import { Select } from "./ui/select";

export function Sizes() {
  const rooms = [
    { value: "north", label: "서관 3층 회의실" },
    { value: "south", label: "동관 1층 라운지" },
    { value: "online", label: "온라인 화상 회의" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Select
        size="large"
        label="장소"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="regular"
        label="장소"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="small"
        label="장소"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="compact"
        label="장소"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,invalid:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "주간", month: "월간" }}>
      <SelectTrigger
        aria-label="조회 기간"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="기간 선택" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">주간</SelectItem>
        <SelectItem value="month">월간</SelectItem>
      </SelectContent>
    </Select>
  );
}`,disabled:`import { Select } from "./ui/select";

export function Disabled() {
  const rooms = [
    { value: "north", label: "서관 3층 회의실" },
    { value: "south", label: "동관 1층 라운지" },
    { value: "online", label: "온라인 화상 회의" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="장소"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,descriptions:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{
        private: "나만 보기",
        team: "팀 멤버",
        public: "링크가 있는 모든 사람",
      }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="공개 범위" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          value="private"
          icon={Lock}
          description="본인에게만 보입니다"
        >
          나만 보기
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="모든 팀 멤버가 함께 편집할 수 있습니다"
        >
          팀 멤버
        </SelectItem>
        <SelectItem
          value="public"
          icon={Globe}
          description="로그인하지 않아도 누구나 열람할 수 있습니다"
          disabled
        >
          링크가 있는 모든 사람
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,"with-tag":`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{ minutes: "회의록", plan: "품의서", report: "주간 업무 보고" }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="양식" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>기본</Badge>}>
          회의록
        </SelectItem>
        <SelectItem value="plan">품의서</SelectItem>
        <SelectItem value="report">주간 업무 보고</SelectItem>
      </SelectContent>
    </Select>
  );
}`,"long-option":`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "주간 업무 보고",
        long: "고객사 분기 정기 미팅 후속 정리: 핵심 요약과 주요 결정 사항, 담당자별 할 일",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="양식" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">주간 업무 보고</SelectItem>
        <SelectItem value="long">
          고객사 분기 정기 미팅 후속 정리: 핵심 요약과 주요 결정 사항, 담당자별
          할 일
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,groups:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "도쿄, 오사카, 삿포로",
        seoul: "서울",
        shanghai: "베이징, 상하이, 홍콩",
        singapore: "싱가포르, 쿠알라룸푸르",
        london: "런던, 더블린",
        paris: "파리, 베를린, 마드리드",
        newyork: "뉴욕, 토론토",
        losangeles: "로스앤젤레스, 밴쿠버",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="시간대" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>아시아</SelectGroupLabel>
          <SelectItem value="tokyo">도쿄, 오사카, 삿포로</SelectItem>
          <SelectItem value="seoul">서울</SelectItem>
          <SelectItem value="shanghai">베이징, 상하이, 홍콩</SelectItem>
          <SelectItem value="singapore">싱가포르, 쿠알라룸푸르</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>유럽</SelectGroupLabel>
          <SelectItem value="london">런던, 더블린</SelectItem>
          <SelectItem value="paris">파리, 베를린, 마드리드</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>북미</SelectGroupLabel>
          <SelectItem value="newyork">뉴욕, 토론토</SelectItem>
          <SelectItem value="losangeles">로스앤젤레스, 밴쿠버</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,"many-options":`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + ":00"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="시작 시각" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,multiple:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "문서", event: "일정", note: "메모" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="유형별 필터"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
            chosen.length === 0
              ? "전체 유형"
              : chosen.map((kind) => kinds[kind]).join(", ")
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="document" icon={FileText}>
          문서
        </SelectItem>
        <SelectItem value="event" icon={Calendar}>
          일정
        </SelectItem>
        <SelectItem value="note" icon={BookOpen}>
          메모
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,plans:`import { useState } from "react";
import { Select } from "./ui/select";

export function Plans() {
  const plans = [
    { value: "light", label: "스타터", cells: ["₩9,900", "10 GB", "3명"] },
    {
      value: "standard",
      label: "스탠다드",
      tag: "기본",
      cells: ["₩24,000", "100 GB", "20명"],
    },
    {
      value: "team",
      label: "팀",
      cells: ["₩79,000", "500 GB", "100명"],
    },
    {
      value: "enterprise",
      label: "엔터프라이즈",
      cells: ["₩240,000", "2 TB", "무제한"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>요금제</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          다음 결제 금액 {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <Select
          label="요금제"
          align="end"
          value={plan}
          options={plans}
          columns={{
            unit: "월 요금",
            names: ["요금", "저장 공간", "사용 인원"],
          }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`}};export{e as default};