var e={texts:{basic:`본문 옆 목차`,line:`좁은 화면의 한 줄 표시`,lineNote:`화면 너비가 breakpoint 미만이면 현재 제목을 한 줄로 보여주며, 누르면 목록이 펼쳐집니다.`,progress:`읽기 진행률`,read:`읽은 비율`,before:`출장 전 준비`,beforeText:`출발 최소 1주일 전까지 부서장 승인을 받아야 합니다. 출장지와 일정, 예상 비용을 입력해 주세요.`,booking:`예약`,bookingText:`회사로 직접 청구되도록 사내 출장 포털에서 예약합니다. 외부에서 예약한 경우 예약 확인서를 보관해 주세요.`,trains:`열차`,trainsText:`일반실 좌석으로 예매합니다. 이동 시간이 4시간을 넘으면 특실을 이용할 수 있습니다.`,hotels:`숙박`,hotelsText:`숙박비 한도는 1박당 세금 포함 180,000원입니다. 한도 내 숙소가 없으면 미리 문의해 주세요.`,receipts:`영수증`,receiptsText:`영수증은 받은 당일에 촬영해 등록합니다. 종이 영수증은 따로 제출하지 않습니다.`,allowance:`일비`,allowanceText:`다음 달 급여와 함께 지급됩니다.`,questions:`문의`,questionsText:`사내 출장 지원팀으로 문의해 주세요.`},code:{"beside-an-article":`import { PageContents } from "./ui/page-contents";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";

export function BesideAnArticle() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap-reverse",
        gap: "var(--space-6) var(--space-12)",
        width: "100%",
      }}
    >
      <ScrollArea style={{ flex: "3 1 280px", height: 320 }}>
        <Prose>
          <h3 id="before">출장 전 준비</h3>
          <p>
            출발 최소 1주일 전까지 부서장 승인을 받아야 합니다. 출장지와 일정,
            예상 비용을 입력해 주세요.
          </p>
          <h3 id="booking">예약</h3>
          <p>
            회사로 직접 청구되도록 사내 출장 포털에서 예약합니다. 외부에서
            예약한 경우 예약 확인서를 보관해 주세요.
          </p>
          <h4 id="trains">열차</h4>
          <p>
            일반실 좌석으로 예매합니다. 이동 시간이 4시간을 넘으면 특실을 이용할
            수 있습니다.
          </p>
          <h4 id="hotels">숙박</h4>
          <p>
            숙박비 한도는 1박당 세금 포함 180,000원입니다. 한도 내 숙소가 없으면
            미리 문의해 주세요.
          </p>
          <h3 id="receipts">영수증</h3>
          <p>
            영수증은 받은 당일에 촬영해 등록합니다. 종이 영수증은 따로 제출하지
            않습니다.
          </p>
          <h3 id="allowance">일비</h3>
          <p>다음 달 급여와 함께 지급됩니다.</p>
          <h3 id="questions">문의</h3>
          <p>사내 출장 지원팀으로 문의해 주세요.</p>
        </Prose>
      </ScrollArea>
      <PageContents
        breakpoint={600}
        style={{ flex: "1 1 160px", maxHeight: 320 }}
        items={[
          { id: "before", label: "출장 전 준비" },
          { id: "booking", label: "예약" },
          { id: "trains", label: "열차", level: 2 },
          { id: "hotels", label: "숙박", level: 2 },
          { id: "receipts", label: "영수증" },
          { id: "allowance", label: "일비" },
          { id: "questions", label: "문의" },
        ]}
      />
    </div>
  );
}`,"on-one-line":`import { PageContents } from "./ui/page-contents";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";

export function OnOneLine() {
  return (
    <ScrollArea style={{ width: 360, height: 320 }}>
      <article style={{ paddingInline: "var(--space-6)" }}>
        <PageContents
          breakpoint={100_000}
          items={[
            { id: "line-before", label: "출장 전 준비" },
            { id: "line-booking", label: "예약" },
            { id: "line-hotels", label: "숙박" },
            { id: "line-receipts", label: "영수증" },
            { id: "line-allowance", label: "일비" },
          ]}
        />
        <Prose size="compact">
          <h3 id="line-before">출장 전 준비</h3>
          <p>
            출발 최소 1주일 전까지 부서장 승인을 받아야 합니다. 출장지와 일정,
            예상 비용을 입력해 주세요.
          </p>
          <h3 id="line-booking">예약</h3>
          <p>
            회사로 직접 청구되도록 사내 출장 포털에서 예약합니다. 외부에서
            예약한 경우 예약 확인서를 보관해 주세요.
          </p>
          <h3 id="line-hotels">숙박</h3>
          <p>
            숙박비 한도는 1박당 세금 포함 180,000원입니다. 한도 내 숙소가 없으면
            미리 문의해 주세요.
          </p>
          <h3 id="line-receipts">영수증</h3>
          <p>
            영수증은 받은 당일에 촬영해 등록합니다. 종이 영수증은 따로 제출하지
            않습니다.
          </p>
          <h3 id="line-allowance">일비</h3>
          <p>다음 달 급여와 함께 지급됩니다.</p>
        </Prose>
      </article>
    </ScrollArea>
  );
}`,"reading-progress":`import { Progress } from "./ui/progress";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { useReadingBar, useReadingShare } from "./ui/use-reading";

export function ReadingProgress() {
  const parts = [
    { id: "progress-before" },
    { id: "progress-booking" },
    { id: "progress-hotels" },
  ];
  const share = useReadingShare(parts);
  const bar = useReadingBar(parts);
  return (
    <div style={{ width: 360 }}>
      <Progress
        label="읽은 비율"
        tone="accent"
        value={share * 100}
        fillRef={bar}
      />
      <ScrollArea style={{ height: 240, marginTop: "var(--space-6)" }}>
        <article>
          <Prose size="compact">
            <h3 id="progress-before">출장 전 준비</h3>
            <p>
              출발 최소 1주일 전까지 부서장 승인을 받아야 합니다. 출장지와 일정,
              예상 비용을 입력해 주세요.
            </p>
            <h3 id="progress-booking">예약</h3>
            <p>
              회사로 직접 청구되도록 사내 출장 포털에서 예약합니다. 외부에서
              예약한 경우 예약 확인서를 보관해 주세요.
            </p>
            <h3 id="progress-hotels">숙박</h3>
            <p>
              숙박비 한도는 1박당 세금 포함 180,000원입니다. 한도 내 숙소가
              없으면 미리 문의해 주세요.
            </p>
          </Prose>
        </article>
      </ScrollArea>
    </div>
  );
}`}};export{e as default};