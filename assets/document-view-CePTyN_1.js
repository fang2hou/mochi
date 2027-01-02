var e={texts:{basic:`標示欄位位置`,basicNote:`將 DocumentRegion 的 id 傳入 place，即可在對應位置畫上螢光標記。`,close:`局部放大`,closeNote:`設定 zoom="close" 時，切換標記會自動移至該處並放大顯示。`,slip:`感熱紙收據`,picture:`在圖片上標示區域`,pictureNote:`透過 box 以圖片百分比指定 left、top、width 與 height。`,invoice:`請款單`,issuer:`杉嶼紙業股份有限公司`,number:`單號`,numberValue:`2026-118`,due:`付款期限`,dueValue:`2027年1月15日`,amount:`金額`,amountValue:`NT$12,800`,thanks:`感謝您的惠顧。`,receipt:`交易明細`,shop:`街角小館`,lunch:`商業午餐`,lunchPrice:`NT$280`,coffee:`美式咖啡`,coffeePrice:`NT$60`,total:`合計`,totalValue:`NT$340`,plan:`平面圖`,quiet:`專注室`,kitchen:`茶水間`},code:{highlight:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>杉嶼紙業股份有限公司</strong>
      <h3>請款單</h3>
      <DescriptionList
        items={[
          [
            "單號",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "付款期限",
            <DocumentRegion key="due" id="due">
              2027年1月15日
            </DocumentRegion>,
          ],
          [
            "金額",
            <DocumentRegion key="amount" id="amount">
              NT$12,800
            </DocumentRegion>,
          ],
        ]}
      />
      <p>感謝您的惠顧。</p>
    </DocumentPage>
  );
}

export function Highlight() {
  const [place, setPlace] = useState("amount");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("number")}>
          單號
        </Button>
        <Button tone="quiet" onClick={() => setPlace("due")}>
          付款期限
        </Button>
        <Button tone="quiet" onClick={() => setPlace("amount")}>
          金額
        </Button>
      </div>
      <DocumentView label="請款單" place={place} style={{ height: 320 }}>
        <Invoice />
      </DocumentView>
    </div>
  );
}`,"close-up":`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>杉嶼紙業股份有限公司</strong>
      <h3>請款單</h3>
      <DescriptionList
        items={[
          [
            "單號",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "付款期限",
            <DocumentRegion key="due" id="due">
              2027年1月15日
            </DocumentRegion>,
          ],
          [
            "金額",
            <DocumentRegion key="amount" id="amount">
              NT$12,800
            </DocumentRegion>,
          ],
        ]}
      />
      <p>感謝您的惠顧。</p>
    </DocumentPage>
  );
}

export function CloseUp() {
  return (
    <DocumentView
      label="請款單"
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
      label="交易明細"
      place="total"
      style={{ width: 320, height: 280 }}
    >
      <DocumentPage shape="slip">
        <strong>街角小館</strong>
        <DescriptionList
          items={[
            ["商業午餐", "NT$280"],
            ["美式咖啡", "NT$60"],
            [
              "合計",
              <DocumentRegion key="total" id="total">
                NT$340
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
          專注室
        </Button>
        <Button tone="quiet" onClick={() => setPlace("kitchen")}>
          茶水間
        </Button>
      </div>
      <DocumentView label="平面圖" place={place} style={{ height: 280 }}>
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