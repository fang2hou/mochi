import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./arrow-left-D71N42BZ.js";import{Br as n,E as r,Gl as i,Hl as a,Sr as o,Ud as s,Vo as c,Wn as l,Xi as u,Xr as d,Zi as f,_a as p,a as m,b as h,ba as ee,br as g,da as _,dt as te,du as v,ea as y,fd as b,hn as x,la as S,ma as C,no as ne,nu as w,o as T,qd as E,qn as re,ta as D,tu as O,ua as k,va as ie,x as A,xa as j,xo as M,yn as ae,zd as oe}from"./index-eVpQbN2Q.js";import{t as N}from"./file-x-t2pa6YCz.js";import{t as se}from"./button-pair-hP2nnh_8.js";import{n as P}from"./code-block-DQo4UQNU.js";import{n as F,t as I}from"./code-versions-B3hVKk5v.js";import{a as L,i as R,n as z,o as B,r as V,s as H,t as U}from"./command-B7qo90P3.js";import{t as W}from"./empty-state-CyXaeDed.js";import{n as G}from"./page-n_Y3A1Gz.js";import{n as K,t as ce}from"./prose-CCB3xD-n.js";import{t as le}from"./separator-aWPLYgmO.js";var q=e(E(),1),J=v(),Y={title:{ja:`ガイド`,zh:`指南`,en:`Guide`},group:`screens`,topic:`reading`},X=f({ja:{exampleGuide:`ナビゲーションと検索つきのガイド`,exampleStates:`読み込み中、未掲載、失敗`,docs:`請求ドキュメント`,navigation:`ドキュメント`,search:`検索`,searchDocs:`ドキュメントを検索`,pages:`ページ`,version:`バージョン`,copyPage:`AI用にコピー`,updated:`12月14日更新`,minutes:`読了約4分`,oldTitle:`バージョン3を表示しています`,oldText:`バージョン4では丸1日かけて再送します。`,toLatest:`バージョン4へ`,start:`はじめに`,intro:`概要`,introLead:`請求書の作成や送信、入金確認までをコードから行えます。`,quickstart:`クイックスタート`,quickstartLead:`5分ほどで最初の請求書を自分宛てに送れます。テスト環境では決済されません。`,keys:`APIキー`,keysLead:`すべてのリクエストにAPIキーが必要です。テスト用と本番用を分けて管理します。`,invoices:`請求書`,create:`作成と送信`,createLead:`請求書を下書きとして用意し、内容を確認してからメールやリンクで送ります。`,correct:`請求書の訂正`,correctLead:`送信済みの請求書は変更できません。元の請求書を参照する訂正を発行します。`,files:`PDFファイル`,languages:`言語と表記`,languagesLead:`取引先の言語や日付、数値の書式に合わせて請求書を作成します。`,logo:`ロゴの設定`,logoLead:`一度ロゴを登録すると、以降の新しい請求書すべてに入ります。`,webhooks:`Webhook`,receive:`Webhookの受信`,events:`イベント一覧`,eventsLead:`invoice.createdからinvoice.paidまで、送信される全イベントです。`,limits:`エラーと上限`,limitsLead:`各エラーコードの意味と、1分あたりのリクエスト上限について説明します。`,receiveLead:`請求書が支払われた瞬間にサーバーへ通知するため、ポーリングは不要です。`,install:`ライブラリの導入`,installText:`ライブラリが署名を自動で検証します。外部への依存はありません。`,endpoint:`エンドポイントの登録`,step1:`ダッシュボードのWebhookを開き、httpsで始まるURLを入力します。`,step2:`必要なイベントを選びます。多くのチームはinvoice.paidから始めます。`,step3:`署名シークレットを環境変数にコピーします。`,verify:`署名の検証`,verifyText:`すべてのリクエストに署名が付きます。一致しない場合は当サービスからの通知ではありません。`,language:`プログラミング言語`,manager:`パッケージ管理`,rawTitle:`生のボディをそのまま渡す`,rawText:`フレームワークがボディを解析したあとでは署名が一致しなくなります。`,answer:`10秒以内に応答する`,answerText:`先に2xxステータスを返し、処理はそのあとで行います。応答が遅いと失敗扱いになります。`,retries:`サーバーが応答しないとき`,retriesText:`応答があるまで再送します。最後の試行を終えたイベントは30日間ダッシュボードに残ります。`,attempt:`試行`,sentAfter:`送信時期`,at1:`即時`,at2:`5分後`,at3:`2時間後`,at4:`8時間後`,at5:`24時間後`,test:`手元の環境で試す`,testText:`このコマンドで手元のサーバーへテストイベントを転送できます。`,helpful:`このページは役に立ちましたか？`,yes:`役に立った`,no:`解決しない`,missing:`どのような情報が必要ですか？`,missingHint:`探していた内容…`,send:`送信`,thanks:`ご意見ありがとうございます`,state:`状態`,stateLoading:`読み込み中`,stateMissing:`未掲載`,stateFailed:`失敗`,missingTitle:`「請求書の訂正」はバージョン3にありません`,missingText:`訂正機能はバージョン4で追加されました。`,openLatest:`バージョン4で開く`,failedTitle:`ページを読み込めませんでした`,failedText:`通信環境を確認してから、もう一度お試しください。`,tryAgain:`再試行`},zh:{exampleGuide:`带导航与搜索的指南`,exampleStates:`加载中、缺失、失败`,docs:`账单文档`,navigation:`文档导航`,search:`搜索`,searchDocs:`搜索文档`,pages:`页面`,version:`版本`,copyPage:`复制给AI`,updated:`12月14日更新`,minutes:`阅读约4分钟`,oldTitle:`当前为第3版文档`,oldText:`第4版支持在24小时内持续重试。`,toLatest:`前往第4版`,start:`快速上手`,intro:`简介`,introLead:`通过代码即可创建并发送账单，实时掌握付款状态。`,quickstart:`快速开始`,quickstartLead:`五分钟内向自己发送第一张账单。测试模式下不会产生扣款。`,keys:`API密钥`,keysLead:`每次请求都需携带API密钥。请分别准备测试密钥和正式密钥。`,invoices:`账单`,create:`创建与发送`,createLead:`先将账单存为草稿，核对无误后再通过邮件或链接发送。`,correct:`更正账单`,correctLead:`已发送的账单不可更改。请改为签发关联原账单的更正单。`,files:`PDF文件`,languages:`多语言`,languagesLead:`账单按客户的语言打印，并采用当地的日期与数字格式。`,logo:`企业标志`,logoLead:`上传一次标志，此后新建的每张账单都会自动印上。`,webhooks:`Webhook`,receive:`接收Webhook`,events:`事件类型`,eventsLead:`涵盖从invoice.created到invoice.paid的全部事件。`,limits:`错误与限额`,limitsLead:`说明各错误码的含义，以及每分钟允许发送的请求数。`,receiveLead:`账单一经付款，我们立即通知你的服务器，无需轮询。`,install:`安装库`,installText:`官方库会自动校验签名，且没有任何外部依赖。`,endpoint:`添加接收地址`,step1:`打开控制台中的Webhook页面，输入以https开头的地址。`,step2:`选择所需的事件。多数团队从invoice.paid开始。`,step3:`将签名密钥复制到环境变量中。`,verify:`校验签名`,verifyText:`每次请求均附带签名。如果签名不匹配，说明请求并非来自我们。`,language:`编程语言`,manager:`包管理器`,rawTitle:`传入原始请求体`,rawText:`一旦框架解析了请求体，签名将无法匹配。`,answer:`10秒内响应`,answerText:`请先返回任意2xx状态码，再执行后续处理。响应超时会视为失败。`,retries:`服务器故障时`,retriesText:`我们会持续重试直至服务器响应。最后一次尝试后，事件会在控制台保留30天。`,attempt:`次数`,sentAfter:`发送时机`,at1:`立即`,at2:`5分钟后`,at3:`2小时后`,at4:`8小时后`,at5:`24小时后`,test:`在本地电脑测试`,testText:`此命令会将测试事件转发到你电脑上的本地服务器。`,helpful:`这篇文档有帮助吗？`,yes:`有帮助`,no:`没帮助`,missing:`缺少哪些内容？`,missingHint:`我想查找…`,send:`发送`,thanks:`感谢你的反馈`,state:`状态`,stateLoading:`加载中`,stateMissing:`缺失`,stateFailed:`失败`,missingTitle:`第3版中没有“更正账单”`,missingText:`账单更正功能是在第4版中新增的。`,openLatest:`在第4版打开`,failedTitle:`页面加载失败`,failedText:`请检查网络连接后再试一次。`,tryAgain:`重试`},en:{exampleGuide:`Guide with navigation and search`,exampleStates:`Loading, missing, failed`,docs:`Invoicing docs`,navigation:`Documentation`,search:`Search`,searchDocs:`Search the docs`,pages:`Pages`,version:`Version`,copyPage:`Copy for AI`,updated:`Updated December 14`,minutes:`4 min read`,oldTitle:`You are reading version 3`,oldText:`Version 4 keeps retrying for a full day.`,toLatest:`See version 4`,start:`Get started`,intro:`Introduction`,introLead:`Create invoices, send them, and see when they are paid from your own code.`,quickstart:`Quickstart`,quickstartLead:`Send yourself a first invoice in five minutes. Nothing is charged in test mode.`,keys:`API keys`,keysLead:`Every request carries a key. Keep one for testing and one for live invoices.`,invoices:`Invoices`,create:`Create and send`,createLead:`Save an invoice as a draft, check it, then send it by email or as a link.`,correct:`Correct an invoice`,correctLead:`A sent invoice never changes. Issue a correction that refers to it instead.`,files:`PDF files`,languages:`Languages`,languagesLead:`Each invoice uses the customer’s language, date format, and number format.`,logo:`Your logo`,logoLead:`Upload a logo once and it appears on every new invoice.`,webhooks:`Webhooks`,receive:`Receive webhooks`,events:`Event types`,eventsLead:`Every event we send, from invoice.created to invoice.paid.`,limits:`Errors and limits`,limitsLead:`What each error code means, and how many requests you can send per minute.`,receiveLead:`We call your server the moment an invoice is paid, so you never have to poll.`,install:`Install the library`,installText:`The library verifies signatures for you and has no dependencies.`,endpoint:`Add an endpoint`,step1:`Open Webhooks in your dashboard and enter an address that starts with https.`,step2:`Choose the events you need. Most teams start with invoice.paid.`,step3:`Copy the signing secret into your environment variables.`,verify:`Verify the signature`,verifyText:`Every request is signed. If the signature does not match, the request did not come from us.`,language:`Programming language`,manager:`Package manager`,rawTitle:`Pass the raw body`,rawText:`Once a framework parses the body, the signature no longer matches.`,answer:`Reply within 10 seconds`,answerText:`Return any 2xx status first and do the work afterward. Slow replies count as failed.`,retries:`When your server is down`,retriesText:`We keep trying until your server replies. After the last attempt, the event stays in your dashboard for 30 days.`,attempt:`Attempt`,sentAfter:`Sent`,at1:`Right away`,at2:`After 5 minutes`,at3:`After 2 hours`,at4:`After 8 hours`,at5:`After 24 hours`,test:`Test on your computer`,testText:`This command forwards test events to a local server on your computer.`,helpful:`Was this page helpful?`,yes:`Helpful`,no:`Not helpful`,missing:`What was missing?`,missingHint:`I was looking for…`,send:`Send`,thanks:`Thank you for your feedback`,state:`State`,stateLoading:`Loading`,stateMissing:`Missing`,stateFailed:`Failed`,missingTitle:`“Correct an invoice” is not in version 3`,missingText:`Corrections were added in version 4.`,openLatest:`Open version 4`,failedTitle:`Could not load this page`,failedText:`Check your connection and try again.`,tryAgain:`Try again`}},`guide.texts`),ue=[{value:`npm`,label:`npm`,code:`npm install @example/invoices`},{value:`pnpm`,label:`pnpm`,code:`pnpm add @example/invoices`},{value:`yarn`,label:`yarn`,code:`yarn add @example/invoices`},{value:`bun`,label:`bun`,code:`bun add @example/invoices`}],de=[{value:`typescript`,label:`TypeScript`,code:`import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});`},{value:`python`,label:`Python`,code:`from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204`},{value:`go`,label:`Go`,code:`func webhooks(w http.ResponseWriter, r *http.Request) {
	body, _ := io.ReadAll(r.Body)
	event, err := invoices.ReadEvent(
		body,
		r.Header.Get("X-Signature"),
		os.Getenv("WEBHOOK_SECRET"),
	)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusNoContent)
	queue.Add(event)
}`}],Z={display:`flex`,flexDirection:`column`,gap:`var(--space-8)`};function fe(){let e=u(X);return[{id:`intro`,title:e.intro,lead:e.introLead},{id:`quickstart`,title:e.quickstart,lead:e.quickstartLead},{id:`keys`,title:e.keys,lead:e.keysLead},{id:`create`,title:e.create,lead:e.createLead},{id:`correct`,title:e.correct,lead:e.correctLead},{id:`languages`,title:e.languages,lead:e.languagesLead},{id:`logo`,title:e.logo,lead:e.logoLead},{id:`receive`,title:e.receive,lead:e.receiveLead},{id:`events`,title:e.events,lead:e.eventsLead},{id:`limits`,title:e.limits,lead:e.limitsLead}]}function Q(){let e=u(X);return[{id:`install`,label:e.install},{id:`endpoint`,label:e.endpoint},{id:`verify`,label:e.verify},{id:`answer`,label:e.answer},{id:`retries`,label:e.retries},{id:`test`,label:e.test}]}function pe({version:e}){let t=u(X),n=[t.at1,t.at2,t.at3];return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`h2`,{id:`install`,children:t.install}),(0,J.jsx)(`p`,{children:t.installText}),(0,J.jsx)(F,{label:t.manager,storageKey:`package-manager`,versions:ue}),(0,J.jsx)(`h2`,{id:`endpoint`,children:t.endpoint}),(0,J.jsxs)(`ol`,{children:[(0,J.jsx)(`li`,{children:t.step1}),(0,J.jsx)(`li`,{children:t.step2}),(0,J.jsx)(`li`,{children:t.step3})]}),(0,J.jsx)(`h2`,{id:`verify`,children:t.verify}),(0,J.jsx)(`p`,{children:t.verifyText}),(0,J.jsx)(I,{label:t.language,storageKey:`code-language`,versions:de}),(0,J.jsx)(D,{tone:`warning`,title:t.rawTitle,children:t.rawText}),(0,J.jsx)(`h2`,{id:`answer`,children:t.answer}),(0,J.jsx)(`p`,{children:t.answerText}),(0,J.jsx)(`h2`,{id:`retries`,children:t.retries}),(0,J.jsx)(`p`,{children:t.retriesText}),(0,J.jsxs)(K,{label:t.retries,children:[(0,J.jsx)(`thead`,{children:(0,J.jsxs)(`tr`,{children:[(0,J.jsx)(`th`,{children:t.attempt}),(0,J.jsx)(`th`,{children:t.sentAfter})]})}),(0,J.jsx)(`tbody`,{children:(e===`4`?[...n,t.at4,t.at5]:n).map((e,t)=>(0,J.jsxs)(`tr`,{children:[(0,J.jsx)(`th`,{scope:`row`,children:t+1}),(0,J.jsx)(`td`,{children:e})]},e))})]}),(0,J.jsx)(`h2`,{id:`test`,children:t.test}),(0,J.jsx)(`p`,{children:t.testText}),(0,J.jsx)(P,{command:`invoices listen --forward-to localhost:3000/webhooks`})]})}var $={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--space-4)`};function me(){let e=u(X),[t,n]=(0,q.useState)(),[r,a]=(0,q.useState)(!1),{state:s,run:c}=o(),d=r||t===`good`;return(0,J.jsx)(i,{value:d?`thanks`:t??`ask`,children:d?(0,J.jsx)(`p`,{style:{margin:0,lineHeight:`28px`},children:e.thanks}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(`div`,{style:$,children:[(0,J.jsx)(`strong`,{style:{marginInlineEnd:`auto`},children:e.helpful}),(0,J.jsx)(x,{value:t,onValueChange:n,goodLabel:e.yes,badLabel:e.no})]}),t===`bad`&&(0,J.jsx)(l,{"aria-label":e.missing,placeholder:e.missingHint,minRows:2,style:{marginTop:`var(--space-6)`},footer:(0,J.jsx)(g,{tone:`secondary`,size:`small`,feedback:s,style:{marginInlineStart:`auto`},onClick:()=>void c(async()=>{await new Promise(e=>{window.setTimeout(e,900)}),window.setTimeout(()=>a(!0),1200)}),children:e.send})})]})})}function he(){let e=u(X),n=fe(),i=Q(),[o,c]=(0,q.useState)(`receive`),[l,f]=(0,q.useState)(`4`),[m,h]=(0,q.useState)(!1),[g,v]=(0,q.useState)({}),y=(0,q.useRef)(null),x=(0,q.useRef)(null),T=j(1400),E=j(600),A=Math.max(0,n.findIndex(({id:e})=>e===o)),N=n[A],P=n[A-1]??n.at(-1),F=n[A+1]??n[0],I=N.id===`receive`,W=(e,t)=>{c(e),v({section:t})};(0,q.useEffect)(()=>{g.section===void 0?x.current?.scrollTo({top:0}):document.getElementById(g.section)?.scrollIntoView({block:`start`})},[g,o]);let K=e=>({current:e===o,onClick:()=>W(e),children:n.find(t=>t.id===e)?.title}),Y=I&&(0,J.jsx)(r,{breakpoint:1400,items:i,style:T?void 0:{flex:`none`,width:176,margin:`var(--space-12) var(--space-6) 0 0`}});return(0,J.jsxs)(ie,{children:[(0,J.jsx)(`div`,{style:{height:`100dvh`},children:(0,J.jsxs)(G,{children:[(0,J.jsxs)(`header`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-6) var(--space-8)`},children:[(0,J.jsx)(ee,{}),!E&&(0,J.jsx)(a,{icon:oe,size:20}),(0,J.jsx)(`strong`,{style:{marginInlineEnd:`auto`},children:e.docs}),E?(0,J.jsx)(w,{label:e.search,tone:`plain`,onClick:()=>h(!0),children:(0,J.jsx)(a,{icon:b,size:20})}):(0,J.jsx)(O,{tone:`secondary`,leading:(0,J.jsx)(a,{icon:b}),trailing:(0,J.jsx)(ne,{keys:[`mod`,`K`]}),onClick:()=>h(!0),children:e.search}),(0,J.jsx)(te,{label:e.version,value:l,onValueChange:f,options:[{value:`4`,label:`4.2`},{value:`3`,label:`3.9`}],style:{width:80}})]}),(0,J.jsxs)(`div`,{style:{display:`flex`,flex:1,minHeight:0},children:[(0,J.jsx)(S,{label:e.navigation,style:{width:216},children:(0,J.jsxs)(_,{children:[(0,J.jsxs)(C,{heading:e.start,children:[(0,J.jsx)(p,{...K(`intro`)}),(0,J.jsx)(p,{...K(`quickstart`)}),(0,J.jsx)(p,{...K(`keys`)})]}),(0,J.jsxs)(C,{children:[(0,J.jsxs)(k,{label:e.invoices,children:[(0,J.jsx)(p,{...K(`create`)}),(0,J.jsx)(p,{...K(`correct`)}),(0,J.jsxs)(k,{label:e.files,children:[(0,J.jsx)(p,{...K(`languages`)}),(0,J.jsx)(p,{...K(`logo`)})]})]}),(0,J.jsxs)(k,{label:e.webhooks,children:[(0,J.jsx)(p,{...K(`receive`)}),(0,J.jsx)(p,{...K(`events`)})]}),(0,J.jsx)(p,{...K(`limits`)})]})]})}),(0,J.jsxs)(d,{radius:`section`,render:(0,J.jsx)(`main`,{}),style:{display:`flex`,flex:1,flexDirection:T?`column`:`row-reverse`,minWidth:0,overflow:`clip`,margin:`0 var(--space-4) var(--space-4)`},children:[!T&&Y,(0,J.jsx)(M,{viewportRef:x,style:{flex:1},viewportProps:E?{style:{marginInlineEnd:0}}:void 0,children:(0,J.jsxs)(`div`,{style:{maxWidth:640,padding:E?`var(--space-5) var(--space-8) var(--space-8)`:`${T?`var(--space-5)`:`var(--space-12)`} var(--space-16) var(--space-12)`},children:[T&&Y,(0,J.jsxs)(`article`,{ref:y,style:{...Z,gap:`var(--space-12)`},children:[l===`3`&&(0,J.jsx)(D,{title:e.oldTitle,actions:(0,J.jsx)(O,{tone:`secondary`,size:`compact`,onClick:()=>f(`4`),children:e.toLatest}),children:e.oldText}),(0,J.jsxs)(ce,{children:[(0,J.jsx)(`h1`,{children:N.title}),(0,J.jsx)(`p`,{children:N.lead}),(0,J.jsxs)(`div`,{style:$,children:[(0,J.jsx)(re,{uniform:!0,items:[e.updated,e.minutes],style:{marginInlineEnd:`auto`,color:`var(--color-text-2)`,fontSize:`var(--text-note)`}}),(0,J.jsx)(ae,{labelled:!0,tone:`quiet`,label:e.copyPage,text:()=>y.current?.innerText??``})]}),I&&(0,J.jsx)(pe,{version:l})]}),(0,J.jsx)(le,{}),(0,J.jsx)(me,{},N.id),(0,J.jsx)(se,{first:{label:P.title,icon:t,tone:`secondary`,onClick:()=>W(P.id)},second:{label:F.title,icon:s,tone:`primary`,onClick:()=>W(F.id)}})]})]})},N.id)]})]})]})}),(0,J.jsx)(z,{open:m,onOpenChange:h,hotkey:`k`,label:e.searchDocs,children:(0,J.jsxs)(U,{children:[(0,J.jsx)(L,{placeholder:e.searchDocs}),(0,J.jsxs)(H,{children:[(0,J.jsx)(V,{}),(0,J.jsx)(R,{heading:e.pages,children:n.map(({id:e,title:t,lead:n})=>(0,J.jsx)(B,{keywords:[n],description:n,value:t,onSelect:()=>W(e),children:t},e))}),(0,J.jsx)(R,{heading:e.receive,children:i.map(({id:e,label:t})=>(0,J.jsx)(B,{onSelect:()=>W(`receive`,e),children:t},e))})]})]})})]})}function ge(){let e=u(X),[t,r]=(0,q.useState)(`missing`);(0,q.useEffect)(()=>{if(t!==`retrying`)return;let e=window.setTimeout(()=>r(`missing`),1600);return()=>window.clearTimeout(e)},[t]);let a=t===`loading`||t===`retrying`;return(0,J.jsxs)(`div`,{style:{...Z,alignItems:`center`,width:`100%`},children:[(0,J.jsx)(c,{label:e.state,options:[{value:`loading`,label:e.stateLoading},{value:`missing`,label:e.stateMissing},{value:`failed`,label:e.stateFailed}],value:a?`loading`:t,onValueChange:r}),(0,J.jsx)(n,{style:{width:640,maxWidth:`100%`,minHeight:320},children:(0,J.jsx)(i,{value:t,loading:a,skeleton:(0,J.jsxs)(m,{children:[(0,J.jsx)(T,{shape:`text`,count:3}),(0,J.jsx)(T,{shape:`text`,count:4,style:{marginTop:`var(--space-12)`}})]}),style:{flex:1},children:t===`failed`?(0,J.jsx)(y,{title:e.failedTitle,actions:(0,J.jsx)(O,{tone:`danger`,size:`compact`,onClick:()=>r(`retrying`),children:e.tryAgain}),children:e.failedText}):(0,J.jsx)(W,{icon:N,title:e.missingTitle,description:e.missingText,actions:(0,J.jsx)(O,{tone:`primary`,onClick:()=>r(`loading`),children:e.openLatest})})})})]})}function _e(){let e=u(X);return(0,J.jsxs)(A,{children:[(0,J.jsx)(h,{id:`guide`,code:{ja:`import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { CodeCommand } from "./ui/code-block";
import { CodeVersions, CommandVersions } from "./ui/code-versions";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Shortcut } from "./ui/kbd";
import { MessageRating, type Rating } from "./ui/message";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageContents } from "./ui/page-contents";
import { Prose, ProseTable } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";
import { Select } from "./ui/select";
import { Surface } from "./ui/surface";
import { Textarea } from "./ui/textarea";
import { useNarrow } from "./ui/use-narrow";

const installs = [
  { value: "npm", label: "npm", code: "npm install @example/invoices" },
  { value: "pnpm", label: "pnpm", code: "pnpm add @example/invoices" },
  { value: "yarn", label: "yarn", code: "yarn add @example/invoices" },
  { value: "bun", label: "bun", code: "bun add @example/invoices" },
];

const checks = [
  {
    value: "typescript",
    label: "TypeScript",
    code: \`import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});\`,
  },
  {
    value: "python",
    label: "Python",
    code: \`from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204\`,
  },
  {
    value: "go",
    label: "Go",
    code: \`func webhooks(w http.ResponseWriter, r *http.Request) {
	body, _ := io.ReadAll(r.Body)
	event, err := invoices.ReadEvent(
		body,
		r.Header.Get("X-Signature"),
		os.Getenv("WEBHOOK_SECRET"),
	)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusNoContent)
	queue.Add(event)
}\`,
  },
];

type Version = "4" | "3";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useGuidePages() {
  return [
    {
      id: "intro",
      title: "概要",
      lead: "請求書の作成や送信、入金確認までをコードから行えます。",
    },
    {
      id: "quickstart",
      title: "クイックスタート",
      lead: "5分ほどで最初の請求書を自分宛てに送れます。テスト環境では決済されません。",
    },
    {
      id: "keys",
      title: "APIキー",
      lead: "すべてのリクエストにAPIキーが必要です。テスト用と本番用を分けて管理します。",
    },
    {
      id: "create",
      title: "作成と送信",
      lead: "請求書を下書きとして用意し、内容を確認してからメールやリンクで送ります。",
    },
    {
      id: "correct",
      title: "請求書の訂正",
      lead: "送信済みの請求書は変更できません。元の請求書を参照する訂正を発行します。",
    },
    {
      id: "languages",
      title: "言語と表記",
      lead: "取引先の言語や日付、数値の書式に合わせて請求書を作成します。",
    },
    {
      id: "logo",
      title: "ロゴの設定",
      lead: "一度ロゴを登録すると、以降の新しい請求書すべてに入ります。",
    },
    {
      id: "receive",
      title: "Webhookの受信",
      lead: "請求書が支払われた瞬間にサーバーへ通知するため、ポーリングは不要です。",
    },
    {
      id: "events",
      title: "イベント一覧",
      lead: "invoice.createdからinvoice.paidまで、送信される全イベントです。",
    },
    {
      id: "limits",
      title: "エラーと上限",
      lead: "各エラーコードの意味と、1分あたりのリクエスト上限について説明します。",
    },
  ];
}

function useSections() {
  return [
    { id: "install", label: "ライブラリの導入" },
    { id: "endpoint", label: "エンドポイントの登録" },
    { id: "verify", label: "署名の検証" },
    { id: "answer", label: "10秒以内に応答する" },
    { id: "retries", label: "サーバーが応答しないとき" },
    { id: "test", label: "手元の環境で試す" },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const attempts = ["即時", "5分後", "2時間後"];
  return (
    <>
      <h2 id="install">ライブラリの導入</h2>
      <p>ライブラリが署名を自動で検証します。外部への依存はありません。</p>
      <CommandVersions
        label="パッケージ管理"
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">エンドポイントの登録</h2>
      <ol>
        <li>ダッシュボードのWebhookを開き、httpsで始まるURLを入力します。</li>
        <li>
          必要なイベントを選びます。多くのチームはinvoice.paidから始めます。
        </li>
        <li>署名シークレットを環境変数にコピーします。</li>
      </ol>
      <h2 id="verify">署名の検証</h2>
      <p>
        すべてのリクエストに署名が付きます。一致しない場合は当サービスからの通知ではありません。
      </p>
      <CodeVersions
        label="プログラミング言語"
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title="生のボディをそのまま渡す">
        フレームワークがボディを解析したあとでは署名が一致しなくなります。
      </Notice>
      <h2 id="answer">10秒以内に応答する</h2>
      <p>
        先に2xxステータスを返し、処理はそのあとで行います。応答が遅いと失敗扱いになります。
      </p>
      <h2 id="retries">サーバーが応答しないとき</h2>
      <p>
        応答があるまで再送します。最後の試行を終えたイベントは30日間ダッシュボードに残ります。
      </p>
      <ProseTable label="サーバーが応答しないとき">
        <thead>
          <tr>
            <th>試行</th>
            <th>送信時期</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4"
            ? [...attempts, "8時間後", "24時間後"]
            : attempts
          ).map((after, index) => (
            <tr key={after}>
              <th scope="row">{index + 1}</th>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </ProseTable>
      <h2 id="test">手元の環境で試す</h2>
      <p>このコマンドで手元のサーバーへテストイベントを転送できます。</p>
      <CodeCommand command="invoices listen --forward-to localhost:3000/webhooks" />
    </>
  );
}

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

function Helpful() {
  const [rating, setRating] = useState<Rating>();
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const isDone = isSent || rating === "good";
  return (
    <ContentTransition value={isDone ? "thanks" : (rating ?? "ask")}>
      {isDone ? (
        <p style={{ margin: 0, lineHeight: "28px" }}>
          ご意見ありがとうございます
        </p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>
              このページは役に立ちましたか？
            </strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel="役に立った"
              badLabel="解決しない"
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label="どのような情報が必要ですか？"
              placeholder="探していた内容…"
              minRows={2}
              style={{ marginTop: "var(--space-6)" }}
              footer={
                <FeedbackButton
                  tone="secondary"
                  size="small"
                  feedback={state}
                  style={{ marginInlineStart: "auto" }}
                  onClick={() =>
                    void run(async () => {
                      await new Promise((resolve) => {
                        window.setTimeout(resolve, 900);
                      });
                      window.setTimeout(() => setIsSent(true), 1200);
                    })
                  }
                >
                  送信
                </FeedbackButton>
              }
            />
          )}
        </>
      )}
    </ContentTransition>
  );
}

export function Guide() {
  const pages = useGuidePages();
  const sections = useSections();
  const [pageId, setPageId] = useState("receive");
  const [version, setVersion] = useState<Version>("4");
  const [isSearching, setIsSearching] = useState(false);
  const [asked, setAsked] = useState<{ readonly section?: string }>({});
  const article = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);

  const at = Math.max(
    0,
    pages.findIndex(({ id }) => id === pageId),
  );
  const page = pages[at]!;
  const before = pages[at - 1] ?? pages.at(-1)!;
  const after = pages[at + 1] ?? pages[0]!;
  const hasSections = page.id === "receive";
  const go = (id: string, section?: string) => {
    setPageId(id);
    setAsked({ section });
  };
  useEffect(() => {
    if (asked.section === undefined) view.current?.scrollTo({ top: 0 });
    else
      document
        .getElementById(asked.section)
        ?.scrollIntoView({ block: "start" });
  }, [asked, pageId]);
  const link = (id: string) => ({
    current: id === pageId,
    onClick: () => go(id),
    children: pages.find((each) => each.id === id)?.title,
  });
  const contents = hasSections && (
    <PageContents
      breakpoint={1400}
      items={sections}
      style={
        isNarrow
          ? undefined
          : {
              flex: "none",
              width: 176,
              margin: "var(--space-12) var(--space-6) 0 0",
            }
      }
    />
  );
  return (
    <SidebarProvider>
      <div style={{ height: "100dvh" }}>
        <Page>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              padding: "var(--space-6) var(--space-8)",
            }}
          >
            <SidebarTrigger />
            {!isPhone && <Icon icon={BookOpen} size={20} />}
            <strong style={{ marginInlineEnd: "auto" }}>
              請求ドキュメント
            </strong>
            {isPhone ? (
              <IconButton
                label="検索"
                tone="plain"
                onClick={() => setIsSearching(true)}
              >
                <Icon icon={Search} size={20} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={Search} />}
                trailing={<Shortcut keys={["mod", "K"]} />}
                onClick={() => setIsSearching(true)}
              >
                検索
              </Button>
            )}
            <Select
              label="バージョン"
              value={version}
              onValueChange={setVersion}
              options={[
                { value: "4", label: "4.2" },
                { value: "3", label: "3.9" },
              ]}
              style={{ width: 80 }}
            />
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="ドキュメント" style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading="はじめに">
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label="請求書">
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label="PDFファイル">
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label="Webhook">
                    <SidebarItem {...link("receive")} />
                    <SidebarItem {...link("events")} />
                  </SidebarBranch>
                  <SidebarItem {...link("limits")} />
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <Surface
              radius="section"
              render={<main />}
              style={{
                display: "flex",
                flex: 1,
                flexDirection: isNarrow ? "column" : "row-reverse",
                minWidth: 0,
                overflow: "clip",
                margin: "0 var(--space-4) var(--space-4)",
              }}
            >
              {!isNarrow && contents}
              <ScrollArea
                key={page.id}
                viewportRef={view}
                style={{ flex: 1 }}
                viewportProps={
                  isPhone ? { style: { marginInlineEnd: 0 } } : undefined
                }
              >
                <div
                  style={{
                    maxWidth: 640,
                    padding: isPhone
                      ? "var(--space-5) var(--space-8) var(--space-8)"
                      : \`\${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-16) var(--space-12)\`,
                  }}
                >
                  {isNarrow && contents}
                  <article
                    ref={article}
                    style={{
                      ...column,
                      gap: "var(--space-12)",
                    }}
                  >
                    {version === "3" && (
                      <Notice
                        title="バージョン3を表示しています"
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            バージョン4へ
                          </Button>
                        }
                      >
                        バージョン4では丸1日かけて再送します。
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={["12月14日更新", "読了約4分"]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label="AI用にコピー"
                          text={() => article.current?.innerText ?? ""}
                        />
                      </div>
                      {hasSections && <ReceiveWebhooks version={version} />}
                    </Prose>
                    <Separator />
                    <Helpful key={page.id} />
                    <ButtonPair
                      first={{
                        label: before.title,
                        icon: ArrowLeft,
                        tone: "secondary",
                        onClick: () => go(before.id),
                      }}
                      second={{
                        label: after.title,
                        icon: ArrowRight,
                        tone: "primary",
                        onClick: () => go(after.id),
                      }}
                    />
                  </article>
                </div>
              </ScrollArea>
            </Surface>
          </div>
        </Page>
      </div>
      <CommandDialog
        open={isSearching}
        onOpenChange={setIsSearching}
        hotkey="k"
        label="ドキュメントを検索"
      >
        <Command>
          <CommandInput placeholder="ドキュメントを検索" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="ページ">
              {pages.map(({ id, title, lead }) => (
                <CommandItem
                  key={id}
                  keywords={[lead]}
                  description={lead}
                  value={title}
                  onSelect={() => go(id)}
                >
                  {title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Webhookの受信">
              {sections.map(({ id, label }) => (
                <CommandItem key={id} onSelect={() => go("receive", id)}>
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}`,zh:`import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { CodeCommand } from "./ui/code-block";
import { CodeVersions, CommandVersions } from "./ui/code-versions";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Shortcut } from "./ui/kbd";
import { MessageRating, type Rating } from "./ui/message";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageContents } from "./ui/page-contents";
import { Prose, ProseTable } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";
import { Select } from "./ui/select";
import { Surface } from "./ui/surface";
import { Textarea } from "./ui/textarea";
import { useNarrow } from "./ui/use-narrow";

const installs = [
  { value: "npm", label: "npm", code: "npm install @example/invoices" },
  { value: "pnpm", label: "pnpm", code: "pnpm add @example/invoices" },
  { value: "yarn", label: "yarn", code: "yarn add @example/invoices" },
  { value: "bun", label: "bun", code: "bun add @example/invoices" },
];

const checks = [
  {
    value: "typescript",
    label: "TypeScript",
    code: \`import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});\`,
  },
  {
    value: "python",
    label: "Python",
    code: \`from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204\`,
  },
  {
    value: "go",
    label: "Go",
    code: \`func webhooks(w http.ResponseWriter, r *http.Request) {
	body, _ := io.ReadAll(r.Body)
	event, err := invoices.ReadEvent(
		body,
		r.Header.Get("X-Signature"),
		os.Getenv("WEBHOOK_SECRET"),
	)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusNoContent)
	queue.Add(event)
}\`,
  },
];

type Version = "4" | "3";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useGuidePages() {
  return [
    {
      id: "intro",
      title: "简介",
      lead: "通过代码即可创建并发送账单，实时掌握付款状态。",
    },
    {
      id: "quickstart",
      title: "快速开始",
      lead: "五分钟内向自己发送第一张账单。测试模式下不会产生扣款。",
    },
    {
      id: "keys",
      title: "API密钥",
      lead: "每次请求都需携带API密钥。请分别准备测试密钥和正式密钥。",
    },
    {
      id: "create",
      title: "创建与发送",
      lead: "先将账单存为草稿，核对无误后再通过邮件或链接发送。",
    },
    {
      id: "correct",
      title: "更正账单",
      lead: "已发送的账单不可更改。请改为签发关联原账单的更正单。",
    },
    {
      id: "languages",
      title: "多语言",
      lead: "账单按客户的语言打印，并采用当地的日期与数字格式。",
    },
    {
      id: "logo",
      title: "企业标志",
      lead: "上传一次标志，此后新建的每张账单都会自动印上。",
    },
    {
      id: "receive",
      title: "接收Webhook",
      lead: "账单一经付款，我们立即通知你的服务器，无需轮询。",
    },
    {
      id: "events",
      title: "事件类型",
      lead: "涵盖从invoice.created到invoice.paid的全部事件。",
    },
    {
      id: "limits",
      title: "错误与限额",
      lead: "说明各错误码的含义，以及每分钟允许发送的请求数。",
    },
  ];
}

function useSections() {
  return [
    { id: "install", label: "安装库" },
    { id: "endpoint", label: "添加接收地址" },
    { id: "verify", label: "校验签名" },
    { id: "answer", label: "10秒内响应" },
    { id: "retries", label: "服务器故障时" },
    { id: "test", label: "在本地电脑测试" },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const attempts = ["立即", "5分钟后", "2小时后"];
  return (
    <>
      <h2 id="install">安装库</h2>
      <p>官方库会自动校验签名，且没有任何外部依赖。</p>
      <CommandVersions
        label="包管理器"
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">添加接收地址</h2>
      <ol>
        <li>打开控制台中的Webhook页面，输入以https开头的地址。</li>
        <li>选择所需的事件。多数团队从invoice.paid开始。</li>
        <li>将签名密钥复制到环境变量中。</li>
      </ol>
      <h2 id="verify">校验签名</h2>
      <p>每次请求均附带签名。如果签名不匹配，说明请求并非来自我们。</p>
      <CodeVersions
        label="编程语言"
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title="传入原始请求体">
        一旦框架解析了请求体，签名将无法匹配。
      </Notice>
      <h2 id="answer">10秒内响应</h2>
      <p>请先返回任意2xx状态码，再执行后续处理。响应超时会视为失败。</p>
      <h2 id="retries">服务器故障时</h2>
      <p>
        我们会持续重试直至服务器响应。最后一次尝试后，事件会在控制台保留30天。
      </p>
      <ProseTable label="服务器故障时">
        <thead>
          <tr>
            <th>次数</th>
            <th>发送时机</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4"
            ? [...attempts, "8小时后", "24小时后"]
            : attempts
          ).map((after, index) => (
            <tr key={after}>
              <th scope="row">{index + 1}</th>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </ProseTable>
      <h2 id="test">在本地电脑测试</h2>
      <p>此命令会将测试事件转发到你电脑上的本地服务器。</p>
      <CodeCommand command="invoices listen --forward-to localhost:3000/webhooks" />
    </>
  );
}

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

function Helpful() {
  const [rating, setRating] = useState<Rating>();
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const isDone = isSent || rating === "good";
  return (
    <ContentTransition value={isDone ? "thanks" : (rating ?? "ask")}>
      {isDone ? (
        <p style={{ margin: 0, lineHeight: "28px" }}>感谢你的反馈</p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>
              这篇文档有帮助吗？
            </strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel="有帮助"
              badLabel="没帮助"
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label="缺少哪些内容？"
              placeholder="我想查找…"
              minRows={2}
              style={{ marginTop: "var(--space-6)" }}
              footer={
                <FeedbackButton
                  tone="secondary"
                  size="small"
                  feedback={state}
                  style={{ marginInlineStart: "auto" }}
                  onClick={() =>
                    void run(async () => {
                      await new Promise((resolve) => {
                        window.setTimeout(resolve, 900);
                      });
                      window.setTimeout(() => setIsSent(true), 1200);
                    })
                  }
                >
                  发送
                </FeedbackButton>
              }
            />
          )}
        </>
      )}
    </ContentTransition>
  );
}

export function Guide() {
  const pages = useGuidePages();
  const sections = useSections();
  const [pageId, setPageId] = useState("receive");
  const [version, setVersion] = useState<Version>("4");
  const [isSearching, setIsSearching] = useState(false);
  const [asked, setAsked] = useState<{ readonly section?: string }>({});
  const article = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);

  const at = Math.max(
    0,
    pages.findIndex(({ id }) => id === pageId),
  );
  const page = pages[at]!;
  const before = pages[at - 1] ?? pages.at(-1)!;
  const after = pages[at + 1] ?? pages[0]!;
  const hasSections = page.id === "receive";
  const go = (id: string, section?: string) => {
    setPageId(id);
    setAsked({ section });
  };
  useEffect(() => {
    if (asked.section === undefined) view.current?.scrollTo({ top: 0 });
    else
      document
        .getElementById(asked.section)
        ?.scrollIntoView({ block: "start" });
  }, [asked, pageId]);
  const link = (id: string) => ({
    current: id === pageId,
    onClick: () => go(id),
    children: pages.find((each) => each.id === id)?.title,
  });
  const contents = hasSections && (
    <PageContents
      breakpoint={1400}
      items={sections}
      style={
        isNarrow
          ? undefined
          : {
              flex: "none",
              width: 176,
              margin: "var(--space-12) var(--space-6) 0 0",
            }
      }
    />
  );
  return (
    <SidebarProvider>
      <div style={{ height: "100dvh" }}>
        <Page>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              padding: "var(--space-6) var(--space-8)",
            }}
          >
            <SidebarTrigger />
            {!isPhone && <Icon icon={BookOpen} size={20} />}
            <strong style={{ marginInlineEnd: "auto" }}>账单文档</strong>
            {isPhone ? (
              <IconButton
                label="搜索"
                tone="plain"
                onClick={() => setIsSearching(true)}
              >
                <Icon icon={Search} size={20} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={Search} />}
                trailing={<Shortcut keys={["mod", "K"]} />}
                onClick={() => setIsSearching(true)}
              >
                搜索
              </Button>
            )}
            <Select
              label="版本"
              value={version}
              onValueChange={setVersion}
              options={[
                { value: "4", label: "4.2" },
                { value: "3", label: "3.9" },
              ]}
              style={{ width: 80 }}
            />
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="文档导航" style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading="快速上手">
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label="账单">
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label="PDF文件">
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label="Webhook">
                    <SidebarItem {...link("receive")} />
                    <SidebarItem {...link("events")} />
                  </SidebarBranch>
                  <SidebarItem {...link("limits")} />
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <Surface
              radius="section"
              render={<main />}
              style={{
                display: "flex",
                flex: 1,
                flexDirection: isNarrow ? "column" : "row-reverse",
                minWidth: 0,
                overflow: "clip",
                margin: "0 var(--space-4) var(--space-4)",
              }}
            >
              {!isNarrow && contents}
              <ScrollArea
                key={page.id}
                viewportRef={view}
                style={{ flex: 1 }}
                viewportProps={
                  isPhone ? { style: { marginInlineEnd: 0 } } : undefined
                }
              >
                <div
                  style={{
                    maxWidth: 640,
                    padding: isPhone
                      ? "var(--space-5) var(--space-8) var(--space-8)"
                      : \`\${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-16) var(--space-12)\`,
                  }}
                >
                  {isNarrow && contents}
                  <article
                    ref={article}
                    style={{
                      ...column,
                      gap: "var(--space-12)",
                    }}
                  >
                    {version === "3" && (
                      <Notice
                        title="当前为第3版文档"
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            前往第4版
                          </Button>
                        }
                      >
                        第4版支持在24小时内持续重试。
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={["12月14日更新", "阅读约4分钟"]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label="复制给AI"
                          text={() => article.current?.innerText ?? ""}
                        />
                      </div>
                      {hasSections && <ReceiveWebhooks version={version} />}
                    </Prose>
                    <Separator />
                    <Helpful key={page.id} />
                    <ButtonPair
                      first={{
                        label: before.title,
                        icon: ArrowLeft,
                        tone: "secondary",
                        onClick: () => go(before.id),
                      }}
                      second={{
                        label: after.title,
                        icon: ArrowRight,
                        tone: "primary",
                        onClick: () => go(after.id),
                      }}
                    />
                  </article>
                </div>
              </ScrollArea>
            </Surface>
          </div>
        </Page>
      </div>
      <CommandDialog
        open={isSearching}
        onOpenChange={setIsSearching}
        hotkey="k"
        label="搜索文档"
      >
        <Command>
          <CommandInput placeholder="搜索文档" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="页面">
              {pages.map(({ id, title, lead }) => (
                <CommandItem
                  key={id}
                  keywords={[lead]}
                  description={lead}
                  value={title}
                  onSelect={() => go(id)}
                >
                  {title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="接收Webhook">
              {sections.map(({ id, label }) => (
                <CommandItem key={id} onSelect={() => go("receive", id)}>
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}`,en:`import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { CodeCommand } from "./ui/code-block";
import { CodeVersions, CommandVersions } from "./ui/code-versions";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Shortcut } from "./ui/kbd";
import { MessageRating, type Rating } from "./ui/message";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageContents } from "./ui/page-contents";
import { Prose, ProseTable } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";
import { Select } from "./ui/select";
import { Surface } from "./ui/surface";
import { Textarea } from "./ui/textarea";
import { useNarrow } from "./ui/use-narrow";

const installs = [
  { value: "npm", label: "npm", code: "npm install @example/invoices" },
  { value: "pnpm", label: "pnpm", code: "pnpm add @example/invoices" },
  { value: "yarn", label: "yarn", code: "yarn add @example/invoices" },
  { value: "bun", label: "bun", code: "bun add @example/invoices" },
];

const checks = [
  {
    value: "typescript",
    label: "TypeScript",
    code: \`import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});\`,
  },
  {
    value: "python",
    label: "Python",
    code: \`from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204\`,
  },
  {
    value: "go",
    label: "Go",
    code: \`func webhooks(w http.ResponseWriter, r *http.Request) {
	body, _ := io.ReadAll(r.Body)
	event, err := invoices.ReadEvent(
		body,
		r.Header.Get("X-Signature"),
		os.Getenv("WEBHOOK_SECRET"),
	)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusNoContent)
	queue.Add(event)
}\`,
  },
];

type Version = "4" | "3";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useGuidePages() {
  return [
    {
      id: "intro",
      title: "Introduction",
      lead: "Create invoices, send them, and see when they are paid from your own code.",
    },
    {
      id: "quickstart",
      title: "Quickstart",
      lead: "Send yourself a first invoice in five minutes. Nothing is charged in test mode.",
    },
    {
      id: "keys",
      title: "API keys",
      lead: "Every request carries a key. Keep one for testing and one for live invoices.",
    },
    {
      id: "create",
      title: "Create and send",
      lead: "Save an invoice as a draft, check it, then send it by email or as a link.",
    },
    {
      id: "correct",
      title: "Correct an invoice",
      lead: "A sent invoice never changes. Issue a correction that refers to it instead.",
    },
    {
      id: "languages",
      title: "Languages",
      lead: "Each invoice uses the customer’s language, date format, and number format.",
    },
    {
      id: "logo",
      title: "Your logo",
      lead: "Upload a logo once and it appears on every new invoice.",
    },
    {
      id: "receive",
      title: "Receive webhooks",
      lead: "We call your server the moment an invoice is paid, so you never have to poll.",
    },
    {
      id: "events",
      title: "Event types",
      lead: "Every event we send, from invoice.created to invoice.paid.",
    },
    {
      id: "limits",
      title: "Errors and limits",
      lead: "What each error code means, and how many requests you can send per minute.",
    },
  ];
}

function useSections() {
  return [
    { id: "install", label: "Install the library" },
    { id: "endpoint", label: "Add an endpoint" },
    { id: "verify", label: "Verify the signature" },
    { id: "answer", label: "Reply within 10 seconds" },
    { id: "retries", label: "When your server is down" },
    { id: "test", label: "Test on your computer" },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const attempts = ["Right away", "After 5 minutes", "After 2 hours"];
  return (
    <>
      <h2 id="install">Install the library</h2>
      <p>The library verifies signatures for you and has no dependencies.</p>
      <CommandVersions
        label="Package manager"
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">Add an endpoint</h2>
      <ol>
        <li>
          Open Webhooks in your dashboard and enter an address that starts with
          https.
        </li>
        <li>Choose the events you need. Most teams start with invoice.paid.</li>
        <li>Copy the signing secret into your environment variables.</li>
      </ol>
      <h2 id="verify">Verify the signature</h2>
      <p>
        Every request is signed. If the signature does not match, the request
        did not come from us.
      </p>
      <CodeVersions
        label="Programming language"
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title="Pass the raw body">
        Once a framework parses the body, the signature no longer matches.
      </Notice>
      <h2 id="answer">Reply within 10 seconds</h2>
      <p>
        Return any 2xx status first and do the work afterward. Slow replies
        count as failed.
      </p>
      <h2 id="retries">When your server is down</h2>
      <p>
        We keep trying until your server replies. After the last attempt, the
        event stays in your dashboard for 30 days.
      </p>
      <ProseTable label="When your server is down">
        <thead>
          <tr>
            <th>Attempt</th>
            <th>Sent</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4"
            ? [...attempts, "After 8 hours", "After 24 hours"]
            : attempts
          ).map((after, index) => (
            <tr key={after}>
              <th scope="row">{index + 1}</th>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </ProseTable>
      <h2 id="test">Test on your computer</h2>
      <p>
        This command forwards test events to a local server on your computer.
      </p>
      <CodeCommand command="invoices listen --forward-to localhost:3000/webhooks" />
    </>
  );
}

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

function Helpful() {
  const [rating, setRating] = useState<Rating>();
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const isDone = isSent || rating === "good";
  return (
    <ContentTransition value={isDone ? "thanks" : (rating ?? "ask")}>
      {isDone ? (
        <p style={{ margin: 0, lineHeight: "28px" }}>
          Thank you for your feedback
        </p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>
              Was this page helpful?
            </strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel="Helpful"
              badLabel="Not helpful"
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label="What was missing?"
              placeholder="I was looking for…"
              minRows={2}
              style={{ marginTop: "var(--space-6)" }}
              footer={
                <FeedbackButton
                  tone="secondary"
                  size="small"
                  feedback={state}
                  style={{ marginInlineStart: "auto" }}
                  onClick={() =>
                    void run(async () => {
                      await new Promise((resolve) => {
                        window.setTimeout(resolve, 900);
                      });
                      window.setTimeout(() => setIsSent(true), 1200);
                    })
                  }
                >
                  Send
                </FeedbackButton>
              }
            />
          )}
        </>
      )}
    </ContentTransition>
  );
}

export function Guide() {
  const pages = useGuidePages();
  const sections = useSections();
  const [pageId, setPageId] = useState("receive");
  const [version, setVersion] = useState<Version>("4");
  const [isSearching, setIsSearching] = useState(false);
  const [asked, setAsked] = useState<{ readonly section?: string }>({});
  const article = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);

  const at = Math.max(
    0,
    pages.findIndex(({ id }) => id === pageId),
  );
  const page = pages[at]!;
  const before = pages[at - 1] ?? pages.at(-1)!;
  const after = pages[at + 1] ?? pages[0]!;
  const hasSections = page.id === "receive";
  const go = (id: string, section?: string) => {
    setPageId(id);
    setAsked({ section });
  };
  useEffect(() => {
    if (asked.section === undefined) view.current?.scrollTo({ top: 0 });
    else
      document
        .getElementById(asked.section)
        ?.scrollIntoView({ block: "start" });
  }, [asked, pageId]);
  const link = (id: string) => ({
    current: id === pageId,
    onClick: () => go(id),
    children: pages.find((each) => each.id === id)?.title,
  });
  const contents = hasSections && (
    <PageContents
      breakpoint={1400}
      items={sections}
      style={
        isNarrow
          ? undefined
          : {
              flex: "none",
              width: 176,
              margin: "var(--space-12) var(--space-6) 0 0",
            }
      }
    />
  );
  return (
    <SidebarProvider>
      <div style={{ height: "100dvh" }}>
        <Page>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              padding: "var(--space-6) var(--space-8)",
            }}
          >
            <SidebarTrigger />
            {!isPhone && <Icon icon={BookOpen} size={20} />}
            <strong style={{ marginInlineEnd: "auto" }}>Invoicing docs</strong>
            {isPhone ? (
              <IconButton
                label="Search"
                tone="plain"
                onClick={() => setIsSearching(true)}
              >
                <Icon icon={Search} size={20} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={Search} />}
                trailing={<Shortcut keys={["mod", "K"]} />}
                onClick={() => setIsSearching(true)}
              >
                Search
              </Button>
            )}
            <Select
              label="Version"
              value={version}
              onValueChange={setVersion}
              options={[
                { value: "4", label: "4.2" },
                { value: "3", label: "3.9" },
              ]}
              style={{ width: 80 }}
            />
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="Documentation" style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading="Get started">
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label="Invoices">
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label="PDF files">
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label="Webhooks">
                    <SidebarItem {...link("receive")} />
                    <SidebarItem {...link("events")} />
                  </SidebarBranch>
                  <SidebarItem {...link("limits")} />
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <Surface
              radius="section"
              render={<main />}
              style={{
                display: "flex",
                flex: 1,
                flexDirection: isNarrow ? "column" : "row-reverse",
                minWidth: 0,
                overflow: "clip",
                margin: "0 var(--space-4) var(--space-4)",
              }}
            >
              {!isNarrow && contents}
              <ScrollArea
                key={page.id}
                viewportRef={view}
                style={{ flex: 1 }}
                viewportProps={
                  isPhone ? { style: { marginInlineEnd: 0 } } : undefined
                }
              >
                <div
                  style={{
                    maxWidth: 640,
                    padding: isPhone
                      ? "var(--space-5) var(--space-8) var(--space-8)"
                      : \`\${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-16) var(--space-12)\`,
                  }}
                >
                  {isNarrow && contents}
                  <article
                    ref={article}
                    style={{
                      ...column,
                      gap: "var(--space-12)",
                    }}
                  >
                    {version === "3" && (
                      <Notice
                        title="You are reading version 3"
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            See version 4
                          </Button>
                        }
                      >
                        Version 4 keeps retrying for a full day.
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={["Updated December 14", "4 min read"]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label="Copy for AI"
                          text={() => article.current?.innerText ?? ""}
                        />
                      </div>
                      {hasSections && <ReceiveWebhooks version={version} />}
                    </Prose>
                    <Separator />
                    <Helpful key={page.id} />
                    <ButtonPair
                      first={{
                        label: before.title,
                        icon: ArrowLeft,
                        tone: "secondary",
                        onClick: () => go(before.id),
                      }}
                      second={{
                        label: after.title,
                        icon: ArrowRight,
                        tone: "primary",
                        onClick: () => go(after.id),
                      }}
                    />
                  </article>
                </div>
              </ScrollArea>
            </Surface>
          </div>
        </Page>
      </div>
      <CommandDialog
        open={isSearching}
        onOpenChange={setIsSearching}
        hotkey="k"
        label="Search the docs"
      >
        <Command>
          <CommandInput placeholder="Search the docs" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="Pages">
              {pages.map(({ id, title, lead }) => (
                <CommandItem
                  key={id}
                  keywords={[lead]}
                  description={lead}
                  value={title}
                  onSelect={() => go(id)}
                >
                  {title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Receive webhooks">
              {sections.map(({ id, label }) => (
                <CommandItem key={id} onSelect={() => go("receive", id)}>
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}`,key:`guide.code.guide`},needs:{parts:[`button`,`button-pair`,`code-block`,`code-versions`,`command`,`content-transition`,`copy-button`,`notice`,`feedback`,`icon`,`kbd`,`message`,`metadata`,`page`,`page-contents`,`prose`,`scroll-area`,`separator`,`sidebar`,`select`,`surface`,`textarea`,`use-narrow`],packages:[`@example/invoices`]},title:e.exampleGuide,flush:!0,of:he}),(0,J.jsx)(h,{id:`before-the-text`,code:{ja:`import { FileX } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheText() {
  const [state, setState] = useState("missing");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("missing"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="状態"
        options={[
          { value: "loading", label: "読み込み中" },
          { value: "missing", label: "未掲載" },
          { value: "failed", label: "失敗" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 320 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
              <SkeletonShape
                shape="text"
                count={4}
                style={{ marginTop: "var(--space-12)" }}
              />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="ページを読み込めませんでした"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  再試行
                </Button>
              }
            >
              通信環境を確認してから、もう一度お試しください。
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FileX}
              title="「請求書の訂正」はバージョン3にありません"
              description="訂正機能はバージョン4で追加されました。"
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  バージョン4で開く
                </Button>
              }
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`,zh:`import { FileX } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheText() {
  const [state, setState] = useState("missing");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("missing"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="状态"
        options={[
          { value: "loading", label: "加载中" },
          { value: "missing", label: "缺失" },
          { value: "failed", label: "失败" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 320 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
              <SkeletonShape
                shape="text"
                count={4}
                style={{ marginTop: "var(--space-12)" }}
              />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="页面加载失败"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  重试
                </Button>
              }
            >
              请检查网络连接后再试一次。
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FileX}
              title="第3版中没有“更正账单”"
              description="账单更正功能是在第4版中新增的。"
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  在第4版打开
                </Button>
              }
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`,en:`import { FileX } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheText() {
  const [state, setState] = useState("missing");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("missing"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="State"
        options={[
          { value: "loading", label: "Loading" },
          { value: "missing", label: "Missing" },
          { value: "failed", label: "Failed" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 320 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
              <SkeletonShape
                shape="text"
                count={4}
                style={{ marginTop: "var(--space-12)" }}
              />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="Could not load this page"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  Try again
                </Button>
              }
            >
              Check your connection and try again.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FileX}
              title="“Correct an invoice” is not in version 3"
              description="Corrections were added in version 4."
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  Open version 4
                </Button>
              }
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`,key:`guide.code.before-the-text`},needs:{parts:[`button`,`card`,`content-transition`,`empty-state`,`notice`,`segmented-control`,`skeleton-shape`],packages:[]},title:e.exampleStates,ground:`desk`,of:ge})]})}export{_e as default,Y as meta,X as texts};