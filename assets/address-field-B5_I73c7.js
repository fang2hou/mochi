var e={texts:{basic:`日本地址`,basicNote:`輸入 150-0001 等郵遞區號或依名稱選擇地名，即可在同一行緊接著町域填寫番地。`,china:`中國大陸地址`,chinaNote:`預設不要求填寫郵遞區號，支援輸入「hangzhou」或「hz」等拼音與字首搜尋地區。`,several:`對應多個地區的郵遞區號`,severalHint:`可試著輸入 452-0961`,severalCodes:`對應多個郵遞區號的地區`,severalCodesHint:`可依序選擇北海道、札幌市、中央区、大通西`,offices:`大型大樓與機構專屬郵遞區號`,officesHint:`可試著輸入 106-6101`,filled:`已填入值`,filledNote:`點選已選取的地區可回到該層級，若此後郵遞區號與地區不一致，按一下即可修正。`,invalid:`驗證錯誤`,missing:`請輸入地址`,disabled:`停用`,sizes:`尺寸`,parts:`自由排列各個欄位`,partsNote:`在 Address 內部，可自由排列郵遞區號、地址行與大樓室號等欄位。`,placesOnly:`不含門牌號碼的地區選擇`,area:`配送區域`,codeOnly:`僅郵遞區號`,service:`串接自訂地址服務`,serviceNote:`傳入可回傳指定路徑下層地名、郵遞區號對應地名，以及選用搜尋結果的函式。`,scene:`收件地址表單`,recipient:`收件人姓名`,person:`陳品妤`,deliverTo:`收件地址`,noAddress:`尚未輸入地址`,letter:`郵寄地址預覽`,save:`儲存收件地址`,advice:`使用建議`,adviceDo:`先引導輸入郵遞區號，並讓使用者在同一行內連續填寫地區與門牌番地。`,adviceDont:`不要將都道府縣、市區町村與町域拆成多個下拉選單，再把番地分到另一個獨立欄位。`,prefecture:`都道府縣`,city:`市區町村`,town:`町域`,adviceDoCode:`以單一欄位接收郵遞區號，同時接受有無連字號以及半形與全形數字，並在輸完時立即自動查詢。`,codeHint:`例如：150-0001`,adviceDontCode:`不要將郵遞區號拆成兩個欄位，也不要讓使用者在輸入後還要額外按一次搜尋按鈕。`,code:`郵遞區號`,lookUp:`搜尋地址`},code:{basic:`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Basic() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={inJapan} />
    </Form>
  );
}`,"in-china":`import { china } from "./ui/address-china";
import { AddressField } from "./ui/address-field";
import { type AddressEntry, addressList } from "./ui/address-list";
import { Form } from "./ui/form";

const inChina = addressList(
  china,
  async () => {
    const answer = await fetch("addresses/china.json");
    return answer.json() as Promise<readonly AddressEntry[]>;
  },
  { hasPostalCodes: false },
);

export function InChina() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={china} source={inChina} />
    </Form>
  );
}`,"several-places":`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function SeveralPlaces() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        postalCodeDescription="可試著輸入 452-0961"
      />
    </Form>
  );
}`,"several-codes":`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function SeveralCodes() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        description="可依序選擇北海道、札幌市、中央区、大通西"
      />
    </Form>
  );
}`,offices:`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Offices() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        postalCodeDescription="可試著輸入 106-6101"
      />
    </Form>
  );
}`,filled:`import { type AddressValue } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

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

export function Filled() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={inJapan} defaultValue={office} />
    </Form>
  );
}`,invalid:`import { useState } from "react";
import { emptyAddress } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Invalid() {
  const [address, setAddress] = useState(emptyAddress);
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        required
        country={japan}
        source={inJapan}
        value={address}
        onValueChange={setAddress}
        error={address.path.length === 0 ? "請輸入地址" : undefined}
      />
    </Form>
  );
}`,disabled:`import { type AddressValue } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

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

export function Disabled() {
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
}`,sizes:`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Sizes() {
  return (
    <Form style={{ width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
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
      </div>
    </Form>
  );
}`,"own-layout":`import { AddressBuilding } from "./ui/address-building";
import { china } from "./ui/address-china";
import { type AddressEntry, addressList } from "./ui/address-list";
import { AddressPlaces } from "./ui/address-places";
import { AddressPostalCode } from "./ui/address-postal-code";
import { Address } from "./ui/address-root";
import { Form } from "./ui/form";

const inChina = addressList(
  china,
  async () => {
    const answer = await fetch("addresses/china.json");
    return answer.json() as Promise<readonly AddressEntry[]>;
  },
  { hasPostalCodes: false },
);

export function OwnLayout() {
  return (
    <Form style={{ width: 440 }}>
      <Address country={china} source={inChina}>
        <AddressPlaces />
        <AddressBuilding />
        <AddressPostalCode />
      </Address>
    </Form>
  );
}`,"places-only":`import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { AddressPlaces } from "./ui/address-places";
import { Address } from "./ui/address-root";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function PlacesOnly() {
  return (
    <Form style={{ width: 440 }}>
      <Address country={japan} source={inJapan}>
        <AddressPlaces label="配送區域" number={false} />
      </Address>
    </Form>
  );
}`,"code-only":`import { Form } from "./ui/form";
import { PostalCodeField } from "./ui/postal-code-field";

const nothing = () => undefined;

export function CodeOnly() {
  return (
    <Form onFormSubmit={nothing}>
      <PostalCodeField />
    </Form>
  );
}`,"own-service":`import { type AddressPlace, type AddressSource } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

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

export function OwnService() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={service} />
    </Form>
  );
}`,delivery:`import { useState } from "react";
import { addressLines, emptyAddress } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Delivery() {
  const [name, setName] = useState("陳品妤");
  const [address, setAddress] = useState(emptyAddress);
  const lines = addressLines(japan, address);
  return (
    <Form
      onFormSubmit={() => new Promise((done) => setTimeout(done, 700))}
      style={{ width: 440 }}
    >
      <div style={{ display: "grid", gap: 36 }}>
        <Field>
          <FieldLabel>收件人姓名</FieldLabel>
          <Input
            autoComplete="shipping name"
            value={name}
            onValueChange={setName}
          />
        </Field>
        <AddressField
          label="收件地址"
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
            郵寄地址預覽
          </span>
          {lines.length === 0 ? (
            <span style={{ color: "var(--color-text-3)" }}>尚未輸入地址</span>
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
          儲存收件地址
        </FormSubmit>
      </div>
    </Form>
  );
}`}};export{e as default};