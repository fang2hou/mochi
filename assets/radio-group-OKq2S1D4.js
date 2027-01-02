var e={texts:{basic:`基本用法`,row:`水平排列`,withText:`附帶說明文字`,cards:`卡片樣式`,cardsNote:``,oneDisabled:`單一選項停用`,disabled:`停用`,scene:`配送方式選擇`,fee:`運費`,free:`免運`,yen:`NT$120`,range:`通知範圍`,all:`所有動態`,mine:`提及與回覆我的訊息`,none:`關閉通知`,digest:`每日摘要`,language:`語言`,delivery:`配送方式`,standard:`標準宅配`,standardNote:`3 至 5 個工作天送達，免運費。`,express:`快捷配送`,expressNote:`隔一工作天送達，運費 120 元。`,pickup:`門市取貨`,pickupNote:`商品備妥後會寄信通知取件。`,tiles:`尺寸`,tilesNote:`設定gone可讓已售完的選項繼續顯示。`,size:`尺寸`,restock:`5月補貨`,fewLeft:`剩2件`,colours:`顏色`,coloursNote:`swatch支援任意CSS背景，旁邊的文字會標明顏色名稱。`,colour:`顏色`,sage:`鼠尾草綠`,clay:`陶土紅`,oat:`燕麥白`,stripe:`墨藍條紋`,times:`預約時段`,time:`開始時間`,seats3:`3個名額`,seats1:`1個名額`,full:`額滿`,differences:`與目前選項比較差異`,differencesNote:`以目前選取的項目為基準計算 differences，每次切換時差值都會隨之更新。`,reasons:`附帶推薦理由`,reasonsNote:`傳入 reason 會顯示助理標記；同一組最多只將一個項目設為 recommended。`,train:`往高雄列車`,arrives:`11:59 抵達`,arrivesLater:`12:29 抵達`,earlier:`提早 30 分鐘`,later:`延後 30 分鐘`,cheaper:`−NT$140`,dearer:`+NT$140`,proposals:`建議時段`,tuesday:`1月26日 週二`,wednesday:`1月27日 週三`,best:`全員有空，且沒人早於 9:00 開會`,straight:`全員有空，冠宇剛結束上一場會`,sendTo:`收件地址`,sendToNote:`清單以外的選項用other標記，獨占一行時會自動填滿整行。`,home:`住家`,homeAddress:`台北市大安區仁愛路四段112巷8號5樓`,friend:`筱涵`,friendAddress:`新北市板橋區文化路一段268號11樓之2`,otherAddress:`其他地址`,amount:`面額`,sums:[300,500,1e3,2e3],currency:`TWD`},code:{basic:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Basic() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知範圍">
      <FormControlLabel control={<Radio value="all" />}>
        所有動態
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        提及與回覆我的訊息
      </FormControlLabel>
      <FormControlLabel control={<Radio value="none" />}>
        關閉通知
      </FormControlLabel>
    </RadioGroup>
  );
}`,"in-row":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function InRow() {
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label="語言"
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <FormControlLabel control={<Radio value="ja" />}>日本語</FormControlLabel>
      <FormControlLabel control={<Radio value="zh" />}>
        简体中文
      </FormControlLabel>
      <FormControlLabel control={<Radio value="en" />}>
        English
      </FormControlLabel>
    </RadioGroup>
  );
}`,"with-description":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function WithDescription() {
  return (
    <RadioGroup defaultValue="standard" aria-label="配送方式">
      <FormControlLabel
        control={<Radio value="standard" />}
        description="3 至 5 個工作天送達，免運費。"
      >
        標準宅配
      </FormControlLabel>
      <FormControlLabel
        control={<Radio value="express" />}
        description="隔一工作天送達，運費 120 元。"
      >
        快捷配送
      </FormControlLabel>
    </RadioGroup>
  );
}`,cards:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Cards() {
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label="配送方式"
      style={{ width: 420 }}
    >
      <FormControlLabel
        card
        control={<Radio value="standard" />}
        description="3 至 5 個工作天送達，免運費。"
      >
        標準宅配
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="express" />}
        description="隔一工作天送達，運費 120 元。"
      >
        快捷配送
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="pickup" />}
        description="商品備妥後會寄信通知取件。"
      >
        門市取貨
      </FormControlLabel>
    </RadioGroup>
  );
}`,sizes:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Sizes() {
  return (
    <RadioGroup defaultValue="m" aria-label="尺寸" style={{ width: 340 }}>
      <RadioTile value="xs">XS</RadioTile>
      <RadioTile value="s">S</RadioTile>
      <RadioTile value="m">M</RadioTile>
      <RadioTile value="l" gone>
        L
      </RadioTile>
    </RadioGroup>
  );
}`,colors:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Colors() {
  return (
    <RadioGroup defaultValue="sage" aria-label="顏色" style={{ width: 340 }}>
      <RadioTile value="sage" swatch="#a9b9a0">
        鼠尾草綠
      </RadioTile>
      <RadioTile value="clay" swatch="#a9573c">
        陶土紅
      </RadioTile>
      <RadioTile value="oat" swatch="#f4eee0">
        燕麥白
      </RadioTile>
      <RadioTile
        value="stripe"
        swatch="repeating-linear-gradient(90deg, #2f4a6d 0 3px, #ffffff 3px 6px)"
      >
        墨藍條紋
      </RadioTile>
    </RadioGroup>
  );
}`,times:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Times() {
  return (
    <RadioGroup
      defaultValue="10:30"
      aria-label="開始時間"
      style={{ width: 420 }}
    >
      <RadioTile value="09:00" gone="額滿">
        9:00
      </RadioTile>
      <RadioTile value="10:30" note="3個名額">
        10:30
      </RadioTile>
      <RadioTile value="13:00" note="1個名額">
        13:00
      </RadioTile>
      <RadioTile value="14:30">14:30</RadioTile>
      <RadioTile value="16:00">16:00</RadioTile>
      <RadioTile value="17:30" note="3個名額">
        17:30
      </RadioTile>
    </RadioGroup>
  );
}`,amounts:`import { formatMoney } from "./ui/money-format";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { useUiLocale } from "./ui/ui-text";

