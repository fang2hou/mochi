import { useState } from "react";
import {
  addressLines,
  type AddressPlace,
  type AddressSource,
  type AddressValue,
  emptyAddress,
} from "../../registry/ui/address";
import { AddressBuilding } from "../../registry/ui/address-building";
import { china } from "../../registry/ui/address-china";
import { AddressField } from "../../registry/ui/address-field";
import { addressFiles } from "../../registry/ui/address-files";
import { japan } from "../../registry/ui/address-japan";
import { type AddressEntry, addressList } from "../../registry/ui/address-list";
import { AddressPlaces } from "../../registry/ui/address-places";
import { AddressPostalCode } from "../../registry/ui/address-postal-code";
import { Address } from "../../registry/ui/address-root";
import { Button } from "../../registry/ui/button";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Form, FormSubmit } from "../../registry/ui/form";
import { Input } from "../../registry/ui/input";
import { PostalCodeField } from "../../registry/ui/postal-code-field";
import { Select } from "../../registry/ui/select";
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
  group: "fields",
};

export const texts = defineTexts({
  ja: {
    basic: "日本の住所",
    basicNote:
      "150-0001のように郵便番号を入力するか地名から選択し、同じ行の町域のすぐ後ろに番地を続けて入力します。",
    china: "中国本土の住所",
    chinaNote:
      "初期設定では郵便番号欄を表示せず、「hangzhou」や「hz」のようなピンインや頭文字でも地域を検索できます。",
    several: "複数の町域にまたがる郵便番号",
    severalHint: "452-0961で試せます",
    severalCodes: "複数の郵便番号を持つ町域",
    severalCodesHint: "北海道、札幌市、中央区、大通西の順に選んで試せます",
    offices: "大口事業所とビルの個別番号",
    officesHint: "106-6101で試せます",
    filled: "値がある状態",
    filledNote:
      "選択済みの地域を押すとその階層に戻り、郵便番号と地域が一致しなくなった場合も1回の操作で揃えられます。",
    invalid: "エラー",
    missing: "住所を入力してください",
    disabled: "無効",
    sizes: "サイズ",
    parts: "パーツの自由な配置",
    partsNote:
      "Addressの中では、郵便番号、住所行、建物名の各フィールドを自由に配置できます。",
    placesOnly: "番地なしの地域選択",
    area: "配送エリア",
    codeOnly: "郵便番号のみ",
    service: "独自の住所サービスとの連携",
    serviceNote:
      "指定パス配下の地域、郵便番号に対応する地域、および任意の検索結果を返す関数を渡します。",
    scene: "配送先フォーム",
    recipient: "受取人氏名",
    person: "佐藤 葵",
    deliverTo: "配送先住所",
    noAddress: "住所が未入力です",
    letter: "宛名表記",
    save: "配送先を保存",
    advice: "良い例と避けたい例",
    adviceDo:
      "最初に郵便番号を入力できるようにし、地域から番地までは1つの行で続けて入力できるようにします。",
    adviceDont:
      "都道府県、市区町村、町域を別々のセレクトボックスに分け、さらに番地を別の入力欄に切り離さないようにします。",
    prefecture: "都道府県",
    city: "市区町村",
    town: "町域",
    adviceDoCode:
      "郵便番号は1つの入力欄でハイフンの有無や半角と全角を問わず受け付け、入力完了と同時に住所を引き当てます。",
    codeHint: "例：150-0001",
    adviceDontCode:
      "郵便番号を2つの入力欄に分けたり、入力後に住所検索ボタンを別途押させたりしないようにします。",
    code: "郵便番号",
    lookUp: "住所を検索",
  },
  zh: {
    basic: "日本地址",
    basicNote: "输入 150-0001 等邮编或按地名选择，即可在同一行紧接着填写番地。",
    china: "中国大陆地址",
    chinaNote:
      "默认不要求填写邮政编码，支持输入“hangzhou”或“hz”等拼音与首字母查找地区。",
    several: "对应多个地区的邮编",
    severalHint: "可尝试输入 452-0961",
    severalCodes: "对应多个邮编的地区",
    severalCodesHint: "可依次选择北海道、札幌市、中央区、大通西",
    offices: "大型楼宇与机构专属邮编",
    officesHint: "可尝试输入 106-6101",
    filled: "已有值",
    filledNote:
      "点击已选地区可返回对应层级，若此后邮编与地区不再一致，按一下即可修正。",
    invalid: "校验未通过",
    missing: "请填写地址",
    disabled: "禁用",
    sizes: "尺寸",
    parts: "自由组合各部分",
    partsNote:
      "在 Address 内部，可以自由编排邮政编码、地址行与楼栋门牌的位置。",
    placesOnly: "不含门牌号的地区选择",
    area: "配送区域",
    codeOnly: "仅邮政编码",
    service: "接入自定义地址服务",
    serviceNote:
      "传入用于返回指定路径下的下级地名、邮编对应地名以及可选搜索结果的函数。",
    scene: "收货地址表单",
    recipient: "收件人姓名",
    person: "林知夏",
    deliverTo: "收货地址",
    noAddress: "尚未填写地址",
    letter: "邮寄地址预览",
    save: "保存收货地址",
    advice: "使用建议",
    adviceDo:
      "先引导填写邮政编码，再让用户在同一行内连续完成地区与门牌番地的输入。",
    adviceDont:
      "不要将都道府县、市区町村和町域拆成多个下拉框，也不要把门牌番地再分到独立的输入框中。",
    prefecture: "都道府县",
    city: "市区町村",
    town: "町域",
    adviceDoCode:
      "用单个输入框接收邮政编码，兼容带或不带连字符以及半角和全角数字，并在输完后立即自动查询。",
    codeHint: "例如 150-0001",
    adviceDontCode:
      "不要将邮政编码拆成两个输入框，也不要让用户在输入后再额外点击查询按钮。",
    code: "邮政编码",
    lookUp: "查询地址",
  },
  en: {
    basic: "Japanese address",
    basicNote:
      "Type a code such as 150-0001 or choose the places by name; write the number right after the district on the same line.",
    china: "Mainland China address",
    chinaNote:
      "No postal code is asked for by default; pinyin and initials such as “hangzhou” or “hz” find a place.",
    several: "Postal code shared by several districts",
    severalHint: "Try 452-0961",
    severalCodes: "District with several postal codes",
    severalCodesHint: "Choose 北海道, 札幌市, 中央区, 大通西 in turn",
    offices: "Codes for large buildings and offices",
    officesHint: "Try 106-6101",
    filled: "With a value",
    filledNote:
      "Press a chosen place to return to its level; if the postal code and places no longer match, one press sets them right.",
    invalid: "Invalid",
    missing: "Address is required",
    disabled: "Disabled",
    sizes: "Sizes",
    parts: "Custom part layout",
    partsNote:
      "Inside Address, the postal code, the address line, and the building field can be arranged freely.",
    placesOnly: "Places without a number",
    area: "Delivery area",
    codeOnly: "Postal code only",
    service: "Connecting a custom service",
    serviceNote:
      "Pass functions that return the child places for a path, the places for a postal code, and optional search results.",
    scene: "Delivery form",
    recipient: "Recipient name",
    person: "Claire Bennett",
    deliverTo: "Delivery address",
    noAddress: "No address entered yet",
    letter: "Envelope preview",
    save: "Save delivery address",
    advice: "Guidelines",
    adviceDo:
      "Ask for the postal code first, then let users enter the address on a single line through the street number.",
    adviceDont:
      "Do not split the address into separate selects for prefecture, city, and district plus another field for the number.",
    prefecture: "Prefecture",
    city: "City or ward",
    town: "District",
    adviceDoCode:
      "Accept the postal code in a single field, with or without a hyphen and in half-width or full-width digits, and look it up right away.",
    codeHint: "Example: 150-0001",
    adviceDontCode:
      "Do not split the postal code into two boxes or make users press a separate search button.",
    code: "Postal code",
    lookUp: "Look up address",
  },
});

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(`addresses/japan/${name}.json`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

const inChina = addressList(
  china,
  async () => {
    const answer = await fetch("addresses/china.json");
    return answer.json() as Promise<readonly AddressEntry[]>;
  },
  { hasPostalCodes: false },
);

const nothing = () => undefined;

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
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={inJapan} />
    </Form>
  );
}

