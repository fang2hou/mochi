import { useState } from "react";
import {
  type AddressSource,
  type AddressValue,
  emptyAddress,
  formatAddress,
} from "../../registry/ui/address";
import { china } from "../../registry/ui/address-china";
import { AddressField } from "../../registry/ui/address-field";
import { japan } from "../../registry/ui/address-japan";
import { type AddressEntry, addressList } from "../../registry/ui/address-list";
import { Button } from "../../registry/ui/button";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { SimpleSelect } from "../../registry/ui/simple-select";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "住所フィールド", zh: "地址输入框", en: "Address field" },
  group: "inputs",
  order: 10,
};

export const texts = defineTexts({
  ja: {
    basic: "日本の住所",
    basicNote:
      "150-0001と入力するか地名から選択すると、続けて番地と建物名を入力できます。",
    china: "中国本土の住所",
    chinaNote:
      "「hangzhou」や「hz」のように、ピンインと頭文字でも絞り込めます。",
    several: "複数の町域にまたがる郵便番号",
    severalHint: "619-0214で試せます",
    filled: "値がある状態",
    filledNote:
      "選択済みの地域を押すとその階層に戻り、別の候補を選ぶまで続きの住所は保持されます。",
    invalid: "エラー",
    missing: "住所を入力してください",
    disabled: "無効",
    sizes: "サイズ",
    service: "独自の住所データとの連携",
    serviceNote:
      "コンポーネント自体は住所データを持たないため、階層下の地域、郵便番号に対応する地域、および任意の検索結果を返す関数を渡します。",
    scene: "配送先フォーム",
    recipient: "受取人氏名",
    person: "佐藤 葵",
    deliverTo: "配送先住所",
    noAddress: "住所が未入力です",
    save: "配送先を保存",
    advice: "良い例と避けたい例",
    adviceDo:
      "住所全体を1つのフィールドにまとめ、入力、貼り付け、選択のいずれでも指定できるようにします。",
    adviceDont:
      "都道府県、市区町村、町域を別々のセレクトボックスに分けると、長い一覧から3回選び直す手間がかかります。",
    prefecture: "都道府県",
    city: "市区町村",
    town: "町域",
    adviceDoCode:
      "郵便番号は最後の桁が入力された時点で自動的に住所を引き当てます。",
    codeHint: "例：150-0001",
    adviceDontCode:
      "郵便番号を入力したあとに、住所検索ボタンを別途押させないようにします。",
    code: "郵便番号",
    lookUp: "住所を検索",
  },
  zh: {
    basic: "日本地址",
    basicNote: "输入 150-0001 或从地名列表中选择，随后即可填写街道与楼栋信息。",
    china: "中国大陆地址",
    chinaNote: "支持使用拼音或首字母筛选，例如“hangzhou”或“hz”。",
    several: "对应多个地区的邮编",
    severalHint: "可尝试输入 619-0214",
    filled: "已有值",
    filledNote:
      "点击已选地区可返回对应层级，在改选其他项之前，后续内容会保留。",
    invalid: "校验未通过",
    missing: "请填写地址",
    disabled: "禁用",
    sizes: "尺寸",
    service: "接入自定义地址数据",
    serviceNote:
      "组件本身不内置地址数据，请传入按路径获取下级地名、按邮编查询地名以及可选的搜索函数。",
    scene: "收货地址表单",
    recipient: "收件人姓名",
    person: "林知夏",
    deliverTo: "收货地址",
    noAddress: "尚未填写地址",
    save: "保存收货地址",
    advice: "使用建议",
    adviceDo: "用一个输入框承载完整地址，方便用户直接输入、粘贴或逐级选择。",
    adviceDont:
      "将各级地区拆成三个独立的下拉框，会迫使用户在长列表中连续选择三次。",
    prefecture: "都道府县",
    city: "市区町村",
    town: "町域",
    adviceDoCode: "在输完邮编最后一位数字时立即自动查询对应地址。",
    codeHint: "例如 150-0001",
    adviceDontCode: "不要让用户在输入邮编后再额外点击一次查询按钮。",
    code: "邮政编码",
    lookUp: "查询地址",
  },
  en: {
    basic: "Japanese address",
    basicNote:
      "Type 150-0001 or choose from the list, then fill in the street and building.",
    china: "Mainland China address",
    chinaNote: "Pinyin and initials such as “hangzhou” or “hz” also work.",
    several: "One postal code for several districts",
    severalHint: "Try 619-0214",
    filled: "With a value",
    filledNote:
      "Press any chosen part to return to its level; the rest stays until you pick something else.",
    invalid: "Invalid",
    missing: "Address is required",
    disabled: "Disabled",
    sizes: "Sizes",
    service: "Custom address data",
    serviceNote:
      "The component bundles no address data; pass functions that resolve child places, postal codes, and optional search results.",
    scene: "Delivery form",
    recipient: "Recipient name",
    person: "Claire Bennett",
    deliverTo: "Delivery address",
    noAddress: "No address entered yet",
    save: "Save delivery address",
    advice: "Guidelines",
    adviceDo:
      "Use a single field for the whole address so users can type, paste, or choose a place.",
    adviceDont:
      "Splitting prefecture, city, and district into separate selects forces three steps through long lists.",
    prefecture: "Prefecture",
    city: "City or ward",
    town: "District",
    adviceDoCode:
      "Look up the address automatically as soon as the last digit of the postal code is typed.",
    codeHint: "Example: 150-0001",
    adviceDontCode:
      "Do not make users press a separate search button after typing a postal code.",
    code: "Postal code",
    lookUp: "Look up address",
  },
});