export function Amounts() {
  const locale = useUiLocale();
  return (
    <RadioGroup defaultValue={500} aria-label="面額" style={{ width: 420 }}>
      {[300, 500, 1000, 2000].map((sum) => (
        <RadioTile key={sum} value={sum}>
          {formatMoney(sum, { currency: "TWD", locale, short: true })}
        </RadioTile>
      ))}
    </RadioGroup>
  );
}`,addresses:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Addresses() {
  return (
    <RadioGroup
      defaultValue="home"
      aria-label="收件地址"
      style={{ width: 400 }}
    >
      <RadioTile value="home" note="台北市大安區仁愛路四段112巷8號5樓">
        住家
      </RadioTile>
      <RadioTile value="friend" note="新北市板橋區文化路一段268號11樓之2">
        筱涵
      </RadioTile>
      <RadioTile value="other" other>
        其他地址
      </RadioTile>
    </RadioGroup>
  );
}`,differences:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Differences() {
  return (
    <RadioGroup
      defaultValue="9:33"
      aria-label="往高雄列車"
      style={{ width: 400 }}
    >
      <RadioTile
        value="9:33"
        note="11:59 抵達"
        differences={["提早 30 分鐘", "−NT$140"]}
      >
        09:33
      </RadioTile>
      <RadioTile
        value="10:03"
        note="12:29 抵達"
        differences={["延後 30 分鐘", "+NT$140"]}
      >
        10:03
      </RadioTile>
    </RadioGroup>
  );
}`,reasons:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Reasons() {
  return (
    <RadioGroup
      defaultValue="tuesday"
      aria-label="建議時段"
      style={{ width: 480 }}
    >
      <RadioTile
        value="tuesday"
        note="1月26日 週二"
        reason="全員有空，且沒人早於 9:00 開會"
        recommended
      >
        17:00–18:00
      </RadioTile>
      <RadioTile
        value="wednesday"
        note="1月27日 週三"
        reason="全員有空，冠宇剛結束上一場會"
      >
        17:00–18:00
      </RadioTile>
    </RadioGroup>
  );
}`,"one-disabled":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function OneDisabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知範圍">
      <FormControlLabel control={<Radio value="all" />}>
        所有動態
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        提及與回覆我的訊息
      </FormControlLabel>
      <FormControlLabel control={<Radio value="digest" disabled />}>
        每日摘要
      </FormControlLabel>
    </RadioGroup>
  );
}`,disabled:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Disabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知範圍" disabled>
      <FormControlLabel control={<Radio value="all" />}>
        所有動態
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        提及與回覆我的訊息
      </FormControlLabel>
    </RadioGroup>
  );
}`,delivery:`import { useState } from "react";
import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Delivery() {
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label="配送方式"
      >
        <FormControlLabel card control={<Radio value="standard" />}>
          標準宅配
        </FormControlLabel>
        <FormControlLabel card control={<Radio value="express" />}>
          快捷配送
        </FormControlLabel>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>運費</span>
        <strong>{delivery === "express" ? "NT$120" : "免運"}</strong>
      </div>
    </div>
  );
}`}};export{e as default};