function InChina() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={china} source={inChina} />
    </Form>
  );
}

function SeveralPlaces() {
  const t = useTexts(texts);
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        postalCodeDescription={t.severalHint}
      />
    </Form>
  );
}

function SeveralCodes() {
  const t = useTexts(texts);
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        description={t.severalCodesHint}
      />
    </Form>
  );
}

function Offices() {
  const t = useTexts(texts);
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        postalCodeDescription={t.officesHint}
      />
    </Form>
  );
}

function Filled() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={inJapan} defaultValue={office} />
    </Form>
  );
}

function Invalid() {
  const t = useTexts(texts);
  const [address, setAddress] = useState(emptyAddress);
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        required
        country={japan}
        source={inJapan}
        value={address}
        onValueChange={setAddress}
        error={address.path.length === 0 ? t.missing : undefined}
      />
    </Form>
  );
}

function Disabled() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        disabled
        country={japan}
        source={inJapan}
        defaultValue={office}
      />
    </Form>
  );
}

function Sizes() {
  return (
    <Form style={{ width: "100%" }}>
      <Variants by="size" wide>
        <AddressField
          size="large"
          country={japan}
          source={inJapan}
          style={{ width: 280 }}
        />
        <AddressField
          size="regular"
          country={japan}
          source={inJapan}
          style={{ width: 280 }}
        />
      </Variants>
    </Form>
  );
}

