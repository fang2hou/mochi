import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Kn as i,Ul as a,b as o,qi as s,y as c}from"./index-CdqvBSHy.js";import{n as l,r as u,t as d}from"./document-view-CPDEQTGB.js";var f=e(n(),1),p=t(),m={title:{ja:`書類ビュー`,zh:`文档视图`,en:`Document view`},group:`evidence`},h=r({ja:{basic:`箇所のハイライト`,basicNote:`DocumentRegion の id を place に渡すと、その箇所にマーカーが引かれます。`,close:`該当箇所へのズーム`,closeNote:`zoom="close" を指定すると、place が変わるたびにその位置へ移動して拡大します。`,slip:`レシート表示`,picture:`画像上の範囲指定`,pictureNote:`box に left、top、width、height を画像に対するパーセント値で渡します。`,invoice:`御請求書`,issuer:`株式会社青葉紙業`,number:`請求番号`,numberValue:`2026-118`,due:`お支払期限`,dueValue:`2027年1月31日`,amount:`ご請求金額`,amountValue:`¥128,000`,thanks:`毎度お引き立てを賜りありがとうございます。`,receipt:`領収書`,shop:`洋食レストラン 欅`,lunch:`日替わりランチ`,lunchPrice:`¥1,400`,coffee:`ブレンドコーヒー`,coffeePrice:`¥540`,total:`合計`,totalValue:`¥1,940`,plan:`フロアマップ`,quiet:`集中ブース`,kitchen:`給湯室`},zh:{basic:`高亮标记位置`,basicNote:`将 DocumentRegion 的 id 传给 place，对应位置就会画上荧光标记。`,close:`局部放大跟随`,closeNote:`设为 zoom="close" 时，切换位置会自动平移并放大到对应区域。`,slip:`收银小票`,picture:`在图片上标位置`,pictureNote:`通过 box 传入相对图片宽高的百分比 left、top、width 和 height。`,invoice:`账单`,issuer:`青禾纸业有限公司`,number:`单号`,numberValue:`2026-118`,due:`到期日`,dueValue:`2027年1月15日`,amount:`金额`,amountValue:`¥6,800.00`,thanks:`感谢惠顾，请按期结算。`,receipt:`消费小票`,shop:`街角小馆`,lunch:`午市套餐`,lunchPrice:`¥46.00`,coffee:`美式咖啡`,coffeePrice:`¥18.00`,total:`合计`,totalValue:`¥64.00`,plan:`平面图`,quiet:`静音室`,kitchen:`茶水间`},en:{basic:`Highlight a field`,basicNote:`Pass a DocumentRegion id to place to highlight it on the page.`,close:`Zoom to active field`,closeNote:`Set zoom="close" to pan and zoom to each selected place.`,slip:`Register receipt`,picture:`Regions on an image`,pictureNote:`Pass box with left, top, width, and height as percentages of the image.`,invoice:`Invoice`,issuer:`Alder Paper Co.`,number:`Invoice no.`,numberValue:`2026-118`,due:`Due date`,dueValue:`January 15, 2027`,amount:`Amount due`,amountValue:`$1,280.00`,thanks:`Thank you for your business.`,receipt:`Receipt`,shop:`Corner Bistro`,lunch:`Lunch special`,lunchPrice:`$17.00`,coffee:`Coffee`,coffeePrice:`$4.40`,total:`Total`,totalValue:`$21.40`,plan:`Floor plan`,quiet:`Focus room`,kitchen:`Break room`}},`document-view.texts`);function g(){let e=s(h);return(0,p.jsxs)(d,{children:[(0,p.jsx)(`strong`,{children:e.issuer}),(0,p.jsx)(`h3`,{children:e.invoice}),(0,p.jsx)(i,{items:[[e.number,(0,p.jsx)(l,{id:`number`,children:e.numberValue},`number`)],[e.due,(0,p.jsx)(l,{id:`due`,children:e.dueValue},`due`)],[e.amount,(0,p.jsx)(l,{id:`amount`,children:e.amountValue},`amount`)]]}),(0,p.jsx)(`p`,{children:e.thanks})]})}function _(){let e=s(h),[t,n]=(0,f.useState)(`amount`);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,width:420},children:[(0,p.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-4)`},children:[(0,p.jsx)(a,{tone:`quiet`,onClick:()=>n(`number`),children:e.number}),(0,p.jsx)(a,{tone:`quiet`,onClick:()=>n(`due`),children:e.due}),(0,p.jsx)(a,{tone:`quiet`,onClick:()=>n(`amount`),children:e.amount})]}),(0,p.jsx)(u,{label:e.invoice,place:t,style:{height:320},children:(0,p.jsx)(g,{})})]})}function v(){let e=s(h);return(0,p.jsx)(u,{label:e.invoice,place:`due`,defaultZoom:`close`,style:{width:420,height:240},children:(0,p.jsx)(g,{})})}function y(){let e=s(h);return(0,p.jsx)(u,{label:e.receipt,place:`total`,style:{width:320,height:280},children:(0,p.jsxs)(d,{shape:`slip`,children:[(0,p.jsx)(`strong`,{children:e.shop}),(0,p.jsx)(i,{items:[[e.lunch,e.lunchPrice],[e.coffee,e.coffeePrice],[e.total,(0,p.jsx)(l,{id:`total`,children:e.totalValue},`total`)]],style:{marginTop:`var(--space-6)`}})]})})}function b(){let e=s(h),[t,n]=(0,f.useState)(`quiet`);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,width:420},children:[(0,p.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-4)`},children:[(0,p.jsx)(a,{tone:`quiet`,onClick:()=>n(`quiet`),children:e.quiet}),(0,p.jsx)(a,{tone:`quiet`,onClick:()=>n(`kitchen`),children:e.kitchen})]}),(0,p.jsx)(u,{label:e.plan,place:t,style:{height:280},children:(0,p.jsxs)(`div`,{className:`light`,style:{position:`relative`},children:[(0,p.jsxs)(`svg`,{width:380,height:240,viewBox:`0 0 380 240`,fill:`none`,children:[(0,p.jsx)(`path`,{fill:`var(--color-surface)`,d:`M0 0h380v240H0z`}),(0,p.jsx)(`path`,{stroke:`var(--color-text-2)`,strokeWidth:4,d:`M20 20h340v200H20zM140 20v70M140 130v90M20 110h80M250 20v90h110M250 150v70`})]}),(0,p.jsx)(l,{id:`quiet`,box:[6.5,11,29,33]}),(0,p.jsx)(l,{id:`kitchen`,box:[67.5,11,26,33]})]})})]})}function x(){let e=s(h);return(0,p.jsxs)(o,{children:[(0,p.jsx)(c,{id:`highlight`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>株式会社青葉紙業</strong>
      <h3>御請求書</h3>
      <DescriptionList
        items={[
          [
            "請求番号",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "お支払期限",
            <DocumentRegion key="due" id="due">
              2027年1月31日
            </DocumentRegion>,
          ],
          [
            "ご請求金額",
            <DocumentRegion key="amount" id="amount">
              ¥128,000
            </DocumentRegion>,
          ],
        ]}
      />
      <p>毎度お引き立てを賜りありがとうございます。</p>
    </DocumentPage>
  );
}

export function Highlight() {
  const [place, setPlace] = useState("amount");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("number")}>
          請求番号
        </Button>
        <Button tone="quiet" onClick={() => setPlace("due")}>
          お支払期限
        </Button>
        <Button tone="quiet" onClick={() => setPlace("amount")}>
          ご請求金額
        </Button>
      </div>
      <DocumentView label="御請求書" place={place} style={{ height: 320 }}>
        <Invoice />
      </DocumentView>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>青禾纸业有限公司</strong>
      <h3>账单</h3>
      <DescriptionList
        items={[
          [
            "单号",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "到期日",
            <DocumentRegion key="due" id="due">
              2027年1月15日
            </DocumentRegion>,
          ],
          [
            "金额",
            <DocumentRegion key="amount" id="amount">
              ¥6,800.00
            </DocumentRegion>,
          ],
        ]}
      />
      <p>感谢惠顾，请按期结算。</p>
    </DocumentPage>
  );
}

export function Highlight() {
  const [place, setPlace] = useState("amount");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("number")}>
          单号
        </Button>
        <Button tone="quiet" onClick={() => setPlace("due")}>
          到期日
        </Button>
        <Button tone="quiet" onClick={() => setPlace("amount")}>
          金额
        </Button>
      </div>
      <DocumentView label="账单" place={place} style={{ height: 320 }}>
        <Invoice />
      </DocumentView>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>Alder Paper Co.</strong>
      <h3>Invoice</h3>
      <DescriptionList
        items={[
          [
            "Invoice no.",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "Due date",
            <DocumentRegion key="due" id="due">
              January 15, 2027
            </DocumentRegion>,
          ],
          [
            "Amount due",
            <DocumentRegion key="amount" id="amount">
              $1,280.00
            </DocumentRegion>,
          ],
        ]}
      />
      <p>Thank you for your business.</p>
    </DocumentPage>
  );
}

