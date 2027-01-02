import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,E as n,Ji as r,Ld as i,Sn as a,T as o,Ul as s,b as c,ft as l,qi as u,v as d,va as f,x as p,xn as m,y as h}from"./index-IO3qBKBs.js";import{a as g,c as _,d as v,f as y,i as b,l as x,n as S,o as C,r as w,s as T,t as E,u as D}from"./address-list-px3mg1TJ.js";import{i as O,t as k}from"./form-BGLvimrd.js";var A=e(i(),1),j=t(),M={title:{ja:`住所フィールド`,zh:`地址输入框`,en:`Address field`},group:`fields`},N=r({ja:{basic:`日本の住所`,basicNote:`150-0001のように郵便番号を入力するか地名から選択し、同じ行の町域のすぐ後ろに番地を続けて入力します。`,china:`中国本土の住所`,chinaNote:`初期設定では郵便番号欄を表示せず、「hangzhou」や「hz」のようなピンインや頭文字でも地域を検索できます。`,several:`複数の町域にまたがる郵便番号`,severalHint:`452-0961で試せます`,severalCodes:`複数の郵便番号を持つ町域`,severalCodesHint:`北海道、札幌市、中央区、大通西の順に選んで試せます`,offices:`大口事業所とビルの個別番号`,officesHint:`106-6101で試せます`,filled:`値がある状態`,filledNote:`選択済みの地域を押すとその階層に戻り、郵便番号と地域が一致しなくなった場合も1回の操作で揃えられます。`,invalid:`エラー`,missing:`住所を入力してください`,disabled:`無効`,sizes:`サイズ`,parts:`パーツの自由な配置`,partsNote:`Addressの中では、郵便番号、住所行、建物名の各フィールドを自由に配置できます。`,placesOnly:`番地なしの地域選択`,area:`配送エリア`,codeOnly:`郵便番号のみ`,service:`独自の住所サービスとの連携`,serviceNote:`指定パス配下の地域、郵便番号に対応する地域、および任意の検索結果を返す関数を渡します。`,scene:`配送先フォーム`,recipient:`受取人氏名`,person:`佐藤 葵`,deliverTo:`配送先住所`,noAddress:`住所が未入力です`,letter:`宛名表記`,save:`配送先を保存`,advice:`良い例と避けたい例`,adviceDo:`最初に郵便番号を入力できるようにし、地域から番地までは1つの行で続けて入力できるようにします。`,adviceDont:`都道府県、市区町村、町域を別々のセレクトボックスに分け、さらに番地を別の入力欄に切り離さないようにします。`,prefecture:`都道府県`,city:`市区町村`,town:`町域`,adviceDoCode:`郵便番号は1つの入力欄でハイフンの有無や半角と全角を問わず受け付け、入力完了と同時に住所を引き当てます。`,codeHint:`例：150-0001`,adviceDontCode:`郵便番号を2つの入力欄に分けたり、入力後に住所検索ボタンを別途押させたりしないようにします。`,code:`郵便番号`,lookUp:`住所を検索`},zh:{basic:`日本地址`,basicNote:`输入 150-0001 等邮编或按地名选择，即可在同一行紧接着填写番地。`,china:`中国大陆地址`,chinaNote:`默认不要求填写邮政编码，支持输入“hangzhou”或“hz”等拼音与首字母查找地区。`,several:`对应多个地区的邮编`,severalHint:`可尝试输入 452-0961`,severalCodes:`对应多个邮编的地区`,severalCodesHint:`可依次选择北海道、札幌市、中央区、大通西`,offices:`大型楼宇与机构专属邮编`,officesHint:`可尝试输入 106-6101`,filled:`已有值`,filledNote:`点击已选地区可返回对应层级，若此后邮编与地区不再一致，按一下即可修正。`,invalid:`校验未通过`,missing:`请填写地址`,disabled:`禁用`,sizes:`尺寸`,parts:`自由组合各部分`,partsNote:`在 Address 内部，可以自由编排邮政编码、地址行与楼栋门牌的位置。`,placesOnly:`不含门牌号的地区选择`,area:`配送区域`,codeOnly:`仅邮政编码`,service:`接入自定义地址服务`,serviceNote:`传入用于返回指定路径下的下级地名、邮编对应地名以及可选搜索结果的函数。`,scene:`收货地址表单`,recipient:`收件人姓名`,person:`林知夏`,deliverTo:`收货地址`,noAddress:`尚未填写地址`,letter:`邮寄地址预览`,save:`保存收货地址`,advice:`使用建议`,adviceDo:`先引导填写邮政编码，再让用户在同一行内连续完成地区与门牌番地的输入。`,adviceDont:`不要将都道府县、市区町村和町域拆成多个下拉框，也不要把门牌番地再分到独立的输入框中。`,prefecture:`都道府县`,city:`市区町村`,town:`町域`,adviceDoCode:`用单个输入框接收邮政编码，兼容带或不带连字符以及半角和全角数字，并在输完后立即自动查询。`,codeHint:`例如 150-0001`,adviceDontCode:`不要将邮政编码拆成两个输入框，也不要让用户在输入后再额外点击查询按钮。`,code:`邮政编码`,lookUp:`查询地址`},en:{basic:`Japanese address`,basicNote:`Type a code such as 150-0001 or choose the places by name; write the number right after the district on the same line.`,china:`Mainland China address`,chinaNote:`No postal code is asked for by default; pinyin and initials such as “hangzhou” or “hz” find a place.`,several:`Postal code shared by several districts`,severalHint:`Try 452-0961`,severalCodes:`District with several postal codes`,severalCodesHint:`Choose 北海道, 札幌市, 中央区, 大通西 in turn`,offices:`Codes for large buildings and offices`,officesHint:`Try 106-6101`,filled:`With a value`,filledNote:`Press a chosen place to return to its level; if the postal code and places no longer match, one press sets them right.`,invalid:`Invalid`,missing:`Address is required`,disabled:`Disabled`,sizes:`Sizes`,parts:`Custom part layout`,partsNote:`Inside Address, the postal code, the address line, and the building field can be arranged freely.`,placesOnly:`Places without a number`,area:`Delivery area`,codeOnly:`Postal code only`,service:`Connecting a custom service`,serviceNote:`Pass functions that return the child places for a path, the places for a postal code, and optional search results.`,scene:`Delivery form`,recipient:`Recipient name`,person:`Claire Bennett`,deliverTo:`Delivery address`,noAddress:`No address entered yet`,letter:`Envelope preview`,save:`Save delivery address`,advice:`Guidelines`,adviceDo:`Ask for the postal code first, then let users enter the address on a single line through the street number.`,adviceDont:`Do not split the address into separate selects for prefecture, city, and district plus another field for the number.`,prefecture:`Prefecture`,city:`City or ward`,town:`District`,adviceDoCode:`Accept the postal code in a single field, with or without a hyphen and in half-width or full-width digits, and look it up right away.`,codeHint:`Example: 150-0001`,adviceDontCode:`Do not split the postal code into two boxes or make users press a separate search button.`,code:`Postal code`,lookUp:`Look up address`}},`address-field.texts`),P=S(C,async e=>{let t=await fetch(`addresses/japan/${e}.json`);if(!t.ok)throw Error(t.statusText);return t.json()}),F=E(_,async()=>(await fetch(`addresses/china.json`)).json(),{hasPostalCodes:!1}),I=()=>void 0,L={postalCode:`150-0001`,path:[{name:`東京都`},{name:`渋谷区`},{name:`神宮前`,isLast:!0}],street:`1-2-3`,building:`青葉ビル 4階`};function R(){return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{country:C,source:P})})}function z(){return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{country:_,source:F})})}function B(){let e=u(N);return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{country:C,source:P,postalCodeDescription:e.severalHint})})}function V(){let e=u(N);return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{country:C,source:P,description:e.severalCodesHint})})}function H(){let e=u(N);return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{country:C,source:P,postalCodeDescription:e.officesHint})})}function U(){return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{country:C,source:P,defaultValue:L})})}function W(){let e=u(N),[t,n]=(0,A.useState)(y);return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{required:!0,country:C,source:P,value:t,onValueChange:n,error:t.path.length===0?e.missing:void 0})})}function G(){return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{disabled:!0,country:C,source:P,defaultValue:L})})}function K(){return(0,j.jsx)(k,{style:{width:`100%`},children:(0,j.jsxs)(p,{by:`size`,wide:!0,children:[(0,j.jsx)(w,{size:`large`,country:C,source:P,style:{width:280}}),(0,j.jsx)(w,{size:`regular`,country:C,source:P,style:{width:280}})]})})}function q(){return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsxs)(D,{country:_,source:F,children:[(0,j.jsx)(T,{}),(0,j.jsx)(x,{}),(0,j.jsx)(b,{})]})})}function J(){let e=u(N);return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(D,{country:C,source:P,children:(0,j.jsx)(T,{label:e.area,number:!1})})})}function Y(){return(0,j.jsx)(k,{onFormSubmit:I,children:(0,j.jsx)(g,{})})}var X={"":[{name:`東京都`,reading:`とうきょうと`,id:`13`}],13:[{name:`渋谷区`,reading:`しぶやく`,id:`13113`}],13113:[{name:`神宮前`,reading:`じんぐうまえ`,postalCode:`1500001`},{name:`神南`,reading:`じんなん`,postalCode:`1500041`}]},Z={children:e=>Promise.resolve(X[e.at(-1)?.id??``]??[]),lookUp:e=>{let t=X[13113]?.find(({postalCode:t})=>t===e);return Promise.resolve(t===void 0?[]:[{path:[{name:`東京都`},{name:`渋谷区`},t]}])}};function Q(){return(0,j.jsx)(k,{style:{width:440},children:(0,j.jsx)(w,{country:C,source:Z})})}function $(){let e=u(N),[t,n]=(0,A.useState)(e.person),[r,i]=(0,A.useState)(y),o=v(C,r);return(0,j.jsx)(k,{onFormSubmit:()=>new Promise(e=>setTimeout(e,700)),style:{width:440},children:(0,j.jsxs)(`div`,{style:{display:`grid`,gap:36},children:[(0,j.jsxs)(m,{children:[(0,j.jsx)(a,{children:e.recipient}),(0,j.jsx)(f,{autoComplete:`shipping name`,value:t,onValueChange:n})]}),(0,j.jsx)(w,{label:e.deliverTo,country:C,source:P,value:r,onValueChange:i,autoComplete:`shipping`}),(0,j.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-2)`,minHeight:118},children:[(0,j.jsx)(`span`,{className:`ui-label`,style:{color:`var(--color-text-2)`,fontSize:`var(--text-label)`},children:e.letter}),o.length===0?(0,j.jsx)(`span`,{style:{color:`var(--color-text-3)`},children:e.noAddress}):[...o,t].map(e=>(0,j.jsx)(`span`,{lang:`ja`,children:e},e))]}),(0,j.jsx)(O,{disabled:r.street===``,style:{justifySelf:`end`},children:e.save})]})})}function ee(){let e=u(N);return(0,j.jsxs)(c,{children:[(0,j.jsx)(h,{id:`basic`,code:{ja:`import { AddressField } from "./ui/address-field";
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
}`,zh:`import { AddressField } from "./ui/address-field";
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
}`,en:`import { AddressField } from "./ui/address-field";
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
}`,key:`address-field.code.basic`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.basic,note:e.basicNote,of:R}),(0,j.jsx)(h,{id:`in-china`,code:{ja:`import { china } from "./ui/address-china";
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
}`,zh:`import { china } from "./ui/address-china";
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
}`,en:`import { china } from "./ui/address-china";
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
}`,key:`address-field.code.in-china`},needs:{parts:[`address-china`,`address-list`,`form`],packages:[]},title:e.china,note:e.chinaNote,of:z}),(0,j.jsx)(h,{id:`several-places`,code:{ja:`import { AddressField } from "./ui/address-field";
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
        postalCodeDescription="452-0961で試せます"
      />
    </Form>
  );
}`,zh:`import { AddressField } from "./ui/address-field";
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
        postalCodeDescription="可尝试输入 452-0961"
      />
    </Form>
  );
}`,en:`import { AddressField } from "./ui/address-field";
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
        postalCodeDescription="Try 452-0961"
      />
    </Form>
  );
}`,key:`address-field.code.several-places`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.several,of:B}),(0,j.jsx)(h,{id:`several-codes`,code:{ja:`import { AddressField } from "./ui/address-field";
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
        description="北海道、札幌市、中央区、大通西の順に選んで試せます"
      />
    </Form>
  );
}`,zh:`import { AddressField } from "./ui/address-field";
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
        description="可依次选择北海道、札幌市、中央区、大通西"
      />
    </Form>
  );
}`,en:`import { AddressField } from "./ui/address-field";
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
        description="Choose 北海道, 札幌市, 中央区, 大通西 in turn"
      />
    </Form>
  );
}`,key:`address-field.code.several-codes`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.severalCodes,of:V}),(0,j.jsx)(h,{id:`offices`,code:{ja:`import { AddressField } from "./ui/address-field";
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
        postalCodeDescription="106-6101で試せます"
      />
    </Form>
  );
}`,zh:`import { AddressField } from "./ui/address-field";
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
        postalCodeDescription="可尝试输入 106-6101"
      />
    </Form>
  );
}`,en:`import { AddressField } from "./ui/address-field";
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
        postalCodeDescription="Try 106-6101"
      />
    </Form>
  );
}`,key:`address-field.code.offices`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.offices,of:H}),(0,j.jsx)(h,{id:`filled`,code:{ja:`import { type AddressValue } from "./ui/address";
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
}`,zh:`import { type AddressValue } from "./ui/address";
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
}`,en:`import { type AddressValue } from "./ui/address";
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
}`,key:`address-field.code.filled`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.filled,note:e.filledNote,of:U}),(0,j.jsx)(h,{id:`invalid`,code:{ja:`import { useState } from "react";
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
        error={address.path.length === 0 ? "住所を入力してください" : undefined}
      />
    </Form>
  );
}`,zh:`import { useState } from "react";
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
        error={address.path.length === 0 ? "请填写地址" : undefined}
      />
    </Form>
  );
}`,en:`import { useState } from "react";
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
        error={address.path.length === 0 ? "Address is required" : undefined}
      />
    </Form>
  );
}`,key:`address-field.code.invalid`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.invalid,of:W}),(0,j.jsx)(h,{id:`disabled`,code:{ja:`import { type AddressValue } from "./ui/address";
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
}`,zh:`import { type AddressValue } from "./ui/address";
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
}`,en:`import { type AddressValue } from "./ui/address";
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
}`,key:`address-field.code.disabled`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.disabled,of:G}),(0,j.jsx)(h,{id:`sizes`,code:{ja:`import { AddressField } from "./ui/address-field";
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
}`,zh:`import { AddressField } from "./ui/address-field";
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
}`,en:`import { AddressField } from "./ui/address-field";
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
}`,key:`address-field.code.sizes`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.sizes,of:K}),(0,j.jsx)(h,{id:`own-layout`,code:{ja:`import { AddressBuilding } from "./ui/address-building";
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
}`,zh:`import { AddressBuilding } from "./ui/address-building";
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
}`,en:`import { AddressBuilding } from "./ui/address-building";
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
}`,key:`address-field.code.own-layout`},needs:{parts:[`address-china`,`address-list`,`form`],packages:[]},title:e.parts,note:e.partsNote,of:q}),(0,j.jsx)(h,{id:`places-only`,code:{ja:`import { addressFiles } from "./ui/address-files";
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
        <AddressPlaces label="配送エリア" number={false} />
      </Address>
    </Form>
  );
}`,zh:`import { addressFiles } from "./ui/address-files";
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
        <AddressPlaces label="配送区域" number={false} />
      </Address>
    </Form>
  );
}`,en:`import { addressFiles } from "./ui/address-files";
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
        <AddressPlaces label="Delivery area" number={false} />
      </Address>
    </Form>
  );
}`,key:`address-field.code.places-only`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.placesOnly,of:J}),(0,j.jsx)(h,{id:`code-only`,code:{ja:`import { Form } from "./ui/form";
import { PostalCodeField } from "./ui/postal-code-field";

