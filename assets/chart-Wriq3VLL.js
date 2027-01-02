import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{A as t,Au as n,F as r,I as i,Id as a,J as o,Ji as s,L as c,N as l,Ul as u,Z as d,b as f,j as p,qi as m,y as h}from"./index-CipTsyGi.js";import{a as g,i as _,n as v,r as y,t as b}from"./chart-DsM77sQe.js";import{t as x}from"./state-strip-Dhx1icZv.js";import{n as S,t as C}from"./stat-tile-CZTSvH1c.js";var w=e(a(),1),T=n(),E={title:{ja:`チャート`,zh:`图表`,en:`Chart`},group:`data`},D=s({ja:{strip:`日ごとの稼働状況`,stripNote:`すべての日を表示する幅がない場合は、直近の日だけが表示されます。`,signIn:`サインイン`,sync:`ファイル同期`,up:`正常稼働`,slow:`性能低下`,down:`サービス停止`,slowFor:`3時間10分の性能低下`,downFor:`42分間のサービス停止`,bars:`棒グラフ`,barsNote:`xKey で横軸のキーを、config で系列を指定します。Date はページの言語に合わせて表記されます。`,grouped:`集合棒グラフ`,groupedNote:`各系列は色だけでなく模様でも区別でき、矢印キーでデータ間を移動できます。`,stacked:`積み上げ棒グラフ`,lines:`折れ線グラフ`,linesNote:`系列ごとに異なるマーカーが付き、valueFormat には Intl.NumberFormat のオプションを渡せます。`,area:`面グラフ`,areaNote:`style: "currency" を指定すると、大きな金額の目盛りが自動で省略表記になります。`,shares:`構成比`,sharesNote:`リングの横に各項目の数値と割合が並びます。`,newValues:`値の更新`,newValuesNote:`データが変わるとグラフ全体を描き直さず、各点が元の位置から新しい位置へ動きます。`,inTiles:`数値カード内`,inRows:`テーブル行内`,belowZero:`マイナスの値`,onTheWay:`読み込み中`,noData:`データなし`,oneValue:`単一の値`,ordersByMonth:`月別の注文件数`,ordersByChannel:`販売チャネル別の注文件数`,salesByMonth:`月別の売上高`,replyTime:`平均返信時間`,orders:`注文件数`,sales:`売上高`,web:`オンラインストア`,shop:`店舗`,phone:`電話`,partner:`代理店`,chat:`チャット`,mail:`メール`,visitors:`訪問者数`,returns:`返品数`,channel:`チャネル`,lastWeeks:`過去6週間`,balance:`会員数の増減`,showThisYear:`今年を表示`,showLastYear:`昨年を表示`,toggleLoading:`読み込み状態を切り替え`,currency:`JPY`,scale:100},zh:{strip:`每日运行状态`,stripNote:`空间不足以容纳全部天数时，仅显示最近的日期。`,signIn:`登录`,sync:`文件同步`,up:`运行正常`,slow:`性能下降`,down:`服务中断`,slowFor:`性能下降3小时10分钟`,downFor:`服务中断42分钟`,bars:`柱状图`,barsNote:`xKey 指定横轴字段，config 定义数据系列，Date 会按页面语言格式化。`,grouped:`分组柱状图`,groupedNote:`每个系列除颜色外还有独立的纹理，可用方向键在数据点之间移动。`,stacked:`堆叠柱状图`,lines:`折线图`,linesNote:`每条折线有各自的数据点标记，valueFormat 支持传入 Intl.NumberFormat 的配置项。`,area:`面积图`,areaNote:`设置 style: "currency" 后，坐标轴会自动缩写大额数值。`,shares:`占比环图`,sharesNote:`环图旁会列出各项的数值与百分比。`,newValues:`动态数值`,newValuesNote:`数据更新时各数据点会从原位置平滑过渡，而不是重新绘制整张图表。`,inTiles:`用于指标卡片`,inRows:`用于表格行`,belowZero:`负值`,onTheWay:`加载中`,noData:`无数据`,oneValue:`单个数值`,ordersByMonth:`月度订单量`,ordersByChannel:`各销售渠道订单量`,salesByMonth:`月度销售额`,replyTime:`平均回复时长`,orders:`订单量`,sales:`销售额`,web:`网店`,shop:`门店`,phone:`电话`,partner:`经销商`,chat:`在线客服`,mail:`邮件`,visitors:`访客数`,returns:`退货量`,channel:`渠道`,lastWeeks:`最近 6 周`,balance:`会员净增`,showThisYear:`查看今年`,showLastYear:`查看去年`,toggleLoading:`切换加载状态`,currency:`CNY`,scale:7},en:{strip:`Daily status`,stripNote:`When there isn’t room for every day, only the latest days are shown.`,signIn:`Sign-in`,sync:`File sync`,up:`Operational`,slow:`Degraded`,down:`Outage`,slowFor:`Slow for 3 h 10 min`,downFor:`Down for 42 min`,bars:`Bar chart`,barsNote:`xKey sets the field along the axis and config defines the series; Date values follow the page locale.`,grouped:`Grouped bars`,groupedNote:`Each series pairs its color with a distinct pattern, and arrow keys move from point to point.`,stacked:`Stacked bars`,lines:`Line chart`,linesNote:`Each line uses its own marker shape, and valueFormat accepts Intl.NumberFormat options.`,area:`Area chart`,areaNote:`With style: "currency", the axis shortens large amounts automatically.`,shares:`Part-to-whole`,sharesNote:`Each slice’s amount and percentage sit beside the ring.`,newValues:`Updating values`,newValuesNote:`Incoming data moves each point from where it stood instead of redrawing from scratch.`,inTiles:`In stat cards`,inRows:`In table rows`,belowZero:`Negative values`,onTheWay:`Loading state`,noData:`Empty state`,oneValue:`Single data point`,ordersByMonth:`Orders by month`,ordersByChannel:`Orders by sales channel`,salesByMonth:`Sales by month`,replyTime:`Average reply time`,orders:`Orders`,sales:`Sales`,web:`Online store`,shop:`Retail stores`,phone:`Phone`,partner:`Resellers`,chat:`Live chat`,mail:`Email`,visitors:`Visitors`,returns:`Returns`,channel:`Channel`,lastWeeks:`Last 6 weeks`,balance:`Net member change`,showThisYear:`Show this year`,showLastYear:`Show last year`,toggleLoading:`Toggle loading`,currency:`USD`,scale:1}},`chart.texts`);function O(){let e=m(D);return(0,T.jsx)(v,{label:e.ordersByMonth,xKey:`month`,xFormat:{month:`short`},config:{orders:{label:e.orders}},data:[{month:new Date(2026,0),orders:186},{month:new Date(2026,1),orders:245},{month:new Date(2026,2),orders:237},{month:new Date(2026,3),orders:173},{month:new Date(2026,4),orders:309},{month:new Date(2026,5),orders:264}]})}function k(){let e=m(D);return(0,T.jsx)(v,{label:e.ordersByMonth,xKey:`month`,xFormat:{month:`short`},config:{web:{label:e.web},shop:{label:e.shop},phone:{label:e.phone}},data:[{month:new Date(2026,0),web:186,shop:120,phone:48},{month:new Date(2026,1),web:245,shop:132,phone:52},{month:new Date(2026,2),web:237,shop:151,phone:40},{month:new Date(2026,3),web:173,shop:190,phone:37},{month:new Date(2026,4),web:309,shop:164,phone:45}]})}function A(){let e=m(D);return(0,T.jsx)(v,{stacked:!0,label:e.ordersByMonth,xKey:`month`,xFormat:{month:`short`},config:{web:{label:e.web},shop:{label:e.shop},phone:{label:e.phone}},data:[{month:new Date(2026,0),web:186,shop:120,phone:48},{month:new Date(2026,1),web:245,shop:132,phone:52},{month:new Date(2026,2),web:237,shop:151,phone:40},{month:new Date(2026,3),web:173,shop:190,phone:37},{month:new Date(2026,4),web:309,shop:164,phone:45},{month:new Date(2026,5),web:264,shop:178,phone:61}]})}function j(){let e=m(D);return(0,T.jsx)(y,{label:e.replyTime,xKey:`week`,valueFormat:{style:`unit`,unit:`minute`,unitDisplay:`narrow`},config:{chat:{label:e.chat},mail:{label:e.mail},phone:{label:e.phone}},data:[{week:new Date(2026,3,6),chat:12,mail:48,phone:26},{week:new Date(2026,3,13),chat:14,mail:44,phone:24},{week:new Date(2026,3,20),chat:9,mail:51,phone:27},{week:new Date(2026,3,27),chat:8,mail:39,phone:21},{week:new Date(2026,4,4),chat:11,mail:33,phone:22},{week:new Date(2026,4,11),chat:7,mail:30,phone:18},{week:new Date(2026,4,18),chat:6,mail:28,phone:19}]})}function M(){let e=m(D);return(0,T.jsx)(b,{label:e.salesByMonth,xKey:`month`,xFormat:{month:`short`},valueFormat:{style:`currency`,currency:e.currency,maximumFractionDigits:0},config:{sales:{label:e.sales}},data:[{month:new Date(2026,0),sales:41200*e.scale},{month:new Date(2026,1),sales:38600*e.scale},{month:new Date(2026,2),sales:52900*e.scale},{month:new Date(2026,3),sales:49100*e.scale},{month:new Date(2026,4),sales:63400*e.scale},{month:new Date(2026,5),sales:71800*e.scale}]})}function N(){let e=m(D);return(0,T.jsx)(_,{label:e.ordersByChannel,dataKey:`orders`,nameKey:`channel`,totalLabel:e.orders,config:{web:{label:e.web},shop:{label:e.shop},phone:{label:e.phone},partner:{label:e.partner}},data:[{channel:`web`,orders:1414},{channel:`shop`,orders:935},{channel:`phone`,orders:283},{channel:`partner`,orders:168}]})}function P(){let e=m(D),[t,n]=(0,w.useState)(!1);return(0,T.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:`100%`},children:[(0,T.jsx)(u,{tone:`ghost`,style:{justifySelf:`start`},onClick:()=>n(!t),children:t?e.showThisYear:e.showLastYear}),(0,T.jsx)(y,{label:e.ordersByMonth,xKey:`month`,xFormat:{month:`short`},config:{web:{label:e.web},shop:{label:e.shop}},data:t?[{month:new Date(2026,0),web:92,shop:148},{month:new Date(2026,1),web:104,shop:139},{month:new Date(2026,2),web:98,shop:167},{month:new Date(2026,3),web:131,shop:158},{month:new Date(2026,4),web:126,shop:171},{month:new Date(2026,5),web:152,shop:163}]:[{month:new Date(2026,0),web:186,shop:120},{month:new Date(2026,1),web:245,shop:132},{month:new Date(2026,2),web:237,shop:151},{month:new Date(2026,3),web:273,shop:140},{month:new Date(2026,4),web:309,shop:164},{month:new Date(2026,5),web:364,shop:178}]})]})}function F(){let e=m(D);return(0,T.jsxs)(C,{style:{width:`100%`,maxWidth:560},children:[(0,T.jsx)(S,{primary:!0,label:e.orders,value:`264`,note:(0,T.jsx)(g,{label:e.orders,data:[186,245,237,173,309,264],style:{width:72,height:24}})}),(0,T.jsx)(S,{label:e.visitors,value:`1,820`,note:(0,T.jsx)(g,{form:`area`,label:e.visitors,data:[1210,1340,1290,1475,1660,1820],style:{width:72,height:24}})}),(0,T.jsx)(S,{label:e.returns,value:`9`,note:(0,T.jsx)(g,{form:`bar`,label:e.returns,data:[14,11,16,12,8,9],style:{width:72,height:24}})})]})}var I=e=>{let t=new Date;return t.setDate(t.getDate()-e),d(o(t))};function L(){let e=m(D),t={up:{label:e.up,tone:`success`},slow:{label:e.slow,tone:`warning`},down:{label:e.down,tone:`danger`}},n=Array.from({length:90},(t,n)=>{let r=89-n,i=I(r);return r===12?{day:i,state:`slow`,note:e.slowFor}:r===41?{day:i,state:`down`,note:e.downFor}:{day:i,state:`up`}}),r=Array.from({length:90},(t,n)=>{let r=89-n,i=I(r);return r>74?{day:i,state:null}:r===5||r===6?{day:i,state:`slow`,note:e.slowFor}:{day:i,state:`up`}});return(0,T.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:[(0,T.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-3)`},children:[(0,T.jsx)(`span`,{className:`ui-label`,children:e.signIn}),(0,T.jsx)(x,{label:e.signIn,data:n,config:t})]}),(0,T.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-3)`},children:[(0,T.jsx)(`span`,{className:`ui-label`,children:e.sync}),(0,T.jsx)(x,{label:e.sync,data:r,config:t})]})]})}function R(){let e=m(D);return(0,T.jsxs)(t,{style:{width:420},children:[(0,T.jsx)(i,{children:(0,T.jsxs)(c,{children:[(0,T.jsx)(r,{children:e.channel}),(0,T.jsx)(r,{children:e.lastWeeks}),(0,T.jsx)(r,{numeric:!0,children:e.orders})]})}),(0,T.jsxs)(p,{children:[(0,T.jsxs)(c,{children:[(0,T.jsx)(r,{scope:`row`,children:e.web}),(0,T.jsx)(l,{children:(0,T.jsx)(g,{label:e.web,data:[31,38,35,46,52,61]})}),(0,T.jsx)(l,{numeric:!0,children:`263`})]}),(0,T.jsxs)(c,{children:[(0,T.jsx)(r,{scope:`row`,children:e.shop}),(0,T.jsx)(l,{children:(0,T.jsx)(g,{label:e.shop,data:[44,40,42,37,39,36]})}),(0,T.jsx)(l,{numeric:!0,children:`238`})]}),(0,T.jsxs)(c,{children:[(0,T.jsx)(r,{scope:`row`,children:e.phone}),(0,T.jsx)(l,{children:(0,T.jsx)(g,{label:e.phone,data:[9,12,7,10,11,10]})}),(0,T.jsx)(l,{numeric:!0,children:`59`})]})]})]})}function z(){let e=m(D);return(0,T.jsx)(v,{label:e.balance,xKey:`month`,xFormat:{month:`short`},valueFormat:{signDisplay:`exceptZero`},config:{change:{label:e.balance}},data:[{month:new Date(2026,0),change:14},{month:new Date(2026,1),change:22},{month:new Date(2026,2),change:-8},{month:new Date(2026,3),change:-15},{month:new Date(2026,4),change:9},{month:new Date(2026,5),change:31}]})}function B(){let e=m(D),[t,n]=(0,w.useState)(!0);return(0,T.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:`100%`},children:[(0,T.jsx)(u,{tone:`ghost`,style:{justifySelf:`start`},onClick:()=>n(!t),children:e.toggleLoading}),(0,T.jsx)(v,{loading:t,label:e.ordersByMonth,height:200,xKey:`month`,xFormat:{month:`short`},config:{orders:{label:e.orders}},data:[{month:new Date(2026,0),orders:186},{month:new Date(2026,1),orders:245},{month:new Date(2026,2),orders:237},{month:new Date(2026,3),orders:173}]})]})}function V(){let e=m(D);return(0,T.jsx)(y,{label:e.ordersByMonth,height:180,xKey:`month`,config:{orders:{label:e.orders}},data:[]})}function H(){let e=m(D);return(0,T.jsx)(y,{label:e.ordersByMonth,height:180,xKey:`month`,xFormat:{month:`long`},config:{orders:{label:e.orders}},data:[{month:new Date(2026,5),orders:264}]})}function U(){let e=m(D);return(0,T.jsxs)(f,{children:[(0,T.jsx)(h,{id:`bars`,code:{ja:`import { BarChart } from "./ui/chart";

export function Bars() {
  return (
    <BarChart
      label="月別の注文件数"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{ orders: { label: "注文件数" } }}
      data={[
        { month: new Date(2026, 0), orders: 186 },
        { month: new Date(2026, 1), orders: 245 },
        { month: new Date(2026, 2), orders: 237 },
        { month: new Date(2026, 3), orders: 173 },
        { month: new Date(2026, 4), orders: 309 },
        { month: new Date(2026, 5), orders: 264 },
      ]}
    />
  );
}`,zh:`import { BarChart } from "./ui/chart";

export function Bars() {
  return (
    <BarChart
      label="月度订单量"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{ orders: { label: "订单量" } }}
      data={[
        { month: new Date(2026, 0), orders: 186 },
        { month: new Date(2026, 1), orders: 245 },
        { month: new Date(2026, 2), orders: 237 },
        { month: new Date(2026, 3), orders: 173 },
        { month: new Date(2026, 4), orders: 309 },
        { month: new Date(2026, 5), orders: 264 },
      ]}
    />
  );
}`,en:`import { BarChart } from "./ui/chart";

export function Bars() {
  return (
    <BarChart
      label="Orders by month"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{ orders: { label: "Orders" } }}
      data={[
        { month: new Date(2026, 0), orders: 186 },
        { month: new Date(2026, 1), orders: 245 },
        { month: new Date(2026, 2), orders: 237 },
        { month: new Date(2026, 3), orders: 173 },
        { month: new Date(2026, 4), orders: 309 },
        { month: new Date(2026, 5), orders: 264 },
      ]}
    />
  );
}`,key:`chart.code.bars`},needs:{parts:[],packages:[]},title:e.bars,note:e.barsNote,of:O}),(0,T.jsx)(h,{id:`grouped`,code:{ja:`import { BarChart } from "./ui/chart";

export function Grouped() {
  return (
    <BarChart
      label="月別の注文件数"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "オンラインストア" },
        shop: { label: "店舗" },
        phone: { label: "電話" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
      ]}
    />
  );
}`,zh:`import { BarChart } from "./ui/chart";

export function Grouped() {
  return (
    <BarChart
      label="月度订单量"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "网店" },
        shop: { label: "门店" },
        phone: { label: "电话" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
      ]}
    />
  );
}`,en:`import { BarChart } from "./ui/chart";

export function Grouped() {
  return (
    <BarChart
      label="Orders by month"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "Online store" },
        shop: { label: "Retail stores" },
        phone: { label: "Phone" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
      ]}
    />
  );
}`,key:`chart.code.grouped`},needs:{parts:[],packages:[]},title:e.grouped,note:e.groupedNote,of:k}),(0,T.jsx)(h,{id:`stacked`,code:{ja:`import { BarChart } from "./ui/chart";

export function Stacked() {
  return (
    <BarChart
      stacked
      label="月別の注文件数"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "オンラインストア" },
        shop: { label: "店舗" },
        phone: { label: "電話" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
        { month: new Date(2026, 5), web: 264, shop: 178, phone: 61 },
      ]}
    />
  );
}`,zh:`import { BarChart } from "./ui/chart";

export function Stacked() {
  return (
    <BarChart
      stacked
      label="月度订单量"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "网店" },
        shop: { label: "门店" },
        phone: { label: "电话" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
        { month: new Date(2026, 5), web: 264, shop: 178, phone: 61 },
      ]}
    />
  );
}`,en:`import { BarChart } from "./ui/chart";

export function Stacked() {
  return (
    <BarChart
      stacked
      label="Orders by month"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "Online store" },
        shop: { label: "Retail stores" },
        phone: { label: "Phone" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
        { month: new Date(2026, 5), web: 264, shop: 178, phone: 61 },
      ]}
    />
  );
}`,key:`chart.code.stacked`},needs:{parts:[],packages:[]},title:e.stacked,of:A}),(0,T.jsx)(h,{id:`lines`,code:{ja:`import { LineChart } from "./ui/chart";

export function Lines() {
  return (
    <LineChart
      label="平均返信時間"
      xKey="week"
      valueFormat={{ style: "unit", unit: "minute", unitDisplay: "narrow" }}
      config={{
        chat: { label: "チャット" },
        mail: { label: "メール" },
        phone: { label: "電話" },
      }}
      data={[
        { week: new Date(2026, 3, 6), chat: 12, mail: 48, phone: 26 },
        { week: new Date(2026, 3, 13), chat: 14, mail: 44, phone: 24 },
        { week: new Date(2026, 3, 20), chat: 9, mail: 51, phone: 27 },
        { week: new Date(2026, 3, 27), chat: 8, mail: 39, phone: 21 },
        { week: new Date(2026, 4, 4), chat: 11, mail: 33, phone: 22 },
        { week: new Date(2026, 4, 11), chat: 7, mail: 30, phone: 18 },
        { week: new Date(2026, 4, 18), chat: 6, mail: 28, phone: 19 },
      ]}
    />
  );
}`,zh:`import { LineChart } from "./ui/chart";

export function Lines() {
  return (
    <LineChart
      label="平均回复时长"
      xKey="week"
      valueFormat={{ style: "unit", unit: "minute", unitDisplay: "narrow" }}
      config={{
        chat: { label: "在线客服" },
        mail: { label: "邮件" },
        phone: { label: "电话" },
      }}
      data={[
        { week: new Date(2026, 3, 6), chat: 12, mail: 48, phone: 26 },
        { week: new Date(2026, 3, 13), chat: 14, mail: 44, phone: 24 },
        { week: new Date(2026, 3, 20), chat: 9, mail: 51, phone: 27 },
        { week: new Date(2026, 3, 27), chat: 8, mail: 39, phone: 21 },
        { week: new Date(2026, 4, 4), chat: 11, mail: 33, phone: 22 },
        { week: new Date(2026, 4, 11), chat: 7, mail: 30, phone: 18 },
        { week: new Date(2026, 4, 18), chat: 6, mail: 28, phone: 19 },
      ]}
    />
  );
}`,en:`import { LineChart } from "./ui/chart";

export function Lines() {
  return (
    <LineChart
      label="Average reply time"
      xKey="week"
      valueFormat={{ style: "unit", unit: "minute", unitDisplay: "narrow" }}
      config={{
        chat: { label: "Live chat" },
        mail: { label: "Email" },
        phone: { label: "Phone" },
      }}
      data={[
        { week: new Date(2026, 3, 6), chat: 12, mail: 48, phone: 26 },
        { week: new Date(2026, 3, 13), chat: 14, mail: 44, phone: 24 },
        { week: new Date(2026, 3, 20), chat: 9, mail: 51, phone: 27 },
        { week: new Date(2026, 3, 27), chat: 8, mail: 39, phone: 21 },
        { week: new Date(2026, 4, 4), chat: 11, mail: 33, phone: 22 },
        { week: new Date(2026, 4, 11), chat: 7, mail: 30, phone: 18 },
        { week: new Date(2026, 4, 18), chat: 6, mail: 28, phone: 19 },
      ]}
    />
  );
}`,key:`chart.code.lines`},needs:{parts:[],packages:[]},title:e.lines,note:e.linesNote,of:j}),(0,T.jsx)(h,{id:`area`,code:{ja:`import { AreaChart } from "./ui/chart";

export function Area() {
  return (
    <AreaChart
      label="月別の売上高"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{
        style: "currency",
        currency: "JPY",
        maximumFractionDigits: 0,
      }}
      config={{ sales: { label: "売上高" } }}
      data={[
        { month: new Date(2026, 0), sales: 41200 * 100 },
        { month: new Date(2026, 1), sales: 38600 * 100 },
        { month: new Date(2026, 2), sales: 52900 * 100 },
        { month: new Date(2026, 3), sales: 49100 * 100 },
        { month: new Date(2026, 4), sales: 63400 * 100 },
        { month: new Date(2026, 5), sales: 71800 * 100 },
      ]}
    />
  );
}`,zh:`import { AreaChart } from "./ui/chart";

export function Area() {
  return (
    <AreaChart
      label="月度销售额"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{
        style: "currency",
        currency: "CNY",
        maximumFractionDigits: 0,
      }}
      config={{ sales: { label: "销售额" } }}
      data={[
        { month: new Date(2026, 0), sales: 41200 * 7 },
        { month: new Date(2026, 1), sales: 38600 * 7 },
        { month: new Date(2026, 2), sales: 52900 * 7 },
        { month: new Date(2026, 3), sales: 49100 * 7 },
        { month: new Date(2026, 4), sales: 63400 * 7 },
        { month: new Date(2026, 5), sales: 71800 * 7 },
      ]}
    />
  );
}`,en:`import { AreaChart } from "./ui/chart";

export function Area() {
  return (
    <AreaChart
      label="Sales by month"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }}
      config={{ sales: { label: "Sales" } }}
      data={[
        { month: new Date(2026, 0), sales: 41200 * 1 },
        { month: new Date(2026, 1), sales: 38600 * 1 },
        { month: new Date(2026, 2), sales: 52900 * 1 },
        { month: new Date(2026, 3), sales: 49100 * 1 },
        { month: new Date(2026, 4), sales: 63400 * 1 },
        { month: new Date(2026, 5), sales: 71800 * 1 },
      ]}
    />
  );
}`,key:`chart.code.area`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:M}),(0,T.jsx)(h,{id:`shares`,code:{ja:`import { PieChart } from "./ui/chart";

export function Shares() {
  return (
    <PieChart
      label="販売チャネル別の注文件数"
      dataKey="orders"
      nameKey="channel"
      totalLabel="注文件数"
      config={{
        web: { label: "オンラインストア" },
        shop: { label: "店舗" },
        phone: { label: "電話" },
        partner: { label: "代理店" },
      }}
      data={[
        { channel: "web", orders: 1414 },
        { channel: "shop", orders: 935 },
        { channel: "phone", orders: 283 },
        { channel: "partner", orders: 168 },
      ]}
    />
  );
}`,zh:`import { PieChart } from "./ui/chart";

export function Shares() {
  return (
    <PieChart
      label="各销售渠道订单量"
      dataKey="orders"
      nameKey="channel"
      totalLabel="订单量"
      config={{
        web: { label: "网店" },
        shop: { label: "门店" },
        phone: { label: "电话" },
        partner: { label: "经销商" },
      }}
      data={[
        { channel: "web", orders: 1414 },
        { channel: "shop", orders: 935 },
        { channel: "phone", orders: 283 },
        { channel: "partner", orders: 168 },
      ]}
    />
  );
}`,en:`import { PieChart } from "./ui/chart";

export function Shares() {
  return (
    <PieChart
      label="Orders by sales channel"
      dataKey="orders"
      nameKey="channel"
      totalLabel="Orders"
      config={{
        web: { label: "Online store" },
        shop: { label: "Retail stores" },
        phone: { label: "Phone" },
        partner: { label: "Resellers" },
      }}
      data={[
        { channel: "web", orders: 1414 },
        { channel: "shop", orders: 935 },
        { channel: "phone", orders: 283 },
        { channel: "partner", orders: 168 },
      ]}
    />
  );
}`,key:`chart.code.shares`},needs:{parts:[],packages:[]},title:e.shares,note:e.sharesNote,of:N}),(0,T.jsx)(h,{id:`new-values`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { LineChart } from "./ui/chart";

export function NewValues() {
  const [isLastYear, setLastYear] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLastYear(!isLastYear)}
      >
        {isLastYear ? "今年を表示" : "昨年を表示"}
      </Button>
      <LineChart
        label="月別の注文件数"
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ web: { label: "オンラインストア" }, shop: { label: "店舗" } }}
        data={
          isLastYear
            ? [
                { month: new Date(2026, 0), web: 92, shop: 148 },
                { month: new Date(2026, 1), web: 104, shop: 139 },
                { month: new Date(2026, 2), web: 98, shop: 167 },
                { month: new Date(2026, 3), web: 131, shop: 158 },
                { month: new Date(2026, 4), web: 126, shop: 171 },
                { month: new Date(2026, 5), web: 152, shop: 163 },
              ]
            : [
                { month: new Date(2026, 0), web: 186, shop: 120 },
                { month: new Date(2026, 1), web: 245, shop: 132 },
                { month: new Date(2026, 2), web: 237, shop: 151 },
                { month: new Date(2026, 3), web: 273, shop: 140 },
                { month: new Date(2026, 4), web: 309, shop: 164 },
                { month: new Date(2026, 5), web: 364, shop: 178 },
              ]
        }
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { LineChart } from "./ui/chart";

export function NewValues() {
  const [isLastYear, setLastYear] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLastYear(!isLastYear)}
      >
        {isLastYear ? "查看今年" : "查看去年"}
      </Button>
      <LineChart
        label="月度订单量"
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ web: { label: "网店" }, shop: { label: "门店" } }}
        data={
          isLastYear
            ? [
                { month: new Date(2026, 0), web: 92, shop: 148 },
                { month: new Date(2026, 1), web: 104, shop: 139 },
                { month: new Date(2026, 2), web: 98, shop: 167 },
                { month: new Date(2026, 3), web: 131, shop: 158 },
                { month: new Date(2026, 4), web: 126, shop: 171 },
                { month: new Date(2026, 5), web: 152, shop: 163 },
              ]
            : [
                { month: new Date(2026, 0), web: 186, shop: 120 },
                { month: new Date(2026, 1), web: 245, shop: 132 },
                { month: new Date(2026, 2), web: 237, shop: 151 },
                { month: new Date(2026, 3), web: 273, shop: 140 },
                { month: new Date(2026, 4), web: 309, shop: 164 },
                { month: new Date(2026, 5), web: 364, shop: 178 },
              ]
        }
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { LineChart } from "./ui/chart";

export function NewValues() {
  const [isLastYear, setLastYear] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLastYear(!isLastYear)}
      >
        {isLastYear ? "Show this year" : "Show last year"}
      </Button>
      <LineChart
        label="Orders by month"
        xKey="month"
        xFormat={{ month: "short" }}
        config={{
          web: { label: "Online store" },
          shop: { label: "Retail stores" },
        }}
        data={
          isLastYear
            ? [
                { month: new Date(2026, 0), web: 92, shop: 148 },
                { month: new Date(2026, 1), web: 104, shop: 139 },
                { month: new Date(2026, 2), web: 98, shop: 167 },
                { month: new Date(2026, 3), web: 131, shop: 158 },
                { month: new Date(2026, 4), web: 126, shop: 171 },
                { month: new Date(2026, 5), web: 152, shop: 163 },
              ]
            : [
                { month: new Date(2026, 0), web: 186, shop: 120 },
                { month: new Date(2026, 1), web: 245, shop: 132 },
                { month: new Date(2026, 2), web: 237, shop: 151 },
                { month: new Date(2026, 3), web: 273, shop: 140 },
                { month: new Date(2026, 4), web: 309, shop: 164 },
                { month: new Date(2026, 5), web: 364, shop: 178 },
              ]
        }
      />
    </div>
  );
}`,key:`chart.code.new-values`},needs:{parts:[`button`],packages:[]},title:e.newValues,note:e.newValuesNote,of:P}),(0,T.jsx)(h,{id:`in-tiles`,code:{ja:`import { Sparkline } from "./ui/chart";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function InTiles() {
  return (
    <StatGroup style={{ width: "100%", maxWidth: 560 }}>
      <StatTile
        primary
        label="注文件数"
        value="264"
        note={
          <Sparkline
            label="注文件数"
            data={[186, 245, 237, 173, 309, 264]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="訪問者数"
        value="1,820"
        note={
          <Sparkline
            form="area"
            label="訪問者数"
            data={[1210, 1340, 1290, 1475, 1660, 1820]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="返品数"
        value="9"
        note={
          <Sparkline
            form="bar"
            label="返品数"
            data={[14, 11, 16, 12, 8, 9]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
    </StatGroup>
  );
}`,zh:`import { Sparkline } from "./ui/chart";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function InTiles() {
  return (
    <StatGroup style={{ width: "100%", maxWidth: 560 }}>
      <StatTile
        primary
        label="订单量"
        value="264"
        note={
          <Sparkline
            label="订单量"
            data={[186, 245, 237, 173, 309, 264]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="访客数"
        value="1,820"
        note={
          <Sparkline
            form="area"
            label="访客数"
            data={[1210, 1340, 1290, 1475, 1660, 1820]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="退货量"
        value="9"
        note={
          <Sparkline
            form="bar"
            label="退货量"
            data={[14, 11, 16, 12, 8, 9]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
    </StatGroup>
  );
}`,en:`import { Sparkline } from "./ui/chart";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function InTiles() {
  return (
    <StatGroup style={{ width: "100%", maxWidth: 560 }}>
      <StatTile
        primary
        label="Orders"
        value="264"
        note={
          <Sparkline
            label="Orders"
            data={[186, 245, 237, 173, 309, 264]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="Visitors"
        value="1,820"
        note={
          <Sparkline
            form="area"
            label="Visitors"
            data={[1210, 1340, 1290, 1475, 1660, 1820]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="Returns"
        value="9"
        note={
          <Sparkline
            form="bar"
            label="Returns"
            data={[14, 11, 16, 12, 8, 9]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
    </StatGroup>
  );
}`,key:`chart.code.in-tiles`},needs:{parts:[`stat-tile`],packages:[]},title:e.inTiles,of:F}),(0,T.jsx)(h,{id:`in-rows`,code:{ja:`import { Sparkline } from "./ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function InRows() {
  return (
    <Table style={{ width: 420 }}>
      <TableHeader>
        <TableRow>
          <TableHead>チャネル</TableHead>
          <TableHead>過去6週間</TableHead>
          <TableHead numeric>注文件数</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">オンラインストア</TableHead>
          <TableCell>
            <Sparkline
              label="オンラインストア"
              data={[31, 38, 35, 46, 52, 61]}
            />
          </TableCell>
          <TableCell numeric>263</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">店舗</TableHead>
          <TableCell>
            <Sparkline label="店舗" data={[44, 40, 42, 37, 39, 36]} />
          </TableCell>
          <TableCell numeric>238</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">電話</TableHead>
          <TableCell>
            <Sparkline label="電話" data={[9, 12, 7, 10, 11, 10]} />
          </TableCell>
          <TableCell numeric>59</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,zh:`import { Sparkline } from "./ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function InRows() {
  return (
    <Table style={{ width: 420 }}>
      <TableHeader>
        <TableRow>
          <TableHead>渠道</TableHead>
          <TableHead>最近 6 周</TableHead>
          <TableHead numeric>订单量</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">网店</TableHead>
          <TableCell>
            <Sparkline label="网店" data={[31, 38, 35, 46, 52, 61]} />
          </TableCell>
          <TableCell numeric>263</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">门店</TableHead>
          <TableCell>
            <Sparkline label="门店" data={[44, 40, 42, 37, 39, 36]} />
          </TableCell>
          <TableCell numeric>238</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">电话</TableHead>
          <TableCell>
            <Sparkline label="电话" data={[9, 12, 7, 10, 11, 10]} />
          </TableCell>
          <TableCell numeric>59</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,en:`import { Sparkline } from "./ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function InRows() {
  return (
    <Table style={{ width: 420 }}>
      <TableHeader>
        <TableRow>
          <TableHead>Channel</TableHead>
          <TableHead>Last 6 weeks</TableHead>
          <TableHead numeric>Orders</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Online store</TableHead>
          <TableCell>
            <Sparkline label="Online store" data={[31, 38, 35, 46, 52, 61]} />
          </TableCell>
          <TableCell numeric>263</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Retail stores</TableHead>
          <TableCell>
            <Sparkline label="Retail stores" data={[44, 40, 42, 37, 39, 36]} />
          </TableCell>
          <TableCell numeric>238</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Phone</TableHead>
          <TableCell>
            <Sparkline label="Phone" data={[9, 12, 7, 10, 11, 10]} />
          </TableCell>
          <TableCell numeric>59</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,key:`chart.code.in-rows`},needs:{parts:[],packages:[]},title:e.inRows,of:R}),(0,T.jsx)(h,{id:`status-days`,code:{ja:`import { dayOf, isoOf } from "./ui/calendar-days";
import { StateStrip, type StripDay } from "./ui/state-strip";

const daysBefore = (count: number) => {
  const day = new Date();
  day.setDate(day.getDate() - count);
  return isoOf(dayOf(day));
};

export function StatusDays() {
  const states = {
    up: { label: "正常稼働", tone: "success" },
    slow: { label: "性能低下", tone: "warning" },
    down: { label: "サービス停止", tone: "danger" },
  } as const;
  const signIn = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before === 12)
      return { day, state: "slow", note: "3時間10分の性能低下" };
    if (before === 41)
      return { day, state: "down", note: "42分間のサービス停止" };
    return { day, state: "up" };
  });
  const sync = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before > 74) return { day, state: null };
    return before === 5 || before === 6
      ? { day, state: "slow", note: "3時間10分の性能低下" }
      : { day, state: "up" };
  });
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">サインイン</span>
        <StateStrip label="サインイン" data={signIn} config={states} />
      </div>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">ファイル同期</span>
        <StateStrip label="ファイル同期" data={sync} config={states} />
      </div>
    </div>
  );
}`,zh:`import { dayOf, isoOf } from "./ui/calendar-days";
import { StateStrip, type StripDay } from "./ui/state-strip";

const daysBefore = (count: number) => {
  const day = new Date();
  day.setDate(day.getDate() - count);
  return isoOf(dayOf(day));
};

export function StatusDays() {
  const states = {
    up: { label: "运行正常", tone: "success" },
    slow: { label: "性能下降", tone: "warning" },
    down: { label: "服务中断", tone: "danger" },
  } as const;
  const signIn = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before === 12)
      return { day, state: "slow", note: "性能下降3小时10分钟" };
    if (before === 41) return { day, state: "down", note: "服务中断42分钟" };
    return { day, state: "up" };
  });
  const sync = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before > 74) return { day, state: null };
    return before === 5 || before === 6
      ? { day, state: "slow", note: "性能下降3小时10分钟" }
      : { day, state: "up" };
  });
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">登录</span>
        <StateStrip label="登录" data={signIn} config={states} />
      </div>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">文件同步</span>
        <StateStrip label="文件同步" data={sync} config={states} />
      </div>
    </div>
  );
}`,en:`import { dayOf, isoOf } from "./ui/calendar-days";
import { StateStrip, type StripDay } from "./ui/state-strip";

const daysBefore = (count: number) => {
  const day = new Date();
  day.setDate(day.getDate() - count);
  return isoOf(dayOf(day));
};

export function StatusDays() {
  const states = {
    up: { label: "Operational", tone: "success" },
    slow: { label: "Degraded", tone: "warning" },
    down: { label: "Outage", tone: "danger" },
  } as const;
  const signIn = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before === 12)
      return { day, state: "slow", note: "Slow for 3 h 10 min" };
    if (before === 41) return { day, state: "down", note: "Down for 42 min" };
    return { day, state: "up" };
  });
  const sync = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before > 74) return { day, state: null };
    return before === 5 || before === 6
      ? { day, state: "slow", note: "Slow for 3 h 10 min" }
      : { day, state: "up" };
  });
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">Sign-in</span>
        <StateStrip label="Sign-in" data={signIn} config={states} />
      </div>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">File sync</span>
        <StateStrip label="File sync" data={sync} config={states} />
      </div>
    </div>
  );
}`,key:`chart.code.status-days`},needs:{parts:[`state-strip`],packages:[]},title:e.strip,note:e.stripNote,of:L}),(0,T.jsx)(h,{id:`below-zero`,code:{ja:`import { BarChart } from "./ui/chart";

export function BelowZero() {
  return (
    <BarChart
      label="会員数の増減"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{ signDisplay: "exceptZero" }}
      config={{ change: { label: "会員数の増減" } }}
      data={[
        { month: new Date(2026, 0), change: 14 },
        { month: new Date(2026, 1), change: 22 },
        { month: new Date(2026, 2), change: -8 },
        { month: new Date(2026, 3), change: -15 },
        { month: new Date(2026, 4), change: 9 },
        { month: new Date(2026, 5), change: 31 },
      ]}
    />
  );
}`,zh:`import { BarChart } from "./ui/chart";

export function BelowZero() {
  return (
    <BarChart
      label="会员净增"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{ signDisplay: "exceptZero" }}
      config={{ change: { label: "会员净增" } }}
      data={[
        { month: new Date(2026, 0), change: 14 },
        { month: new Date(2026, 1), change: 22 },
        { month: new Date(2026, 2), change: -8 },
        { month: new Date(2026, 3), change: -15 },
        { month: new Date(2026, 4), change: 9 },
        { month: new Date(2026, 5), change: 31 },
      ]}
    />
  );
}`,en:`import { BarChart } from "./ui/chart";

export function BelowZero() {
  return (
    <BarChart
      label="Net member change"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{ signDisplay: "exceptZero" }}
      config={{ change: { label: "Net member change" } }}
      data={[
        { month: new Date(2026, 0), change: 14 },
        { month: new Date(2026, 1), change: 22 },
        { month: new Date(2026, 2), change: -8 },
        { month: new Date(2026, 3), change: -15 },
        { month: new Date(2026, 4), change: 9 },
        { month: new Date(2026, 5), change: 31 },
      ]}
    />
  );
}`,key:`chart.code.below-zero`},needs:{parts:[],packages:[]},title:e.belowZero,of:z}),(0,T.jsx)(h,{id:`on-the-way`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { BarChart } from "./ui/chart";

export function OnTheWay() {
  const [isLoading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLoading(!isLoading)}
      >
        読み込み状態を切り替え
      </Button>
      <BarChart
        loading={isLoading}
        label="月別の注文件数"
        height={200}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ orders: { label: "注文件数" } }}
        data={[
          { month: new Date(2026, 0), orders: 186 },
          { month: new Date(2026, 1), orders: 245 },
          { month: new Date(2026, 2), orders: 237 },
          { month: new Date(2026, 3), orders: 173 },
        ]}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { BarChart } from "./ui/chart";

export function OnTheWay() {
  const [isLoading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLoading(!isLoading)}
      >
        切换加载状态
      </Button>
      <BarChart
        loading={isLoading}
        label="月度订单量"
        height={200}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ orders: { label: "订单量" } }}
        data={[
          { month: new Date(2026, 0), orders: 186 },
          { month: new Date(2026, 1), orders: 245 },
          { month: new Date(2026, 2), orders: 237 },
          { month: new Date(2026, 3), orders: 173 },
        ]}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { BarChart } from "./ui/chart";

export function OnTheWay() {
  const [isLoading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLoading(!isLoading)}
      >
        Toggle loading
      </Button>
      <BarChart
        loading={isLoading}
        label="Orders by month"
        height={200}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ orders: { label: "Orders" } }}
        data={[
          { month: new Date(2026, 0), orders: 186 },
          { month: new Date(2026, 1), orders: 245 },
          { month: new Date(2026, 2), orders: 237 },
          { month: new Date(2026, 3), orders: 173 },
        ]}
      />
    </div>
  );
}`,key:`chart.code.on-the-way`},needs:{parts:[`button`],packages:[]},title:e.onTheWay,of:B}),(0,T.jsx)(h,{id:`no-data`,code:{ja:`import { LineChart } from "./ui/chart";

export function NoData() {
  return (
    <LineChart
      label="月別の注文件数"
      height={180}
      xKey="month"
      config={{ orders: { label: "注文件数" } }}
      data={[]}
    />
  );
}`,zh:`import { LineChart } from "./ui/chart";

export function NoData() {
  return (
    <LineChart
      label="月度订单量"
      height={180}
      xKey="month"
      config={{ orders: { label: "订单量" } }}
      data={[]}
    />
  );
}`,en:`import { LineChart } from "./ui/chart";

export function NoData() {
  return (
    <LineChart
      label="Orders by month"
      height={180}
      xKey="month"
      config={{ orders: { label: "Orders" } }}
      data={[]}
    />
  );
}`,key:`chart.code.no-data`},needs:{parts:[],packages:[]},title:e.noData,of:V}),(0,T.jsx)(h,{id:`one-value`,code:{ja:`import { LineChart } from "./ui/chart";

export function OneValue() {
  return (
    <LineChart
      label="月別の注文件数"
      height={180}
      xKey="month"
      xFormat={{ month: "long" }}
      config={{ orders: { label: "注文件数" } }}
      data={[{ month: new Date(2026, 5), orders: 264 }]}
    />
  );
}`,zh:`import { LineChart } from "./ui/chart";

export function OneValue() {
  return (
    <LineChart
      label="月度订单量"
      height={180}
      xKey="month"
      xFormat={{ month: "long" }}
      config={{ orders: { label: "订单量" } }}
      data={[{ month: new Date(2026, 5), orders: 264 }]}
    />
  );
}`,en:`import { LineChart } from "./ui/chart";

export function OneValue() {
  return (
    <LineChart
      label="Orders by month"
      height={180}
      xKey="month"
      xFormat={{ month: "long" }}
      config={{ orders: { label: "Orders" } }}
      data={[{ month: new Date(2026, 5), orders: 264 }]}
    />
  );
}`,key:`chart.code.one-value`},needs:{parts:[],packages:[]},title:e.oneValue,of:H})]})}export{U as default,E as meta,D as texts};