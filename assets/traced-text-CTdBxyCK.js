var e={texts:{sources:`在句下展開出處`,sourcesNote:`點選句子，正下方就會展開它所依據的原文段落。`,assumed:`標示推論內容`,assumedNote:`缺乏來源依據的句子會標上推論記號，並說明如此撰寫的原因。`,flag:`自訂狀態標記`,change:`檢視變更影響範圍`,changeNote:`將所有受影響位置的 id 傳入 change，並把變更起點放在第一個。`,opening:`咖啡館將於 6 月 3 日開幕，剛好在暑假開始前兩週。`,seats:`店內共可容納 40 位客人，其中 16 個座位在戶外露台。`,minutes:`工地會議紀錄`,minute:`12:40`,openingBefore:`只要廚房設備準時進場，`,openingWords:`我們就能在暑假前兩週開幕`,openingAfter:`，沒辦法再提早了。`,plan:`平面配置圖`,page:`第 2 頁`,seatsBefore:`室內 24 席，`,seatsWords:`戶外露台 16 席`,seatsAfter:`，皆有遮雨棚覆蓋。`,hours:`店裡每天 8 點到 18 點營業。`,hoursWhy:`目前還沒人敲定營業時間，我先沿用了另一間店的時段。`,permit:`露台使用許可證效期至十月底止。`,expired:`已過時`,permitWhy:`上週已收到新核發的許可證。`,start:`5 月 10 日進場施工。`,kitchen:`5 月 24 日廚房設備進場。`,open:`6 月 3 日正式開幕。`,show:`顯示連動項目`,hide:`隱藏`,several:`多筆出處與共用引文`,severalNote:"同一段引文可以在 `of` 指定多個句子，一個 `StatementSource` 裡也能放進多個 `SourceQuote`。",whole:`完整原文`,wholeNote:"透過 `action` 傳入自訂按鈕，就能直接打開原文對應的段落。",buildBefore:`室內裝修將於 `,buildStart:`5 月 10 日動工`,buildBetween:`，廚房設備則於 `,buildDelivery:`5 月 24 日進場`,buildAfter:`。`,startBefore:`施工許可已經下來了，我們 `,startWords:`5 月 10 日正式動工`,startAfter:`。`,deliveryBefore:`整批設備預計於 `,deliveryWords:`5 月 24 日送達`,deliveryAfter:`，到貨時段為上午 8 點至 12 點。`,terraceBefore:`全店 40 個座位中，`,terraceWords:`有 16 個設在露台`,terraceAfter:`。`,awningBefore:`就算下雨也能照常入座，因為`,awningWords:`所有露台座位都在遮陽棚下`,awningAfter:`。`,plannedBefore:`室內 24 席、`,plannedSeats:`露台 16 席`,plannedBetween:`，`,plannedAwning:`全區皆有遮陽棚覆蓋`,plannedAfter:`。`,manager:`工地主任`,mail:`廚房設備交貨通知`,mailPlace:`5 月 6 日`,openSource:`在完整出處中開啟此段落`,otherHours:`改用 7 點到 17 點`,hoursSet:`店裡每天 7 點到 17 點營業。`},code:{sources:`import { FileText, Mic } from "lucide-react";
import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function Sources() {
  return (
    <TracedText defaultOpen="opening" style={{ width: 480 }}>
      <p style={{ margin: 0 }}>
        <Statement id="opening">
          咖啡館將於 6 月 3 日開幕，剛好在暑假開始前兩週。
        </Statement>{" "}
        <Statement id="seats">
          店內共可容納 40 位客人，其中 16 個座位在戶外露台。
        </Statement>
      </p>
      <StatementSource
        of="opening"
        icon={Mic}
        title="工地會議紀錄"
        place={["工地主任", "12:40"]}
        before="只要廚房設備準時進場，"
        words="我們就能在暑假前兩週開幕"
        after="，沒辦法再提早了。"
      />
      <StatementSource
        of="seats"
        icon={FileText}
        title="平面配置圖"
        place="第 2 頁"
        before="室內 24 席，"
        words="戶外露台 16 席"
        after="，皆有遮雨棚覆蓋。"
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
          {"室內裝修將於 "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            5 月 10 日動工
          </EvidenceHighlight>
          {"，廚房設備則於 "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            5 月 24 日進場
          </EvidenceHighlight>
          。
        </Statement>{" "}
        <Statement id="terrace">
          全店 40 個座位中，
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            有 16 個設在露台
          </EvidenceHighlight>
          。
        </Statement>{" "}
        <Statement id="awning">
          就算下雨也能照常入座，因為
          <EvidenceHighlight>所有露台座位都在遮陽棚下</EvidenceHighlight>。
        </Statement>
      </p>
      <StatementSource of="build">
        <SourceQuote
          icon={Mic}
          title="工地會議紀錄"
          place={["工地主任", "03:15"]}
          before="施工許可已經下來了，我們 "
          words="5 月 10 日正式動工"
          after="。"
        />
        <SourceQuote
          icon={Mail}
          title="廚房設備交貨通知"
          place="5 月 6 日"
          before="整批設備預計於 "
          words="5 月 24 日送達"
          after="，到貨時段為上午 8 點至 12 點。"
        />
      </StatementSource>
      <StatementSource of={["terrace", "awning"]}>
        <SourceQuote icon={FileText} title="平面配置圖" place="第 2 頁">
          室內 24 席、
          <EvidenceHighlight of="terrace">露台 16 席</EvidenceHighlight>，
          <EvidenceHighlight of="awning">全區皆有遮陽棚覆蓋</EvidenceHighlight>
          。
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
          咖啡館將於 6 月 3 日開幕，剛好在暑假開始前兩週。
        </Statement>
        <StatementSource
          of="opening"
          icon={Mic}
          title="工地會議紀錄"
          place={["工地主任", "12:40"]}
          before="只要廚房設備準時進場，"
          words="我們就能在暑假前兩週開幕"
          after="，沒辦法再提早了。"
          action={
            <IconButton
              label="在完整出處中開啟此段落"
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
            <DialogTitle>工地會議紀錄</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <Prose>
            <p>{"施工許可已經下來了，我們 "}5 月 10 日正式動工 。</p>
            <p>
              只要廚房設備準時進場，
              <mark>我們就能在暑假前兩週開幕</mark>
              ，沒辦法再提早了。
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
    return <p style={{ width: 480, margin: 0 }}>店裡每天 7 點到 17 點營業。</p>;
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="hours" certainty="assumed">
        店裡每天 8 點到 18 點營業。
      </Statement>
      <StatementSource
        of="hours"
        reason="目前還沒人敲定營業時間，我先沿用了另一間店的時段。"
      >
        <Button
          tone="primary"
          size="small"
          style={{ alignSelf: "start" }}
          onClick={() => setSet(true)}
        >
          改用 7 點到 17 點
        </Button>
      </StatementSource>
    </TracedText>
  );
}`,"own-mark":`import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function OwnMark() {
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="permit" certainty="missing" flag="已過時">
        露台使用許可證效期至十月底止。
      </Statement>
      <StatementSource of="permit" reason="上週已收到新核發的許可證。" />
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
        {shown ? "隱藏" : "顯示連動項目"}
      </Button>
      <TracedText change={shown ? ["start", "kitchen", "open"] : undefined}>
        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          <ChangeAnchor id="start">5 月 10 日進場施工。</ChangeAnchor>
          <ChangeAnchor id="kitchen">5 月 24 日廚房設備進場。</ChangeAnchor>
          <ChangeAnchor id="open">6 月 3 日正式開幕。</ChangeAnchor>
        </div>
      </TracedText>
    </div>
  );
}`}};export{e as default};