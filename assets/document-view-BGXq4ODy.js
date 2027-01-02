var e={texts:{basic:`값 위치 강조하기`,basicNote:`place에 DocumentRegion의 id를 넘기면 해당 위치가 강조 표시됩니다.`,close:`확대해서 보기`,closeNote:`zoom="close"를 지정하면 선택한 위치로 화면을 옮겨 확대합니다.`,slip:`영수증 용지`,picture:`이미지 위 영역 지정`,pictureNote:`이미지 크기 대비 백분율로 left, top, width, height를 담은 box를 넘깁니다.`,invoice:`청구서`,issuer:`주식회사 솔내제지`,number:`청구 번호`,numberValue:`2026-118`,due:`납부 기한`,dueValue:`2027년 1월 15일`,amount:`청구 금액`,amountValue:`1,280,000원`,thanks:`거래해 주셔서 감사합니다.`,receipt:`영수증`,shop:`온담식당`,lunch:`점심 정식`,lunchPrice:`15,000원`,coffee:`커피`,coffeePrice:`4,000원`,total:`합계`,totalValue:`19,000원`,plan:`평면도`,quiet:`집중 업무실`,kitchen:`탕비실`},code:{highlight:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>주식회사 솔내제지</strong>
      <h3>청구서</h3>
      <DescriptionList
        items={[
          [
            "청구 번호",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "납부 기한",
            <DocumentRegion key="due" id="due">
              2027년 1월 15일
            </DocumentRegion>,
          ],
          [
            "청구 금액",
            <DocumentRegion key="amount" id="amount">
              1,280,000원
            </DocumentRegion>,
          ],
        ]}
      />
      <p>거래해 주셔서 감사합니다.</p>
    </DocumentPage>
  );
}

export function Highlight() {
  const [place, setPlace] = useState("amount");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("number")}>
          청구 번호
        </Button>
        <Button tone="quiet" onClick={() => setPlace("due")}>
          납부 기한
        </Button>
        <Button tone="quiet" onClick={() => setPlace("amount")}>
          청구 금액
        </Button>
      </div>
      <DocumentView label="청구서" place={place} style={{ height: 320 }}>
        <Invoice />
      </DocumentView>
    </div>
  );
}`,"close-up":`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>주식회사 솔내제지</strong>
      <h3>청구서</h3>
      <DescriptionList
        items={[
          [
            "청구 번호",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "납부 기한",
            <DocumentRegion key="due" id="due">
              2027년 1월 15일
            </DocumentRegion>,
          ],
          [
            "청구 금액",
            <DocumentRegion key="amount" id="amount">
              1,280,000원
            </DocumentRegion>,
          ],
        ]}
      />
      <p>거래해 주셔서 감사합니다.</p>
    </DocumentPage>
  );
}

export function CloseUp() {
  return (
    <DocumentView
      label="청구서"
      place="due"
      defaultZoom="close"
      style={{ width: 420, height: 240 }}
    >
      <Invoice />
    </DocumentView>
  );
}`,"till-receipt":`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

export function TillReceipt() {
  return (
    <DocumentView
      label="영수증"
      place="total"
      style={{ width: 320, height: 280 }}
    >
      <DocumentPage shape="slip">
        <strong>온담식당</strong>
        <DescriptionList
          items={[
            ["점심 정식", "15,000원"],
            ["커피", "4,000원"],
            [
              "합계",
              <DocumentRegion key="total" id="total">
                19,000원
              </DocumentRegion>,
            ],
          ]}
          style={{ marginTop: "var(--space-6)" }}
        />
      </DocumentPage>
    </DocumentView>
  );
}`,"on-picture":`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentRegion, DocumentView } from "./ui/document-view";

export function OnPicture() {
  const [place, setPlace] = useState("quiet");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("quiet")}>
          집중 업무실
        </Button>
        <Button tone="quiet" onClick={() => setPlace("kitchen")}>
          탕비실
        </Button>
      </div>
      <DocumentView label="평면도" place={place} style={{ height: 280 }}>
        <div className="light" style={{ position: "relative" }}>
          <svg width={380} height={240} viewBox="0 0 380 240" fill="none">
            <path fill="var(--color-surface)" d="M0 0h380v240H0z" />
            <path
              stroke="var(--color-text-2)"
              strokeWidth={4}
              d="M20 20h340v200H20zM140 20v70M140 130v90M20 110h80M250 20v90h110M250 150v70"
            />
          </svg>
          <DocumentRegion id="quiet" box={[6.5, 11, 29, 33]} />
          <DocumentRegion id="kitchen" box={[67.5, 11, 26, 33]} />
        </div>
      </DocumentView>
    </div>
  );
}`}};export{e as default};