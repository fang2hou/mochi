import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Ao as t,Bo as n,En as r,Fd as i,Gn as a,Is as o,Kd as s,Kn as c,Mo as ee,Ps as te,Qu as ne,Vl as l,Wd as u,Wl as re,Wn as ie,Xi as ae,Yi as oe,Yr as se,Yt as ce,ao as le,b as d,bo as ue,eu as f,fn as de,ia as fe,lo as pe,mn as me,oo as he,qt as ge,ro as _e,tu as ve,uo as ye,uu as p,x as m,xa as be,yd as xe,zs as Se}from"./index-BuHgqjt0.js";import{t as h}from"./file-search-CRXtu6ls.js";import{t as Ce}from"./messages-square-M8Cy1naM.js";import{f as we,m as Te,t as Ee}from"./proposed-change-DF89T9F6.js";import{n as De,r as Oe}from"./terminal-knuyGjiL.js";import{t as ke}from"./action-bar--8qk5ssB.js";import{r as Ae}from"./change-in-text-mkl1wnYm.js";import{n as je,t as Me}from"./chat-thread-Dqx7I-P9.js";import{n as Ne}from"./code-block-CSwYpS0d.js";import{i as g,n as _,r as Pe,t as Fe}from"./code-changes-BG4WG9Dq.js";import{n as Ie,t as Le}from"./file-changes-CFQ5l3Kc.js";import{n as Re}from"./page-B6sxAtDI.js";import{i as ze,n as Be,t as Ve}from"./page-header-BS1OEyGH.js";import{t as He}from"./plan-yTRD862x.js";import{n as Ue,r as We,t as Ge}from"./resizable-Cdxe9Tat.js";import{t as Ke}from"./toggle-B6NxAwDy.js";var v={name:`columns-2`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M12 3v18`,key:`108xh3`}]],aliases:[`columns`]};v.node;var qe=u(v),y={name:`panel-right`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M15 3v18`,key:`14nvp0`}]]};y.node;var Je=u(y),Ye={name:`text-wrap`,size:24,node:[[`path`,{d:`m16 16-3 3 3 3`,key:`117b85`}],[`path`,{d:`M3 12h14.5a1 1 0 0 1 0 7H13`,key:`18xa6z`}],[`path`,{d:`M3 19h6`,key:`1ygdsz`}],[`path`,{d:`M3 5h18`,key:`1u36vt`}]],aliases:[`wrap-text`]};Ye.node;var Xe=u(Ye),b=e(s(),1),x=p(),Ze={title:{ja:`エージェントとコードを修正`,zh:`协作改代码`,en:`Coding with an agent`},group:`screens`,topic:`assisted`},Qe=ae({ja:{example:`割引の計算を直してコミットする`,exampleReviewing:`変更をひとつずつ確認する`,project:`宿泊予約サイト`,wish:`3泊の会員割引が、フロントの領収書より2円多くなっています。¥4,443ではなく¥4,441になるように直してください。`,plan:[`端数を処理している箇所を探す`,`滞在の合計で1回だけ端数を処理する`,`領収書の金額でテストする`,`料金表と説明をそろえる`],steps:{read:`price.ts を読みました`,find:`「discount」を検索し、4つのファイルで見つけました`,round:`price.ts の端数処理を直しました`,check:`テストの期待値を領収書の金額にしました`,fail:`テストを実行し、1件失敗しました`,again:`price.ts を切り捨てに直しました`,cases:`1泊から3泊までのテストを追加しました`,pass:`テストを実行し、すべて成功しました`,row:`料金表に割引の行を追加しました`,columns:`料金表の列を2つに戻しました`,note:`README の説明を直しました`},doing:{read:`price.ts を読んでいます`,find:`「discount」を検索しています`,round:`price.ts を直しています`,check:`テストの期待値を直しています`,fail:`テストを実行しています`,again:`price.ts をもう一度直しています`,cases:`テストを追加しています`,pass:`テストを実行しています`,row:`料金表を直しています`,columns:`料金表の列を直しています`,note:`README を直しています`},byHand:{fail:`手計算で確かめると、まだ1円多くなります`,pass:`手計算で、領収書の金額と一致しました`},running:`作業しています`,ran:e=>`${e}個の手順を完了しました`,step:e=>`手順${e}`,changes:{round:{label:`端数処理を1回にまとめる`,reason:`1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。`,first:`合計に対して1回だけ四捨五入します。`,outcome:`3泊で¥4,442になり、テストに失敗しました`,outcomeByHand:`3泊で¥4,442になり、まだ1円多くなります`,redone:`関数を分けず、合計の計算と同じ場所で切り捨てます。`},check:{label:`テストの期待値`,reason:`このテストは、誤った計算の結果をそのまま正しい金額としていました。`},cases:{label:`1泊から3泊までのテスト`,reason:`泊数が変わっても、領収書と1円単位で一致することを確かめます。`,redone:`長い滞在でもずれないことを、7泊の場合も加えて確かめます。`},row:{label:`割引の行`,reason:`1泊ごとの割引はなくなったので、合計の上に1行で表示します。`,redone:`割引率も、行の名前に入れました。`},columns:{label:`料金表の列の幅`,reason:`割引の列がなくなったので、残りの2列に合わせました。`},note:{label:`README の説明`,reason:`1泊ごとに端数を処理する、と書かれたままになっていました。`}},leave:`price.test.ts のテストを実行してもよいですか？`,answer:`6件の変更ができました。3泊の割引は¥4,441になり、領収書と一致します。`,answerByHand:`6件の変更ができました。3泊の割引は¥4,441になる計算ですが、テストは実行していません。`,chat:`エージェント`,askAgent:`エージェントに頼む`,placeholder:`直したいことを入力`,onlyHere:`変更を1件選び、「別の案を頼む」から伝えると、そこだけを直します。`,asked:(e,t)=>`${e}：${t}`,redone:`直しました。コードで確かめてください。`,files:`ファイル`,changed:`変更`,all:`すべて`,nothing:`変更はまだありません`,beside:`左右に並べる`,wrap:`長い行を折り返す`,takeFile:`このファイルを反映`,follow:`作業中の箇所へ`,needsLeave:`テストの実行に許可が必要です`,open:e=>`提案 ${e}件`,leaveAll:`すべて元のまま`,toSummary:`まとめを見る`,terminal:`テスト`,closeTerminal:`テストの結果を閉じる`,runs:(e,t)=>`${e}回目 ${t?`失敗`:`成功`}`,done:(e,t)=>t===0?`${e}件の変更を反映しました。`:`${e}件を反映し、${t}件は元のままです。`,unchanged:`コードは元のままです。`,filesName:`ファイル`,linesName:`行`,testsName:`テスト`,untested:`未実行`,testsBefore:e=>`確認の前に、${e}件すべて成功`,retest:{doing:`反映した内容でテストを実行しています`,done:e=>e===0?`反映した内容でテストを実行し、すべて成功しました`:`反映した内容でテストを実行し、${e}件失敗しました`},message:`コミットメッセージ`,commitText:`会員割引の端数処理を1回にまとめる

1泊ごとの四捨五入をやめ、滞在の合計から1回だけ切り捨てる。`,commit:`コミット`,mend:`直してもらう`,commitAnyway:`このままコミット`,wouldPass:e=>`${e.map(e=>`「${e}」`).join(`と`)}を提案どおりにすれば、テストは成功します。`,mending:{doing:e=>`${e.map(e=>`「${e}」`).join(`と`)}を直しています`,done:e=>`${e.map(e=>`「${e}」`).join(`と`)}を直しました`},committed:`コミットしました`,close:`閉じる`},zh:{example:`修好折扣计算并提交`,exampleReviewing:`逐处查看修改`,project:`民宿预订网站`,wish:`住 3 晚时，会员折扣比前台收据多 2 分钱。应该是 ¥44.41，现在是 ¥44.43，请修一下。`,plan:[`找到处理小数的地方`,`只在合计上取整一次`,`用收据上的金额测试`,`同步价格表和说明`],steps:{read:`读完 price.ts`,find:`搜索“discount”，在 4 个文件中找到`,round:`改了 price.ts 的取整方式`,check:`把测试的预期值改为收据金额`,fail:`运行测试，1 项失败`,again:`把 price.ts 改为向下取整`,cases:`补充住 1 至 3 晚的测试`,pass:`运行测试，全部通过`,row:`在价格表里加了折扣行`,columns:`把价格表改回两列`,note:`更新了 README 的说明`},doing:{read:`正在读 price.ts`,find:`正在搜索“discount”`,round:`正在修改 price.ts`,check:`正在修改测试的预期值`,fail:`正在运行测试`,again:`正在再次修改 price.ts`,cases:`正在补充测试`,pass:`正在运行测试`,row:`正在修改价格表`,columns:`正在调整价格表的列`,note:`正在更新 README`},byHand:{fail:`手动核算后，仍然多 1 分钱`,pass:`手动核算，与收据金额一致`},running:`正在处理`,ran:e=>`已完成 ${e} 个步骤`,step:e=>`步骤 ${e}`,changes:{round:{label:`只取整一次`,reason:`原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。`,first:`只对合计四舍五入一次。`,outcome:`住 3 晚得到 ¥44.42，测试没有通过`,outcomeByHand:`住 3 晚得到 ¥44.42，仍然多 1 分钱`,redone:`不再单独写函数，直接在计算合计的地方取整。`},check:{label:`测试的预期值`,reason:`这项测试原来把算错的结果当成了正确金额。`},cases:{label:`住 1 至 3 晚的测试`,reason:`确认不管住几晚，金额都和收据分毫不差。`,redone:`加上住 7 晚的情况，确认住得久也不会有偏差。`},row:{label:`折扣行`,reason:`已经没有每晚的折扣，改为在合计上方用一行显示。`,redone:`行名里也写上了折扣比例。`},columns:{label:`价格表的列宽`,reason:`折扣列已经去掉，改为适合剩下的两列。`},note:{label:`README 的说明`,reason:`这里还写着每晚各自取整。`}},leave:`可以运行 price.test.ts 里的测试吗？`,answer:`共有 6 处修改。住 3 晚的折扣现在是 ¥44.41，与收据一致。`,answerByHand:`共有 6 处修改。按计算，住 3 晚的折扣是 ¥44.41，但还没有运行测试。`,chat:`智能体`,askAgent:`让智能体修改`,placeholder:`想改什么？`,onlyHere:`选中一处修改，点“换一种写法”告诉我，我就只改那里。`,asked:(e,t)=>`${e}：${t}`,redone:`改好了，请在代码里看看。`,files:`文件`,changed:`有修改`,all:`全部`,nothing:`还没有修改`,beside:`左右对照`,wrap:`长行自动换行`,takeFile:`采纳此文件`,follow:`回到正在改的地方`,needsLeave:`运行测试需要你的许可`,open:e=>`${e} 条建议`,leaveAll:`全部保留原样`,toSummary:`查看汇总`,terminal:`测试`,closeTerminal:`关闭测试结果`,runs:(e,t)=>`第 ${e} 次 ${t?`失败`:`通过`}`,done:(e,t)=>t===0?`已采纳 ${e} 处修改。`:`已采纳 ${e} 处，${t} 处保留原样。`,unchanged:`代码保持原样。`,filesName:`文件`,linesName:`行`,testsName:`测试`,untested:`未运行`,testsBefore:e=>`审阅前 ${e} 项全部通过`,retest:{doing:`正在按采纳的内容重新运行测试`,done:e=>e===0?`按采纳的内容重新运行了测试，全部通过`:`按采纳的内容重新运行了测试，${e} 项失败`},message:`提交说明`,commitText:`会员折扣只取整一次

不再按每晚四舍五入，改为对整段入住的合计舍去零头。`,commit:`提交`,mend:`帮我修好`,commitAnyway:`仍然提交`,wouldPass:e=>`${e.map(e=>`“${e}”`).join(`和`)}照我的建议修改，测试就能通过。`,mending:{doing:e=>`正在修改${e.map(e=>`“${e}”`).join(`和`)}`,done:e=>`改好了${e.map(e=>`“${e}”`).join(`和`)}`},committed:`已提交`,close:`关闭`},en:{example:`Fix a discount and commit it`,exampleReviewing:`Going through the changes`,project:`Guesthouse booking`,wish:`On a 3-night stay, the member discount is 2 cents more than on the front desk receipt. It should be $44.41, not $44.43. Please fix it.`,plan:[`Find where the discount is rounded`,`Round once, for the whole stay`,`Test it with the amounts on the receipt`,`Update the price table and the docs`],steps:{read:`Read price.ts`,find:`Searched for “discount” and found it in 4 files`,round:`Changed the rounding in price.ts`,check:`Set the expected amount to the one on the receipt`,fail:`Ran the tests, 1 failed`,again:`Changed price.ts to round down`,cases:`Added a test for 1 to 3 nights`,pass:`Ran the tests, all passed`,row:`Added a discount row to the price table`,columns:`Set the price table back to two columns`,note:`Updated the README`},doing:{read:`Reading price.ts`,find:`Searching for “discount”`,round:`Editing price.ts`,check:`Editing the expected amount`,fail:`Running the tests`,again:`Editing price.ts again`,cases:`Adding a test`,pass:`Running the tests`,row:`Editing the price table`,columns:`Editing the columns of the price table`,note:`Editing the README`},byHand:{fail:`Worked it out by hand, still 1 cent too much`,pass:`Worked it out by hand, same as the receipt`},running:`Working on it`,ran:e=>`Finished ${e} steps`,step:e=>`Step ${e}`,changes:{round:{label:`Round once`,reason:`Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.`,first:`Rounds the total once, to the nearest cent.`,outcome:`Gives $44.42 for 3 nights, and the test failed`,outcomeByHand:`Gives $44.42 for 3 nights, still 1 cent too much`,redone:`Rounds down right where the total is worked out, without a function of its own.`},check:{label:`Expected amount`,reason:`This test took the wrong result for the right amount.`},cases:{label:`Test for 1 to 3 nights`,reason:`Makes sure the discount matches the receipt to the cent, however many nights.`,redone:`Also covers 7 nights, so longer stays are checked too.`},row:{label:`Discount row`,reason:`There is no discount per night any more, so it gets one row above the total.`,redone:`The row now says how many percent it is.`},columns:{label:`Column widths`,reason:`The discount column is gone, so this fits the two that are left.`},note:{label:`README`,reason:`It still said that every night is rounded on its own.`}},leave:`May I run the tests in price.test.ts?`,answer:`There are 6 changes. The discount for 3 nights is now $44.41, the same as on the receipt.`,answerByHand:`There are 6 changes. By my calculation the discount for 3 nights is now $44.41, but I haven’t run the tests.`,chat:`Agent`,askAgent:`Ask the agent`,placeholder:`What should change?`,onlyHere:`Pick a change and choose “Ask for another version”, and I’ll redo just that one.`,asked:(e,t)=>`${e}: ${t}`,redone:`Done. Have a look at it in the code.`,files:`Files`,changed:`Changed`,all:`All`,nothing:`No changes yet`,beside:`Show side by side`,wrap:`Wrap long lines`,takeFile:`Accept file`,follow:`Go to current edit`,needsLeave:`The agent needs your OK to run the tests`,open:e=>e===1?`1 suggestion`:`${e} suggestions`,leaveAll:`Keep all as is`,toSummary:`Show summary`,terminal:`Tests`,closeTerminal:`Close test results`,runs:(e,t)=>`Run ${e} ${t?`failed`:`passed`}`,done:(e,t)=>t===0?`${e} ${e===1?`change`:`changes`} made.`:`${e} ${e===1?`change`:`changes`} made, ${t} left as it was.`,unchanged:`The code is as it was.`,filesName:`Files`,linesName:`Lines`,testsName:`Tests`,untested:`Not run`,testsBefore:e=>`All ${e} passed before your review`,retest:{doing:`Running the tests on what you accepted`,done:e=>e===0?`Ran the tests on what you accepted, all passed`:`Ran the tests on what you accepted, ${e} failed`},message:`Commit message`,commitText:`Round the member discount once

Round the total of the stay down instead of rounding every night.`,commit:`Commit`,mend:`Fix it for me`,commitAnyway:`Commit anyway`,wouldPass:e=>` With ${e.map(e=>`“${e}”`).join(` and `)} the way I suggested, the tests would pass.`,mending:{doing:e=>`Fixing ${e.map(e=>`“${e}”`).join(` and `)}`,done:e=>`Fixed ${e.map(e=>`“${e}”`).join(` and `)}`},committed:`Committed`,close:`Close`}},`coding-with-agent.texts`),$e={"README.md":`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
`,"package.json":`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
`,"src/booking-page.tsx":`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
`,"src/dates.ts":`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
`,"src/price-summary.css":`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
`,"src/price-summary.tsx":`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
`,"src/price.test.ts":`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
`,"src/price.ts":`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
`,"src/rates.ts":`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
`},S=e=>$e[e]??``,et=`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
`,C=(e,t)=>`${e}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = ${t};
`,tt=e=>`const discountOn = (amount: number) =>
  Math.${e}((amount * memberPercent) / 100);

`,nt=e=>`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
${e}});

`,rt=`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
`,w=e=>`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>${e}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
`,T=(e,...t)=>t.flatMap(([t,n])=>g(S(e),t,n)??[]),it=`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
`,at=`  readonly date: string;
  readonly amount: number;
`,ot=e=>T(`src/price.ts`,[et,C(tt(e),`stay.isMember ? discountOn(subtotal) : 0`)],[it,at]),E=`test("keeps half of it in the last week", () => {
`,st=`      <div className="price-summary__row price-summary__total">
`,ct=`${(e=>`      {price.nights.map(({ ${e} }) => (\n`)(`date, amount, discount`)}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
${rt}`,D=ct.replace(rt,``).replace(`date, amount, discount`,`date, amount`),O={round:{path:`src/price.ts`,edits:ot(`floor`),redone:T(`src/price.ts`,[et,C(``,`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0`)],[it,at])},check:{path:`src/price.test.ts`,edits:T(`src/price.test.ts`,[`  expect(priceOf(member).discount).toBe(4443);
`,`  expect(priceOf(member).discount).toBe(4441);
`])},cases:{path:`src/price.test.ts`,edits:T(`src/price.test.ts`,[E,nt(``)+E]),redone:T(`src/price.test.ts`,[E,nt(`  expect(discountUntil("2027-03-15")).toBe(11122);
`)+E])},row:{path:`src/price-summary.tsx`,edits:T(`src/price-summary.tsx`,[st,w(`Member discount`)],[ct,D]),redone:T(`src/price-summary.tsx`,[st,w(`Member discount (15%)`)],[ct,D])},columns:{path:`src/price-summary.css`,edits:T(`src/price-summary.css`,[`  grid-template-columns: 1fr 6rem 5rem;
`,`  grid-template-columns: 1fr 6rem;
`])},note:{path:`README.md`,edits:T(`README.md`,[`Members get 15% off. The discount is rounded for every night.
`,`Members get 15% off. The discount of a stay is rounded down once.
`])}},k=[`round`,`check`,`cases`,`row`,`columns`,`note`],lt=[[`check`],[`round`],[`cases`],[`check`,`round`],[`check`,`cases`],[`round`,`cases`],[`check`,`round`,`cases`]],ut=[[`read`,`find`],[`round`],[`check`,`fail`,`again`,`cases`,`pass`],[`row`,`columns`,`note`]],dt={round:`round`,again:`round`,check:`check`,cases:`cases`,row:`row`,columns:`columns`,note:`note`},ft={round:`again`,check:`check`,cases:`cases`,row:`row`,columns:`columns`,note:`note`},pt={read:h,find:h,fail:Oe,pass:Oe},mt=(e,t)=>{let n=g(S(e),t,``);return n&&[n.line,n.line+n.remove-1]},ht=`bun test price`,A={round:Math.round,floor:Math.floor,ceil:Math.ceil,trunc:Math.trunc},gt=e=>{let t=[];for(let n=Date.parse(`2027-03-08`);n<Date.parse(e);n+=864e5)t.push([5,6].includes(new Date(n).getUTCDay())?12400:9870);return t};function _t(e,t){let n=Number(/memberPercent = (\d+)/.exec(e)?.[1]??15),r=A[/Math\.(\w+)\(\(\w+ \* memberPercent/.exec(e)?.[1]??`floor`]??Math.floor,i=e=>e.reduce((e,t)=>e+t,0),a=e=>r(e*n/100),o=t=>{let n=gt(t);return e.includes(`return { date, amount, discount }`)?i(n.map(a)):a(i(n))},s=e=>{if(e.includes(`refundOf`))return 14805;if(e.includes(`.total`))return 29610;let[,t=`2027-03-11`]=/Until\("(.+?)"\)/.exec(e)??[];return o(t)},c=[];for(let[e,n]of t.split(`
`).entries()){let t=/^test\("(.+?)"/.exec(n)?.[1],r=/\.toBe\((\d+)\)/.exec(n)?.[1],i=c.at(-1);if(t!==void 0)c.push({name:t,begins:e});else if(r!==void 0&&i&&!i.failed){let t=s(n);t!==Number(r)&&c.splice(-1,1,{...i,failed:{at:e,received:t}})}}return c}var j=e=>e.filter(({failed:e})=>e!==void 0).length,vt=[`0.38`,`0.61`,`0.11`,`0.07`];function M(e,t){let n=t.split(`
`),r=e.flatMap(({name:e,begins:t,failed:r},i)=>{let a=`${e} [${vt[i]??`0.05`}ms]`;if(r===void 0)return`✓ ${a}`;let{at:o,received:s}=r,c=n[o]??``;return[...n.slice(t,o+1).map((e,n)=>`${t+n+1} | ${e}`),` `.repeat(`${o+1} | `.length+c.indexOf(`toBe`))+`^`,`error: expect(received).toBe(expected)`,``,`Expected: ${/toBe\((\d+)/.exec(c)?.[1]}`,`Received: ${s}`,``,`✗ ${a}`]}),i=j(e);return[`bun test v1.5.0`,``,`src/price.test.ts:`,...r,``,` ${e.length-i} pass`,` ${i} fail`,`Ran ${e.length} tests across 1 file. [14.00ms]`,``].join(`
`)}var N=/(\/\/.*|\/\*.*?\*\/|^#.*)|("(?:[^"\\]|\\.)*")|\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\b|\b(\d+(?:\.\d+)?(?:rem|px)?)\b|(<\/?[A-Za-z][\w.]*|^\.[\w-]+|^ {2}[a-z-]+(?=:))/g,yt=[`comment`,`string`,`keyword`,`constant`,`name`],bt=e=>e.split(`
`).map(e=>{let t=[],n=0;for(let r of e.matchAll(N)){r.index>n&&t.push({text:e.slice(n,r.index)});let i=yt[r.slice(1).findIndex(e=>e!==void 0)];t.push({text:r[0],kind:i}),n=r.index+r[0].length}return[...t,{text:e.slice(n)}]}),P=e=>new Promise(t=>setTimeout(t,e)),F=({state:e})=>e===`open`,xt=({state:e})=>e===`taken`,I=(e,t)=>_(S(e),t.filter(t=>t.path===e)),St=e=>Object.keys($e).map(t=>I(t,e)).join(`
`),Ct=e=>{let t=I(`src/price.test.ts`,e),n=_t(I(`src/price.ts`,e),t);return{results:n,output:M(n,t)}},wt=(e,t)=>t.map(t=>e.includes(t.id)?{...t,state:`taken`,edits:O[t.id].edits}:t),Tt=e=>lt.find(t=>j(Ct(wt(t,e)).results)===0)??[],Et=e=>e.split(`/`).at(-1)??e;function Dt(e){let[t,n]=(0,b.useState)(1200);return(0,b.useLayoutEffect)(()=>{let t=e.current;if(t===null)return;n(t.clientWidth);let r=new ResizeObserver(()=>n(t.clientWidth));return r.observe(t),()=>r.disconnect()},[e]),t}function L({reviewed:e=!1}){let s=oe(Qe),u=(0,b.useRef)(null),ae=Dt(u),d=ae<720,p=ae>=1020,[m,h]=(0,b.useState)(()=>{let t=s.changes,n={edits:ot(`round`),reason:t.round.first,outcome:t.round.outcome};return e?k.map(e=>({id:e,path:O[e].path,edits:O[e].edits,reason:t[e].reason,state:`open`,working:!1,earlier:e===`round`?[n]:[]})):[]}),[g,_]=(0,b.useState)([]),[v,y]=(0,b.useState)(e?`round`:void 0),[Ye,Ze]=(0,b.useState)(),[C,tt]=(0,b.useState)(e?ut.flat().map(e=>({id:e,state:e===`fail`?`failed`:`done`})):[]),[nt,w]=(0,b.useState)(),[T,it]=(0,b.useState)(!e),[at,E]=(0,b.useState)(e?[{id:`wish`,kind:`user`,text:s.wish},{id:`run`,kind:`run`},{id:`answer`,kind:`answer`}]:[]),[st,ct]=(0,b.useState)(e?``:s.wish),[D,lt]=(0,b.useState)(e?`review`:`calm`),[A,gt]=(0,b.useState)(!1),[_t,vt]=(0,b.useState)(!0),[M,N]=(0,b.useState)(`src/price.ts`),[yt,I]=(0,b.useState)(),[L,R]=(0,b.useState)(),[Ot,kt]=(0,b.useState)(!0),[At,jt]=(0,b.useState)(e?`changed`:`all`),[Mt,Nt]=(0,b.useState)(!1),[Pt,Ft]=(0,b.useState)(!1),[z,B]=(0,b.useState)(`chat`),[It,Lt]=(0,b.useState)(!0),[Rt,V]=(0,b.useState)(!1),[zt,Bt]=(0,b.useState)(!1),[H,Vt]=(0,b.useState)(()=>e?[m.slice(0,2).map(e=>({...e,edits:e.earlier[0]?.edits??e.edits})),m].map((e,t)=>({id:t+1,...Ct(e)})):[]),[Ht,Ut]=(0,b.useState)(H.length),[Wt,Gt]=(0,b.useState)(H.at(-1)?.output??``),[Kt,U]=(0,b.useState)(!1),[qt,Jt]=(0,b.useState)(s.commitText),[W,Yt]=(0,b.useState)(!1),G=(0,b.useRef)({changes:m,follows:Ot});(0,b.useEffect)(()=>{G.current={changes:m,follows:Ot}},[m,Ot]);let Xt=(0,b.useRef)(void 0),Zt=(0,b.useRef)(e?{code:St(m),isBefore:!0}:void 0),K=(0,b.useRef)(0),Qt=(0,b.useRef)(null),$t=(0,b.useRef)(H.length),en=(0,b.useRef)({filesAreShown:It,side:z}),tn=(0,b.useRef)(null),nn=(0,b.useRef)(M);(0,b.useLayoutEffect)(()=>{let e=nn.current!==M;nn.current=M,e&&v===void 0&&L===void 0&&tn.current?.scrollTo({top:0,behavior:`instant`})},[M,v,L]);let q=at.at(-1);(0,b.useEffect)(()=>{q&&[`answer`,`again`,`mend`,`done`].includes(q.kind)&&Qt.current?.scrollToEnd()},[q]);let rn=p?It:z===`files`,an=p?z!==void 0:z===`chat`,on=m.filter(F),J=on.filter(({working:e})=>!e).toSorted((e,t)=>k.indexOf(e.id)-k.indexOf(t.id)),Y=D===`review`,sn=q?.kind===`mend`&&q.state===`running`,X=e=>E(t=>[...t,e]),cn=e=>E(t=>t.map(t=>t.id===e.id?e:t)),ln=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,...t}:n)),un=(e,t,n)=>{G.current.follows&&(N(e),y(t),R(n))},Z=async(e,t,n)=>{let r=Date.now();tt(t=>[...t.filter(t=>t.id!==e),{id:e,state:`running`}]),await n?.(),await P(Math.max(0,t-(Date.now()-r))),tt(t=>t.map(t=>t.id===e?{...t,state:e===`fail`?`failed`:`done`}:t))},dn=async(e,t)=>{let{path:n}=O[e],r=G.current.changes.find(t=>t.id===e),i={id:e,path:n,state:`open`,working:!0,earlier:r===void 0?[]:[...r.earlier,{edits:r.edits,reason:r.reason,outcome:r.outcome}],...t};jt(`changed`),un(n,e);for(let[n,a]of t.edits.entries()){let o=a.add.split(`
`).slice(0,-1);for(let a of r===void 0?o.keys():[o.length]){let r=t.edits.flatMap((e,t)=>t<n?e:t===n?{...e,add:`${o.slice(0,a+1).join(`
`)}\n`}:[]);h(t=>[...t.filter(t=>t.id!==e),{...i,edits:r}]),await P(90)}}ln(e,{edits:t.edits}),await P(500),ln(e,{working:!1})},fn=async(e=()=>!0)=>{let{results:t,output:n}=Ct(G.current.changes),r=++$t.current;Vt(e=>[...e,{id:r,results:t,output:n}]),Ut(r),Gt(``),U(!0);let i=n.split(`
`);for(let t of i.keys()){if(!e())break;Gt(i.slice(0,t+1).join(`
`)),await P(70)}return e()?j(t):(Vt(e=>e.filter(e=>e.id!==r)),U(!1),0)},pn=async()=>{lt(`running`),X({id:`run`,kind:`run`}),await P(700),await Z(`read`,1400,()=>un(`src/price.ts`,void 0,mt(`src/price.ts`,et))),await Z(`find`,1100,()=>un(`src/price-summary.tsx`,void 0,mt(`src/price-summary.tsx`,rt))),await Z(`round`,1600,()=>dn(`round`,{edits:ot(`round`),reason:s.changes.round.first})),await Z(`check`,900,()=>dn(`check`,{edits:O.check.edits,reason:s.changes.check.reason})),tt(e=>[...e,{id:`fail`,state:`waiting`}]),gt(!0);let e=await new Promise(e=>{Xt.current=e});vt(e),await P(700),gt(!1),await Z(`fail`,1500,e?async()=>void await fn():void 0),await Z(`again`,2300,async()=>{await P(900);let t=e?s.changes.round.outcome:s.changes.round.outcomeByHand;return G.current={...G.current,changes:G.current.changes.map(e=>e.id===`round`?{...e,outcome:t}:e)},dn(`round`,{edits:O.round.edits,reason:s.changes.round.reason})}),await Z(`cases`,1200,()=>dn(`cases`,{edits:O.cases.edits,reason:s.changes.cases.reason})),await Z(`pass`,1300,e?async()=>void await fn():void 0),await P(1200),U(!1);for(let e of[`row`,`columns`,`note`])await Z(e,900,()=>dn(e,{edits:O[e].edits,reason:s.changes[e].reason}));await P(0),e&&(Zt.current={code:St(G.current.changes),isBefore:!0}),lt(`review`),it(!1),R(void 0),N(`src/price.ts`),y(`round`),await P(400),X({id:`answer`,kind:`answer`})},Q=(e,t=m)=>{let n=t.find(t=>t.id===e);y(e),I(void 0),R(void 0),w(void 0),n!==void 0&&(N(n.path),d&&D===`review`&&U(!1))},mn=async(e,t=!1)=>{let n=++K.current,r=()=>K.current===n,i=St(e),a=Zt.current!==void 0&&e.some(xt)&&Zt.current.code!==i,o=0;if(a){let e={id:crypto.randomUUID(),kind:`again`,state:`running`,run:0,failures:o,isMended:t};if(X(e),await P(600),!r()||(o=await fn(r),!r())||(Zt.current={code:i,isBefore:!1},cn({...e,state:o===0?`done`:`failed`,run:$t.current,failures:o}),await P(900),!r()))return;o===0&&U(!1)}else if(!Rn&&(await P(2800),!r()))return;X({id:crypto.randomUUID(),kind:`done`,isRetested:Zt.current?.isBefore===!1,mends:o===0?[]:Tt(e)})},hn=()=>{K.current++,E(e=>e.filter(({kind:e})=>![`again`,`mend`,`done`].includes(e)))},gn=async e=>{let t=++K.current,n=wt(e,m),r={id:crypto.randomUUID(),kind:`mend`,state:`running`,changes:e};_([...g,m]),E(e=>[...e.filter(({kind:e})=>e!==`done`),r]),h(n.map(t=>e.includes(t.id)?{...t,state:`open`,working:!0}:t)),Q(e[0]),await P(1800),K.current===t&&(h(n),G.current={...G.current,changes:n},cn({...r,state:`done`}),await P(700),K.current===t&&await mn(n,!0))},$=(e,t,n)=>{let r=m.map(r=>e.includes(r.id)?{...r,state:t,edits:n??r.edits}:r);_([...g,m]),h(r),G.current={...G.current,changes:r},hn();let i=J.findIndex(({id:e})=>e===v),a=[...J.slice(i+1),...J.slice(0,i+1)].filter(({id:t})=>!e.includes(t));Q(a[0]?.id),a.length===0&&on.every(({working:e})=>!e)&&mn(r)},_n=e=>{let t=(sn?g.at(-1):void 0)??m;_(sn?g:[...g,m]),h(t.map(t=>t.id===e?{...t,state:`open`}:t)),hn(),Q(e)},vn=()=>{let e=g.at(-1);if(e===void 0||W)return;let t=e.find(({id:e,state:t})=>t===`open`&&m.some(t=>t.id===e&&!F(t)));_(g.slice(0,-1)),h(e),G.current={...G.current,changes:e},hn(),Q(t?.id,e),e.some(F)||mn(e)},yn=e=>{let t=J.findIndex(({id:e})=>e===v);Q(J[((t===-1&&e===-1?0:t)+e+J.length)%J.length]?.id)},bn=async(e,t)=>{let n=m.find(t=>t.id===e);if(n===void 0)return;let r=s.changes[n.id];X({id:crypto.randomUUID(),kind:`user`,text:s.asked(r.label,t)}),y(void 0),ln(n.id,{working:!0}),await P(1800),ln(n.id,{working:!1,edits:O[n.id].redone??n.edits,reason:`redone`in r?r.redone:n.reason,earlier:[...n.earlier,{edits:n.edits,reason:n.reason}]}),Q(e),X({id:crypto.randomUUID(),kind:`agent`,text:s.redone})},xn=e=>{ct(``),X({id:crypto.randomUUID(),kind:`user`,text:e}),D===`calm`?(V(!1),pn()):X({id:crypto.randomUUID(),kind:`agent`,text:s.onlyHere})},Sn=e=>{let t=H.find(t=>t.id===e);t!==void 0&&(Ut(e),Gt(t.output),U(!0))},Cn=e=>{if(kt(!1),V(!1),e===`fail`||e===`pass`){Sn(e===`fail`?1:2);return}let t=dt[e];if(t!==void 0)Q(t);else{y(void 0);let[t,n]=e===`read`?[`src/price.ts`,et]:[`src/price-summary.tsx`,rt];N(t),R(mt(t,n))}w(e)},wn=(e,t=!1)=>{let n=C.findIndex(t=>t.id===e);return s.step(n===-1||t?C.length:n+1)},Tn=()=>d?V(!0):B(`chat`),En=(e,t)=>{let n=e===`round`&&t===0?`round`:ft[e];it(!0),w(n),Tn()},Dn=({id:e,state:t})=>t===`waiting`?s.needsLeave:t===`running`?s.doing[e]:!_t&&(e===`fail`||e===`pass`)?s.byHand[e]:s.steps[e],On=e=>{let t=C.filter(({id:t})=>e.includes(t));return t.length===0?`waiting`:t.length===e.length&&t.every(({state:e})=>e===`done`||e===`failed`)?`done`:`running`},kn=m.filter(xt),An=m.filter(({state:e})=>e===`left`),jn=H.at(-1)?.results??[],Mn=e=>{let t=s.changes;return e.map(e=>t[e].label)},Nn=(e=>[...new Set(e.map(({path:e})=>e))].reduce((t,n)=>{let{added:r,removed:i}=Pe(S(n),e.filter(e=>e.path===n));return{added:t.added+r,removed:t.removed+i}},{added:0,removed:0}))(kn),Pn=[...new Set(k.map(e=>O[e].path))].filter(e=>m.some(t=>t.path===e)).map(e=>{let t=m.filter(t=>t.path===e);return{path:e,change:`edited`,...Pe(S(e),t),reviewed:Y&&!t.some(F)}}),Fn=Object.keys($e).toSorted((e,t)=>Number(e.includes(`/`))-Number(t.includes(`/`))).map(e=>Pn.find(t=>t.path===e)??{path:e,change:`unchanged`}),In=(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,minHeight:0,maxHeight:`100%`},children:[(0,x.jsx)(`div`,{style:{padding:`var(--space-5) 14px var(--space-3) 8px`},children:(0,x.jsx)(n,{fill:!0,size:`compact`,label:s.files,options:[{value:`changed`,label:s.changed},{value:`all`,label:s.all}],value:At,onValueChange:jt})}),(0,x.jsx)(ue,{style:{"--scroll-track-inset":`-8px`,flex:1,minHeight:0,marginInline:8},children:At===`changed`&&Pn.length===0?(0,x.jsx)(`p`,{style:{margin:0,padding:`var(--space-12) var(--space-5)`,color:`var(--color-text-3)`,fontSize:`var(--text-note)`,textAlign:`center`},children:s.nothing}):(0,x.jsx)(Le,{form:`plain`,title:s.files,files:At===`changed`?Pn:Fn,current:M,onOpenFile:e=>{kt(!1),Bt(!1),Q(void 0),N(e.path)},style:{paddingBlockEnd:`var(--space-8)`}})})]}),Ln=(0,x.jsx)(Me,{actionsRef:Qt,label:s.chat,openAt:`end`,style:{height:`100%`},streaming:D===`running`,footer:(0,x.jsx)(r,{value:st,onValueChange:ct,placeholder:s.placeholder,maxRows:5,working:D===`running`&&!A,onSend:xn}),children:at.map(e=>(0,x.jsx)(je,{message:e.id,startsTurn:e.kind===`user`,children:e.kind===`run`?(0,x.jsxs)(`div`,{style:{display:`grid`},children:[(0,x.jsx)(t,{open:D===`running`,children:(0,x.jsx)(ee,{children:(0,x.jsx)(He,{steps:ut.map((e,t)=>({id:`${t}`,text:s.plan[t]??``,state:On(e)})),style:{marginBlockEnd:`var(--space-6)`}})})}),(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`},children:[C.length>0&&(0,x.jsx)(ge,{runningLabel:s.running,doneLabel:s.ran(C.length),open:T,onOpenChange:it,steps:C.map(e=>({...e,text:Dn(e),icon:e.id in pt?pt[e.id]:Te,lit:nt===e.id,...e.state!==`waiting`&&{onPlace:()=>Cn(e.id)}}))}),A&&(0,x.jsx)(ie,{request:s.leave,hideReply:!0,allowAlways:!0,onDecide:e=>{Xt.current?.(e!==`refused`),V(!1)},children:(0,x.jsx)(Ne,{command:ht})})]})]}):e.kind===`answer`?(0,x.jsxs)(de,{from:`agent`,children:[(0,x.jsx)(me,{children:_t?s.answer:s.answerByHand}),(0,x.jsx)(Ee,{changes:k.flatMap(e=>{let t=m.find(t=>t.id===e);return t===void 0?[]:{id:e,label:s.changes[e].label,state:t.state,kind:e===`cases`?`new`:`both`}}),current:v,lit:Ye,onPlace:e=>{V(!1),Q(e)},onPoint:Ze,...!W&&{onUndo:_n}})]}):e.kind===`again`?(0,x.jsx)(ce,{icon:Oe,state:e.state,text:e.isMended?e.state===`running`?s.doing.pass:s.steps.pass:e.state===`running`?s.retest.doing:s.retest.done(e.failures),...e.state!==`running`&&{onPlace:()=>{V(!1),Sn(e.run)}}}):e.kind===`mend`?(0,x.jsx)(ce,{icon:Te,state:e.state,text:e.state===`running`?s.mending.doing(Mn(e.changes)):s.mending.done(Mn(e.changes)),onPlace:()=>{V(!1),Q(e.changes[0])}}):e.kind===`done`?(0,x.jsxs)(de,{from:`agent`,children:[(0,x.jsxs)(me,{children:[kn.length===0?s.unchanged:s.done(kn.length,An.length),e.mends.length>0&&s.wouldPass(Mn(e.mends))]}),kn.length>0&&(0,x.jsxs)(se,{outlined:!0,style:{display:`grid`,gap:`var(--space-7)`,padding:`var(--space-8)`},children:[(0,x.jsx)(c,{items:[[s.filesName,`${new Set(kn.map(({path:e})=>e)).size}`],[s.linesName,`+${Nn.added} −${Nn.removed}`],...e.isRetested?[]:[[s.testsName,_t?s.testsBefore(jn.length):s.untested]]]}),(0,x.jsx)(a,{"aria-label":s.message,minRows:3,value:qt,onValueChange:Jt,readOnly:W}),(0,x.jsxs)(`div`,{className:`ui-button-row`,style:{flexWrap:`wrap-reverse`},children:[(0,x.jsx)(f,{tone:W||e.mends.length>0?`quiet`:`primary`,disabled:W||qt.trim()===``,onClick:()=>Yt(!0),children:W?s.committed:e.mends.length>0?s.commitAnyway:s.commit}),e.mends.length>0&&!W&&(0,x.jsx)(f,{tone:`primary`,onClick:()=>void gn(e.mends),children:s.mend})]})]})]}):e.kind===`user`||e.kind===`agent`?(0,x.jsx)(de,{from:e.kind,children:(0,x.jsx)(me,{children:e.text})}):null},e.id))}),Rn=d?Rt:an,zn=C.at(-1),Bn=[{id:`ask`,isDue:D===`calm`&&!Rn,label:s.askAgent,icon:fe,does:Tn},{id:`asks`,isDue:A&&!Rn,label:s.needsLeave,icon:fe,does:Tn},{id:`follow`,isDue:D===`running`&&!A&&!Ot,label:s.follow,icon:Te,does:()=>{kt(!0);let e=zn&&dt[zn.id];e!==void 0&&Q(e)}},{id:`sum`,isDue:q?.kind===`done`&&!Rn,label:s.toSummary,icon:fe,does:Tn}],Vn=(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Ae,{showsKeys:!0,title:s.open(J.length),places:Y?J.map(({id:e})=>({id:e,label:s.changes[e].label})):[],working:Y&&on.length>J.length,current:v,onCurrentChange:Q,leaveAllLabel:s.leaveAll,onLeaveAll:()=>$(J.map(({id:e})=>e),`left`),onTakeAll:()=>$(J.map(({id:e})=>e),`taken`)}),Bn.map(({id:e,isDue:t,label:n,icon:r,does:i})=>(0,x.jsx)(ke,{open:t,style:{justifySelf:d?`end`:`center`},children:(0,x.jsx)(f,{tone:e===`follow`?`secondary`:`primary`,leading:(0,x.jsx)(l,{icon:r}),onClick:i,children:n})},e))]}),Hn=m.filter(e=>e.path===M),Un=Hn.filter(e=>F(e)&&!e.working),Wn=Pe(S(M),Hn),Gn=Et(M),Kn=e=>{Nt(e),e?(en.current={filesAreShown:It,side:z},p?Lt(!1):B(void 0)):(en.current.filesAreShown&&Lt(!0),z===void 0&&B(en.current.side))},qn=(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,height:`100%`},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-4)`,minHeight:32,padding:`var(--space-4) var(--space-5) var(--space-4) var(--space-8)`,borderBlockEnd:`1px solid var(--color-border)`},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,flex:1,alignItems:`center`,gap:`var(--space-6)`,minWidth:0},children:[rn&&!d?(0,x.jsx)(be,{label:M,align:`start`,children:(0,x.jsx)(`strong`,{style:{fontSize:`var(--text-note)`},children:Gn})}):(0,x.jsxs)(te,{open:zt,onOpenChange:Bt,children:[(0,x.jsx)(Se,{render:(0,x.jsx)(f,{tone:`plain`,size:`compact`,trailing:(0,x.jsx)(l,{icon:i,size:14}),style:{marginInlineStart:`calc(var(--space-6) * -1)`}}),children:Gn}),(0,x.jsx)(o,{align:`start`,"aria-label":s.files,children:(0,x.jsx)(`div`,{style:{display:`grid`,width:272,maxHeight:420},children:In})})]}),Hn.length>0&&(0,x.jsx)(Ie,{...Wn})]}),Y&&Un.length>1&&!d&&(0,x.jsx)(f,{tone:`quiet`,size:`compact`,onClick:()=>$(Un.map(({id:e})=>e),`taken`),children:s.takeFile}),!d&&(0,x.jsx)(Ke,{label:s.beside,tone:`plain`,size:`compact`,pressed:Mt,onPressedChange:Kn,children:(0,x.jsx)(l,{icon:qe})}),d?(0,x.jsx)(ve,{label:s.chat,size:`compact`,tone:`plain`,tooltipAlign:`end`,onClick:Tn,children:(0,x.jsx)(l,{icon:Ce})}):(0,x.jsx)(Ke,{label:s.wrap,tone:`plain`,size:`compact`,pressed:Pt,onPressedChange:Ft,children:(0,x.jsx)(l,{icon:Xe})})]}),(0,x.jsx)(ue,{viewportRef:tn,foot:Vn,style:{flex:1,minHeight:0},children:(0,x.jsx)(re,{value:M,animateHeight:!1,children:(0,x.jsx)(Fe,{label:M,code:S(M),changes:Hn.map(e=>({...e,step:d?void 0:wn(ft[e.id],e.working&&!Y),earlier:e.earlier.map((t,n)=>({...t,step:d?void 0:wn(n===0?e.id:`again`)}))})),view:Mt?`beside`:`stacked`,wrap:d||Pt,...!M.endsWith(`.md`)&&{highlight:bt},shownLines:L,current:v,onCurrentChange:e=>e===void 0?y(e):Q(e),attempt:yt,onAttemptChange:I,lit:Ye,onPoint:Ze,showsKeys:!0,onStep:En,...Y&&{onTake:(e,t)=>$([e],`taken`,t),onLeave:e=>$([e],`left`),onAskAgain:(e,t)=>void bn(e,t)},style:{padding:`var(--space-4) var(--space-4) var(--space-16)`}})})})]}),Jn=H.find(({id:e})=>e===Ht),Yn=(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,height:`100%`},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-4) var(--space-5) var(--space-4) var(--space-8)`},children:[(0,x.jsx)(`div`,{style:{flex:1,minWidth:0},children:H.length>1?(0,x.jsx)(n,{size:`compact`,label:s.terminal,options:H.slice(-3).map(({id:e,results:t})=>({value:`${e}`,label:s.runs(e,j(t)>0)})),value:`${Ht}`,onValueChange:e=>Sn(Number(e))}):(0,x.jsx)(`strong`,{style:{fontSize:`var(--text-note)`},children:s.terminal})}),(0,x.jsx)(ve,{label:s.closeTerminal,size:`compact`,tone:`plain`,onClick:()=>U(!1),children:(0,x.jsx)(l,{icon:ne})})]}),(0,x.jsx)(`div`,{style:{flex:1,minHeight:0},children:(0,x.jsx)(De,{form:`plain`,command:ht,output:Wt,state:Jn===void 0||Wt.length<Jn.output.length?`running`:j(Jn.results)>0?`failed`:`done`})})]}),Xn=(0,x.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,height:`100%`},children:(0,x.jsxs)(We,{orientation:`vertical`,style:{flex:1,minHeight:0},children:[(0,x.jsx)(Ue,{minSize:160,style:{position:`relative`,height:`100%`},children:qn}),(0,x.jsx)(Ge,{disabled:d&&!Kt}),(0,x.jsx)(Ue,{defaultSize:260,minSize:140,maxSize:420,collapsible:!0,collapsed:!Kt,onCollapsedChange:e=>U(!e),style:{height:`100%`},children:Yn})]})}),Zn=()=>{p?Lt(!It):B(z===`files`?void 0:`files`)},Qn=()=>B(an?void 0:`chat`),$n=e=>{Y&&v!==void 0&&yt===void 0&&$([v],e)};return(0,x.jsx)(`div`,{ref:u,style:{height:`100dvh`},onKeyDown:we({onNext:()=>yn(1),onPrevious:()=>yn(-1),onTake:()=>$n(`taken`),onLeave:()=>$n(`left`),onUndo:vn}),children:(0,x.jsxs)(Re,{style:{"--surface-color":`var(--color-surface)`},children:[!d&&(0,x.jsxs)(Ve,{children:[(0,x.jsx)(ze,{title:s.project}),(0,x.jsxs)(Be,{children:[(0,x.jsx)(ve,{label:s.files,onClick:Zn,children:(0,x.jsx)(l,{icon:xe})}),(0,x.jsx)(ve,{label:s.chat,tooltipAlign:`end`,onClick:Qn,children:(0,x.jsx)(l,{icon:Je})})]})]}),d?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`div`,{style:{flex:1,minHeight:0},children:Xn}),(0,x.jsx)(_e,{side:`bottom`,open:Rt,onOpenChange:V,children:(0,x.jsxs)(he,{style:{height:`88dvh`},children:[(0,x.jsxs)(pe,{children:[(0,x.jsx)(ye,{children:s.chat}),(0,x.jsx)(le,{label:s.close})]}),(0,x.jsx)(`div`,{style:{flex:1,minHeight:0,marginInline:`calc(var(--space-8) * -1)`},children:Ln})]})})]}):(0,x.jsxs)(We,{style:{flex:1,minHeight:0},children:[(0,x.jsx)(Ue,{defaultSize:260,minSize:200,maxSize:320,collapsible:!0,collapsed:!rn,onCollapsedChange:e=>{p?Lt(!e):e&&z===`files`&&B(void 0)},style:{height:`100%`},children:In}),(0,x.jsx)(Ge,{}),(0,x.jsx)(Ue,{minSize:420,style:{height:`100%`},children:Xn}),(0,x.jsx)(Ge,{}),(0,x.jsx)(Ue,{defaultSize:332,minSize:290,maxSize:460,collapsible:!0,collapsed:!an,onCollapsedChange:e=>{e&&z===`chat`&&B(void 0)},style:{height:`100%`},children:Ln})]})]})})}function R(){return(0,x.jsx)(L,{reviewed:!0})}function Ot(){let e=oe(Qe);return(0,x.jsxs)(m,{children:[(0,x.jsx)(d,{id:`coding`,code:{ja:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

export function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "端数処理を1回にまとめる",
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
        first: "合計に対して1回だけ四捨五入します。",
        outcome: "3泊で¥4,442になり、テストに失敗しました",
        outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
        redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
      },
      check: {
        label: "テストの期待値",
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      },
      cases: {
        label: "1泊から3泊までのテスト",
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
        redone: "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
      },
      row: {
        label: "割引の行",
        reason: "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
        redone: "割引率も、行の名前に入れました。",
      },
      columns: {
        label: "料金表の列の幅",
        reason: "割引の列がなくなったので、残りの2列に合わせました。",
      },
      note: {
        label: "README の説明",
        reason: "1泊ごとに端数を処理する、と書かれたままになっていました。",
      },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "3泊の会員割引が、フロントの領収書より2円多くなっています。¥4,443ではなく¥4,441になるように直してください。",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "3泊の会員割引が、フロントの領収書より2円多くなっています。¥4,443ではなく¥4,441になるように直してください。",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "会員割引の端数処理を1回にまとめる\\n\\n1泊ごとの四捨五入をやめ、滞在の合計から1回だけ切り捨てる。",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "合計に対して1回だけ四捨五入します。",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "3泊で¥4,442になり、テストに失敗しました"
        : "3泊で¥4,442になり、まだ1円多くなります";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "端数処理を1回にまとめる",
              reason:
                "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
              first: "合計に対して1回だけ四捨五入します。",
              outcome: "3泊で¥4,442になり、テストに失敗しました",
              outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
              redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
            },
            check: {
              label: "テストの期待値",
              reason:
                "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
            },
            cases: {
              label: "1泊から3泊までのテスト",
              reason:
                "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
              redone:
                "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
            },
            row: {
              label: "割引の行",
              reason:
                "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
              redone: "割引率も、行の名前に入れました。",
            },
            columns: {
              label: "料金表の列の幅",
              reason: "割引の列がなくなったので、残りの2列に合わせました。",
            },
            note: {
              label: "README の説明",
              reason:
                "1泊ごとに端数を処理する、と書かれたままになっていました。",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "端数処理を1回にまとめる",
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
        first: "合計に対して1回だけ四捨五入します。",
        outcome: "3泊で¥4,442になり、テストに失敗しました",
        outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
        redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
      },
      check: {
        label: "テストの期待値",
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      },
      cases: {
        label: "1泊から3泊までのテスト",
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
        redone: "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
      },
      row: {
        label: "割引の行",
        reason: "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
        redone: "割引率も、行の名前に入れました。",
      },
      columns: {
        label: "料金表の列の幅",
        reason: "割引の列がなくなったので、残りの2列に合わせました。",
      },
      note: {
        label: "README の説明",
        reason: "1泊ごとに端数を処理する、と書かれたままになっていました。",
      },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}：\${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "直しました。コードで確かめてください。",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "変更を1件選び、「別の案を頼む」から伝えると、そこだけを直します。",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`手順\${at === -1 || isLast ? steps.length : at + 1}\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "テストの実行に許可が必要です"
      : state === "running"
        ? {
            read: "price.ts を読んでいます",
            find: "「discount」を検索しています",
            round: "price.ts を直しています",
            check: "テストの期待値を直しています",
            fail: "テストを実行しています",
            again: "price.ts をもう一度直しています",
            cases: "テストを追加しています",
            pass: "テストを実行しています",
            row: "料金表を直しています",
            columns: "料金表の列を直しています",
            note: "README を直しています",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "手計算で確かめると、まだ1円多くなります",
              pass: "手計算で、領収書の金額と一致しました",
            }[id]
          : {
              read: "price.ts を読みました",
              find: "「discount」を検索し、4つのファイルで見つけました",
              round: "price.ts の端数処理を直しました",
              check: "テストの期待値を領収書の金額にしました",
              fail: "テストを実行し、1件失敗しました",
              again: "price.ts を切り捨てに直しました",
              cases: "1泊から3泊までのテストを追加しました",
              pass: "テストを実行し、すべて成功しました",
              row: "料金表に割引の行を追加しました",
              columns: "料金表の列を2つに戻しました",
              note: "README の説明を直しました",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "端数処理を1回にまとめる",
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
        first: "合計に対して1回だけ四捨五入します。",
        outcome: "3泊で¥4,442になり、テストに失敗しました",
        outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
        redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
      },
      check: {
        label: "テストの期待値",
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      },
      cases: {
        label: "1泊から3泊までのテスト",
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
        redone: "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
      },
      row: {
        label: "割引の行",
        reason: "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
        redone: "割引率も、行の名前に入れました。",
      },
      columns: {
        label: "料金表の列の幅",
        reason: "割引の列がなくなったので、残りの2列に合わせました。",
      },
      note: {
        label: "README の説明",
        reason: "1泊ごとに端数を処理する、と書かれたままになっていました。",
      },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="ファイル"
          options={[
            { value: "changed", label: "変更" },
            { value: "all", label: "すべて" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            変更はまだありません
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="ファイル"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="エージェント"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="直したいことを入力"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "端数を処理している箇所を探す",
                          "滞在の合計で1回だけ端数を処理する",
                          "領収書の金額でテストする",
                          "料金表と説明をそろえる",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="作業しています"
                    doneLabel={\`\${steps.length}個の手順を完了しました\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="price.test.ts のテストを実行してもよいですか？"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "6件の変更ができました。3泊の割引は¥4,441になり、領収書と一致します。"
                  : "6件の変更ができました。3泊の割引は¥4,441になる計算ですが、テストは実行していません。"}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "端数処理を1回にまとめる",
                            reason:
                              "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
                            first: "合計に対して1回だけ四捨五入します。",
                            outcome: "3泊で¥4,442になり、テストに失敗しました",
                            outcomeByHand:
                              "3泊で¥4,442になり、まだ1円多くなります",
                            redone:
                              "関数を分けず、合計の計算と同じ場所で切り捨てます。",
                          },
                          check: {
                            label: "テストの期待値",
                            reason:
                              "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
                          },
                          cases: {
                            label: "1泊から3泊までのテスト",
                            reason:
                              "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
                            redone:
                              "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
                          },
                          row: {
                            label: "割引の行",
                            reason:
                              "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
                            redone: "割引率も、行の名前に入れました。",
                          },
                          columns: {
                            label: "料金表の列の幅",
                            reason:
                              "割引の列がなくなったので、残りの2列に合わせました。",
                          },
                          note: {
                            label: "README の説明",
                            reason:
                              "1泊ごとに端数を処理する、と書かれたままになっていました。",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "テストを実行しています"
                    : "テストを実行し、すべて成功しました"
                  : entry.state === "running"
                    ? "反映した内容でテストを実行しています"
                    : entry.failures === 0
                      ? "反映した内容でテストを実行し、すべて成功しました"
                      : \`反映した内容でテストを実行し、\${entry.failures}件失敗しました\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`\${labelsOf(entry.changes)
                      .map((label) => \`「\${label}」\`)
                      .join("と")}を直しています\`
                  : \`\${labelsOf(entry.changes)
                      .map((label) => \`「\${label}」\`)
                      .join("と")}を直しました\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "コードは元のままです。"
                  : left.length === 0
                    ? \`\${taken.length}件の変更を反映しました。\`
                    : \`\${taken.length}件を反映し、\${left.length}件は元のままです。\`}
                {entry.mends.length > 0 &&
                  \`\${labelsOf(entry.mends)
                    .map((label) => \`「\${label}」\`)
                    .join("と")}を提案どおりにすれば、テストは成功します。\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "ファイル",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["行", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "テスト",
                              isTested
                                ? \`確認の前に、\${results.length}件すべて成功\`
                                : "未実行",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="コミットメッセージ"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "コミットしました"
                        : entry.mends.length > 0
                          ? "このままコミット"
                          : "コミット"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        直してもらう
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "エージェントに頼む",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "テストの実行に許可が必要です",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "作業中の箇所へ",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "まとめを見る",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`提案 \${ready.length}件\`}
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "端数処理を1回にまとめる",
                    reason:
                      "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
                    first: "合計に対して1回だけ四捨五入します。",
                    outcome: "3泊で¥4,442になり、テストに失敗しました",
                    outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
                    redone:
                      "関数を分けず、合計の計算と同じ場所で切り捨てます。",
                  },
                  check: {
                    label: "テストの期待値",
                    reason:
                      "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
                  },
                  cases: {
                    label: "1泊から3泊までのテスト",
                    reason:
                      "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
                    redone:
                      "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
                  },
                  row: {
                    label: "割引の行",
                    reason:
                      "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
                    redone: "割引率も、行の名前に入れました。",
                  },
                  columns: {
                    label: "料金表の列の幅",
                    reason:
                      "割引の列がなくなったので、残りの2列に合わせました。",
                  },
                  note: {
                    label: "README の説明",
                    reason:
                      "1泊ごとに端数を処理する、と書かれたままになっていました。",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="すべて元のまま"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="ファイル">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            このファイルを反映
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="左右に並べる"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="エージェント"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="長い行を折り返す"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="テスト"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`\${id}回目 \${failuresIn(results) > 0 ? "失敗" : "成功"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>テスト</strong>
          )}
        </div>
        <IconButton
          label="テストの結果を閉じる"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="宿泊予約サイト" />
            <PageHeaderActions>
              <IconButton label="ファイル" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton
                label="エージェント"
                tooltipAlign="end"
                onClick={toggleChat}
              >
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>エージェント</DrawerTitle>
                  <DrawerClose label="閉じる" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}`,zh:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

export function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "只取整一次",
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
        first: "只对合计四舍五入一次。",
        outcome: "住 3 晚得到 ¥44.42，测试没有通过",
        outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
        redone: "不再单独写函数，直接在计算合计的地方取整。",
      },
      check: {
        label: "测试的预期值",
        reason: "这项测试原来把算错的结果当成了正确金额。",
      },
      cases: {
        label: "住 1 至 3 晚的测试",
        reason: "确认不管住几晚，金额都和收据分毫不差。",
        redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
      },
      row: {
        label: "折扣行",
        reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
        redone: "行名里也写上了折扣比例。",
      },
      columns: {
        label: "价格表的列宽",
        reason: "折扣列已经去掉，改为适合剩下的两列。",
      },
      note: { label: "README 的说明", reason: "这里还写着每晚各自取整。" },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "住 3 晚时，会员折扣比前台收据多 2 分钱。应该是 ¥44.41，现在是 ¥44.43，请修一下。",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "住 3 晚时，会员折扣比前台收据多 2 分钱。应该是 ¥44.41，现在是 ¥44.43，请修一下。",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "会员折扣只取整一次\\n\\n不再按每晚四舍五入，改为对整段入住的合计舍去零头。",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "只对合计四舍五入一次。",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason: "这项测试原来把算错的结果当成了正确金额。",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "住 3 晚得到 ¥44.42，测试没有通过"
        : "住 3 晚得到 ¥44.42，仍然多 1 分钱";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason: "确认不管住几晚，金额都和收据分毫不差。",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "只取整一次",
              reason:
                "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
              first: "只对合计四舍五入一次。",
              outcome: "住 3 晚得到 ¥44.42，测试没有通过",
              outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
              redone: "不再单独写函数，直接在计算合计的地方取整。",
            },
            check: {
              label: "测试的预期值",
              reason: "这项测试原来把算错的结果当成了正确金额。",
            },
            cases: {
              label: "住 1 至 3 晚的测试",
              reason: "确认不管住几晚，金额都和收据分毫不差。",
              redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
            },
            row: {
              label: "折扣行",
              reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
              redone: "行名里也写上了折扣比例。",
            },
            columns: {
              label: "价格表的列宽",
              reason: "折扣列已经去掉，改为适合剩下的两列。",
            },
            note: {
              label: "README 的说明",
              reason: "这里还写着每晚各自取整。",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "只取整一次",
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
        first: "只对合计四舍五入一次。",
        outcome: "住 3 晚得到 ¥44.42，测试没有通过",
        outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
        redone: "不再单独写函数，直接在计算合计的地方取整。",
      },
      check: {
        label: "测试的预期值",
        reason: "这项测试原来把算错的结果当成了正确金额。",
      },
      cases: {
        label: "住 1 至 3 晚的测试",
        reason: "确认不管住几晚，金额都和收据分毫不差。",
        redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
      },
      row: {
        label: "折扣行",
        reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
        redone: "行名里也写上了折扣比例。",
      },
      columns: {
        label: "价格表的列宽",
        reason: "折扣列已经去掉，改为适合剩下的两列。",
      },
      note: { label: "README 的说明", reason: "这里还写着每晚各自取整。" },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}：\${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "改好了，请在代码里看看。",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "选中一处修改，点“换一种写法”告诉我，我就只改那里。",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`步骤 \${at === -1 || isLast ? steps.length : at + 1}\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "运行测试需要你的许可"
      : state === "running"
        ? {
            read: "正在读 price.ts",
            find: "正在搜索“discount”",
            round: "正在修改 price.ts",
            check: "正在修改测试的预期值",
            fail: "正在运行测试",
            again: "正在再次修改 price.ts",
            cases: "正在补充测试",
            pass: "正在运行测试",
            row: "正在修改价格表",
            columns: "正在调整价格表的列",
            note: "正在更新 README",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "手动核算后，仍然多 1 分钱",
              pass: "手动核算，与收据金额一致",
            }[id]
          : {
              read: "读完 price.ts",
              find: "搜索“discount”，在 4 个文件中找到",
              round: "改了 price.ts 的取整方式",
              check: "把测试的预期值改为收据金额",
              fail: "运行测试，1 项失败",
              again: "把 price.ts 改为向下取整",
              cases: "补充住 1 至 3 晚的测试",
              pass: "运行测试，全部通过",
              row: "在价格表里加了折扣行",
              columns: "把价格表改回两列",
              note: "更新了 README 的说明",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "只取整一次",
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
        first: "只对合计四舍五入一次。",
        outcome: "住 3 晚得到 ¥44.42，测试没有通过",
        outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
        redone: "不再单独写函数，直接在计算合计的地方取整。",
      },
      check: {
        label: "测试的预期值",
        reason: "这项测试原来把算错的结果当成了正确金额。",
      },
      cases: {
        label: "住 1 至 3 晚的测试",
        reason: "确认不管住几晚，金额都和收据分毫不差。",
        redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
      },
      row: {
        label: "折扣行",
        reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
        redone: "行名里也写上了折扣比例。",
      },
      columns: {
        label: "价格表的列宽",
        reason: "折扣列已经去掉，改为适合剩下的两列。",
      },
      note: { label: "README 的说明", reason: "这里还写着每晚各自取整。" },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="文件"
          options={[
            { value: "changed", label: "有修改" },
            { value: "all", label: "全部" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            还没有修改
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="文件"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="智能体"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="想改什么？"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "找到处理小数的地方",
                          "只在合计上取整一次",
                          "用收据上的金额测试",
                          "同步价格表和说明",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="正在处理"
                    doneLabel={\`已完成 \${steps.length} 个步骤\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="可以运行 price.test.ts 里的测试吗？"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "共有 6 处修改。住 3 晚的折扣现在是 ¥44.41，与收据一致。"
                  : "共有 6 处修改。按计算，住 3 晚的折扣是 ¥44.41，但还没有运行测试。"}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "只取整一次",
                            reason:
                              "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
                            first: "只对合计四舍五入一次。",
                            outcome: "住 3 晚得到 ¥44.42，测试没有通过",
                            outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
                            redone:
                              "不再单独写函数，直接在计算合计的地方取整。",
                          },
                          check: {
                            label: "测试的预期值",
                            reason: "这项测试原来把算错的结果当成了正确金额。",
                          },
                          cases: {
                            label: "住 1 至 3 晚的测试",
                            reason: "确认不管住几晚，金额都和收据分毫不差。",
                            redone:
                              "加上住 7 晚的情况，确认住得久也不会有偏差。",
                          },
                          row: {
                            label: "折扣行",
                            reason:
                              "已经没有每晚的折扣，改为在合计上方用一行显示。",
                            redone: "行名里也写上了折扣比例。",
                          },
                          columns: {
                            label: "价格表的列宽",
                            reason: "折扣列已经去掉，改为适合剩下的两列。",
                          },
                          note: {
                            label: "README 的说明",
                            reason: "这里还写着每晚各自取整。",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "正在运行测试"
                    : "运行测试，全部通过"
                  : entry.state === "running"
                    ? "正在按采纳的内容重新运行测试"
                    : entry.failures === 0
                      ? "按采纳的内容重新运行了测试，全部通过"
                      : \`按采纳的内容重新运行了测试，\${entry.failures} 项失败\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`正在修改\${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join("和")}\`
                  : \`改好了\${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join("和")}\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "代码保持原样。"
                  : left.length === 0
                    ? \`已采纳 \${taken.length} 处修改。\`
                    : \`已采纳 \${taken.length} 处，\${left.length} 处保留原样。\`}
                {entry.mends.length > 0 &&
                  \`\${labelsOf(entry.mends)
                    .map((label) => \`“\${label}”\`)
                    .join("和")}照我的建议修改，测试就能通过。\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "文件",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["行", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "测试",
                              isTested
                                ? \`审阅前 \${results.length} 项全部通过\`
                                : "未运行",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="提交说明"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "已提交"
                        : entry.mends.length > 0
                          ? "仍然提交"
                          : "提交"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        帮我修好
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "让智能体修改",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "运行测试需要你的许可",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "回到正在改的地方",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "查看汇总",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`\${ready.length} 条建议\`}
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "只取整一次",
                    reason:
                      "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
                    first: "只对合计四舍五入一次。",
                    outcome: "住 3 晚得到 ¥44.42，测试没有通过",
                    outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
                    redone: "不再单独写函数，直接在计算合计的地方取整。",
                  },
                  check: {
                    label: "测试的预期值",
                    reason: "这项测试原来把算错的结果当成了正确金额。",
                  },
                  cases: {
                    label: "住 1 至 3 晚的测试",
                    reason: "确认不管住几晚，金额都和收据分毫不差。",
                    redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
                  },
                  row: {
                    label: "折扣行",
                    reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
                    redone: "行名里也写上了折扣比例。",
                  },
                  columns: {
                    label: "价格表的列宽",
                    reason: "折扣列已经去掉，改为适合剩下的两列。",
                  },
                  note: {
                    label: "README 的说明",
                    reason: "这里还写着每晚各自取整。",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="全部保留原样"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="文件">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            采纳此文件
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="左右对照"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="智能体"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="长行自动换行"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="测试"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`第 \${id} 次 \${failuresIn(results) > 0 ? "失败" : "通过"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>测试</strong>
          )}
        </div>
        <IconButton
          label="关闭测试结果"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="民宿预订网站" />
            <PageHeaderActions>
              <IconButton label="文件" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton
                label="智能体"
                tooltipAlign="end"
                onClick={toggleChat}
              >
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>智能体</DrawerTitle>
                  <DrawerClose label="关闭" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}`,en:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

export function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "Round once",
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
        first: "Rounds the total once, to the nearest cent.",
        outcome: "Gives $44.42 for 3 nights, and the test failed",
        outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
        redone:
          "Rounds down right where the total is worked out, without a function of its own.",
      },
      check: {
        label: "Expected amount",
        reason: "This test took the wrong result for the right amount.",
      },
      cases: {
        label: "Test for 1 to 3 nights",
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
        redone: "Also covers 7 nights, so longer stays are checked too.",
      },
      row: {
        label: "Discount row",
        reason:
          "There is no discount per night any more, so it gets one row above the total.",
        redone: "The row now says how many percent it is.",
      },
      columns: {
        label: "Column widths",
        reason:
          "The discount column is gone, so this fits the two that are left.",
      },
      note: {
        label: "README",
        reason: "It still said that every night is rounded on its own.",
      },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "On a 3-night stay, the member discount is 2 cents more than on the front desk receipt. It should be $44.41, not $44.43. Please fix it.",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "On a 3-night stay, the member discount is 2 cents more than on the front desk receipt. It should be $44.41, not $44.43. Please fix it.",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "Round the member discount once\\n\\nRound the total of the stay down instead of rounding every night.",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "Rounds the total once, to the nearest cent.",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason: "This test took the wrong result for the right amount.",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "Gives $44.42 for 3 nights, and the test failed"
        : "Gives $44.42 for 3 nights, still 1 cent too much";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "Round once",
              reason:
                "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
              first: "Rounds the total once, to the nearest cent.",
              outcome: "Gives $44.42 for 3 nights, and the test failed",
              outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
              redone:
                "Rounds down right where the total is worked out, without a function of its own.",
            },
            check: {
              label: "Expected amount",
              reason: "This test took the wrong result for the right amount.",
            },
            cases: {
              label: "Test for 1 to 3 nights",
              reason:
                "Makes sure the discount matches the receipt to the cent, however many nights.",
              redone: "Also covers 7 nights, so longer stays are checked too.",
            },
            row: {
              label: "Discount row",
              reason:
                "There is no discount per night any more, so it gets one row above the total.",
              redone: "The row now says how many percent it is.",
            },
            columns: {
              label: "Column widths",
              reason:
                "The discount column is gone, so this fits the two that are left.",
            },
            note: {
              label: "README",
              reason: "It still said that every night is rounded on its own.",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "Round once",
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
        first: "Rounds the total once, to the nearest cent.",
        outcome: "Gives $44.42 for 3 nights, and the test failed",
        outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
        redone:
          "Rounds down right where the total is worked out, without a function of its own.",
      },
      check: {
        label: "Expected amount",
        reason: "This test took the wrong result for the right amount.",
      },
      cases: {
        label: "Test for 1 to 3 nights",
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
        redone: "Also covers 7 nights, so longer stays are checked too.",
      },
      row: {
        label: "Discount row",
        reason:
          "There is no discount per night any more, so it gets one row above the total.",
        redone: "The row now says how many percent it is.",
      },
      columns: {
        label: "Column widths",
        reason:
          "The discount column is gone, so this fits the two that are left.",
      },
      note: {
        label: "README",
        reason: "It still said that every night is rounded on its own.",
      },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}: \${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "Done. Have a look at it in the code.",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "Pick a change and choose “Ask for another version”, and I’ll redo just that one.",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`Step \${at === -1 || isLast ? steps.length : at + 1}\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "The agent needs your OK to run the tests"
      : state === "running"
        ? {
            read: "Reading price.ts",
            find: "Searching for “discount”",
            round: "Editing price.ts",
            check: "Editing the expected amount",
            fail: "Running the tests",
            again: "Editing price.ts again",
            cases: "Adding a test",
            pass: "Running the tests",
            row: "Editing the price table",
            columns: "Editing the columns of the price table",
            note: "Editing the README",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "Worked it out by hand, still 1 cent too much",
              pass: "Worked it out by hand, same as the receipt",
            }[id]
          : {
              read: "Read price.ts",
              find: "Searched for “discount” and found it in 4 files",
              round: "Changed the rounding in price.ts",
              check: "Set the expected amount to the one on the receipt",
              fail: "Ran the tests, 1 failed",
              again: "Changed price.ts to round down",
              cases: "Added a test for 1 to 3 nights",
              pass: "Ran the tests, all passed",
              row: "Added a discount row to the price table",
              columns: "Set the price table back to two columns",
              note: "Updated the README",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "Round once",
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
        first: "Rounds the total once, to the nearest cent.",
        outcome: "Gives $44.42 for 3 nights, and the test failed",
        outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
        redone:
          "Rounds down right where the total is worked out, without a function of its own.",
      },
      check: {
        label: "Expected amount",
        reason: "This test took the wrong result for the right amount.",
      },
      cases: {
        label: "Test for 1 to 3 nights",
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
        redone: "Also covers 7 nights, so longer stays are checked too.",
      },
      row: {
        label: "Discount row",
        reason:
          "There is no discount per night any more, so it gets one row above the total.",
        redone: "The row now says how many percent it is.",
      },
      columns: {
        label: "Column widths",
        reason:
          "The discount column is gone, so this fits the two that are left.",
      },
      note: {
        label: "README",
        reason: "It still said that every night is rounded on its own.",
      },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="Files"
          options={[
            { value: "changed", label: "Changed" },
            { value: "all", label: "All" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            No changes yet
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="Files"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="Agent"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="What should change?"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "Find where the discount is rounded",
                          "Round once, for the whole stay",
                          "Test it with the amounts on the receipt",
                          "Update the price table and the docs",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="Working on it"
                    doneLabel={\`Finished \${steps.length} steps\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="May I run the tests in price.test.ts?"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "There are 6 changes. The discount for 3 nights is now $44.41, the same as on the receipt."
                  : "There are 6 changes. By my calculation the discount for 3 nights is now $44.41, but I haven’t run the tests."}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "Round once",
                            reason:
                              "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
                            first:
                              "Rounds the total once, to the nearest cent.",
                            outcome:
                              "Gives $44.42 for 3 nights, and the test failed",
                            outcomeByHand:
                              "Gives $44.42 for 3 nights, still 1 cent too much",
                            redone:
                              "Rounds down right where the total is worked out, without a function of its own.",
                          },
                          check: {
                            label: "Expected amount",
                            reason:
                              "This test took the wrong result for the right amount.",
                          },
                          cases: {
                            label: "Test for 1 to 3 nights",
                            reason:
                              "Makes sure the discount matches the receipt to the cent, however many nights.",
                            redone:
                              "Also covers 7 nights, so longer stays are checked too.",
                          },
                          row: {
                            label: "Discount row",
                            reason:
                              "There is no discount per night any more, so it gets one row above the total.",
                            redone: "The row now says how many percent it is.",
                          },
                          columns: {
                            label: "Column widths",
                            reason:
                              "The discount column is gone, so this fits the two that are left.",
                          },
                          note: {
                            label: "README",
                            reason:
                              "It still said that every night is rounded on its own.",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "Running the tests"
                    : "Ran the tests, all passed"
                  : entry.state === "running"
                    ? "Running the tests on what you accepted"
                    : entry.failures === 0
                      ? "Ran the tests on what you accepted, all passed"
                      : \`Ran the tests on what you accepted, \${entry.failures} failed\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`Fixing \${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join(" and ")}\`
                  : \`Fixed \${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join(" and ")}\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "The code is as it was."
                  : left.length === 0
                    ? \`\${taken.length} \${taken.length === 1 ? "change" : "changes"} made.\`
                    : \`\${taken.length} \${taken.length === 1 ? "change" : "changes"} made, \${left.length} left as it was.\`}
                {entry.mends.length > 0 &&
                  \` With \${labelsOf(entry.mends)
                    .map((label) => \`“\${label}”\`)
                    .join(" and ")} the way I suggested, the tests would pass.\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "Files",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["Lines", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "Tests",
                              isTested
                                ? \`All \${results.length} passed before your review\`
                                : "Not run",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="Commit message"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "Committed"
                        : entry.mends.length > 0
                          ? "Commit anyway"
                          : "Commit"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        Fix it for me
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "Ask the agent",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "The agent needs your OK to run the tests",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "Go to current edit",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "Show summary",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={
          ready.length === 1 ? "1 suggestion" : \`\${ready.length} suggestions\`
        }
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "Round once",
                    reason:
                      "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
                    first: "Rounds the total once, to the nearest cent.",
                    outcome: "Gives $44.42 for 3 nights, and the test failed",
                    outcomeByHand:
                      "Gives $44.42 for 3 nights, still 1 cent too much",
                    redone:
                      "Rounds down right where the total is worked out, without a function of its own.",
                  },
                  check: {
                    label: "Expected amount",
                    reason:
                      "This test took the wrong result for the right amount.",
                  },
                  cases: {
                    label: "Test for 1 to 3 nights",
                    reason:
                      "Makes sure the discount matches the receipt to the cent, however many nights.",
                    redone:
                      "Also covers 7 nights, so longer stays are checked too.",
                  },
                  row: {
                    label: "Discount row",
                    reason:
                      "There is no discount per night any more, so it gets one row above the total.",
                    redone: "The row now says how many percent it is.",
                  },
                  columns: {
                    label: "Column widths",
                    reason:
                      "The discount column is gone, so this fits the two that are left.",
                  },
                  note: {
                    label: "README",
                    reason:
                      "It still said that every night is rounded on its own.",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="Keep all as is"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="Files">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            Accept file
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="Show side by side"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="Agent"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="Wrap long lines"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="Tests"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`Run \${id} \${failuresIn(results) > 0 ? "failed" : "passed"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>Tests</strong>
          )}
        </div>
        <IconButton
          label="Close test results"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="Guesthouse booking" />
            <PageHeaderActions>
              <IconButton label="Files" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton label="Agent" tooltipAlign="end" onClick={toggleChat}>
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>Agent</DrawerTitle>
                  <DrawerClose label="Close" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}`,key:`coding-with-agent.code.coding`},needs:{parts:`action-bar.activity-row.agent-icons.agent-steps.approval.button.change-bar.change-in-text.chat-thread.code-block.code-changes.collapsible.composer.content-transition.drawer.file-changes.icon.message.metadata.page.page-header.plan.popover.proposed-change.resizable.scroll-area.segmented-control.surface.terminal.textarea.toggle.tooltip`.split(`.`),packages:[`bun`]},title:e.example,flush:!0,of:L}),(0,x.jsx)(d,{id:`reviewing`,code:{ja:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "端数処理を1回にまとめる",
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
        first: "合計に対して1回だけ四捨五入します。",
        outcome: "3泊で¥4,442になり、テストに失敗しました",
        outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
        redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
      },
      check: {
        label: "テストの期待値",
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      },
      cases: {
        label: "1泊から3泊までのテスト",
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
        redone: "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
      },
      row: {
        label: "割引の行",
        reason: "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
        redone: "割引率も、行の名前に入れました。",
      },
      columns: {
        label: "料金表の列の幅",
        reason: "割引の列がなくなったので、残りの2列に合わせました。",
      },
      note: {
        label: "README の説明",
        reason: "1泊ごとに端数を処理する、と書かれたままになっていました。",
      },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "3泊の会員割引が、フロントの領収書より2円多くなっています。¥4,443ではなく¥4,441になるように直してください。",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "3泊の会員割引が、フロントの領収書より2円多くなっています。¥4,443ではなく¥4,441になるように直してください。",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "会員割引の端数処理を1回にまとめる\\n\\n1泊ごとの四捨五入をやめ、滞在の合計から1回だけ切り捨てる。",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "合計に対して1回だけ四捨五入します。",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "3泊で¥4,442になり、テストに失敗しました"
        : "3泊で¥4,442になり、まだ1円多くなります";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "端数処理を1回にまとめる",
              reason:
                "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
              first: "合計に対して1回だけ四捨五入します。",
              outcome: "3泊で¥4,442になり、テストに失敗しました",
              outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
              redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
            },
            check: {
              label: "テストの期待値",
              reason:
                "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
            },
            cases: {
              label: "1泊から3泊までのテスト",
              reason:
                "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
              redone:
                "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
            },
            row: {
              label: "割引の行",
              reason:
                "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
              redone: "割引率も、行の名前に入れました。",
            },
            columns: {
              label: "料金表の列の幅",
              reason: "割引の列がなくなったので、残りの2列に合わせました。",
            },
            note: {
              label: "README の説明",
              reason:
                "1泊ごとに端数を処理する、と書かれたままになっていました。",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "端数処理を1回にまとめる",
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
        first: "合計に対して1回だけ四捨五入します。",
        outcome: "3泊で¥4,442になり、テストに失敗しました",
        outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
        redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
      },
      check: {
        label: "テストの期待値",
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      },
      cases: {
        label: "1泊から3泊までのテスト",
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
        redone: "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
      },
      row: {
        label: "割引の行",
        reason: "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
        redone: "割引率も、行の名前に入れました。",
      },
      columns: {
        label: "料金表の列の幅",
        reason: "割引の列がなくなったので、残りの2列に合わせました。",
      },
      note: {
        label: "README の説明",
        reason: "1泊ごとに端数を処理する、と書かれたままになっていました。",
      },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}：\${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "直しました。コードで確かめてください。",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "変更を1件選び、「別の案を頼む」から伝えると、そこだけを直します。",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`手順\${at === -1 || isLast ? steps.length : at + 1}\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "テストの実行に許可が必要です"
      : state === "running"
        ? {
            read: "price.ts を読んでいます",
            find: "「discount」を検索しています",
            round: "price.ts を直しています",
            check: "テストの期待値を直しています",
            fail: "テストを実行しています",
            again: "price.ts をもう一度直しています",
            cases: "テストを追加しています",
            pass: "テストを実行しています",
            row: "料金表を直しています",
            columns: "料金表の列を直しています",
            note: "README を直しています",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "手計算で確かめると、まだ1円多くなります",
              pass: "手計算で、領収書の金額と一致しました",
            }[id]
          : {
              read: "price.ts を読みました",
              find: "「discount」を検索し、4つのファイルで見つけました",
              round: "price.ts の端数処理を直しました",
              check: "テストの期待値を領収書の金額にしました",
              fail: "テストを実行し、1件失敗しました",
              again: "price.ts を切り捨てに直しました",
              cases: "1泊から3泊までのテストを追加しました",
              pass: "テストを実行し、すべて成功しました",
              row: "料金表に割引の行を追加しました",
              columns: "料金表の列を2つに戻しました",
              note: "README の説明を直しました",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "端数処理を1回にまとめる",
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
        first: "合計に対して1回だけ四捨五入します。",
        outcome: "3泊で¥4,442になり、テストに失敗しました",
        outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
        redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
      },
      check: {
        label: "テストの期待値",
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      },
      cases: {
        label: "1泊から3泊までのテスト",
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
        redone: "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
      },
      row: {
        label: "割引の行",
        reason: "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
        redone: "割引率も、行の名前に入れました。",
      },
      columns: {
        label: "料金表の列の幅",
        reason: "割引の列がなくなったので、残りの2列に合わせました。",
      },
      note: {
        label: "README の説明",
        reason: "1泊ごとに端数を処理する、と書かれたままになっていました。",
      },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="ファイル"
          options={[
            { value: "changed", label: "変更" },
            { value: "all", label: "すべて" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            変更はまだありません
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="ファイル"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="エージェント"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="直したいことを入力"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "端数を処理している箇所を探す",
                          "滞在の合計で1回だけ端数を処理する",
                          "領収書の金額でテストする",
                          "料金表と説明をそろえる",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="作業しています"
                    doneLabel={\`\${steps.length}個の手順を完了しました\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="price.test.ts のテストを実行してもよいですか？"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "6件の変更ができました。3泊の割引は¥4,441になり、領収書と一致します。"
                  : "6件の変更ができました。3泊の割引は¥4,441になる計算ですが、テストは実行していません。"}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "端数処理を1回にまとめる",
                            reason:
                              "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
                            first: "合計に対して1回だけ四捨五入します。",
                            outcome: "3泊で¥4,442になり、テストに失敗しました",
                            outcomeByHand:
                              "3泊で¥4,442になり、まだ1円多くなります",
                            redone:
                              "関数を分けず、合計の計算と同じ場所で切り捨てます。",
                          },
                          check: {
                            label: "テストの期待値",
                            reason:
                              "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
                          },
                          cases: {
                            label: "1泊から3泊までのテスト",
                            reason:
                              "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
                            redone:
                              "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
                          },
                          row: {
                            label: "割引の行",
                            reason:
                              "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
                            redone: "割引率も、行の名前に入れました。",
                          },
                          columns: {
                            label: "料金表の列の幅",
                            reason:
                              "割引の列がなくなったので、残りの2列に合わせました。",
                          },
                          note: {
                            label: "README の説明",
                            reason:
                              "1泊ごとに端数を処理する、と書かれたままになっていました。",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "テストを実行しています"
                    : "テストを実行し、すべて成功しました"
                  : entry.state === "running"
                    ? "反映した内容でテストを実行しています"
                    : entry.failures === 0
                      ? "反映した内容でテストを実行し、すべて成功しました"
                      : \`反映した内容でテストを実行し、\${entry.failures}件失敗しました\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`\${labelsOf(entry.changes)
                      .map((label) => \`「\${label}」\`)
                      .join("と")}を直しています\`
                  : \`\${labelsOf(entry.changes)
                      .map((label) => \`「\${label}」\`)
                      .join("と")}を直しました\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "コードは元のままです。"
                  : left.length === 0
                    ? \`\${taken.length}件の変更を反映しました。\`
                    : \`\${taken.length}件を反映し、\${left.length}件は元のままです。\`}
                {entry.mends.length > 0 &&
                  \`\${labelsOf(entry.mends)
                    .map((label) => \`「\${label}」\`)
                    .join("と")}を提案どおりにすれば、テストは成功します。\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "ファイル",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["行", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "テスト",
                              isTested
                                ? \`確認の前に、\${results.length}件すべて成功\`
                                : "未実行",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="コミットメッセージ"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "コミットしました"
                        : entry.mends.length > 0
                          ? "このままコミット"
                          : "コミット"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        直してもらう
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "エージェントに頼む",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "テストの実行に許可が必要です",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "作業中の箇所へ",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "まとめを見る",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`提案 \${ready.length}件\`}
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "端数処理を1回にまとめる",
                    reason:
                      "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
                    first: "合計に対して1回だけ四捨五入します。",
                    outcome: "3泊で¥4,442になり、テストに失敗しました",
                    outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
                    redone:
                      "関数を分けず、合計の計算と同じ場所で切り捨てます。",
                  },
                  check: {
                    label: "テストの期待値",
                    reason:
                      "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
                  },
                  cases: {
                    label: "1泊から3泊までのテスト",
                    reason:
                      "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
                    redone:
                      "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
                  },
                  row: {
                    label: "割引の行",
                    reason:
                      "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
                    redone: "割引率も、行の名前に入れました。",
                  },
                  columns: {
                    label: "料金表の列の幅",
                    reason:
                      "割引の列がなくなったので、残りの2列に合わせました。",
                  },
                  note: {
                    label: "README の説明",
                    reason:
                      "1泊ごとに端数を処理する、と書かれたままになっていました。",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="すべて元のまま"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="ファイル">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            このファイルを反映
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="左右に並べる"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="エージェント"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="長い行を折り返す"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="テスト"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`\${id}回目 \${failuresIn(results) > 0 ? "失敗" : "成功"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>テスト</strong>
          )}
        </div>
        <IconButton
          label="テストの結果を閉じる"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="宿泊予約サイト" />
            <PageHeaderActions>
              <IconButton label="ファイル" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton
                label="エージェント"
                tooltipAlign="end"
                onClick={toggleChat}
              >
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>エージェント</DrawerTitle>
                  <DrawerClose label="閉じる" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}

export function Reviewing() {
  return <Coding reviewed />;
}`,zh:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "只取整一次",
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
        first: "只对合计四舍五入一次。",
        outcome: "住 3 晚得到 ¥44.42，测试没有通过",
        outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
        redone: "不再单独写函数，直接在计算合计的地方取整。",
      },
      check: {
        label: "测试的预期值",
        reason: "这项测试原来把算错的结果当成了正确金额。",
      },
      cases: {
        label: "住 1 至 3 晚的测试",
        reason: "确认不管住几晚，金额都和收据分毫不差。",
        redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
      },
      row: {
        label: "折扣行",
        reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
        redone: "行名里也写上了折扣比例。",
      },
      columns: {
        label: "价格表的列宽",
        reason: "折扣列已经去掉，改为适合剩下的两列。",
      },
      note: { label: "README 的说明", reason: "这里还写着每晚各自取整。" },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "住 3 晚时，会员折扣比前台收据多 2 分钱。应该是 ¥44.41，现在是 ¥44.43，请修一下。",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "住 3 晚时，会员折扣比前台收据多 2 分钱。应该是 ¥44.41，现在是 ¥44.43，请修一下。",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "会员折扣只取整一次\\n\\n不再按每晚四舍五入，改为对整段入住的合计舍去零头。",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "只对合计四舍五入一次。",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason: "这项测试原来把算错的结果当成了正确金额。",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "住 3 晚得到 ¥44.42，测试没有通过"
        : "住 3 晚得到 ¥44.42，仍然多 1 分钱";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason: "确认不管住几晚，金额都和收据分毫不差。",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "只取整一次",
              reason:
                "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
              first: "只对合计四舍五入一次。",
              outcome: "住 3 晚得到 ¥44.42，测试没有通过",
              outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
              redone: "不再单独写函数，直接在计算合计的地方取整。",
            },
            check: {
              label: "测试的预期值",
              reason: "这项测试原来把算错的结果当成了正确金额。",
            },
            cases: {
              label: "住 1 至 3 晚的测试",
              reason: "确认不管住几晚，金额都和收据分毫不差。",
              redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
            },
            row: {
              label: "折扣行",
              reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
              redone: "行名里也写上了折扣比例。",
            },
            columns: {
              label: "价格表的列宽",
              reason: "折扣列已经去掉，改为适合剩下的两列。",
            },
            note: {
              label: "README 的说明",
              reason: "这里还写着每晚各自取整。",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "只取整一次",
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
        first: "只对合计四舍五入一次。",
        outcome: "住 3 晚得到 ¥44.42，测试没有通过",
        outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
        redone: "不再单独写函数，直接在计算合计的地方取整。",
      },
      check: {
        label: "测试的预期值",
        reason: "这项测试原来把算错的结果当成了正确金额。",
      },
      cases: {
        label: "住 1 至 3 晚的测试",
        reason: "确认不管住几晚，金额都和收据分毫不差。",
        redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
      },
      row: {
        label: "折扣行",
        reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
        redone: "行名里也写上了折扣比例。",
      },
      columns: {
        label: "价格表的列宽",
        reason: "折扣列已经去掉，改为适合剩下的两列。",
      },
      note: { label: "README 的说明", reason: "这里还写着每晚各自取整。" },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}：\${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "改好了，请在代码里看看。",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "选中一处修改，点“换一种写法”告诉我，我就只改那里。",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`步骤 \${at === -1 || isLast ? steps.length : at + 1}\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "运行测试需要你的许可"
      : state === "running"
        ? {
            read: "正在读 price.ts",
            find: "正在搜索“discount”",
            round: "正在修改 price.ts",
            check: "正在修改测试的预期值",
            fail: "正在运行测试",
            again: "正在再次修改 price.ts",
            cases: "正在补充测试",
            pass: "正在运行测试",
            row: "正在修改价格表",
            columns: "正在调整价格表的列",
            note: "正在更新 README",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "手动核算后，仍然多 1 分钱",
              pass: "手动核算，与收据金额一致",
            }[id]
          : {
              read: "读完 price.ts",
              find: "搜索“discount”，在 4 个文件中找到",
              round: "改了 price.ts 的取整方式",
              check: "把测试的预期值改为收据金额",
              fail: "运行测试，1 项失败",
              again: "把 price.ts 改为向下取整",
              cases: "补充住 1 至 3 晚的测试",
              pass: "运行测试，全部通过",
              row: "在价格表里加了折扣行",
              columns: "把价格表改回两列",
              note: "更新了 README 的说明",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "只取整一次",
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
        first: "只对合计四舍五入一次。",
        outcome: "住 3 晚得到 ¥44.42，测试没有通过",
        outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
        redone: "不再单独写函数，直接在计算合计的地方取整。",
      },
      check: {
        label: "测试的预期值",
        reason: "这项测试原来把算错的结果当成了正确金额。",
      },
      cases: {
        label: "住 1 至 3 晚的测试",
        reason: "确认不管住几晚，金额都和收据分毫不差。",
        redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
      },
      row: {
        label: "折扣行",
        reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
        redone: "行名里也写上了折扣比例。",
      },
      columns: {
        label: "价格表的列宽",
        reason: "折扣列已经去掉，改为适合剩下的两列。",
      },
      note: { label: "README 的说明", reason: "这里还写着每晚各自取整。" },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="文件"
          options={[
            { value: "changed", label: "有修改" },
            { value: "all", label: "全部" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            还没有修改
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="文件"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="智能体"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="想改什么？"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "找到处理小数的地方",
                          "只在合计上取整一次",
                          "用收据上的金额测试",
                          "同步价格表和说明",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="正在处理"
                    doneLabel={\`已完成 \${steps.length} 个步骤\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="可以运行 price.test.ts 里的测试吗？"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "共有 6 处修改。住 3 晚的折扣现在是 ¥44.41，与收据一致。"
                  : "共有 6 处修改。按计算，住 3 晚的折扣是 ¥44.41，但还没有运行测试。"}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "只取整一次",
                            reason:
                              "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
                            first: "只对合计四舍五入一次。",
                            outcome: "住 3 晚得到 ¥44.42，测试没有通过",
                            outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
                            redone:
                              "不再单独写函数，直接在计算合计的地方取整。",
                          },
                          check: {
                            label: "测试的预期值",
                            reason: "这项测试原来把算错的结果当成了正确金额。",
                          },
                          cases: {
                            label: "住 1 至 3 晚的测试",
                            reason: "确认不管住几晚，金额都和收据分毫不差。",
                            redone:
                              "加上住 7 晚的情况，确认住得久也不会有偏差。",
                          },
                          row: {
                            label: "折扣行",
                            reason:
                              "已经没有每晚的折扣，改为在合计上方用一行显示。",
                            redone: "行名里也写上了折扣比例。",
                          },
                          columns: {
                            label: "价格表的列宽",
                            reason: "折扣列已经去掉，改为适合剩下的两列。",
                          },
                          note: {
                            label: "README 的说明",
                            reason: "这里还写着每晚各自取整。",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "正在运行测试"
                    : "运行测试，全部通过"
                  : entry.state === "running"
                    ? "正在按采纳的内容重新运行测试"
                    : entry.failures === 0
                      ? "按采纳的内容重新运行了测试，全部通过"
                      : \`按采纳的内容重新运行了测试，\${entry.failures} 项失败\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`正在修改\${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join("和")}\`
                  : \`改好了\${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join("和")}\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "代码保持原样。"
                  : left.length === 0
                    ? \`已采纳 \${taken.length} 处修改。\`
                    : \`已采纳 \${taken.length} 处，\${left.length} 处保留原样。\`}
                {entry.mends.length > 0 &&
                  \`\${labelsOf(entry.mends)
                    .map((label) => \`“\${label}”\`)
                    .join("和")}照我的建议修改，测试就能通过。\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "文件",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["行", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "测试",
                              isTested
                                ? \`审阅前 \${results.length} 项全部通过\`
                                : "未运行",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="提交说明"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "已提交"
                        : entry.mends.length > 0
                          ? "仍然提交"
                          : "提交"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        帮我修好
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "让智能体修改",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "运行测试需要你的许可",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "回到正在改的地方",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "查看汇总",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`\${ready.length} 条建议\`}
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "只取整一次",
                    reason:
                      "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
                    first: "只对合计四舍五入一次。",
                    outcome: "住 3 晚得到 ¥44.42，测试没有通过",
                    outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
                    redone: "不再单独写函数，直接在计算合计的地方取整。",
                  },
                  check: {
                    label: "测试的预期值",
                    reason: "这项测试原来把算错的结果当成了正确金额。",
                  },
                  cases: {
                    label: "住 1 至 3 晚的测试",
                    reason: "确认不管住几晚，金额都和收据分毫不差。",
                    redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
                  },
                  row: {
                    label: "折扣行",
                    reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
                    redone: "行名里也写上了折扣比例。",
                  },
                  columns: {
                    label: "价格表的列宽",
                    reason: "折扣列已经去掉，改为适合剩下的两列。",
                  },
                  note: {
                    label: "README 的说明",
                    reason: "这里还写着每晚各自取整。",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="全部保留原样"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="文件">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            采纳此文件
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="左右对照"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="智能体"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="长行自动换行"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="测试"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`第 \${id} 次 \${failuresIn(results) > 0 ? "失败" : "通过"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>测试</strong>
          )}
        </div>
        <IconButton
          label="关闭测试结果"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="民宿预订网站" />
            <PageHeaderActions>
              <IconButton label="文件" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton
                label="智能体"
                tooltipAlign="end"
                onClick={toggleChat}
              >
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>智能体</DrawerTitle>
                  <DrawerClose label="关闭" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}

export function Reviewing() {
  return <Coding reviewed />;
}`,en:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "Round once",
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
        first: "Rounds the total once, to the nearest cent.",
        outcome: "Gives $44.42 for 3 nights, and the test failed",
        outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
        redone:
          "Rounds down right where the total is worked out, without a function of its own.",
      },
      check: {
        label: "Expected amount",
        reason: "This test took the wrong result for the right amount.",
      },
      cases: {
        label: "Test for 1 to 3 nights",
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
        redone: "Also covers 7 nights, so longer stays are checked too.",
      },
      row: {
        label: "Discount row",
        reason:
          "There is no discount per night any more, so it gets one row above the total.",
        redone: "The row now says how many percent it is.",
      },
      columns: {
        label: "Column widths",
        reason:
          "The discount column is gone, so this fits the two that are left.",
      },
      note: {
        label: "README",
        reason: "It still said that every night is rounded on its own.",
      },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "On a 3-night stay, the member discount is 2 cents more than on the front desk receipt. It should be $44.41, not $44.43. Please fix it.",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "On a 3-night stay, the member discount is 2 cents more than on the front desk receipt. It should be $44.41, not $44.43. Please fix it.",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "Round the member discount once\\n\\nRound the total of the stay down instead of rounding every night.",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "Rounds the total once, to the nearest cent.",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason: "This test took the wrong result for the right amount.",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "Gives $44.42 for 3 nights, and the test failed"
        : "Gives $44.42 for 3 nights, still 1 cent too much";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "Round once",
              reason:
                "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
              first: "Rounds the total once, to the nearest cent.",
              outcome: "Gives $44.42 for 3 nights, and the test failed",
              outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
              redone:
                "Rounds down right where the total is worked out, without a function of its own.",
            },
            check: {
              label: "Expected amount",
              reason: "This test took the wrong result for the right amount.",
            },
            cases: {
              label: "Test for 1 to 3 nights",
              reason:
                "Makes sure the discount matches the receipt to the cent, however many nights.",
              redone: "Also covers 7 nights, so longer stays are checked too.",
            },
            row: {
              label: "Discount row",
              reason:
                "There is no discount per night any more, so it gets one row above the total.",
              redone: "The row now says how many percent it is.",
            },
            columns: {
              label: "Column widths",
              reason:
                "The discount column is gone, so this fits the two that are left.",
            },
            note: {
              label: "README",
              reason: "It still said that every night is rounded on its own.",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "Round once",
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
        first: "Rounds the total once, to the nearest cent.",
        outcome: "Gives $44.42 for 3 nights, and the test failed",
        outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
        redone:
          "Rounds down right where the total is worked out, without a function of its own.",
      },
      check: {
        label: "Expected amount",
        reason: "This test took the wrong result for the right amount.",
      },
      cases: {
        label: "Test for 1 to 3 nights",
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
        redone: "Also covers 7 nights, so longer stays are checked too.",
      },
      row: {
        label: "Discount row",
        reason:
          "There is no discount per night any more, so it gets one row above the total.",
        redone: "The row now says how many percent it is.",
      },
      columns: {
        label: "Column widths",
        reason:
          "The discount column is gone, so this fits the two that are left.",
      },
      note: {
        label: "README",
        reason: "It still said that every night is rounded on its own.",
      },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}: \${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "Done. Have a look at it in the code.",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "Pick a change and choose “Ask for another version”, and I’ll redo just that one.",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`Step \${at === -1 || isLast ? steps.length : at + 1}\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "The agent needs your OK to run the tests"
      : state === "running"
        ? {
            read: "Reading price.ts",
            find: "Searching for “discount”",
            round: "Editing price.ts",
            check: "Editing the expected amount",
            fail: "Running the tests",
            again: "Editing price.ts again",
            cases: "Adding a test",
            pass: "Running the tests",
            row: "Editing the price table",
            columns: "Editing the columns of the price table",
            note: "Editing the README",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "Worked it out by hand, still 1 cent too much",
              pass: "Worked it out by hand, same as the receipt",
            }[id]
          : {
              read: "Read price.ts",
              find: "Searched for “discount” and found it in 4 files",
              round: "Changed the rounding in price.ts",
              check: "Set the expected amount to the one on the receipt",
              fail: "Ran the tests, 1 failed",
              again: "Changed price.ts to round down",
              cases: "Added a test for 1 to 3 nights",
              pass: "Ran the tests, all passed",
              row: "Added a discount row to the price table",
              columns: "Set the price table back to two columns",
              note: "Updated the README",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "Round once",
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
        first: "Rounds the total once, to the nearest cent.",
        outcome: "Gives $44.42 for 3 nights, and the test failed",
        outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
        redone:
          "Rounds down right where the total is worked out, without a function of its own.",
      },
      check: {
        label: "Expected amount",
        reason: "This test took the wrong result for the right amount.",
      },
      cases: {
        label: "Test for 1 to 3 nights",
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
        redone: "Also covers 7 nights, so longer stays are checked too.",
      },
      row: {
        label: "Discount row",
        reason:
          "There is no discount per night any more, so it gets one row above the total.",
        redone: "The row now says how many percent it is.",
      },
      columns: {
        label: "Column widths",
        reason:
          "The discount column is gone, so this fits the two that are left.",
      },
      note: {
        label: "README",
        reason: "It still said that every night is rounded on its own.",
      },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="Files"
          options={[
            { value: "changed", label: "Changed" },
            { value: "all", label: "All" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            No changes yet
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="Files"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="Agent"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="What should change?"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "Find where the discount is rounded",
                          "Round once, for the whole stay",
                          "Test it with the amounts on the receipt",
                          "Update the price table and the docs",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="Working on it"
                    doneLabel={\`Finished \${steps.length} steps\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="May I run the tests in price.test.ts?"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "There are 6 changes. The discount for 3 nights is now $44.41, the same as on the receipt."
                  : "There are 6 changes. By my calculation the discount for 3 nights is now $44.41, but I haven’t run the tests."}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "Round once",
                            reason:
                              "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
                            first:
                              "Rounds the total once, to the nearest cent.",
                            outcome:
                              "Gives $44.42 for 3 nights, and the test failed",
                            outcomeByHand:
                              "Gives $44.42 for 3 nights, still 1 cent too much",
                            redone:
                              "Rounds down right where the total is worked out, without a function of its own.",
                          },
                          check: {
                            label: "Expected amount",
                            reason:
                              "This test took the wrong result for the right amount.",
                          },
                          cases: {
                            label: "Test for 1 to 3 nights",
                            reason:
                              "Makes sure the discount matches the receipt to the cent, however many nights.",
                            redone:
                              "Also covers 7 nights, so longer stays are checked too.",
                          },
                          row: {
                            label: "Discount row",
                            reason:
                              "There is no discount per night any more, so it gets one row above the total.",
                            redone: "The row now says how many percent it is.",
                          },
                          columns: {
                            label: "Column widths",
                            reason:
                              "The discount column is gone, so this fits the two that are left.",
                          },
                          note: {
                            label: "README",
                            reason:
                              "It still said that every night is rounded on its own.",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "Running the tests"
                    : "Ran the tests, all passed"
                  : entry.state === "running"
                    ? "Running the tests on what you accepted"
                    : entry.failures === 0
                      ? "Ran the tests on what you accepted, all passed"
                      : \`Ran the tests on what you accepted, \${entry.failures} failed\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`Fixing \${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join(" and ")}\`
                  : \`Fixed \${labelsOf(entry.changes)
                      .map((label) => \`“\${label}”\`)
                      .join(" and ")}\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "The code is as it was."
                  : left.length === 0
                    ? \`\${taken.length} \${taken.length === 1 ? "change" : "changes"} made.\`
                    : \`\${taken.length} \${taken.length === 1 ? "change" : "changes"} made, \${left.length} left as it was.\`}
                {entry.mends.length > 0 &&
                  \` With \${labelsOf(entry.mends)
                    .map((label) => \`“\${label}”\`)
                    .join(" and ")} the way I suggested, the tests would pass.\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "Files",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["Lines", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "Tests",
                              isTested
                                ? \`All \${results.length} passed before your review\`
                                : "Not run",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="Commit message"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "Committed"
                        : entry.mends.length > 0
                          ? "Commit anyway"
                          : "Commit"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        Fix it for me
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "Ask the agent",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "The agent needs your OK to run the tests",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "Go to current edit",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "Show summary",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={
          ready.length === 1 ? "1 suggestion" : \`\${ready.length} suggestions\`
        }
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "Round once",
                    reason:
                      "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
                    first: "Rounds the total once, to the nearest cent.",
                    outcome: "Gives $44.42 for 3 nights, and the test failed",
                    outcomeByHand:
                      "Gives $44.42 for 3 nights, still 1 cent too much",
                    redone:
                      "Rounds down right where the total is worked out, without a function of its own.",
                  },
                  check: {
                    label: "Expected amount",
                    reason:
                      "This test took the wrong result for the right amount.",
                  },
                  cases: {
                    label: "Test for 1 to 3 nights",
                    reason:
                      "Makes sure the discount matches the receipt to the cent, however many nights.",
                    redone:
                      "Also covers 7 nights, so longer stays are checked too.",
                  },
                  row: {
                    label: "Discount row",
                    reason:
                      "There is no discount per night any more, so it gets one row above the total.",
                    redone: "The row now says how many percent it is.",
                  },
                  columns: {
                    label: "Column widths",
                    reason:
                      "The discount column is gone, so this fits the two that are left.",
                  },
                  note: {
                    label: "README",
                    reason:
                      "It still said that every night is rounded on its own.",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="Keep all as is"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="Files">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            Accept file
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="Show side by side"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="Agent"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="Wrap long lines"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="Tests"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`Run \${id} \${failuresIn(results) > 0 ? "failed" : "passed"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>Tests</strong>
          )}
        </div>
        <IconButton
          label="Close test results"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="Guesthouse booking" />
            <PageHeaderActions>
              <IconButton label="Files" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton label="Agent" tooltipAlign="end" onClick={toggleChat}>
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>Agent</DrawerTitle>
                  <DrawerClose label="Close" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}

export function Reviewing() {
  return <Coding reviewed />;
}`,key:`coding-with-agent.code.reviewing`},needs:{parts:`action-bar.activity-row.agent-icons.agent-steps.approval.button.change-bar.change-in-text.chat-thread.code-block.code-changes.collapsible.composer.content-transition.drawer.file-changes.icon.message.metadata.page.page-header.plan.popover.proposed-change.resizable.scroll-area.segmented-control.surface.terminal.textarea.toggle.tooltip`.split(`.`),packages:[`bun`]},title:e.exampleReviewing,flush:!0,of:R})]})}export{Ot as default,Ze as meta,Qe as texts};