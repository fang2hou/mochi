var e={texts:{basic:`基本用法`,titled:`加上標題`,narrow:`窄容器`,again:`再次顯示`,tones:`色調`,tonesNote:`不同色調會搭配對應圖示，並向螢幕閱讀器宣告合適的重要程度。`,readOnly2:`此文件目前為唯讀狀態`,prices:`新費率將於明天起生效`,drafted:`草稿已準備好，可開始審閱`,allSaved:`所有變更均已儲存`,notSaved:`其他分頁已更新過內容，剛才的變更並未儲存`,payment:`無法驗證付款資訊`,withActions:`搭配操作按鈕`,withActionsNote:``,offline:`目前已離線`,offlineText:`恢復連線後將自動儲存變更。`,close:`關閉`,reconnect:`重新連線`,scene:`版本衝突提示`,minutes:`會議記錄`,latest:`改用最新版`,keep:`保留目前版本`,elsewhere:`已在其他分頁中編輯`,agreed:`本次決議於 3月10日正式上線，並於 2月下旬舉辦兩場客戶說明會。`,strengths:`強調程度`,strengthsNote:`一般情況請用 quiet，strong 僅用於阻斷作業等頁面上絕不能錯過的一則頁內提示。`,strongTones:`strong 的色調`,closable:`搭配關閉按鈕`,flush:`貼齊邊緣`,flushNote:`用於攸關整個頁面的頁內提示，會從左到右貼齊兩側邊緣。`,banner:`錯誤橫幅`,usage:`無法載入用量資料`,exported:`匯出失敗提示`,exportedNote:`清楚說明失敗原因，並在旁邊提供可立即重試的操作。`,retry:`再試一次`,failed:`無法匯出會議記錄`,failedNote:`請確認網路連線後再試一次。`},code:{basic:`import { Notice } from "./ui/notice";

export function Basic() {
  return <Notice style={{ width: 640 }}>此文件目前為唯讀狀態</Notice>;
}`,tones:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">此文件目前為唯讀狀態</Notice>
      <Notice tone="info">新費率將於明天起生效</Notice>
      <Notice tone="ai">草稿已準備好，可開始審閱</Notice>
      <Notice tone="success">所有變更均已儲存</Notice>
      <Notice tone="warning">其他分頁已更新過內容，剛才的變更並未儲存</Notice>
      <Notice tone="danger">無法驗證付款資訊</Notice>
    </div>
  );
}`,strengths:`import { Notice } from "./ui/notice";

export function Strengths() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="warning" emphasis="quiet" title="目前已離線">
        恢復連線後將自動儲存變更。
      </Notice>
      <Notice tone="warning" emphasis="strong" title="目前已離線">
        恢復連線後將自動儲存變更。
      </Notice>
    </div>
  );
}`,"strong-tones":`import { Notice } from "./ui/notice";

export function StrongTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral" emphasis="strong" title="此文件目前為唯讀狀態" />
      <Notice tone="info" emphasis="strong" title="新費率將於明天起生效" />
      <Notice tone="ai" emphasis="strong" title="草稿已準備好，可開始審閱" />
      <Notice tone="success" emphasis="strong" title="所有變更均已儲存" />
      <Notice
        tone="warning"
        emphasis="strong"
        title="其他分頁已更新過內容，剛才的變更並未儲存"
      />
      <Notice tone="danger" emphasis="strong" title="無法驗證付款資訊" />
    </div>
  );
}`,"with-title":`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="目前已離線" style={{ width: 640 }}>
      恢復連線後將自動儲存變更。
    </Notice>
  );
}`,"with-actions":`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="目前已離線"
      style={{ width: 640 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            關閉
          </Button>
          <Button tone="ghost" size="compact">
            重新連線
          </Button>
        </>
      }
    >
      恢復連線後將自動儲存變更。
    </Notice>
  );
}`,narrow:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="目前已離線"
      style={{ width: 340 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            關閉
          </Button>
          <Button tone="ghost" size="compact">
            重新連線
          </Button>
        </>
      }
    >
      恢復連線後將自動儲存變更。
    </Notice>
  );
}`,closable:`import { useState } from "react";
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
      所有變更均已儲存
    </Notice>
  ) : (
    <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
      再次顯示
    </Button>
  );
}`,failed:`import { ErrorBanner } from "./ui/notice";

export function Failed() {
  return <ErrorBanner>無法載入用量資料</ErrorBanner>;
}`,"export-failed":`import { Button } from "./ui/button";
import { ErrorBanner } from "./ui/notice";

export function ExportFailed() {
  return (
    <ErrorBanner
      title="無法匯出會議記錄"
      style={{ width: 440 }}
      actions={
        <Button tone="ghost" size="compact">
          再試一次
        </Button>
      }
    >
      請確認網路連線後再試一次。
    </ErrorBanner>
  );
}`,"across-the-page":`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function AcrossThePage() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ width: "100%", minHeight: 160 }}>
      {open && (
        <Notice tone="info" flush onClose={() => setOpen(false)}>
          新費率將於明天起生效
        </Notice>
      )}
      <div style={{ padding: "var(--space-8)" }}>
        {open ? (
          "本次決議於 3月10日正式上線，並於 2月下旬舉辦兩場客戶說明會。"
        ) : (
          <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
            再次顯示
          </Button>
        )}
      </div>
    </div>
  );
}`,conflict:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
      <CardHeader>
        <CardTitle>會議記錄</CardTitle>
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
                改用最新版
              </Button>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                保留目前版本
              </Button>
            </>
          }
        >
          已在其他分頁中編輯
        </Notice>
      )}
      本次決議於 3月10日正式上線，並於 2月下旬舉辦兩場客戶說明會。
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          再次顯示
        </Button>
      )}
    </Card>
  );
}`}};export{e as default};