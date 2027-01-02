var e={texts:{sources:`문장 아래에서 바로 보는 출처`,sourcesNote:`문장을 누르면 근거가 된 원문 구절이 바로 아래에 열립니다.`,assumed:`추정해 작성한 문장`,assumedNote:`근거가 없는 문장은 따로 표시하고 그렇게 작성한 이유를 함께 보여 줍니다.`,flag:`직접 지정한 표시`,change:`변경이 영향을 주는 범위`,changeNote:`연관된 위치의 id를 변경이 시작되는 곳부터 순서대로 change에 넘깁니다.`,opening:`카페는 여름 휴가철 2주 전인 6월 3일에 문을 엽니다.`,seats:`좌석은 총 40석이며, 그중 16석은 테라스에 있습니다.`,minutes:`현장 회의`,minute:`12:40`,openingBefore:`주방 설비만 제때 들어오면 `,openingWords:`휴가철 2주 전에는 오픈할 수 있어요`,openingAfter:`. 그보다 앞당기긴 어렵고요.`,plan:`평면도`,page:`2페이지`,seatsBefore:`실내 24석, `,seatsWords:`테라스 16석`,seatsAfter:` 모두 어닝 아래 배치`,hours:`카페는 매일 8시부터 18시까지 운영합니다.`,hoursWhy:`아직 정해진 영업시간이 없어 다른 매장의 시간을 가져왔습니다.`,permit:`테라스 영업 허가는 10월까지 유효합니다.`,expired:`이전 자료`,permitWhy:`지난주에 갱신된 허가증이 새로 들어왔습니다.`,start:`공사는 5월 10일에 시작합니다.`,kitchen:`주방 설비는 5월 24일에 반입됩니다.`,open:`6월 3일에 문을 엽니다.`,show:`영향 범위 보기`,hide:`숨기기`,several:`여러 출처와 공유 인용구`,severalNote:"하나의 출처가 `of`로 여러 문장을 가리킬 수 있고, `StatementSource` 하나에 여러 `SourceQuote`를 담을 수도 있습니다.",whole:`원문 전체`,wholeNote:"`action`에 직접 만든 버튼을 넣으면 출처의 해당 위치를 바로 열 수 있습니다.",buildBefore:`실내 공사는 `,buildStart:`5월 10일에 시작하고`,buildBetween:` 주방 설비는 `,buildDelivery:`5월 24일에 들어옵니다`,buildAfter:`.`,startBefore:`허가가 모두 나와서 `,startWords:`5월 10일에 공사를 시작합니다`,startAfter:`.`,deliveryBefore:`설비는 `,deliveryWords:`5월 24일에 배송되며`,deliveryAfter:`, 오전 8시에서 12시 사이에 도착할 예정입니다.`,terraceBefore:`전체 40석 가운데 `,terraceWords:`16석은 테라스에 있습니다`,terraceAfter:`.`,awningBefore:`테라스 좌석은 `,awningWords:`모두 차양 아래에 있어`,awningAfter:` 비가 와도 그대로 쓸 수 있습니다.`,plannedBefore:`실내 24석, `,plannedSeats:`테라스 16석`,plannedBetween:`, `,plannedAwning:`전 좌석 차양 설치`,plannedAfter:`.`,manager:`현장 소장`,mail:`주방 설비 반입 안내`,mailPlace:`5월 6일`,openSource:`이 위치에서 전체 출처 열기`,otherHours:`7시부터 17시로 바꾸기`,hoursSet:`카페는 매일 7시부터 17시까지 운영합니다.`},code:{sources:`import { FileText, Mic } from "lucide-react";
import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function Sources() {
  return (
    <TracedText defaultOpen="opening" style={{ width: 480 }}>
      <p style={{ margin: 0 }}>
        <Statement id="opening">
          카페는 여름 휴가철 2주 전인 6월 3일에 문을 엽니다.
        </Statement>{" "}
        <Statement id="seats">
          좌석은 총 40석이며, 그중 16석은 테라스에 있습니다.
        </Statement>
      </p>
      <StatementSource
        of="opening"
        icon={Mic}
        title="현장 회의"
        place={["현장 소장", "12:40"]}
        before="주방 설비만 제때 들어오면 "
        words="휴가철 2주 전에는 오픈할 수 있어요"
        after=". 그보다 앞당기긴 어렵고요."
      />
      <StatementSource
        of="seats"
        icon={FileText}
        title="평면도"
        place="2페이지"
        before="실내 24석, "
        words="테라스 16석"
        after=" 모두 어닝 아래 배치"
      />
    </TracedText>
  );
}`,several:`import { FileText, Mail, Mic } from "lucide-react";
import {
  EvidenceHighlight,
  SourceQuote,
  Statement,
  StatementSource,
  TracedText,
} from "./ui/traced-text";

export function Several() {
  return (
    <TracedText defaultOpen="build" style={{ width: 480 }}>
      <p style={{ margin: 0 }}>
        <Statement id="build">
          {"실내 공사는 "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            5월 10일에 시작하고
          </EvidenceHighlight>
          {" 주방 설비는 "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            5월 24일에 들어옵니다
          </EvidenceHighlight>
          .
        </Statement>{" "}
        <Statement id="terrace">
          {"전체 40석 가운데 "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            16석은 테라스에 있습니다
          </EvidenceHighlight>
          .
        </Statement>{" "}
        <Statement id="awning">
          {"테라스 좌석은 "}
          <EvidenceHighlight>모두 차양 아래에 있어</EvidenceHighlight>
          {" 비가 와도 그대로 쓸 수 있습니다."}
        </Statement>
      </p>
      <StatementSource of="build">
        <SourceQuote
          icon={Mic}
          title="현장 회의"
          place={["현장 소장", "03:15"]}
          before="허가가 모두 나와서 "
          words="5월 10일에 공사를 시작합니다"
          after="."
        />
        <SourceQuote
          icon={Mail}
          title="주방 설비 반입 안내"
          place="5월 6일"
          before="설비는 "
          words="5월 24일에 배송되며"
          after=", 오전 8시에서 12시 사이에 도착할 예정입니다."
        />
      </StatementSource>
      <StatementSource of={["terrace", "awning"]}>
        <SourceQuote icon={FileText} title="평면도" place="2페이지">
          {"실내 24석, "}
          <EvidenceHighlight of="terrace">테라스 16석</EvidenceHighlight>
          {", "}
          <EvidenceHighlight of="awning">전 좌석 차양 설치</EvidenceHighlight>.
        </SourceQuote>
      </StatementSource>
    </TracedText>
  );
}`,"whole-source":`import { Maximize2, Mic } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Prose } from "./ui/prose";
import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function WholeSource() {
  const [isShown, setShown] = useState(false);
  return (
    <>
      <TracedText style={{ width: 480 }}>
        <Statement id="opening">
          카페는 여름 휴가철 2주 전인 6월 3일에 문을 엽니다.
        </Statement>
        <StatementSource
          of="opening"
          icon={Mic}
          title="현장 회의"
          place={["현장 소장", "12:40"]}
          before="주방 설비만 제때 들어오면 "
          words="휴가철 2주 전에는 오픈할 수 있어요"
          after=". 그보다 앞당기긴 어렵고요."
          action={
            <IconButton
              label="이 위치에서 전체 출처 열기"
              size="compact"
              onClick={() => setShown(true)}
            >
              <Icon icon={Maximize2} size={14} />
            </IconButton>
          }
        />
      </TracedText>
      <Dialog open={isShown} onOpenChange={setShown}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>현장 회의</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <Prose>
            <p>
              {"허가가 모두 나와서 "}
              5월 10일에 공사를 시작합니다 .
            </p>
            <p>
              {"주방 설비만 제때 들어오면 "}
              <mark>휴가철 2주 전에는 오픈할 수 있어요</mark>. 그보다 앞당기긴
              어렵고요.
            </p>
          </Prose>
        </DialogContent>
      </Dialog>
    </>
  );
}`,assumed:`import { useState } from "react";
import { Button } from "./ui/button";
import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function Assumed() {
  const [isSet, setSet] = useState(false);
  if (isSet)
    return (
      <p style={{ width: 480, margin: 0 }}>
        카페는 매일 7시부터 17시까지 운영합니다.
      </p>
    );
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="hours" certainty="assumed">
        카페는 매일 8시부터 18시까지 운영합니다.
      </Statement>
      <StatementSource
        of="hours"
        reason="아직 정해진 영업시간이 없어 다른 매장의 시간을 가져왔습니다."
      >
        <Button
          tone="primary"
          size="small"
          style={{ alignSelf: "start" }}
          onClick={() => setSet(true)}
        >
          7시부터 17시로 바꾸기
        </Button>
      </StatementSource>
    </TracedText>
  );
}`,"own-mark":`import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function OwnMark() {
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="permit" certainty="missing" flag="이전 자료">
        테라스 영업 허가는 10월까지 유효합니다.
      </Statement>
      <StatementSource
        of="permit"
        reason="지난주에 갱신된 허가증이 새로 들어왔습니다."
      />
    </TracedText>
  );
}`,change:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangeAnchor, TracedText } from "./ui/traced-text";

export function Change() {
  const [shown, setShown] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 480 }}>
      <Button
        tone="secondary"
        style={{ justifySelf: "start" }}
        onClick={() => setShown(!shown)}
      >
        {shown ? "숨기기" : "영향 범위 보기"}
      </Button>
      <TracedText change={shown ? ["start", "kitchen", "open"] : undefined}>
        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          <ChangeAnchor id="start">공사는 5월 10일에 시작합니다.</ChangeAnchor>
          <ChangeAnchor id="kitchen">
            주방 설비는 5월 24일에 반입됩니다.
          </ChangeAnchor>
          <ChangeAnchor id="open">6월 3일에 문을 엽니다.</ChangeAnchor>
        </div>
      </TracedText>
    </div>
  );
}`}};export{e as default};