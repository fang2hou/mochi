import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Br as t,Gr as n,Hr as r,S as i,Xi as a,Zi as o,b as s,du as c,ea as l,qd as u,ta as d,tu as f,x as p}from"./index-GCj3aPmc.js";var m=e(u(),1),h=c(),g={title:{ja:`コールアウト`,zh:`页内提示`,en:`Notice`},group:`status`},_=o({ja:{basic:`基本`,titled:`タイトル付き`,narrow:`幅が狭いとき`,again:`もう一度表示`,tones:`トーン`,tonesNote:`tone に応じて、アイコンと読み上げの優先度も変わります。`,readOnly2:`この文書は閲覧専用です`,prices:`明日から新しい料金プランが適用されます`,drafted:`下書きを作成しました。内容をご確認ください`,allSaved:`すべての変更を保存しました`,notSaved:`別の画面で更新されたため、この変更は保存されていません`,payment:`お支払いを確認できませんでした`,withActions:`アクション付き`,withActionsNote:`幅に収まらないとき、ボタンは本文の下に移ります。`,offline:`オフラインです`,offlineText:`接続が戻り次第、変更は自動で保存されます。`,close:`閉じる`,reconnect:`再接続`,scene:`編集の競合`,minutes:`議事録`,latest:`最新版を表示`,keep:`この内容で上書き`,elsewhere:`別の画面で更新されました`,agreed:`公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。`,strengths:`強調の強さ`,strengthsNote:`通常は quiet を使い、strong は作業を止める障害など画面内で見落とせない1件だけに使います。`,strongTones:`strong のトーン`,closable:`閉じるボタン付き`,flush:`上部の全幅バー`,flushNote:`ページ全体に関わるコールアウトを、端から端まで隙間なく表示するときに使います。`,banner:`エラーバナー`,usage:`使用量を読み込めませんでした`,exported:`アクション付き`,exportedNote:`何が起きたかを簡潔に伝え、再試行などの次の操作を添えます。`,retry:`再試行`,failed:`議事録を書き出せませんでした`,failedNote:`通信状況を確認してから、もう一度お試しください。`},zh:{basic:`基本用法`,titled:`带标题`,narrow:`窄容器换行`,again:`再显示一次`,tones:`色调`,tonesNote:`切换色调会自动匹配对应图标和屏幕阅读器播报方式。`,readOnly2:`此文档仅供查看`,prices:`新的价格方案从明天起生效`,drafted:`草稿已生成，请确认内容`,allSaved:`所有更改都已保存`,notSaved:`文档已在其他地方更新，当前修改尚未保存`,payment:`扣款未成功`,withActions:`带操作`,withActionsNote:`空间不足时，操作按钮自动换到下方。`,offline:`当前离线`,offlineText:`恢复连接后，更改会自动保存。`,close:`关闭`,reconnect:`重新连接`,scene:`内容冲突`,minutes:`会议纪要`,latest:`切换到最新版本`,keep:`用当前内容覆盖`,elsewhere:`已在别处更新`,agreed:`双方商定 3 月 10 日正式上线，2 月份办两场说明会。`,strengths:`强调程度`,strengthsNote:`日常使用 quiet 即可，strong 仅用于阻塞操作等页面上绝对不能错过的一条页内提示。`,strongTones:`strong 的色调`,closable:`带关闭按钮`,flush:`顶部通栏`,flushNote:`用于关系到整个页面的页内提示，从左到右铺满整个宽度。`,banner:`错误提示条`,usage:`用量数据加载失败`,exported:`导出失败`,exportedNote:`写明出错原因，并附上重试等下一步操作。`,retry:`重试`,failed:`导出会议纪要失败`,failedNote:`请检查网络后重试。`},en:{basic:`Basic`,titled:`With a title`,narrow:`Narrow container`,again:`Show again`,tones:`Tones`,tonesNote:`Each tone picks a matching icon and announces itself appropriately to screen readers.`,readOnly2:`This document is read-only`,prices:`New pricing takes effect tomorrow`,drafted:`A draft is ready for review`,allSaved:`All changes saved`,notSaved:`Updated in another session, so your changes weren’t saved`,payment:`We couldn’t verify your payment`,withActions:`With actions`,withActionsNote:``,offline:`You’re offline`,offlineText:`Changes save automatically once you’re back online.`,close:`Close`,reconnect:`Reconnect`,scene:`Version conflict`,minutes:`Meeting notes`,latest:`Use latest`,keep:`Keep this one`,elsewhere:`Edited in another tab`,agreed:`We agreed to launch on Mar 10 and run two customer briefings in February.`,strengths:`Strengths`,strengthsNote:`Use quiet by default, and save strong for the one notice on a page that must not be missed, such as an error that stops work.`,strongTones:`Strong tones`,closable:`With a close button`,flush:`Flush`,flushNote:`Use this for a notice that concerns the whole page, running from edge to edge.`,banner:`Error banner`,usage:`Failed to load usage`,exported:`Failed export`,exportedNote:`State clearly what failed and offer a direct recovery action.`,retry:`Try again`,failed:`Couldn’t export meeting notes`,failedNote:`Check your connection and try again.`}},`notice.texts`);function v(){let e=a(_);return(0,h.jsx)(d,{style:{width:640},children:e.readOnly2})}function y(){let e=a(_);return(0,h.jsxs)(i,{by:`tone`,wide:!0,children:[(0,h.jsx)(d,{tone:`neutral`,children:e.readOnly2}),(0,h.jsx)(d,{tone:`info`,children:e.prices}),(0,h.jsx)(d,{tone:`ai`,children:e.drafted}),(0,h.jsx)(d,{tone:`success`,children:e.allSaved}),(0,h.jsx)(d,{tone:`warning`,children:e.notSaved}),(0,h.jsx)(d,{tone:`danger`,children:e.payment})]})}function b(){let e=a(_);return(0,h.jsxs)(i,{by:`emphasis`,wide:!0,children:[(0,h.jsx)(d,{tone:`warning`,emphasis:`quiet`,title:e.offline,children:e.offlineText}),(0,h.jsx)(d,{tone:`warning`,emphasis:`strong`,title:e.offline,children:e.offlineText})]})}function x(){let e=a(_);return(0,h.jsxs)(i,{by:`tone`,wide:!0,children:[(0,h.jsx)(d,{tone:`neutral`,emphasis:`strong`,title:e.readOnly2}),(0,h.jsx)(d,{tone:`info`,emphasis:`strong`,title:e.prices}),(0,h.jsx)(d,{tone:`ai`,emphasis:`strong`,title:e.drafted}),(0,h.jsx)(d,{tone:`success`,emphasis:`strong`,title:e.allSaved}),(0,h.jsx)(d,{tone:`warning`,emphasis:`strong`,title:e.notSaved}),(0,h.jsx)(d,{tone:`danger`,emphasis:`strong`,title:e.payment})]})}function S(){let e=a(_);return(0,h.jsx)(d,{tone:`warning`,title:e.offline,style:{width:640},children:e.offlineText})}function C(){let e=a(_);return(0,h.jsx)(d,{tone:`warning`,title:e.offline,style:{width:640},actions:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{tone:`ghost`,size:`compact`,children:e.close}),(0,h.jsx)(f,{tone:`ghost`,size:`compact`,children:e.reconnect})]}),children:e.offlineText})}function w(){let e=a(_),[t,n]=(0,m.useState)(!0);return t?(0,h.jsx)(d,{tone:`success`,style:{width:640},onClose:()=>n(!1),children:e.allSaved}):(0,h.jsx)(f,{tone:`ghost`,size:`small`,onClick:()=>n(!0),children:e.again})}function T(){let e=a(_),[t,n]=(0,m.useState)(!0);return(0,h.jsxs)(`div`,{style:{width:`100%`,minHeight:160},children:[t&&(0,h.jsx)(d,{tone:`info`,flush:!0,onClose:()=>n(!1),children:e.prices}),(0,h.jsx)(`div`,{style:{padding:`var(--space-8)`},children:t?e.agreed:(0,h.jsx)(f,{tone:`ghost`,size:`small`,onClick:()=>n(!0),children:e.again})})]})}function E(){let e=a(_);return(0,h.jsx)(d,{tone:`warning`,title:e.offline,style:{width:340},actions:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{tone:`ghost`,size:`compact`,children:e.close}),(0,h.jsx)(f,{tone:`ghost`,size:`compact`,children:e.reconnect})]}),children:e.offlineText})}function D(){let e=a(_),[i,o]=(0,m.useState)(!0);return(0,h.jsxs)(t,{style:{width:720},children:[(0,h.jsx)(r,{children:(0,h.jsx)(n,{children:e.minutes})}),i&&(0,h.jsx)(d,{tone:`warning`,actions:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(f,{tone:`ghost`,size:`compact`,onClick:()=>o(!1),children:e.latest}),(0,h.jsx)(f,{tone:`ghost`,size:`compact`,onClick:()=>o(!1),children:e.keep})]}),children:e.elsewhere}),e.agreed,!i&&(0,h.jsx)(f,{tone:`ghost`,size:`small`,onClick:()=>o(!0),children:e.again})]})}function O(){let e=a(_);return(0,h.jsx)(l,{children:e.usage})}function k(){let e=a(_);return(0,h.jsx)(l,{title:e.failed,style:{width:440},actions:(0,h.jsx)(f,{tone:`ghost`,size:`compact`,children:e.retry}),children:e.failedNote})}function A(){let e=a(_);return(0,h.jsxs)(p,{children:[(0,h.jsx)(s,{id:`basic`,code:{ja:`import { Notice } from "./ui/notice";

export function Basic() {
  return <Notice style={{ width: 640 }}>この文書は閲覧専用です</Notice>;
}`,zh:`import { Notice } from "./ui/notice";

export function Basic() {
  return <Notice style={{ width: 640 }}>此文档仅供查看</Notice>;
}`,en:`import { Notice } from "./ui/notice";

export function Basic() {
  return <Notice style={{ width: 640 }}>This document is read-only</Notice>;
}`,key:`notice.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:v}),(0,h.jsx)(s,{id:`tones`,code:{ja:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">この文書は閲覧専用です</Notice>
      <Notice tone="info">明日から新しい料金プランが適用されます</Notice>
      <Notice tone="ai">下書きを作成しました。内容をご確認ください</Notice>
      <Notice tone="success">すべての変更を保存しました</Notice>
      <Notice tone="warning">
        別の画面で更新されたため、この変更は保存されていません
      </Notice>
      <Notice tone="danger">お支払いを確認できませんでした</Notice>
    </div>
  );
}`,zh:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">此文档仅供查看</Notice>
      <Notice tone="info">新的价格方案从明天起生效</Notice>
      <Notice tone="ai">草稿已生成，请确认内容</Notice>
      <Notice tone="success">所有更改都已保存</Notice>
      <Notice tone="warning">文档已在其他地方更新，当前修改尚未保存</Notice>
      <Notice tone="danger">扣款未成功</Notice>
    </div>
  );
}`,en:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">This document is read-only</Notice>
      <Notice tone="info">New pricing takes effect tomorrow</Notice>
      <Notice tone="ai">A draft is ready for review</Notice>
      <Notice tone="success">All changes saved</Notice>
      <Notice tone="warning">
        Updated in another session, so your changes weren’t saved
      </Notice>
      <Notice tone="danger">We couldn’t verify your payment</Notice>
    </div>
  );
}`,key:`notice.code.tones`},needs:{parts:[],packages:[]},title:e.tones,note:e.tonesNote,of:y}),(0,h.jsx)(s,{id:`strengths`,code:{ja:`import { Notice } from "./ui/notice";

export function Strengths() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="warning" emphasis="quiet" title="オフラインです">
        接続が戻り次第、変更は自動で保存されます。
      </Notice>
      <Notice tone="warning" emphasis="strong" title="オフラインです">
        接続が戻り次第、変更は自動で保存されます。
      </Notice>
    </div>
  );
}`,zh:`import { Notice } from "./ui/notice";

export function Strengths() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="warning" emphasis="quiet" title="当前离线">
        恢复连接后，更改会自动保存。
      </Notice>
      <Notice tone="warning" emphasis="strong" title="当前离线">
        恢复连接后，更改会自动保存。
      </Notice>
    </div>
  );
}`,en:`import { Notice } from "./ui/notice";

export function Strengths() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="warning" emphasis="quiet" title="You’re offline">
        Changes save automatically once you’re back online.
      </Notice>
      <Notice tone="warning" emphasis="strong" title="You’re offline">
        Changes save automatically once you’re back online.
      </Notice>
    </div>
  );
}`,key:`notice.code.strengths`},needs:{parts:[],packages:[]},title:e.strengths,note:e.strengthsNote,of:b}),(0,h.jsx)(s,{id:`strong-tones`,code:{ja:`import { Notice } from "./ui/notice";

export function StrongTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral" emphasis="strong" title="この文書は閲覧専用です" />
      <Notice
        tone="info"
        emphasis="strong"
        title="明日から新しい料金プランが適用されます"
      />
      <Notice
        tone="ai"
        emphasis="strong"
        title="下書きを作成しました。内容をご確認ください"
      />
      <Notice
        tone="success"
        emphasis="strong"
        title="すべての変更を保存しました"
      />
      <Notice
        tone="warning"
        emphasis="strong"
        title="別の画面で更新されたため、この変更は保存されていません"
      />
      <Notice
        tone="danger"
        emphasis="strong"
        title="お支払いを確認できませんでした"
      />
    </div>
  );
}`,zh:`import { Notice } from "./ui/notice";

export function StrongTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral" emphasis="strong" title="此文档仅供查看" />
      <Notice tone="info" emphasis="strong" title="新的价格方案从明天起生效" />
      <Notice tone="ai" emphasis="strong" title="草稿已生成，请确认内容" />
      <Notice tone="success" emphasis="strong" title="所有更改都已保存" />
      <Notice
        tone="warning"
        emphasis="strong"
        title="文档已在其他地方更新，当前修改尚未保存"
      />
      <Notice tone="danger" emphasis="strong" title="扣款未成功" />
    </div>
  );
}`,en:`import { Notice } from "./ui/notice";

export function StrongTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice
        tone="neutral"
        emphasis="strong"
        title="This document is read-only"
      />
      <Notice
        tone="info"
        emphasis="strong"
        title="New pricing takes effect tomorrow"
      />
      <Notice tone="ai" emphasis="strong" title="A draft is ready for review" />
      <Notice tone="success" emphasis="strong" title="All changes saved" />
      <Notice
        tone="warning"
        emphasis="strong"
        title="Updated in another session, so your changes weren’t saved"
      />
      <Notice
        tone="danger"
        emphasis="strong"
        title="We couldn’t verify your payment"
      />
    </div>
  );
}`,key:`notice.code.strong-tones`},needs:{parts:[],packages:[]},title:e.strongTones,of:x}),(0,h.jsx)(s,{id:`with-title`,code:{ja:`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="オフラインです" style={{ width: 640 }}>
      接続が戻り次第、変更は自動で保存されます。
    </Notice>
  );
}`,zh:`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="当前离线" style={{ width: 640 }}>
      恢复连接后，更改会自动保存。
    </Notice>
  );
}`,en:`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="You’re offline" style={{ width: 640 }}>
      Changes save automatically once you’re back online.
    </Notice>
  );
}`,key:`notice.code.with-title`},needs:{parts:[],packages:[]},title:e.titled,of:S}),(0,h.jsx)(s,{id:`with-actions`,code:{ja:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="オフラインです"
      style={{ width: 640 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            閉じる
          </Button>
          <Button tone="ghost" size="compact">
            再接続
          </Button>
        </>
      }
    >
      接続が戻り次第、変更は自動で保存されます。
    </Notice>
  );
}`,zh:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="当前离线"
      style={{ width: 640 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            关闭
          </Button>
          <Button tone="ghost" size="compact">
            重新连接
          </Button>
        </>
      }
    >
      恢复连接后，更改会自动保存。
    </Notice>
  );
}`,en:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="You’re offline"
      style={{ width: 640 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            Close
          </Button>
          <Button tone="ghost" size="compact">
            Reconnect
          </Button>
        </>
      }
    >
      Changes save automatically once you’re back online.
    </Notice>
  );
}`,key:`notice.code.with-actions`},needs:{parts:[],packages:[]},title:e.withActions,of:C}),(0,h.jsx)(s,{id:`narrow`,code:{ja:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="オフラインです"
      style={{ width: 340 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            閉じる
          </Button>
          <Button tone="ghost" size="compact">
            再接続
          </Button>
        </>
      }
    >
      接続が戻り次第、変更は自動で保存されます。
    </Notice>
  );
}`,zh:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="当前离线"
      style={{ width: 340 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            关闭
          </Button>
          <Button tone="ghost" size="compact">
            重新连接
          </Button>
        </>
      }
    >
      恢复连接后，更改会自动保存。
    </Notice>
  );
}`,en:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="You’re offline"
      style={{ width: 340 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            Close
          </Button>
          <Button tone="ghost" size="compact">
            Reconnect
          </Button>
        </>
      }
    >
      Changes save automatically once you’re back online.
    </Notice>
  );
}`,key:`notice.code.narrow`},needs:{parts:[],packages:[]},title:e.narrow,note:e.withActionsNote,of:E}),(0,h.jsx)(s,{id:`closable`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Closable() {
  const [open, setOpen] = useState(true);
  return open ? (
    <Notice
      tone="success"
      style={{ width: 640 }}
      onClose={() => setOpen(false)}
    >
      すべての変更を保存しました
    </Notice>
  ) : (
    <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
      もう一度表示
    </Button>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Closable() {
  const [open, setOpen] = useState(true);
  return open ? (
    <Notice
      tone="success"
      style={{ width: 640 }}
      onClose={() => setOpen(false)}
    >
      所有更改都已保存
    </Notice>
  ) : (
    <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
      再显示一次
    </Button>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Closable() {
  const [open, setOpen] = useState(true);
  return open ? (
    <Notice
      tone="success"
      style={{ width: 640 }}
      onClose={() => setOpen(false)}
    >
      All changes saved
    </Notice>
  ) : (
    <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
      Show again
    </Button>
  );
}`,key:`notice.code.closable`},needs:{parts:[],packages:[]},title:e.closable,of:w}),(0,h.jsx)(s,{id:`failed`,code:{ja:`import { ErrorBanner } from "./ui/notice";

export function Failed() {
  return <ErrorBanner>使用量を読み込めませんでした</ErrorBanner>;
}`,zh:`import { ErrorBanner } from "./ui/notice";

export function Failed() {
  return <ErrorBanner>用量数据加载失败</ErrorBanner>;
}`,en:`import { ErrorBanner } from "./ui/notice";

export function Failed() {
  return <ErrorBanner>Failed to load usage</ErrorBanner>;
}`,key:`notice.code.failed`},needs:{parts:[],packages:[]},title:e.banner,of:O}),(0,h.jsx)(s,{id:`export-failed`,code:{ja:`import { Button } from "./ui/button";
import { ErrorBanner } from "./ui/notice";

export function ExportFailed() {
  return (
    <ErrorBanner
      title="議事録を書き出せませんでした"
      style={{ width: 440 }}
      actions={
        <Button tone="ghost" size="compact">
          再試行
        </Button>
      }
    >
      通信状況を確認してから、もう一度お試しください。
    </ErrorBanner>
  );
}`,zh:`import { Button } from "./ui/button";
import { ErrorBanner } from "./ui/notice";

export function ExportFailed() {
  return (
    <ErrorBanner
      title="导出会议纪要失败"
      style={{ width: 440 }}
      actions={
        <Button tone="ghost" size="compact">
          重试
        </Button>
      }
    >
      请检查网络后重试。
    </ErrorBanner>
  );
}`,en:`import { Button } from "./ui/button";
import { ErrorBanner } from "./ui/notice";

export function ExportFailed() {
  return (
    <ErrorBanner
      title="Couldn’t export meeting notes"
      style={{ width: 440 }}
      actions={
        <Button tone="ghost" size="compact">
          Try again
        </Button>
      }
    >
      Check your connection and try again.
    </ErrorBanner>
  );
}`,key:`notice.code.export-failed`},needs:{parts:[],packages:[]},title:e.exported,note:e.exportedNote,of:k}),(0,h.jsx)(s,{id:`across-the-page`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function AcrossThePage() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ width: "100%", minHeight: 160 }}>
      {open && (
        <Notice tone="info" flush onClose={() => setOpen(false)}>
          明日から新しい料金プランが適用されます
        </Notice>
      )}
      <div style={{ padding: "var(--space-8)" }}>
        {open ? (
          "公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。"
        ) : (
          <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
            もう一度表示
          </Button>
        )}
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function AcrossThePage() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ width: "100%", minHeight: 160 }}>
      {open && (
        <Notice tone="info" flush onClose={() => setOpen(false)}>
          新的价格方案从明天起生效
        </Notice>
      )}
      <div style={{ padding: "var(--space-8)" }}>
        {open ? (
          "双方商定 3 月 10 日正式上线，2 月份办两场说明会。"
        ) : (
          <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
            再显示一次
          </Button>
        )}
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function AcrossThePage() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ width: "100%", minHeight: 160 }}>
      {open && (
        <Notice tone="info" flush onClose={() => setOpen(false)}>
          New pricing takes effect tomorrow
        </Notice>
      )}
      <div style={{ padding: "var(--space-8)" }}>
        {open ? (
          "We agreed to launch on Mar 10 and run two customer briefings in February."
        ) : (
          <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
            Show again
          </Button>
        )}
      </div>
    </div>
  );
}`,key:`notice.code.across-the-page`},needs:{parts:[],packages:[]},title:e.flush,note:e.flushNote,flush:!0,of:T}),(0,h.jsx)(s,{id:`conflict`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
      <CardHeader>
        <CardTitle>議事録</CardTitle>
      </CardHeader>
      {conflict && (
        <Notice
          tone="warning"
          actions={
            <>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                最新版を表示
              </Button>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                この内容で上書き
              </Button>
            </>
          }
        >
          別の画面で更新されました
        </Notice>
      )}
      公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          もう一度表示
        </Button>
      )}
    </Card>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
      <CardHeader>
        <CardTitle>会议纪要</CardTitle>
      </CardHeader>
      {conflict && (
        <Notice
          tone="warning"
          actions={
            <>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                切换到最新版本
              </Button>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                用当前内容覆盖
              </Button>
            </>
          }
        >
          已在别处更新
        </Notice>
      )}
      双方商定 3 月 10 日正式上线，2 月份办两场说明会。
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          再显示一次
        </Button>
      )}
    </Card>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
      <CardHeader>
        <CardTitle>Meeting notes</CardTitle>
      </CardHeader>
      {conflict && (
        <Notice
          tone="warning"
          actions={
            <>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                Use latest
              </Button>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                Keep this one
              </Button>
            </>
          }
        >
          Edited in another tab
        </Notice>
      )}
      We agreed to launch on Mar 10 and run two customer briefings in February.
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          Show again
        </Button>
      )}
    </Card>
  );
}`,key:`notice.code.conflict`},needs:{parts:[`card`],packages:[]},title:e.scene,ground:`desk`,of:D})]})}export{A as default,g as meta,_ as texts};