const nothing = () => undefined;

export function CodeOnly() {
  return (
    <Form onFormSubmit={nothing}>
      <PostalCodeField />
    </Form>
  );
}`,zh:`import { Form } from "./ui/form";
import { PostalCodeField } from "./ui/postal-code-field";

const nothing = () => undefined;

export function CodeOnly() {
  return (
    <Form onFormSubmit={nothing}>
      <PostalCodeField />
    </Form>
  );
}`,en:`import { Form } from "./ui/form";
import { PostalCodeField } from "./ui/postal-code-field";

const nothing = () => undefined;

export function CodeOnly() {
  return (
    <Form onFormSubmit={nothing}>
      <PostalCodeField />
    </Form>
  );
}`,key:`address-field.code.code-only`},needs:{parts:[`form`],packages:[]},title:e.codeOnly,of:Y}),(0,j.jsx)(h,{id:`own-service`,code:{ja:`import { type AddressPlace, type AddressSource } from "./ui/address";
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
}`,zh:`import { type AddressPlace, type AddressSource } from "./ui/address";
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
}`,en:`import { type AddressPlace, type AddressSource } from "./ui/address";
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
}`,key:`address-field.code.own-service`},needs:{parts:[`form`],packages:[]},title:e.service,note:e.serviceNote,of:Q}),(0,j.jsx)(h,{id:`delivery`,code:{ja:`import { useState } from "react";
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
  const [name, setName] = useState("佐藤 葵");
  const [address, setAddress] = useState(emptyAddress);
  const lines = addressLines(japan, address);
  return (
    <Form
      onFormSubmit={() => new Promise((done) => setTimeout(done, 700))}
      style={{ width: 440 }}
    >
      <div style={{ display: "grid", gap: 36 }}>
        <Field>
          <FieldLabel>受取人氏名</FieldLabel>
          <Input
            autoComplete="shipping name"
            value={name}
            onValueChange={setName}
          />
        </Field>
        <AddressField
          label="配送先住所"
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
            宛名表記
          </span>
          {lines.length === 0 ? (
            <span style={{ color: "var(--color-text-3)" }}>
              住所が未入力です
            </span>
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
          配送先を保存
        </FormSubmit>
      </div>
    </Form>
  );
}`,zh:`import { useState } from "react";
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
  const [name, setName] = useState("林知夏");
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
          label="收货地址"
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
            邮寄地址预览
          </span>
          {lines.length === 0 ? (
            <span style={{ color: "var(--color-text-3)" }}>尚未填写地址</span>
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
          保存收货地址
        </FormSubmit>
      </div>
    </Form>
  );
}`,en:`import { useState } from "react";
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
  const [name, setName] = useState("Claire Bennett");
  const [address, setAddress] = useState(emptyAddress);
  const lines = addressLines(japan, address);
  return (
    <Form
      onFormSubmit={() => new Promise((done) => setTimeout(done, 700))}
      style={{ width: 440 }}
    >
      <div style={{ display: "grid", gap: 36 }}>
        <Field>
          <FieldLabel>Recipient name</FieldLabel>
          <Input
            autoComplete="shipping name"
            value={name}
            onValueChange={setName}
          />
        </Field>
        <AddressField
          label="Delivery address"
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
            Envelope preview
          </span>
          {lines.length === 0 ? (
            <span style={{ color: "var(--color-text-3)" }}>
              No address entered yet
            </span>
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
          Save delivery address
        </FormSubmit>
      </div>
    </Form>
  );
}`,key:`address-field.code.delivery`},needs:{parts:[`address-files`,`form`],packages:[]},title:e.scene,of:$}),(0,j.jsxs)(d,{title:e.advice,children:[(0,j.jsx)(o,{note:e.adviceDo,children:(0,j.jsx)(k,{style:{width:`100%`},children:(0,j.jsx)(w,{country:C,source:P,defaultValue:{...L,building:``}})})}),(0,j.jsx)(n,{note:e.adviceDont,children:(0,j.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`,width:`100%`},children:[(0,j.jsx)(l,{label:e.prefecture,placeholder:e.prefecture,value:void 0,options:[{value:`tokyo`,label:`東京都`}],onValueChange:I}),(0,j.jsx)(l,{label:e.city,placeholder:e.city,value:void 0,options:[{value:`shibuya`,label:`渋谷区`}],onValueChange:I}),(0,j.jsx)(l,{label:e.town,placeholder:e.town,value:void 0,options:[{value:`jingumae`,label:`神宮前`}],onValueChange:I}),(0,j.jsx)(f,{"aria-label":`1-2-3`,placeholder:`1-2-3`})]})}),(0,j.jsx)(o,{note:e.adviceDoCode,children:(0,j.jsx)(k,{onFormSubmit:I,children:(0,j.jsx)(g,{description:e.codeHint})})}),(0,j.jsx)(n,{note:e.adviceDontCode,children:(0,j.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`72px 80px auto`,gap:`var(--space-4)`},children:[(0,j.jsx)(f,{"aria-label":e.code,placeholder:`150`}),(0,j.jsx)(f,{"aria-label":e.code,placeholder:`0001`}),(0,j.jsx)(s,{tone:`secondary`,children:e.lookUp})]})})]})]})}export{ee as default,M as meta,N as texts};