export function Highlight() {
  const [place, setPlace] = useState("amount");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("number")}>
          Invoice no.
        </Button>
        <Button tone="quiet" onClick={() => setPlace("due")}>
          Due date
        </Button>
        <Button tone="quiet" onClick={() => setPlace("amount")}>
          Amount due
        </Button>
      </div>
      <DocumentView label="Invoice" place={place} style={{ height: 320 }}>
        <Invoice />
      </DocumentView>
    </div>
  );
}`,key:`document-view.code.highlight`},needs:{parts:[`metadata`],packages:[]},title:e.basic,note:e.basicNote,of:_}),(0,p.jsx)(c,{id:`close-up`,code:{ja:`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>株式会社青葉紙業</strong>
      <h3>御請求書</h3>
      <DescriptionList
        items={[
          [
            "請求番号",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "お支払期限",
            <DocumentRegion key="due" id="due">
              2027年1月31日
            </DocumentRegion>,
          ],
          [
            "ご請求金額",
            <DocumentRegion key="amount" id="amount">
              ¥128,000
            </DocumentRegion>,
          ],
        ]}
      />
      <p>毎度お引き立てを賜りありがとうございます。</p>
    </DocumentPage>
  );
}

export function CloseUp() {
  return (
    <DocumentView
      label="御請求書"
      place="due"
      defaultZoom="close"
      style={{ width: 420, height: 240 }}
    >
      <Invoice />
    </DocumentView>
  );
}`,zh:`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>青禾纸业有限公司</strong>
      <h3>账单</h3>
      <DescriptionList
        items={[
          [
            "单号",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "到期日",
            <DocumentRegion key="due" id="due">
              2027年1月15日
            </DocumentRegion>,
          ],
          [
            "金额",
            <DocumentRegion key="amount" id="amount">
              ¥6,800.00
            </DocumentRegion>,
          ],
        ]}
      />
      <p>感谢惠顾，请按期结算。</p>
    </DocumentPage>
  );
}

