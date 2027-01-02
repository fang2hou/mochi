import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Br as t,Gd as n,Gl as r,Gn as i,Gr as a,Hl as o,Hr as s,No as c,Po as l,Vo as u,Xi as d,Xr as f,Zi as p,_d as m,a as h,b as g,br as _,du as v,jo as y,lr as b,o as x,qd as S,ta as C,tu as w,x as T,xa as E,xo as D,yn as O}from"./index-eVpQbN2Q.js";import{t as k}from"./key-round-B3IXPnLz.js";import{t as A}from"./code-block-DQo4UQNU.js";import{t as j}from"./code-versions-B3hVKk5v.js";import{n as M}from"./page-n_Y3A1Gz.js";var N={name:`braces`,size:24,node:[[`path`,{d:`M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1`,key:`ezmyqa`}],[`path`,{d:`M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1`,key:`e1hn23`}]],aliases:[`curly-braces`]};N.node;var P=n(N),F=e(S(),1),I=v(),L={title:{ja:`APIリファレンス`,zh:`API参考`,en:`API reference`},group:`screens`,topic:`reading`},R=p({ja:{exampleEndpoint:`リクエストとレスポンスのあるエンドポイント`,exampleOutcomes:`テストリクエストの結果`,title:`請求書API`,endpoint:`エンドポイント`,createShort:`作成`,getShort:`取得`,listShort:`一覧`,create:`請求書を作成する`,createLead:`請求書を下書きとして保存します。まだ取引先には送信されません。`,get:`請求書を取得する`,getLead:`指定した請求書1件を現在の支払い状況とともに返します。`,list:`請求書を一覧表示する`,listLead:`請求書を新しい順で返します。`,parameters:`パラメーター`,required:`必須`,fields:`フィールド`,language:`プログラミング言語`,copyPath:`パスをコピー`,customer:`請求先となる取引先のIDです。`,lines:`請求する明細です。指定した順番で印字されます。`,description:`明細行の品目名です。200文字まで指定できます。`,quantity:`小数点以下3桁まで指定できます。`,unitPrice:`通貨の最小単位の整数です。日本円なら1240で1,240円を表します。`,currency:`JPYなどの3文字コードです。省略するとアカウントの通貨が使われます。`,due:`支払期限日です。省略すると送信から30日後になります。`,reminder:`未払いのまま期限を過ぎたときに取引先へ催促を送ります。`,daysAfter:`支払期限からの経過日数です。`,copyTo:`控えを受け取るメールアドレスです。`,id:`請求書のIDです。`,expand:`IDだけでなく取引先の情報全体を返します。`,status:`指定した状態のみに絞ります。draft、sent、paid、overdueが使えます。`,limit:`一度に取得する件数です。1から100まで指定でき、既定値は20です。`,after:`このIDの請求書よりあとの続きを取得します。`,response:`レスポンス`,sendTest:`テスト送信`,sending:`送信中`,testResult:e=>`${e}でテスト応答`,created:`請求書を作成しました`,createdText:`下書きを保存しました。準備ができたら送信してください。`,found:`請求書を取得しました`,foundText:`レスポンスには常に最新の状態が入ります。`,listed:`請求書の一覧を取得しました`,listedText:`has_moreがtrueの場合、続きの請求書があります。`,invalid:`不正なフィールド`,invalidText:`修正が必要なフィールド名がエラーに含まれます。`,unauthorized:`APIキーが無効です`,unauthorizedText:`APIキーが指定されていないか、すでに失効しています。`,missing:`請求書が見つかりません`,missingText:`テスト用のキーでは本番の請求書を参照できません。`,limited:`リクエストが多すぎます`,limitedText:`retry_afterの秒数だけ待ってから再試行してください。`,outcome:`結果`,outcomeSending:`送信中`,outcomeCreated:`作成完了`,outcomeRefused:`拒否`,outcomeOffline:`応答なし`,refusedText:`このテストキーは12月12日に失効しています。`,newKey:`キーを新規作成`,offline:`サーバーから応答がありません`,offlineText:`請求書は作成されていません。そのまま安全に再送できます。`,tryAgain:`再試行`,currencyCode:`JPY`,lineText:`導入ワークショップ2日間`},zh:{exampleEndpoint:`含请求与响应的接口`,exampleOutcomes:`测试请求的结果`,title:`账单API`,endpoint:`接口`,createShort:`创建`,getShort:`查询`,listShort:`列表`,create:`创建账单`,createLead:`将账单保存为草稿，此时还不会发送给客户。`,get:`查询账单`,getLead:`返回单张账单及其当前的付款状态。`,list:`获取账单列表`,listLead:`按创建时间倒序返回你的账单。`,parameters:`参数`,required:`必填`,fields:`字段`,language:`编程语言`,copyPath:`复制路径`,customer:`账单所属客户的ID。`,lines:`收费明细行，按传入顺序打印。`,description:`该行的说明文字，最多200个字符。`,quantity:`最多支持三位小数。`,unitPrice:`以币种的最小单位表示，例如1240代表12.40元。`,currency:`三位字母代码，例如CNY。留空则使用账户默认币种。`,due:`最后付款日期。留空则为发送后30天。`,reminder:`账单逾期未付时向客户发送提醒。`,daysAfter:`到期日之后的天数。`,copyTo:`接收账单副本的电子邮箱。`,id:`账单的ID。`,expand:`返回完整的客户对象，而非仅返回ID。`,status:`仅返回该状态的账单，可选draft、sent、paid或overdue。`,limit:`单次返回条数，范围1至100，默认为20。`,after:`从该ID的账单之后继续分页。`,response:`响应`,sendTest:`发送测试请求`,sending:`发送中`,testResult:e=>`测试响应耗时${e}`,created:`账单已创建`,createdText:`草稿已保存，准备好后即可发送。`,found:`已找到账单`,foundText:`响应中始终返回最新的付款状态。`,listed:`已获取账单列表`,listedText:`如果has_more为true，表示后面还有更多账单。`,invalid:`字段无效`,invalidText:`错误信息中会指明需要修正的字段。`,unauthorized:`API密钥无效`,unauthorizedText:`未提供密钥，或该密钥已被吊销。`,missing:`未找到该账单`,missingText:`测试密钥无法查看正式账单。`,limited:`请求过于频繁`,limitedText:`请按retry_after指定的秒数等待后再试。`,outcome:`结果`,outcomeSending:`发送中`,outcomeCreated:`已创建`,outcomeRefused:`已拒绝`,outcomeOffline:`无响应`,refusedText:`此测试密钥已于12月12日吊销。`,newKey:`创建新密钥`,offline:`服务器未响应`,offlineText:`账单尚未创建，可以放心重新发送请求。`,tryAgain:`重试`,currencyCode:`CNY`,lineText:`两日技术培训工作坊`},en:{exampleEndpoint:`Endpoint with request and response`,exampleOutcomes:`Outcomes of a test request`,title:`Invoices API`,endpoint:`Endpoint`,createShort:`Create`,getShort:`Retrieve`,listShort:`List`,create:`Create an invoice`,createLead:`Saves the invoice as a draft. Nothing is sent to the customer yet.`,get:`Retrieve an invoice`,getLead:`Returns one invoice with its current payment status.`,list:`List invoices`,listLead:`Returns your invoices, newest first.`,parameters:`Parameters`,required:`Required`,fields:`Fields`,language:`Programming language`,copyPath:`Copy path`,customer:`ID of the customer being billed.`,lines:`Items you are charging for, in the order they print.`,description:`Text shown on this line, up to 200 characters.`,quantity:`Accepts up to three decimal places.`,unitPrice:`Amount in the currency’s smallest unit, such as 1240 for $12.40.`,currency:`Three-letter code such as USD. Defaults to your account currency.`,due:`Last day to pay. Defaults to 30 days after sending.`,reminder:`Sends a reminder if the invoice is still unpaid.`,daysAfter:`Days after the due date.`,copyTo:`Email address that receives a copy.`,id:`ID of the invoice.`,expand:`Returns the full customer object instead of only its ID.`,status:`Returns only invoices in this status: draft, sent, paid, or overdue.`,limit:`Number of invoices to return, from 1 to 100. Defaults to 20.`,after:`Continues after the invoice with this ID.`,response:`Response`,sendTest:`Send test`,sending:`Sending`,testResult:e=>`Test response in ${e}`,created:`Invoice created`,createdText:`The draft is saved. Send it when you are ready.`,found:`Invoice found`,foundText:`The response always shows the current status.`,listed:`Invoices listed`,listedText:`If has_more is true, more invoices follow.`,invalid:`Invalid field`,invalidText:`The error names the field to fix.`,unauthorized:`API key rejected`,unauthorizedText:`The key is missing or has been revoked.`,missing:`Invoice not found`,missingText:`Test keys cannot read live invoices.`,limited:`Too many requests`,limitedText:`Wait for the seconds in retry_after, then try again.`,outcome:`Outcome`,outcomeSending:`Sending`,outcomeCreated:`Created`,outcomeRefused:`Refused`,outcomeOffline:`No response`,refusedText:`This test key was revoked on December 12.`,newKey:`Create new key`,offline:`The server did not respond`,offlineText:`No invoice was created. You can safely send the request again.`,tryAgain:`Try again`,currencyCode:`USD`,lineText:`Two-day design workshop`}},`api-reference.texts`),z=`https://api.example.com/v4`,B=e=>JSON.stringify(e,null,2);function V(){let e=d(R),t={id:`inv_1042`,status:`draft`,customer:`cus_4182`,currency:e.currencyCode,total:248e3,due_on:`2027-01-31`},n={status:`401`,tone:`danger`,title:e.unauthorized,text:e.unauthorizedText,body:B({error:{code:`key_not_accepted`}})},r=t=>({status:`400`,tone:`danger`,title:e.invalid,text:e.invalidText,body:B({error:{code:`invalid_field`,field:t}})}),i={status:`429`,tone:`warning`,title:e.limited,text:e.limitedText,body:B({error:{code:`too_many_requests`,retry_after:12}})};return[{id:`create`,method:`POST`,path:`/invoices`,title:e.create,lead:e.createLead,parameters:[{name:`customer`,type:`string`,required:!0,text:e.customer},{name:`lines`,type:`array`,required:!0,text:e.lines,fields:[{name:`description`,type:`string`,required:!0,text:e.description},{name:`unit_price`,type:`integer`,required:!0,text:e.unitPrice},{name:`quantity`,type:`number`,text:e.quantity}]},{name:`currency`,type:`string`,text:e.currency},{name:`due_on`,type:`date`,text:e.due},{name:`reminder`,type:`object`,text:e.reminder,fields:[{name:`days_after`,type:`integer`,text:e.daysAfter},{name:`copy_to`,type:`string`,text:e.copyTo}]}],curl:`curl ${z}/invoices \\
  -H "Authorization: Bearer $API_KEY" \\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "${e.lineText}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'`,typescript:`await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "${e.lineText}",
    unitPrice: 124000,
    quantity: 2,
  }],
});`,python:`client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "${e.lineText}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)`,answers:[{status:`201`,tone:`success`,title:e.created,text:e.createdText,body:B(t)},r(`lines[0].unit_price`),n,i]},{id:`get`,method:`GET`,path:`/invoices/{id}`,title:e.get,lead:e.getLead,parameters:[{name:`id`,type:`string`,required:!0,text:e.id},{name:`expand`,type:`boolean`,text:e.expand}],curl:`curl ${z}/invoices/inv_1042 \\
  -H "Authorization: Bearer $API_KEY"`,typescript:`await client.invoices.get("inv_1042");`,python:`client.invoices.get("inv_1042")`,answers:[{status:`200`,tone:`success`,title:e.found,text:e.foundText,body:B({...t,status:`paid`})},n,{status:`404`,tone:`danger`,title:e.missing,text:e.missingText,body:B({error:{code:`invoice_not_found`}})}]},{id:`list`,method:`GET`,path:`/invoices`,title:e.list,lead:e.listLead,parameters:[{name:`status`,type:`string`,text:e.status},{name:`limit`,type:`integer`,text:e.limit},{name:`after`,type:`string`,text:e.after}],curl:`curl "${z}/invoices?status=overdue" \\
  -H "Authorization: Bearer $API_KEY"`,typescript:`await client.invoices.list({
  status: "overdue",
});`,python:`client.invoices.list(status="overdue")`,answers:[{status:`200`,tone:`success`,title:e.listed,text:e.listedText,body:B({has_more:!0,invoices:[{id:`inv_1038`,total:86e3},{id:`inv_1031`,total:412e3}]})},r(`status`),n]}]}var H={display:`flex`,flexDirection:`column`,gap:`var(--space-8)`,minWidth:0},U={margin:0,color:`var(--color-text-strong)`,fontSize:`var(--text-title)`,lineHeight:`var(--leading-title)`};function W({parameters:e}){let t=d(R);return(0,I.jsx)(i,{layout:`stacked`,items:e.map(({name:e,type:n,required:r,text:i,fields:a})=>[e,a===void 0?i:(0,I.jsxs)(I.Fragment,{children:[i,(0,I.jsxs)(y,{defaultOpen:e===`lines`,children:[(0,I.jsx)(l,{trailing:a.length,children:t.fields}),(0,I.jsx)(c,{framed:!0,children:(0,I.jsx)(W,{parameters:a})})]})]}),(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`code`,{children:n}),r&&(0,I.jsx)(b,{leading:null,children:t.required})]})])})}function G({tone:e,title:t,text:n}){return(0,I.jsxs)(`div`,{style:{...H,gap:`var(--space-2)`,alignItems:`start`},children:[(0,I.jsx)(b,{tone:e,children:t}),(0,I.jsx)(`span`,{style:{color:`var(--color-text-2)`,fontSize:`var(--text-note)`,lineHeight:`var(--leading-note)`},children:n})]})}function K({endpoint:e}){let t=d(R),[n,i]=(0,F.useState)(e.answers[0].status),[a,s]=(0,F.useState)(!1),[c,l]=(0,F.useState)(),f=e.answers.find(e=>e.status===n),p=async()=>{s(!0),await new Promise(e=>{window.setTimeout(e,1200)}),s(!1),i(e.answers[0].status),l(148+Math.round(Math.random()*60))};return(0,I.jsxs)(`div`,{style:H,children:[(0,I.jsx)(j,{label:t.language,storageKey:`code-language`,versions:[{value:`curl`,label:`cURL`,code:e.curl},{value:`typescript`,label:`TypeScript`,code:e.typescript},{value:`python`,label:`Python`,code:e.python}]}),(0,I.jsx)(_,{tone:`primary`,feedback:a?`working`:`idle`,workingLabel:t.sending,leading:(0,I.jsx)(o,{icon:m}),style:{width:`100%`},onClick:()=>void p(),children:t.sendTest}),(0,I.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-4)`,marginTop:`var(--space-4)`},children:[(0,I.jsx)(`h2`,{style:U,children:t.response}),(0,I.jsx)(u,{label:t.response,size:`compact`,options:e.answers.map(e=>({value:e.status,label:e.status})),value:n,onValueChange:e=>{i(e),l(void 0)}})]}),(0,I.jsx)(r,{value:`${n} ${c??``}`,children:(0,I.jsxs)(`div`,{style:H,children:[(0,I.jsx)(G,{...f}),(0,I.jsx)(A,{fileName:c===void 0?void 0:t.testResult(`${c} ms`),label:t.response,code:f.body})]})})]})}function q(){let e=d(R),t=V(),[n,r]=(0,F.useState)(`create`),i=t.find(({id:e})=>e===n),a=E(600);return(0,I.jsx)(`div`,{style:{height:`100dvh`},children:(0,I.jsxs)(M,{children:[(0,I.jsxs)(`header`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-4) var(--space-8)`,padding:`var(--space-6) var(--space-8)`},children:[(0,I.jsxs)(`strong`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-4)`},children:[(0,I.jsx)(o,{icon:P,size:20}),e.title]}),(0,I.jsx)(u,{label:e.endpoint,options:[{value:`create`,label:e.createShort},{value:`get`,label:e.getShort},{value:`list`,label:e.listShort}],value:n,onValueChange:r})]}),(0,I.jsx)(f,{radius:`section`,render:(0,I.jsx)(`main`,{}),style:{display:`flex`,flex:1,minHeight:0,overflow:`clip`,margin:`0 var(--space-4) var(--space-4)`},children:(0,I.jsx)(D,{style:{flex:1},children:(0,I.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, 300px), 1fr))`,gap:`var(--space-16) var(--space-12)`,padding:a?`var(--space-8) 0 var(--space-8) var(--space-8)`:`var(--space-12) var(--space-4) var(--space-12) var(--space-12)`},children:[(0,I.jsxs)(`div`,{style:H,children:[(0,I.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-4)`},children:[(0,I.jsx)(b,{leading:null,children:i.method}),(0,I.jsx)(`code`,{style:{overflowWrap:`anywhere`},children:i.path}),(0,I.jsx)(O,{text:`${z}${i.path}`,label:e.copyPath})]}),(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`h1`,{style:{...U,fontSize:`var(--text-page)`,lineHeight:`var(--leading-page)`},children:i.title}),(0,I.jsx)(`p`,{style:{margin:`var(--space-3) 0 0`},children:i.lead})]}),(0,I.jsx)(`h2`,{style:{...U,marginTop:`var(--space-4)`},children:e.parameters}),(0,I.jsx)(W,{parameters:i.parameters})]}),(0,I.jsx)(K,{endpoint:i})]})},n)})]})})}function J(){let e=d(R),[n,i]=(0,F.useState)(`refused`),c=(0,F.useRef)(0);(0,F.useEffect)(()=>()=>window.clearTimeout(c.current),[]);let l=()=>{i(`sending`),window.clearTimeout(c.current),c.current=window.setTimeout(()=>i(`created`),1600)},f={sending:null,created:(0,I.jsxs)(`div`,{style:H,children:[(0,I.jsx)(C,{tone:`success`,title:e.created,children:e.createdText}),(0,I.jsx)(A,{label:e.response,code:`{
  "id": "inv_1042",
  "status": "draft",
  "total": 248000
}`})]}),refused:(0,I.jsx)(C,{tone:`danger`,title:e.unauthorized,actions:(0,I.jsx)(w,{tone:`secondary`,size:`compact`,leading:(0,I.jsx)(o,{icon:k}),onClick:l,children:e.newKey}),children:e.refusedText}),offline:(0,I.jsx)(C,{tone:`danger`,title:e.offline,children:e.offlineText})};return(0,I.jsxs)(`div`,{style:{...H,alignItems:`center`,width:480},children:[(0,I.jsx)(u,{label:e.outcome,widths:`own`,options:[{value:`sending`,label:e.outcomeSending},{value:`created`,label:e.outcomeCreated},{value:`refused`,label:e.outcomeRefused},{value:`offline`,label:e.outcomeOffline}],value:n,onValueChange:e=>{window.clearTimeout(c.current),i(e)}}),(0,I.jsxs)(t,{style:{width:`100%`},children:[(0,I.jsx)(s,{children:(0,I.jsx)(a,{children:e.create})}),(0,I.jsx)(_,{tone:`primary`,feedback:n===`sending`?`working`:`idle`,workingLabel:e.sending,leading:(0,I.jsx)(o,{icon:m}),onClick:l,children:n===`offline`?e.tryAgain:e.sendTest}),(0,I.jsx)(r,{value:n,loading:n===`sending`,skeleton:(0,I.jsx)(h,{children:(0,I.jsx)(x,{shape:`text`,count:3})}),children:f[n]})]})]})}function Y(){let e=d(R);return(0,I.jsxs)(T,{children:[(0,I.jsx)(g,{id:`endpoint-page`,code:{ja:`import { Braces, Play } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { CodeBlock } from "./ui/code-block";
import { CodeVersions } from "./ui/code-versions";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { useNarrow } from "./ui/use-narrow";

const address = "https://api.example.com/v4";

type EndpointId = "create" | "get" | "list";

interface Parameter {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly text: string;
  readonly fields?: readonly Parameter[];
}

interface Answer {
  readonly status: string;
  readonly tone: BadgeTone;
  readonly title: string;
  readonly text: string;
  readonly body: string;
}

interface Endpoint {
  readonly id: EndpointId;
  readonly method: string;
  readonly path: string;
  readonly title: string;
  readonly lead: string;
  readonly parameters: readonly Parameter[];
  readonly curl: string;
  readonly typescript: string;
  readonly python: string;
  readonly answers: readonly Answer[];
}

const inLines = (value: unknown) => JSON.stringify(value, null, 2);

function useEndpoints(): readonly Endpoint[] {
  const invoice = {
    id: "inv_1042",
    status: "draft",
    customer: "cus_4182",
    currency: "JPY",
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: "APIキーが無効です",
    text: "APIキーが指定されていないか、すでに失効しています。",
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: "不正なフィールド",
    text: "修正が必要なフィールド名がエラーに含まれます。",
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: "リクエストが多すぎます",
    text: "retry_afterの秒数だけ待ってから再試行してください。",
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: "請求書を作成する",
      lead: "請求書を下書きとして保存します。まだ取引先には送信されません。",
      parameters: [
        {
          name: "customer",
          type: "string",
          required: true,
          text: "請求先となる取引先のIDです。",
        },
        {
          name: "lines",
          type: "array",
          required: true,
          text: "請求する明細です。指定した順番で印字されます。",
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: "明細行の品目名です。200文字まで指定できます。",
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: "通貨の最小単位の整数です。日本円なら1240で1,240円を表します。",
            },
            {
              name: "quantity",
              type: "number",
              text: "小数点以下3桁まで指定できます。",
            },
          ],
        },
        {
          name: "currency",
          type: "string",
          text: "JPYなどの3文字コードです。省略するとアカウントの通貨が使われます。",
        },
        {
          name: "due_on",
          type: "date",
          text: "支払期限日です。省略すると送信から30日後になります。",
        },
        {
          name: "reminder",
          type: "object",
          text: "未払いのまま期限を過ぎたときに取引先へ催促を送ります。",
          fields: [
            {
              name: "days_after",
              type: "integer",
              text: "支払期限からの経過日数です。",
            },
            {
              name: "copy_to",
              type: "string",
              text: "控えを受け取るメールアドレスです。",
            },
          ],
        },
      ],
      curl: \`curl \${address}/invoices \\\\
  -H "Authorization: Bearer $API_KEY" \\\\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "\${"導入ワークショップ2日間"}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'\`,
      typescript: \`await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "\${"導入ワークショップ2日間"}",
    unitPrice: 124000,
    quantity: 2,
  }],
});\`,
      python: \`client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "\${"導入ワークショップ2日間"}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)\`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: "請求書を作成しました",
          text: "下書きを保存しました。準備ができたら送信してください。",
          body: inLines(invoice),
        },
        invalid("lines[0].unit_price"),
        unauthorized,
        limited,
      ],
    },
    {
      id: "get",
      method: "GET",
      path: "/invoices/{id}",
      title: "請求書を取得する",
      lead: "指定した請求書1件を現在の支払い状況とともに返します。",
      parameters: [
        {
          name: "id",
          type: "string",
          required: true,
          text: "請求書のIDです。",
        },
        {
          name: "expand",
          type: "boolean",
          text: "IDだけでなく取引先の情報全体を返します。",
        },
      ],
      curl: \`curl \${address}/invoices/inv_1042 \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.get("inv_1042");\`,
      python: \`client.invoices.get("inv_1042")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "請求書を取得しました",
          text: "レスポンスには常に最新の状態が入ります。",
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: "請求書が見つかりません",
          text: "テスト用のキーでは本番の請求書を参照できません。",
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: "請求書を一覧表示する",
      lead: "請求書を新しい順で返します。",
      parameters: [
        {
          name: "status",
          type: "string",
          text: "指定した状態のみに絞ります。draft、sent、paid、overdueが使えます。",
        },
        {
          name: "limit",
          type: "integer",
          text: "一度に取得する件数です。1から100まで指定でき、既定値は20です。",
        },
        {
          name: "after",
          type: "string",
          text: "このIDの請求書よりあとの続きを取得します。",
        },
      ],
      curl: \`curl "\${address}/invoices?status=overdue" \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.list({
  status: "overdue",
});\`,
      python: \`client.invoices.list(status="overdue")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "請求書の一覧を取得しました",
          text: "has_moreがtrueの場合、続きの請求書があります。",
          body: inLines({
            has_more: true,
            invoices: [
              { id: "inv_1038", total: 86000 },
              { id: "inv_1031", total: 412000 },
            ],
          }),
        },
        invalid("status"),
        unauthorized,
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
} as const;

function Parameters({
  parameters,
}: {
  readonly parameters: readonly Parameter[];
}) {
  return (
    <DescriptionList
      layout="stacked"
      items={parameters.map(({ name, type, required, text, fields }) => [
        name,
        fields === undefined ? (
          text
        ) : (
          <>
            {text}
            <Collapsible defaultOpen={name === "lines"}>
              <CollapsibleTrigger trailing={fields.length}>
                フィールド
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>必須</Badge>}
        </>,
      ])}
    />
  );
}

function AnswerText({ tone, title, text }: Omit<Answer, "status" | "body">) {
  return (
    <div style={{ ...column, gap: "var(--space-2)", alignItems: "start" }}>
      <Badge tone={tone}>{title}</Badge>
      <span
        style={{
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {text}
      </span>
    </div>
  );
}

function RequestAndAnswer({ endpoint }: { readonly endpoint: Endpoint }) {
  const [status, setStatus] = useState(endpoint.answers[0]!.status);
  const [isSending, setIsSending] = useState(false);
  const [took, setTook] = useState<number>();
  const answer = endpoint.answers.find((each) => each.status === status)!;
  const send = async () => {
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setIsSending(false);
    setStatus(endpoint.answers[0]!.status);
    setTook(148 + Math.round(Math.random() * 60));
  };
  return (
    <div style={column}>
      <CodeVersions
        label="プログラミング言語"
        storageKey="code-language"
        versions={[
          { value: "curl", label: "cURL", code: endpoint.curl },
          {
            value: "typescript",
            label: "TypeScript",
            code: endpoint.typescript,
          },
          { value: "python", label: "Python", code: endpoint.python },
        ]}
      />
      <FeedbackButton
        tone="primary"
        feedback={isSending ? "working" : "idle"}
        workingLabel="送信中"
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        テスト送信
      </FeedbackButton>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
          marginTop: "var(--space-4)",
        }}
      >
        <h2 style={heading}>レスポンス</h2>
        <SegmentedControl
          label="レスポンス"
          size="compact"
          options={endpoint.answers.map((each) => ({
            value: each.status,
            label: each.status,
          }))}
          value={status}
          onValueChange={(next) => {
            setStatus(next);
            setTook(undefined);
          }}
        />
      </div>
      <ContentTransition value={\`\${status} \${took ?? ""}\`}>
        <div style={column}>
          <AnswerText {...answer} />
          <CodeBlock
            fileName={
              took === undefined ? undefined : \`\${\`\${took} ms\`}でテスト応答\`
            }
            label="レスポンス"
            code={answer.body}
          />
        </div>
      </ContentTransition>
    </div>
  );
}

export function EndpointPage() {
  const endpoints = useEndpoints();
  const [chosen, setChosen] = useState<EndpointId>("create");
  const endpoint = endpoints.find(({ id }) => id === chosen)!;
  const isPhone = useNarrow(600);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-4) var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <strong
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
            }}
          >
            <Icon icon={Braces} size={20} />
            請求書API
          </strong>
          <SegmentedControl
            label="エンドポイント"
            options={[
              { value: "create", label: "作成" },
              { value: "get", label: "取得" },
              { value: "list", label: "一覧" },
            ]}
            value={chosen}
            onValueChange={setChosen}
          />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            overflow: "clip",
            margin: "0 var(--space-4) var(--space-4)",
          }}
        >
          <ScrollArea key={chosen} style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "var(--space-16) var(--space-12)",
                // The scroll bar has its own 16 px at the end.
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12) var(--space-4) var(--space-12) var(--space-12)",
              }}
            >
              <div style={column}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-4)",
                  }}
                >
                  <Badge leading={null}>{endpoint.method}</Badge>
                  <code style={{ overflowWrap: "anywhere" }}>
                    {endpoint.path}
                  </code>
                  <CopyButton
                    text={\`\${address}\${endpoint.path}\`}
                    label="パスをコピー"
                  />
                </div>
                <div>
                  <h1
                    style={{
                      ...heading,
                      fontSize: "var(--text-page)",
                      lineHeight: "var(--leading-page)",
                    }}
                  >
                    {endpoint.title}
                  </h1>
                  <p style={{ margin: "var(--space-3) 0 0" }}>
                    {endpoint.lead}
                  </p>
                </div>
                <h2 style={{ ...heading, marginTop: "var(--space-4)" }}>
                  パラメーター
                </h2>
                <Parameters parameters={endpoint.parameters} />
              </div>
              <RequestAndAnswer endpoint={endpoint} />
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}`,zh:`import { Braces, Play } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { CodeBlock } from "./ui/code-block";
import { CodeVersions } from "./ui/code-versions";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { useNarrow } from "./ui/use-narrow";

const address = "https://api.example.com/v4";

type EndpointId = "create" | "get" | "list";

interface Parameter {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly text: string;
  readonly fields?: readonly Parameter[];
}

interface Answer {
  readonly status: string;
  readonly tone: BadgeTone;
  readonly title: string;
  readonly text: string;
  readonly body: string;
}

interface Endpoint {
  readonly id: EndpointId;
  readonly method: string;
  readonly path: string;
  readonly title: string;
  readonly lead: string;
  readonly parameters: readonly Parameter[];
  readonly curl: string;
  readonly typescript: string;
  readonly python: string;
  readonly answers: readonly Answer[];
}

const inLines = (value: unknown) => JSON.stringify(value, null, 2);

function useEndpoints(): readonly Endpoint[] {
  const invoice = {
    id: "inv_1042",
    status: "draft",
    customer: "cus_4182",
    currency: "CNY",
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: "API密钥无效",
    text: "未提供密钥，或该密钥已被吊销。",
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: "字段无效",
    text: "错误信息中会指明需要修正的字段。",
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: "请求过于频繁",
    text: "请按retry_after指定的秒数等待后再试。",
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: "创建账单",
      lead: "将账单保存为草稿，此时还不会发送给客户。",
      parameters: [
        {
          name: "customer",
          type: "string",
          required: true,
          text: "账单所属客户的ID。",
        },
        {
          name: "lines",
          type: "array",
          required: true,
          text: "收费明细行，按传入顺序打印。",
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: "该行的说明文字，最多200个字符。",
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: "以币种的最小单位表示，例如1240代表12.40元。",
            },
            { name: "quantity", type: "number", text: "最多支持三位小数。" },
          ],
        },
        {
          name: "currency",
          type: "string",
          text: "三位字母代码，例如CNY。留空则使用账户默认币种。",
        },
        {
          name: "due_on",
          type: "date",
          text: "最后付款日期。留空则为发送后30天。",
        },
        {
          name: "reminder",
          type: "object",
          text: "账单逾期未付时向客户发送提醒。",
          fields: [
            { name: "days_after", type: "integer", text: "到期日之后的天数。" },
            {
              name: "copy_to",
              type: "string",
              text: "接收账单副本的电子邮箱。",
            },
          ],
        },
      ],
      curl: \`curl \${address}/invoices \\\\
  -H "Authorization: Bearer $API_KEY" \\\\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "\${"两日技术培训工作坊"}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'\`,
      typescript: \`await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "\${"两日技术培训工作坊"}",
    unitPrice: 124000,
    quantity: 2,
  }],
});\`,
      python: \`client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "\${"两日技术培训工作坊"}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)\`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: "账单已创建",
          text: "草稿已保存，准备好后即可发送。",
          body: inLines(invoice),
        },
        invalid("lines[0].unit_price"),
        unauthorized,
        limited,
      ],
    },
    {
      id: "get",
      method: "GET",
      path: "/invoices/{id}",
      title: "查询账单",
      lead: "返回单张账单及其当前的付款状态。",
      parameters: [
        { name: "id", type: "string", required: true, text: "账单的ID。" },
        {
          name: "expand",
          type: "boolean",
          text: "返回完整的客户对象，而非仅返回ID。",
        },
      ],
      curl: \`curl \${address}/invoices/inv_1042 \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.get("inv_1042");\`,
      python: \`client.invoices.get("inv_1042")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "已找到账单",
          text: "响应中始终返回最新的付款状态。",
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: "未找到该账单",
          text: "测试密钥无法查看正式账单。",
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: "获取账单列表",
      lead: "按创建时间倒序返回你的账单。",
      parameters: [
        {
          name: "status",
          type: "string",
          text: "仅返回该状态的账单，可选draft、sent、paid或overdue。",
        },
        {
          name: "limit",
          type: "integer",
          text: "单次返回条数，范围1至100，默认为20。",
        },
        { name: "after", type: "string", text: "从该ID的账单之后继续分页。" },
      ],
      curl: \`curl "\${address}/invoices?status=overdue" \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.list({
  status: "overdue",
});\`,
      python: \`client.invoices.list(status="overdue")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "已获取账单列表",
          text: "如果has_more为true，表示后面还有更多账单。",
          body: inLines({
            has_more: true,
            invoices: [
              { id: "inv_1038", total: 86000 },
              { id: "inv_1031", total: 412000 },
            ],
          }),
        },
        invalid("status"),
        unauthorized,
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
} as const;

function Parameters({
  parameters,
}: {
  readonly parameters: readonly Parameter[];
}) {
  return (
    <DescriptionList
      layout="stacked"
      items={parameters.map(({ name, type, required, text, fields }) => [
        name,
        fields === undefined ? (
          text
        ) : (
          <>
            {text}
            <Collapsible defaultOpen={name === "lines"}>
              <CollapsibleTrigger trailing={fields.length}>
                字段
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>必填</Badge>}
        </>,
      ])}
    />
  );
}

function AnswerText({ tone, title, text }: Omit<Answer, "status" | "body">) {
  return (
    <div style={{ ...column, gap: "var(--space-2)", alignItems: "start" }}>
      <Badge tone={tone}>{title}</Badge>
      <span
        style={{
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {text}
      </span>
    </div>
  );
}

function RequestAndAnswer({ endpoint }: { readonly endpoint: Endpoint }) {
  const [status, setStatus] = useState(endpoint.answers[0]!.status);
  const [isSending, setIsSending] = useState(false);
  const [took, setTook] = useState<number>();
  const answer = endpoint.answers.find((each) => each.status === status)!;
  const send = async () => {
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setIsSending(false);
    setStatus(endpoint.answers[0]!.status);
    setTook(148 + Math.round(Math.random() * 60));
  };
  return (
    <div style={column}>
      <CodeVersions
        label="编程语言"
        storageKey="code-language"
        versions={[
          { value: "curl", label: "cURL", code: endpoint.curl },
          {
            value: "typescript",
            label: "TypeScript",
            code: endpoint.typescript,
          },
          { value: "python", label: "Python", code: endpoint.python },
        ]}
      />
      <FeedbackButton
        tone="primary"
        feedback={isSending ? "working" : "idle"}
        workingLabel="发送中"
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        发送测试请求
      </FeedbackButton>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
          marginTop: "var(--space-4)",
        }}
      >
        <h2 style={heading}>响应</h2>
        <SegmentedControl
          label="响应"
          size="compact"
          options={endpoint.answers.map((each) => ({
            value: each.status,
            label: each.status,
          }))}
          value={status}
          onValueChange={(next) => {
            setStatus(next);
            setTook(undefined);
          }}
        />
      </div>
      <ContentTransition value={\`\${status} \${took ?? ""}\`}>
        <div style={column}>
          <AnswerText {...answer} />
          <CodeBlock
            fileName={
              took === undefined ? undefined : \`测试响应耗时\${\`\${took} ms\`}\`
            }
            label="响应"
            code={answer.body}
          />
        </div>
      </ContentTransition>
    </div>
  );
}

export function EndpointPage() {
  const endpoints = useEndpoints();
  const [chosen, setChosen] = useState<EndpointId>("create");
  const endpoint = endpoints.find(({ id }) => id === chosen)!;
  const isPhone = useNarrow(600);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-4) var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <strong
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
            }}
          >
            <Icon icon={Braces} size={20} />
            账单API
          </strong>
          <SegmentedControl
            label="接口"
            options={[
              { value: "create", label: "创建" },
              { value: "get", label: "查询" },
              { value: "list", label: "列表" },
            ]}
            value={chosen}
            onValueChange={setChosen}
          />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            overflow: "clip",
            margin: "0 var(--space-4) var(--space-4)",
          }}
        >
          <ScrollArea key={chosen} style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "var(--space-16) var(--space-12)",
                // The scroll bar has its own 16 px at the end.
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12) var(--space-4) var(--space-12) var(--space-12)",
              }}
            >
              <div style={column}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-4)",
                  }}
                >
                  <Badge leading={null}>{endpoint.method}</Badge>
                  <code style={{ overflowWrap: "anywhere" }}>
                    {endpoint.path}
                  </code>
                  <CopyButton
                    text={\`\${address}\${endpoint.path}\`}
                    label="复制路径"
                  />
                </div>
                <div>
                  <h1
                    style={{
                      ...heading,
                      fontSize: "var(--text-page)",
                      lineHeight: "var(--leading-page)",
                    }}
                  >
                    {endpoint.title}
                  </h1>
                  <p style={{ margin: "var(--space-3) 0 0" }}>
                    {endpoint.lead}
                  </p>
                </div>
                <h2 style={{ ...heading, marginTop: "var(--space-4)" }}>
                  参数
                </h2>
                <Parameters parameters={endpoint.parameters} />
              </div>
              <RequestAndAnswer endpoint={endpoint} />
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}`,en:`import { Braces, Play } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { CodeBlock } from "./ui/code-block";
import { CodeVersions } from "./ui/code-versions";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { useNarrow } from "./ui/use-narrow";

const address = "https://api.example.com/v4";

type EndpointId = "create" | "get" | "list";

interface Parameter {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly text: string;
  readonly fields?: readonly Parameter[];
}

interface Answer {
  readonly status: string;
  readonly tone: BadgeTone;
  readonly title: string;
  readonly text: string;
  readonly body: string;
}

interface Endpoint {
  readonly id: EndpointId;
  readonly method: string;
  readonly path: string;
  readonly title: string;
  readonly lead: string;
  readonly parameters: readonly Parameter[];
  readonly curl: string;
  readonly typescript: string;
  readonly python: string;
  readonly answers: readonly Answer[];
}

const inLines = (value: unknown) => JSON.stringify(value, null, 2);

function useEndpoints(): readonly Endpoint[] {
  const invoice = {
    id: "inv_1042",
    status: "draft",
    customer: "cus_4182",
    currency: "USD",
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: "API key rejected",
    text: "The key is missing or has been revoked.",
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: "Invalid field",
    text: "The error names the field to fix.",
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: "Too many requests",
    text: "Wait for the seconds in retry_after, then try again.",
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: "Create an invoice",
      lead: "Saves the invoice as a draft. Nothing is sent to the customer yet.",
      parameters: [
        {
          name: "customer",
          type: "string",
          required: true,
          text: "ID of the customer being billed.",
        },
        {
          name: "lines",
          type: "array",
          required: true,
          text: "Items you are charging for, in the order they print.",
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: "Text shown on this line, up to 200 characters.",
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: "Amount in the currency’s smallest unit, such as 1240 for $12.40.",
            },
            {
              name: "quantity",
              type: "number",
              text: "Accepts up to three decimal places.",
            },
          ],
        },
        {
          name: "currency",
          type: "string",
          text: "Three-letter code such as USD. Defaults to your account currency.",
        },
        {
          name: "due_on",
          type: "date",
          text: "Last day to pay. Defaults to 30 days after sending.",
        },
        {
          name: "reminder",
          type: "object",
          text: "Sends a reminder if the invoice is still unpaid.",
          fields: [
            {
              name: "days_after",
              type: "integer",
              text: "Days after the due date.",
            },
            {
              name: "copy_to",
              type: "string",
              text: "Email address that receives a copy.",
            },
          ],
        },
      ],
      curl: \`curl \${address}/invoices \\\\
  -H "Authorization: Bearer $API_KEY" \\\\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "\${"Two-day design workshop"}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'\`,
      typescript: \`await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "\${"Two-day design workshop"}",
    unitPrice: 124000,
    quantity: 2,
  }],
});\`,
      python: \`client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "\${"Two-day design workshop"}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)\`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: "Invoice created",
          text: "The draft is saved. Send it when you are ready.",
          body: inLines(invoice),
        },
        invalid("lines[0].unit_price"),
        unauthorized,
        limited,
      ],
    },
    {
      id: "get",
      method: "GET",
      path: "/invoices/{id}",
      title: "Retrieve an invoice",
      lead: "Returns one invoice with its current payment status.",
      parameters: [
        {
          name: "id",
          type: "string",
          required: true,
          text: "ID of the invoice.",
        },
        {
          name: "expand",
          type: "boolean",
          text: "Returns the full customer object instead of only its ID.",
        },
      ],
      curl: \`curl \${address}/invoices/inv_1042 \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.get("inv_1042");\`,
      python: \`client.invoices.get("inv_1042")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "Invoice found",
          text: "The response always shows the current status.",
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: "Invoice not found",
          text: "Test keys cannot read live invoices.",
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: "List invoices",
      lead: "Returns your invoices, newest first.",
      parameters: [
        {
          name: "status",
          type: "string",
          text: "Returns only invoices in this status: draft, sent, paid, or overdue.",
        },
        {
          name: "limit",
          type: "integer",
          text: "Number of invoices to return, from 1 to 100. Defaults to 20.",
        },
        {
          name: "after",
          type: "string",
          text: "Continues after the invoice with this ID.",
        },
      ],
      curl: \`curl "\${address}/invoices?status=overdue" \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.list({
  status: "overdue",
});\`,
      python: \`client.invoices.list(status="overdue")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "Invoices listed",
          text: "If has_more is true, more invoices follow.",
          body: inLines({
            has_more: true,
            invoices: [
              { id: "inv_1038", total: 86000 },
              { id: "inv_1031", total: 412000 },
            ],
          }),
        },
        invalid("status"),
        unauthorized,
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
} as const;

function Parameters({
  parameters,
}: {
  readonly parameters: readonly Parameter[];
}) {
  return (
    <DescriptionList
      layout="stacked"
      items={parameters.map(({ name, type, required, text, fields }) => [
        name,
        fields === undefined ? (
          text
        ) : (
          <>
            {text}
            <Collapsible defaultOpen={name === "lines"}>
              <CollapsibleTrigger trailing={fields.length}>
                Fields
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>Required</Badge>}
        </>,
      ])}
    />
  );
}

function AnswerText({ tone, title, text }: Omit<Answer, "status" | "body">) {
  return (
    <div style={{ ...column, gap: "var(--space-2)", alignItems: "start" }}>
      <Badge tone={tone}>{title}</Badge>
      <span
        style={{
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {text}
      </span>
    </div>
  );
}

function RequestAndAnswer({ endpoint }: { readonly endpoint: Endpoint }) {
  const [status, setStatus] = useState(endpoint.answers[0]!.status);
  const [isSending, setIsSending] = useState(false);
  const [took, setTook] = useState<number>();
  const answer = endpoint.answers.find((each) => each.status === status)!;
  const send = async () => {
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setIsSending(false);
    setStatus(endpoint.answers[0]!.status);
    setTook(148 + Math.round(Math.random() * 60));
  };
  return (
    <div style={column}>
      <CodeVersions
        label="Programming language"
        storageKey="code-language"
        versions={[
          { value: "curl", label: "cURL", code: endpoint.curl },
          {
            value: "typescript",
            label: "TypeScript",
            code: endpoint.typescript,
          },
          { value: "python", label: "Python", code: endpoint.python },
        ]}
      />
      <FeedbackButton
        tone="primary"
        feedback={isSending ? "working" : "idle"}
        workingLabel="Sending"
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        Send test
      </FeedbackButton>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
          marginTop: "var(--space-4)",
        }}
      >
        <h2 style={heading}>Response</h2>
        <SegmentedControl
          label="Response"
          size="compact"
          options={endpoint.answers.map((each) => ({
            value: each.status,
            label: each.status,
          }))}
          value={status}
          onValueChange={(next) => {
            setStatus(next);
            setTook(undefined);
          }}
        />
      </div>
      <ContentTransition value={\`\${status} \${took ?? ""}\`}>
        <div style={column}>
          <AnswerText {...answer} />
          <CodeBlock
            fileName={
              took === undefined
                ? undefined
                : \`Test response in \${\`\${took} ms\`}\`
            }
            label="Response"
            code={answer.body}
          />
        </div>
      </ContentTransition>
    </div>
  );
}

export function EndpointPage() {
  const endpoints = useEndpoints();
  const [chosen, setChosen] = useState<EndpointId>("create");
  const endpoint = endpoints.find(({ id }) => id === chosen)!;
  const isPhone = useNarrow(600);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-4) var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <strong
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
            }}
          >
            <Icon icon={Braces} size={20} />
            Invoices API
          </strong>
          <SegmentedControl
            label="Endpoint"
            options={[
              { value: "create", label: "Create" },
              { value: "get", label: "Retrieve" },
              { value: "list", label: "List" },
            ]}
            value={chosen}
            onValueChange={setChosen}
          />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            overflow: "clip",
            margin: "0 var(--space-4) var(--space-4)",
          }}
        >
          <ScrollArea key={chosen} style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "var(--space-16) var(--space-12)",
                // The scroll bar has its own 16 px at the end.
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12) var(--space-4) var(--space-12) var(--space-12)",
              }}
            >
              <div style={column}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-4)",
                  }}
                >
                  <Badge leading={null}>{endpoint.method}</Badge>
                  <code style={{ overflowWrap: "anywhere" }}>
                    {endpoint.path}
                  </code>
                  <CopyButton
                    text={\`\${address}\${endpoint.path}\`}
                    label="Copy path"
                  />
                </div>
                <div>
                  <h1
                    style={{
                      ...heading,
                      fontSize: "var(--text-page)",
                      lineHeight: "var(--leading-page)",
                    }}
                  >
                    {endpoint.title}
                  </h1>
                  <p style={{ margin: "var(--space-3) 0 0" }}>
                    {endpoint.lead}
                  </p>
                </div>
                <h2 style={{ ...heading, marginTop: "var(--space-4)" }}>
                  Parameters
                </h2>
                <Parameters parameters={endpoint.parameters} />
              </div>
              <RequestAndAnswer endpoint={endpoint} />
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}`,key:`api-reference.code.endpoint-page`},needs:{parts:[`badge`,`code-block`,`code-versions`,`collapsible`,`content-transition`,`copy-button`,`feedback`,`icon`,`metadata`,`page`,`scroll-area`,`segmented-control`,`surface`,`use-narrow`],packages:[]},title:e.exampleEndpoint,flush:!0,of:q}),(0,I.jsx)(g,{id:`outcomes`,code:{ja:`import { KeyRound, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeBlock } from "./ui/code-block";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

type Outcome = "sending" | "created" | "refused" | "offline";

export function Outcomes() {
  const [outcome, setOutcome] = useState<Outcome>("refused");
  // Only a press on the button brings an answer; the state chosen by hand stays.
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const send = () => {
    setOutcome("sending");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("created"), 1600);
  };
  const results: Readonly<Record<Outcome, ReactNode>> = {
    sending: null,
    created: (
      <div style={column}>
        <Notice tone="success" title="請求書を作成しました">
          下書きを保存しました。準備ができたら送信してください。
        </Notice>
        <CodeBlock
          label="レスポンス"
          code={\`{
  "id": "inv_1042",
  "status": "draft",
  "total": 248000
}\`}
        />
      </div>
    ),
    refused: (
      <Notice
        tone="danger"
        title="APIキーが無効です"
        actions={
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={KeyRound} />}
            onClick={send}
          >
            キーを新規作成
          </Button>
        }
      >
        このテストキーは12月12日に失効しています。
      </Notice>
    ),
    offline: (
      <Notice tone="danger" title="サーバーから応答がありません">
        請求書は作成されていません。そのまま安全に再送できます。
      </Notice>
    ),
  };
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label="結果"
        widths="own"
        options={[
          { value: "sending", label: "送信中" },
          { value: "created", label: "作成完了" },
          { value: "refused", label: "拒否" },
          { value: "offline", label: "応答なし" },
        ]}
        value={outcome}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setOutcome(next);
        }}
      />
      <Card style={{ width: "100%" }}>
        <CardHeader>
          <CardTitle>請求書を作成する</CardTitle>
        </CardHeader>
        <FeedbackButton
          tone="primary"
          feedback={outcome === "sending" ? "working" : "idle"}
          workingLabel="送信中"
          leading={<Icon icon={Play} />}
          onClick={send}
        >
          {outcome === "offline" ? "再試行" : "テスト送信"}
        </FeedbackButton>
        <ContentTransition
          value={outcome}
          loading={outcome === "sending"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
            </SkeletonGroup>
          }
        >
          {results[outcome]}
        </ContentTransition>
      </Card>
    </div>
  );
}`,zh:`import { KeyRound, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeBlock } from "./ui/code-block";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

type Outcome = "sending" | "created" | "refused" | "offline";

export function Outcomes() {
  const [outcome, setOutcome] = useState<Outcome>("refused");
  // Only a press on the button brings an answer; the state chosen by hand stays.
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const send = () => {
    setOutcome("sending");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("created"), 1600);
  };
  const results: Readonly<Record<Outcome, ReactNode>> = {
    sending: null,
    created: (
      <div style={column}>
        <Notice tone="success" title="账单已创建">
          草稿已保存，准备好后即可发送。
        </Notice>
        <CodeBlock
          label="响应"
          code={\`{
  "id": "inv_1042",
  "status": "draft",
  "total": 248000
}\`}
        />
      </div>
    ),
    refused: (
      <Notice
        tone="danger"
        title="API密钥无效"
        actions={
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={KeyRound} />}
            onClick={send}
          >
            创建新密钥
          </Button>
        }
      >
        此测试密钥已于12月12日吊销。
      </Notice>
    ),
    offline: (
      <Notice tone="danger" title="服务器未响应">
        账单尚未创建，可以放心重新发送请求。
      </Notice>
    ),
  };
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label="结果"
        widths="own"
        options={[
          { value: "sending", label: "发送中" },
          { value: "created", label: "已创建" },
          { value: "refused", label: "已拒绝" },
          { value: "offline", label: "无响应" },
        ]}
        value={outcome}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setOutcome(next);
        }}
      />
      <Card style={{ width: "100%" }}>
        <CardHeader>
          <CardTitle>创建账单</CardTitle>
        </CardHeader>
        <FeedbackButton
          tone="primary"
          feedback={outcome === "sending" ? "working" : "idle"}
          workingLabel="发送中"
          leading={<Icon icon={Play} />}
          onClick={send}
        >
          {outcome === "offline" ? "重试" : "发送测试请求"}
        </FeedbackButton>
        <ContentTransition
          value={outcome}
          loading={outcome === "sending"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
            </SkeletonGroup>
          }
        >
          {results[outcome]}
        </ContentTransition>
      </Card>
    </div>
  );
}`,en:`import { KeyRound, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeBlock } from "./ui/code-block";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

type Outcome = "sending" | "created" | "refused" | "offline";

export function Outcomes() {
  const [outcome, setOutcome] = useState<Outcome>("refused");
  // Only a press on the button brings an answer; the state chosen by hand stays.
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const send = () => {
    setOutcome("sending");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("created"), 1600);
  };
  const results: Readonly<Record<Outcome, ReactNode>> = {
    sending: null,
    created: (
      <div style={column}>
        <Notice tone="success" title="Invoice created">
          The draft is saved. Send it when you are ready.
        </Notice>
        <CodeBlock
          label="Response"
          code={\`{
  "id": "inv_1042",
  "status": "draft",
  "total": 248000
}\`}
        />
      </div>
    ),
    refused: (
      <Notice
        tone="danger"
        title="API key rejected"
        actions={
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={KeyRound} />}
            onClick={send}
          >
            Create new key
          </Button>
        }
      >
        This test key was revoked on December 12.
      </Notice>
    ),
    offline: (
      <Notice tone="danger" title="The server did not respond">
        No invoice was created. You can safely send the request again.
      </Notice>
    ),
  };
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label="Outcome"
        widths="own"
        options={[
          { value: "sending", label: "Sending" },
          { value: "created", label: "Created" },
          { value: "refused", label: "Refused" },
          { value: "offline", label: "No response" },
        ]}
        value={outcome}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setOutcome(next);
        }}
      />
      <Card style={{ width: "100%" }}>
        <CardHeader>
          <CardTitle>Create an invoice</CardTitle>
        </CardHeader>
        <FeedbackButton
          tone="primary"
          feedback={outcome === "sending" ? "working" : "idle"}
          workingLabel="Sending"
          leading={<Icon icon={Play} />}
          onClick={send}
        >
          {outcome === "offline" ? "Try again" : "Send test"}
        </FeedbackButton>
        <ContentTransition
          value={outcome}
          loading={outcome === "sending"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
            </SkeletonGroup>
          }
        >
          {results[outcome]}
        </ContentTransition>
      </Card>
    </div>
  );
}`,key:`api-reference.code.outcomes`},needs:{parts:[`button`,`card`,`code-block`,`content-transition`,`feedback`,`icon`,`notice`,`segmented-control`,`skeleton-shape`],packages:[]},title:e.exampleOutcomes,ground:`desk`,of:J})]})}export{Y as default,L as meta,R as texts};