var e={texts:{strip:`일별 가동 상태`,stripNote:`모든 날짜를 표시할 공간이 부족하면 최근 날짜만 표시됩니다.`,signIn:`로그인`,sync:`파일 동기화`,up:`정상 가동`,slow:`성능 저하`,down:`서비스 중단`,slowFor:`3시간 10분 동안 성능 저하`,downFor:`42분 동안 서비스 중단`,bars:`막대 차트`,barsNote:`xKey는 가로축 키를, config는 데이터 계열을 지정하며 Date 값은 페이지 언어에 맞춰 표시됩니다.`,grouped:`그룹 막대 차트`,groupedNote:`각 계열은 색상과 함께 고유한 패턴으로 구분되며 방향키로 데이터 지점 간에 이동할 수 있습니다.`,stacked:`누적 막대 차트`,lines:`선 차트`,linesNote:`선마다 서로 다른 마커가 표시되고 valueFormat에 Intl.NumberFormat 옵션을 전달할 수 있습니다.`,area:`영역 차트`,areaNote:`style: "currency"를 설정하면 눈금의 큰 금액이 자동으로 축약됩니다.`,shares:`구성 비율`,sharesNote:`도넛 옆에 각 항목의 수치와 비율이 함께 표시됩니다.`,newValues:`값 변경`,newValuesNote:`데이터가 바뀌면 차트를 새로 그리는 대신 각 지점이 기존 위치에서 자연스럽게 이동합니다.`,inTiles:`요약 카드 내부`,inRows:`테이블 행 내부`,belowZero:`음수 값`,onTheWay:`불러오는 중`,noData:`데이터 없음`,oneValue:`단일 값`,ordersByMonth:`월별 주문 수`,ordersByChannel:`판매 채널별 주문 수`,salesByMonth:`월별 매출액`,replyTime:`평균 응답 시간`,orders:`주문 수`,sales:`매출액`,web:`온라인 몰`,shop:`오프라인 매장`,phone:`전화`,partner:`파트너사`,chat:`채팅 상담`,mail:`이메일`,visitors:`방문자 수`,returns:`반품 수`,channel:`채널`,lastWeeks:`최근 6주`,balance:`회원 증감`,showThisYear:`올해 보기`,showLastYear:`작년 보기`,toggleLoading:`로딩 상태 전환`,currency:`KRW`,scale:1e3},code:{bars:`import { BarChart } from "./ui/chart";

export function Bars() {
  return (
    <BarChart
      label="월별 주문 수"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{ orders: { label: "주문 수" } }}
      data={[
        { month: new Date(2026, 0), orders: 186 },
        { month: new Date(2026, 1), orders: 245 },
        { month: new Date(2026, 2), orders: 237 },
        { month: new Date(2026, 3), orders: 173 },
        { month: new Date(2026, 4), orders: 309 },
        { month: new Date(2026, 5), orders: 264 },
      ]}
    />
  );
}`,grouped:`import { BarChart } from "./ui/chart";

export function Grouped() {
  return (
    <BarChart
      label="월별 주문 수"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "온라인 몰" },
        shop: { label: "오프라인 매장" },
        phone: { label: "전화" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
      ]}
    />
  );
}`,stacked:`import { BarChart } from "./ui/chart";

export function Stacked() {
  return (
    <BarChart
      stacked
      label="월별 주문 수"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "온라인 몰" },
        shop: { label: "오프라인 매장" },
        phone: { label: "전화" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
        { month: new Date(2026, 5), web: 264, shop: 178, phone: 61 },
      ]}
    />
  );
}`,lines:`import { LineChart } from "./ui/chart";

export function Lines() {
  return (
    <LineChart
      label="평균 응답 시간"
      xKey="week"
      valueFormat={{ style: "unit", unit: "minute", unitDisplay: "narrow" }}
      config={{
        chat: { label: "채팅 상담" },
        mail: { label: "이메일" },
        phone: { label: "전화" },
      }}
      data={[
        { week: new Date(2026, 3, 6), chat: 12, mail: 48, phone: 26 },
        { week: new Date(2026, 3, 13), chat: 14, mail: 44, phone: 24 },
        { week: new Date(2026, 3, 20), chat: 9, mail: 51, phone: 27 },
        { week: new Date(2026, 3, 27), chat: 8, mail: 39, phone: 21 },
        { week: new Date(2026, 4, 4), chat: 11, mail: 33, phone: 22 },
        { week: new Date(2026, 4, 11), chat: 7, mail: 30, phone: 18 },
        { week: new Date(2026, 4, 18), chat: 6, mail: 28, phone: 19 },
      ]}
    />
  );
}`,area:`import { AreaChart } from "./ui/chart";

export function Area() {
  return (
    <AreaChart
      label="월별 매출액"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{
        style: "currency",
        currency: "KRW",
        maximumFractionDigits: 0,
      }}
      config={{ sales: { label: "매출액" } }}
      data={[
        { month: new Date(2026, 0), sales: 41200 * 1000 },
        { month: new Date(2026, 1), sales: 38600 * 1000 },
        { month: new Date(2026, 2), sales: 52900 * 1000 },
        { month: new Date(2026, 3), sales: 49100 * 1000 },
        { month: new Date(2026, 4), sales: 63400 * 1000 },
        { month: new Date(2026, 5), sales: 71800 * 1000 },
      ]}
    />
  );
}`,shares:`import { PieChart } from "./ui/chart";

export function Shares() {
  return (
    <PieChart
      label="판매 채널별 주문 수"
      dataKey="orders"
      nameKey="channel"
      totalLabel="주문 수"
      config={{
        web: { label: "온라인 몰" },
        shop: { label: "오프라인 매장" },
        phone: { label: "전화" },
        partner: { label: "파트너사" },
      }}
      data={[
        { channel: "web", orders: 1414 },
        { channel: "shop", orders: 935 },
        { channel: "phone", orders: 283 },
        { channel: "partner", orders: 168 },
      ]}
    />
  );
}`,"new-values":`import { useState } from "react";
import { Button } from "./ui/button";
import { LineChart } from "./ui/chart";

export function NewValues() {
  const [isLastYear, setLastYear] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLastYear(!isLastYear)}
      >
        {isLastYear ? "올해 보기" : "작년 보기"}
      </Button>
      <LineChart
        label="월별 주문 수"
        xKey="month"
        xFormat={{ month: "short" }}
        config={{
          web: { label: "온라인 몰" },
          shop: { label: "오프라인 매장" },
        }}
        data={
          isLastYear
            ? [
                { month: new Date(2026, 0), web: 92, shop: 148 },
                { month: new Date(2026, 1), web: 104, shop: 139 },
                { month: new Date(2026, 2), web: 98, shop: 167 },
                { month: new Date(2026, 3), web: 131, shop: 158 },
                { month: new Date(2026, 4), web: 126, shop: 171 },
                { month: new Date(2026, 5), web: 152, shop: 163 },
              ]
            : [
                { month: new Date(2026, 0), web: 186, shop: 120 },
                { month: new Date(2026, 1), web: 245, shop: 132 },
                { month: new Date(2026, 2), web: 237, shop: 151 },
                { month: new Date(2026, 3), web: 273, shop: 140 },
                { month: new Date(2026, 4), web: 309, shop: 164 },
                { month: new Date(2026, 5), web: 364, shop: 178 },
              ]
        }
      />
    </div>
  );
}`,"in-tiles":`import { Sparkline } from "./ui/chart";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function InTiles() {
  return (
    <StatGroup style={{ width: "100%", maxWidth: 560 }}>
      <StatTile
        primary
        label="주문 수"
        value="264"
        note={
          <Sparkline
            label="주문 수"
            data={[186, 245, 237, 173, 309, 264]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="방문자 수"
        value="1,820"
        note={
          <Sparkline
            form="area"
            label="방문자 수"
            data={[1210, 1340, 1290, 1475, 1660, 1820]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="반품 수"
        value="9"
        note={
          <Sparkline
            form="bar"
            label="반품 수"
            data={[14, 11, 16, 12, 8, 9]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
    </StatGroup>
  );
}`,"in-rows":`import { Sparkline } from "./ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function InRows() {
  return (
    <Table style={{ width: 420 }}>
      <TableHeader>
        <TableRow>
          <TableHead>채널</TableHead>
          <TableHead>최근 6주</TableHead>
          <TableHead numeric>주문 수</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">온라인 몰</TableHead>
          <TableCell>
            <Sparkline label="온라인 몰" data={[31, 38, 35, 46, 52, 61]} />
          </TableCell>
          <TableCell numeric>263</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">오프라인 매장</TableHead>
          <TableCell>
            <Sparkline label="오프라인 매장" data={[44, 40, 42, 37, 39, 36]} />
          </TableCell>
          <TableCell numeric>238</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">전화</TableHead>
          <TableCell>
            <Sparkline label="전화" data={[9, 12, 7, 10, 11, 10]} />
          </TableCell>
          <TableCell numeric>59</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,"status-days":`import { dayOf, isoOf } from "./ui/calendar-days";
import { StateStrip, type StripDay } from "./ui/state-strip";

const daysBefore = (count: number) => {
  const day = new Date();
  day.setDate(day.getDate() - count);
  return isoOf(dayOf(day));
};

export function StatusDays() {
  const states = {
    up: { label: "정상 가동", tone: "success" },
    slow: { label: "성능 저하", tone: "warning" },
    down: { label: "서비스 중단", tone: "danger" },
  } as const;
  const signIn = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before === 12)
      return { day, state: "slow", note: "3시간 10분 동안 성능 저하" };
    if (before === 41)
      return { day, state: "down", note: "42분 동안 서비스 중단" };
    return { day, state: "up" };
  });
  const sync = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before > 74) return { day, state: null };
    return before === 5 || before === 6
      ? { day, state: "slow", note: "3시간 10분 동안 성능 저하" }
      : { day, state: "up" };
  });
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">로그인</span>
        <StateStrip label="로그인" data={signIn} config={states} />
      </div>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">파일 동기화</span>
        <StateStrip label="파일 동기화" data={sync} config={states} />
      </div>
    </div>
  );
}`,"below-zero":`import { BarChart } from "./ui/chart";