export function CloseUp() {
  return (
    <DocumentView
      label="账单"
      place="due"
      defaultZoom="close"
      style={{ width: 420, height: 240 }}
    >
      <Invoice />
    </DocumentView>
  );
}`,en:`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>Alder Paper Co.</strong>
      <h3>Invoice</h3>
      <DescriptionList
        items={[
          [
            "Invoice no.",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "Due date",
            <DocumentRegion key="due" id="due">
              January 15, 2027
            </DocumentRegion>,
          ],
          [
            "Amount due",
            <DocumentRegion key="amount" id="amount">
              $1,280.00
            </DocumentRegion>,
          ],
        ]}
      />
      <p>Thank you for your business.</p>
    </DocumentPage>
  );
}

export function CloseUp() {
  return (
    <DocumentView
      label="Invoice"
      place="due"
      defaultZoom="close"
      style={{ width: 420, height: 240 }}
    >
      <Invoice />
    </DocumentView>
  );
}`,key:`document-view.code.close-up`},needs:{parts:[`metadata`],packages:[]},title:e.close,note:e.closeNote,of:v}),(0,p.jsx)(c,{id:`till-receipt`,code:{ja:`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

export function TillReceipt() {
  return (
    <DocumentView
      label="領収書"
      place="total"
      style={{ width: 320, height: 280 }}
    >
      <DocumentPage shape="slip">
        <strong>洋食レストラン 欅</strong>
        <DescriptionList
          items={[
            ["日替わりランチ", "¥1,400"],
            ["ブレンドコーヒー", "¥540"],
            [
              "合計",
              <DocumentRegion key="total" id="total">
                ¥1,940
              </DocumentRegion>,
            ],
          ]}
          style={{ marginTop: "var(--space-6)" }}
        />
      </DocumentPage>
    </DocumentView>
  );
}`,zh:`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