const inJapan = addressList(japan, async () => {
  const answer = await fetch("addresses/japan.json");
  return answer.json() as Promise<readonly AddressEntry[]>;
});

const inChina = addressList(
  china,
  async () => {
    const answer = await fetch("addresses/china.json");
    return answer.json() as Promise<readonly AddressEntry[]>;
  },
  { hasPostalCodes: false },
);

const office: AddressValue = {
  postalCode: "150-0001",
  path: [
    { name: "東京都" },
    { name: "渋谷区" },
    { name: "神宮前", isLast: true },
  ],
  street: "1-2-3",
  building: "青葉ビル 4階",
};

function Basic() {
  return (
    <AddressField
      country={japan}
      source={inJapan}
      streetPlaceholder="1-2-3"
      style={{ width: 480 }}
    />
  );
}

function InChina() {
  return (
    <AddressField
      country={china}
      source={inChina}
      streetPlaceholder="文三路 123 号"
      buildingPlaceholder="6 幢 201 室"
      style={{ width: 480 }}
    />
  );
}

function SeveralPlaces() {
  const t = useTexts(texts);
  return (
    <AddressField
      country={japan}
      source={inJapan}
      description={t.severalHint}
      style={{ width: 480 }}
    />
  );
}

function Filled() {
  return (
    <AddressField
      country={japan}
      source={inJapan}
      defaultValue={office}
      style={{ width: 480 }}
    />
  );
}

function Invalid() {
  const t = useTexts(texts);
  const [address, setAddress] = useState(emptyAddress);
  return (
    <AddressField
      required
      country={japan}
      source={inJapan}
      value={address}
      onValueChange={setAddress}
      error={address.path.length === 0 ? t.missing : undefined}
      style={{ width: 480 }}
    />
  );
}

function Disabled() {
  return (
    <AddressField
      disabled
      country={japan}
      source={inJapan}
      defaultValue={office}
      style={{ width: 480 }}
    />
  );
}

function Sizes() {
  return (
    <Variants by="size" wide>
      <AddressField
        size="large"
        country={japan}
        source={inJapan}
        style={{ width: 240 }}
      />
      <AddressField
        size="regular"
        country={japan}
        source={inJapan}
        style={{ width: 240 }}
      />
    </Variants>
  );
}

const ask = async <Answer,>(path: string, signal?: AbortSignal) => {
  const answer = await fetch(`addresses/service/${path}.json`, { signal });
  if (answer.status === 404) return [];
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json() as Promise<readonly Answer[]>;
};

const service: AddressSource = {
  children: (path) => ask(path.at(-1)?.id ?? "places"),
  lookUp: (code, signal) => ask(code, signal),
};

function OwnService() {
  return (
    <AddressField country={japan} source={service} style={{ width: 480 }} />
  );
}

function Delivery() {
  const t = useTexts(texts);
  const [address, setAddress] = useState(emptyAddress);
  const saving = useFeedback();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 440 }}>
      <Field>
        <FieldLabel>{t.recipient}</FieldLabel>
        <Input autoComplete="shipping name" defaultValue={t.person} />
      </Field>
      <AddressField
        label={t.deliverTo}
        country={japan}
        source={inJapan}
        value={address}
        onValueChange={setAddress}
        autoComplete="shipping"
        streetPlaceholder="1-2-3"
      />
      <p
        style={{
          margin: 0,
          minHeight: 44,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        {address.path.length === 0
          ? t.noAddress
          : formatAddress(japan, address)}
      </p>
      <FeedbackButton
        tone="primary"
        feedback={saving.state}
        disabled={address.street === ""}
        onClick={() =>
          void saving.run(() => new Promise((done) => setTimeout(done, 700)))
        }
        style={{ justifySelf: "end" }}
      >
        {t.save}
      </FeedbackButton>
    </div>
  );
}

const nothing = () => undefined;

export default function AddressFieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.china} note={t.chinaNote} of={InChina} />
      <Example title={t.several} of={SeveralPlaces} />
      <Example title={t.filled} note={t.filledNote} of={Filled} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.service} note={t.serviceNote} of={OwnService} />
      <Example title={t.scene} of={Delivery} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <AddressField
            country={japan}
            source={inJapan}
            defaultValue={{ ...office, street: "", building: "" }}
            style={{ width: "100%" }}
          />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <div
            style={{ display: "grid", gap: "var(--space-4)", width: "100%" }}
          >
            <SimpleSelect
              label={t.prefecture}
              placeholder={t.prefecture}
              value={undefined}
              options={[{ value: "tokyo", label: "東京都" }]}
              onValueChange={nothing}
            />
            <SimpleSelect
              label={t.city}
              placeholder={t.city}
              value={undefined}
              options={[{ value: "shibuya", label: "渋谷区" }]}
              onValueChange={nothing}
            />
            <SimpleSelect
              label={t.town}
              placeholder={t.town}
              value={undefined}
              options={[{ value: "jingumae", label: "神宮前" }]}
              onValueChange={nothing}
            />
          </div>
        </DemoDont>
        <DemoDo note={t.adviceDoCode}>
          <AddressField
            country={japan}
            source={inJapan}
            description={t.codeHint}
            style={{ width: "100%" }}
          />
        </DemoDo>
        <DemoDont note={t.adviceDontCode}>
          <div
            style={{ display: "flex", gap: "var(--space-4)", width: "100%" }}
          >
            <Input aria-label={t.code} placeholder={t.code} />
            <Button tone="secondary">{t.lookUp}</Button>
          </div>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
