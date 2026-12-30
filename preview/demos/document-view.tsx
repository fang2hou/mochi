import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  DocumentPage,
  DocumentRegion,
  DocumentView,
} from "../../registry/ui/document-view";
import { DescriptionList } from "../../registry/ui/metadata";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "書類ビュー", zh: "文档视图", en: "Document view" },
  group: "evidence",
};

export const texts = defineTexts({
  ja: {
    basic: "箇所のハイライト",
    basicNote:
      "DocumentRegion の id を place に渡すと、その箇所にマーカーが引かれます。",
    close: "該当箇所へのズーム",
    closeNote:
      'zoom="close" を指定すると、place が変わるたびにその位置へ移動して拡大します。',
    slip: "レシート表示",
    picture: "画像上の範囲指定",
    pictureNote:
      "box に left、top、width、height を画像に対するパーセント値で渡します。",
    invoice: "御請求書",
    issuer: "株式会社青葉紙業",
    number: "請求番号",
    numberValue: "2026-118",
    due: "お支払期限",
    dueValue: "2027年1月31日",
    amount: "ご請求金額",
    amountValue: "¥128,000",
    thanks: "毎度お引き立てを賜りありがとうございます。",
    receipt: "領収書",
    shop: "洋食レストラン 欅",
    lunch: "日替わりランチ",
    lunchPrice: "¥1,400",
    coffee: "ブレンドコーヒー",
    coffeePrice: "¥540",
    total: "合計",
    totalValue: "¥1,940",
    plan: "フロアマップ",
    quiet: "集中ブース",
    kitchen: "給湯室",
  },
  zh: {
    basic: "高亮标记位置",
    basicNote: "将 DocumentRegion 的 id 传给 place，对应位置就会画上荧光标记。",
    close: "局部放大跟随",
    closeNote: '设为 zoom="close" 时，切换位置会自动平移并放大到对应区域。',
    slip: "收银小票",
    picture: "在图片上标位置",
    pictureNote:
      "通过 box 传入相对图片宽高的百分比 left、top、width 和 height。",
    invoice: "账单",
    issuer: "青禾纸业有限公司",
    number: "单号",
    numberValue: "2026-118",
    due: "到期日",
    dueValue: "2027年1月15日",
    amount: "金额",
    amountValue: "¥6,800.00",
    thanks: "感谢惠顾，请按期结算。",
    receipt: "消费小票",
    shop: "街角小馆",
    lunch: "午市套餐",
    lunchPrice: "¥46.00",
    coffee: "美式咖啡",
    coffeePrice: "¥18.00",
    total: "合计",
    totalValue: "¥64.00",
    plan: "平面图",
    quiet: "静音室",
    kitchen: "茶水间",
  },
  en: {
    basic: "Highlight a field",
    basicNote: "Pass a DocumentRegion id to place to highlight it on the page.",
    close: "Zoom to active field",
    closeNote: 'Set zoom="close" to pan and zoom to each selected place.',
    slip: "Register receipt",
    picture: "Regions on an image",
    pictureNote:
      "Pass box with left, top, width, and height as percentages of the image.",
    invoice: "Invoice",
    issuer: "Alder Paper Co.",
    number: "Invoice no.",
    numberValue: "2026-118",
    due: "Due date",
    dueValue: "January 15, 2027",
    amount: "Amount due",
    amountValue: "$1,280.00",
    thanks: "Thank you for your business.",
    receipt: "Receipt",
    shop: "Corner Bistro",
    lunch: "Lunch special",
    lunchPrice: "$17.00",
    coffee: "Coffee",
    coffeePrice: "$4.40",
    total: "Total",
    totalValue: "$21.40",
    plan: "Floor plan",
    quiet: "Focus room",
    kitchen: "Break room",
  },
});

function Invoice() {
  const t = useTexts(texts);
  return (
    <DocumentPage>
      <strong>{t.issuer}</strong>
      <h3>{t.invoice}</h3>
      <DescriptionList
        items={[
          [
            t.number,
            <DocumentRegion key="number" id="number">
              {t.numberValue}
            </DocumentRegion>,
          ],
          [
            t.due,
            <DocumentRegion key="due" id="due">
              {t.dueValue}
            </DocumentRegion>,
          ],
          [
            t.amount,
            <DocumentRegion key="amount" id="amount">
              {t.amountValue}
            </DocumentRegion>,
          ],
        ]}
      />
      <p>{t.thanks}</p>
    </DocumentPage>
  );
}

function Highlight() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("amount");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("number")}>
          {t.number}
        </Button>
        <Button tone="quiet" onClick={() => setPlace("due")}>
          {t.due}
        </Button>
        <Button tone="quiet" onClick={() => setPlace("amount")}>
          {t.amount}
        </Button>
      </div>
      <DocumentView label={t.invoice} place={place} style={{ height: 320 }}>
        <Invoice />
      </DocumentView>
    </div>
  );
}

function CloseUp() {
  const t = useTexts(texts);
  return (
    <DocumentView
      label={t.invoice}
      place="due"
      defaultZoom="close"
      style={{ width: 420, height: 240 }}
    >
      <Invoice />
    </DocumentView>
  );
}

function TillReceipt() {
  const t = useTexts(texts);
  return (
    <DocumentView
      label={t.receipt}
      place="total"
      style={{ width: 320, height: 280 }}
    >
      <DocumentPage shape="slip">
        <strong>{t.shop}</strong>
        <DescriptionList
          items={[
            [t.lunch, t.lunchPrice],
            [t.coffee, t.coffeePrice],
            [
              t.total,
              <DocumentRegion key="total" id="total">
                {t.totalValue}
              </DocumentRegion>,
            ],
          ]}
          style={{ marginTop: "var(--space-6)" }}
        />
      </DocumentPage>
    </DocumentView>
  );
}

function OnPicture() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("quiet");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("quiet")}>
          {t.quiet}
        </Button>
        <Button tone="quiet" onClick={() => setPlace("kitchen")}>
          {t.kitchen}
        </Button>
      </div>
      <DocumentView label={t.plan} place={place} style={{ height: 280 }}>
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
}

export default function DocumentViewDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Highlight} />
      <Example title={t.close} note={t.closeNote} of={CloseUp} />
      <Example title={t.slip} of={TillReceipt} />
      <Example title={t.picture} note={t.pictureNote} of={OnPicture} />
    </Examples>
  );
}