export function BelowZero() {
  return (
    <BarChart
      label="회원 증감"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{ signDisplay: "exceptZero" }}
      config={{ change: { label: "회원 증감" } }}
      data={[
        { month: new Date(2026, 0), change: 14 },
        { month: new Date(2026, 1), change: 22 },
        { month: new Date(2026, 2), change: -8 },
        { month: new Date(2026, 3), change: -15 },
        { month: new Date(2026, 4), change: 9 },
        { month: new Date(2026, 5), change: 31 },
      ]}
    />
  );
}`,"on-the-way":`import { useState } from "react";
import { Button } from "./ui/button";
import { BarChart } from "./ui/chart";

export function OnTheWay() {
  const [isLoading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLoading(!isLoading)}
      >
        로딩 상태 전환
      </Button>
      <BarChart
        loading={isLoading}
        label="월별 주문 수"
        height={200}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ orders: { label: "주문 수" } }}
        data={[
          { month: new Date(2026, 0), orders: 186 },
          { month: new Date(2026, 1), orders: 245 },
          { month: new Date(2026, 2), orders: 237 },
          { month: new Date(2026, 3), orders: 173 },
        ]}
      />
    </div>
  );
}`,"no-data":`import { LineChart } from "./ui/chart";

export function NoData() {
  return (
    <LineChart
      label="월별 주문 수"
      height={180}
      xKey="month"
      config={{ orders: { label: "주문 수" } }}
      data={[]}
    />
  );
}`,"one-value":`import { LineChart } from "./ui/chart";

export function OneValue() {
  return (
    <LineChart
      label="월별 주문 수"
      height={180}
      xKey="month"
      xFormat={{ month: "long" }}
      config={{ orders: { label: "주문 수" } }}
      data={[{ month: new Date(2026, 5), orders: 264 }]}
    />
  );
}`}};export{e as default};