export function TillReceipt() {
  return (
    <DocumentView
      label="消费小票"
      place="total"
      style={{ width: 320, height: 280 }}
    >
      <DocumentPage shape="slip">
        <strong>街角小馆</strong>
        <DescriptionList
          items={[
            ["午市套餐", "¥46.00"],
            ["美式咖啡", "¥18.00"],
            [
              "合计",
              <DocumentRegion key="total" id="total">
                ¥64.00
              </DocumentRegion>,
            ],
          ]}
          style={{ marginTop: "var(--space-6)" }}
        />
      </DocumentPage>
    </DocumentView>
  );
}`,en:`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

export function TillReceipt() {
  return (
    <DocumentView
      label="Receipt"
      place="total"
      style={{ width: 320, height: 280 }}
    >
      <DocumentPage shape="slip">
        <strong>Corner Bistro</strong>
        <DescriptionList
          items={[
            ["Lunch special", "$17.00"],
            ["Coffee", "$4.40"],
            [
              "Total",
              <DocumentRegion key="total" id="total">
                $21.40
              </DocumentRegion>,
            ],
          ]}
          style={{ marginTop: "var(--space-6)" }}
        />
      </DocumentPage>
    </DocumentView>
  );
}`,key:`document-view.code.till-receipt`},needs:{parts:[`metadata`],packages:[]},title:e.slip,of:y}),(0,p.jsx)(c,{id:`on-picture`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentRegion, DocumentView } from "./ui/document-view";

export function OnPicture() {
  const [place, setPlace] = useState("quiet");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("quiet")}>
          集中ブース
        </Button>
        <Button tone="quiet" onClick={() => setPlace("kitchen")}>
          給湯室
        </Button>
      </div>
      <DocumentView label="フロアマップ" place={place} style={{ height: 280 }}>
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
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentRegion, DocumentView } from "./ui/document-view";

export function OnPicture() {
  const [place, setPlace] = useState("quiet");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("quiet")}>
          静音室
        </Button>
        <Button tone="quiet" onClick={() => setPlace("kitchen")}>
          茶水间
        </Button>
      </div>
      <DocumentView label="平面图" place={place} style={{ height: 280 }}>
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
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentRegion, DocumentView } from "./ui/document-view";

export function OnPicture() {
  const [place, setPlace] = useState("quiet");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("quiet")}>
          Focus room
        </Button>
        <Button tone="quiet" onClick={() => setPlace("kitchen")}>
          Break room
        </Button>
      </div>
      <DocumentView label="Floor plan" place={place} style={{ height: 280 }}>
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
}`,key:`document-view.code.on-picture`},needs:{parts:[],packages:[]},title:e.picture,note:e.pictureNote,of:b})]})}export{x as default,m as meta,h as texts};