function OwnLayout() {
  return (
    <Form style={{ width: 440 }}>
      <Address country={china} source={inChina}>
        <AddressPlaces />
        <AddressBuilding />
        <AddressPostalCode />
      </Address>
    </Form>
  );
}

function PlacesOnly() {
  const t = useTexts(texts);
  return (
    <Form style={{ width: 440 }}>
      <Address country={japan} source={inJapan}>
        <AddressPlaces label={t.area} number={false} />
      </Address>
    </Form>
  );
}

function CodeOnly() {
  return (
    <Form onFormSubmit={nothing}>
      <PostalCodeField />
    </Form>
  );
}

const known: Readonly<Record<string, readonly AddressPlace[]>> = {
  "": [{ name: "東京都", reading: "とうきょうと", id: "13" }],
  "13": [{ name: "渋谷区", reading: "しぶやく", id: "13113" }],
  "13113": [
    { name: "神宮前", reading: "じんぐうまえ", postalCode: "1500001" },
    { name: "神南", reading: "じんなん", postalCode: "1500041" },
  ],
};

const service: AddressSource = {
  children: (path) => Promise.resolve(known[path.at(-1)?.id ?? ""] ?? []),
  lookUp: (code) => {
    const town = known["13113"]?.find(({ postalCode }) => postalCode === code);
    return Promise.resolve(
      town === undefined
        ? []
        : [{ path: [{ name: "東京都" }, { name: "渋谷区" }, town] }],
    );
  },
};

function OwnService() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={service} />
    </Form>
  );
}

function Delivery() {
  const t = useTexts(texts);
  const [name, setName] = useState(t.person);
  const [address, setAddress] = useState(emptyAddress);
  const lines = addressLines(japan, address);
  return (
    <Form
      onFormSubmit={() => new Promise((done) => setTimeout(done, 700))}
      style={{ width: 440 }}
    >
      <div style={{ display: "grid", gap: 36 }}>
        <Field>
          <FieldLabel>{t.recipient}</FieldLabel>
          <Input
            autoComplete="shipping name"
            value={name}
            onValueChange={setName}
          />
        </Field>
        <AddressField
          label={t.deliverTo}
          country={japan}
          source={inJapan}
          value={address}
          onValueChange={setAddress}
          autoComplete="shipping"
        />
        <div style={{ display: "grid", gap: "var(--space-2)", minHeight: 118 }}>
          <span
            className="ui-label"
            style={{
              color: "var(--color-text-2)",
              fontSize: "var(--text-label)",
            }}
          >
            {t.letter}
          </span>
          {lines.length === 0 ? (
            <span style={{ color: "var(--color-text-3)" }}>{t.noAddress}</span>
          ) : (
            [...lines, name].map((line) => (
              <span key={line} lang="ja">
                {line}
              </span>
            ))
          )}
        </div>
        <FormSubmit
          disabled={address.street === ""}
          style={{ justifySelf: "end" }}
        >
          {t.save}
        </FormSubmit>
      </div>
    </Form>
  );
}

export default function AddressFieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.china} note={t.chinaNote} of={InChina} />
      <Example title={t.several} of={SeveralPlaces} />
      <Example title={t.severalCodes} of={SeveralCodes} />
      <Example title={t.offices} of={Offices} />
      <Example title={t.filled} note={t.filledNote} of={Filled} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.parts} note={t.partsNote} of={OwnLayout} />
      <Example title={t.placesOnly} of={PlacesOnly} />
      <Example title={t.codeOnly} of={CodeOnly} />
      <Example title={t.service} note={t.serviceNote} of={OwnService} />
      <Example title={t.scene} of={Delivery} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <Form style={{ width: "100%" }}>
            <AddressField
              country={japan}
              source={inJapan}
              defaultValue={{ ...office, building: "" }}
            />
          </Form>
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <div
            style={{ display: "grid", gap: "var(--space-4)", width: "100%" }}
          >
            <Select
              label={t.prefecture}
              placeholder={t.prefecture}
              value={undefined}
              options={[{ value: "tokyo", label: "東京都" }]}
              onValueChange={nothing}
            />
            <Select
              label={t.city}
              placeholder={t.city}
              value={undefined}
              options={[{ value: "shibuya", label: "渋谷区" }]}
              onValueChange={nothing}
            />
            <Select
              label={t.town}
              placeholder={t.town}
              value={undefined}
              options={[{ value: "jingumae", label: "神宮前" }]}
              onValueChange={nothing}
            />
            <Input aria-label="1-2-3" placeholder="1-2-3" />
          </div>
        </DemoDont>
        <DemoDo note={t.adviceDoCode}>
          <Form onFormSubmit={nothing}>
            <PostalCodeField description={t.codeHint} />
          </Form>
        </DemoDo>
        <DemoDont note={t.adviceDontCode}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "72px 80px auto",
              gap: "var(--space-4)",
            }}
          >
            <Input aria-label={t.code} placeholder="150" />
            <Input aria-label={t.code} placeholder="0001" />
            <Button tone="secondary">{t.lookUp}</Button>
          </div>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
