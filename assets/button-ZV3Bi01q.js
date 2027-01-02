var e={texts:{basic:`基本用法`,tones:`色調`,tonesNote:`主要操作只放一個 primary，其餘搭配較低調的色調。`,onColour:`有色背景上`,onColourNote:`需要在有色背景上放白色按鈕時，請選用 surface。`,withIcon:`搭配圖示`,iconOnly:`僅圖示`,iconOnlyNote:`傳入 label 以設定無障礙名稱與滑鼠移入的工具提示。`,iconTones:`圖示按鈕色調`,link:`作為連結`,linkNote:`需要導向其他頁面時，將 <a> 傳給 render prop。`,pressed:`按下狀態`,disabled:`停用`,loading:`載入中`,loadingNote:`顯示載入中與完成狀態時會維持原本寬度，避免版面位移。`,sizes:`尺寸`,sizesNote:`提供 36、32、28 與 24 px 四種高度，圓角半徑會依尺寸調整。`,iconSizes:`圖示按鈕尺寸`,saveIt:`儲存`,backToDraft:`退回草稿`,cancelIt:`取消`,details:`查看詳情`,later:`稍後`,sort:`排序`,remove:`刪除`,revoke:`撤銷權限`,leave:`離開`,overwrite:`覆寫`,review:`檢視`,summary:`撰寫摘要`,start:`開始會議`,addItem:`新增事項`,next:`繼續`,guide:`閱讀指南`,settings:`設定`,pin:`釘選`,edit:`編輯`,scene:`對話方塊底部按鈕`,sceneNote:`放在對話方塊底部時，按鈕會平分寬度，且只有一個設為 primary。`,exportMinutes:`匯出會議記錄`,close:`關閉`,sceneText:`匯出決議與待辦事項，方便直接分享給所有出席者。`,more:`更多選項`,polish:`潤飾摘要`,exportIt:`匯出`,advice:`使用原則`,adviceDo:`只有最主要的操作才使用 primary。`,adviceDont:`不要將兩個 primary 按鈕並排放置。`,count:`顯示數量`,countNote:`螢幕閱讀器會在label之後朗讀count，沒有數量時請省略。`,basket:`購物車`,news:`通知`},code:{basic:`import { Button } from "./ui/button";

export function Basic() {
  return <Button tone="primary">儲存</Button>;
}`,tones:`import { Button } from "./ui/button";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="primary">儲存</Button>
      <Button tone="secondary">退回草稿</Button>
      <Button tone="ghost">取消</Button>
      <Button tone="quiet">查看詳情</Button>
      <Button tone="plain">稍後</Button>
      <Button tone="danger">刪除</Button>
      <Button tone="danger-soft">撤銷權限</Button>
      <Button tone="danger-tint">離開</Button>
      <Button tone="warning">覆寫</Button>
      <Button tone="warning-soft">檢視</Button>
      <Button tone="ai">撰寫摘要</Button>
    </div>
  );
}`,"on-colour":`import { Button } from "./ui/button";

export function OnColour() {
  return <Button tone="surface">排序</Button>;
}`,"with-icon":`import { ArrowRight, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Icon icon={Plus} />}>
        新增事項
      </Button>
      <Button tone="secondary" trailing={<Icon icon={ArrowRight} />}>
        繼續
      </Button>
    </div>
  );
}`,"icon-only":`import { Settings } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconOnly() {
  return (
    <IconButton label="設定">
      <Icon icon={Settings} size={20} />
    </IconButton>
  );
}`,"icon-tones":`import { Pencil, Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <IconButton label="編輯" tone="primary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="編輯" tone="secondary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="編輯" tone="ghost">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="編輯" tone="quiet">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="編輯" tone="plain">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="刪除" tone="danger">
        <Icon icon={Trash2} size={20} />
      </IconButton>
    </div>
  );
}`,"with-count":`import { Bell, ShoppingCart } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function WithCount() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <IconButton label="通知" tone="plain" count={3}>
        <Icon icon={Bell} size={20} />
      </IconButton>
      <IconButton label="購物車" count={2}>
        <Icon icon={ShoppingCart} size={20} />
      </IconButton>
    </div>
  );
}`,"as-link":`import { Button } from "./ui/button";

export function AsLink() {
  return (
    <Button
      tone="secondary"
      nativeButton={false}
      render={<a href="https://base-ui.com" />}
    >
      閱讀指南
    </Button>
  );
}`,pressed:`import { Pin } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function Pressed() {
  const [pinned, setPinned] = useState(true);
  return (
    <IconButton
      label="釘選"
      tone="ghost"
      aria-pressed={pinned}
      onClick={() => setPinned(!pinned)}
    >
      <Icon icon={Pin} size={20} />
    </IconButton>
  );
}`,disabled:`import { Button } from "./ui/button";

export function Disabled() {
  return (
    <Button tone="primary" disabled>
      儲存
    </Button>
  );
}`,loading:`import { FeedbackButton, useFeedback } from "./ui/feedback";

export function Loading() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1500));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      onClick={() => void run(save)}
    >
      儲存
    </FeedbackButton>
  );
}`,sizes:`import { Button } from "./ui/button";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="primary" size="regular">
        開始會議
      </Button>
      <Button tone="primary" size="small">
        開始會議
      </Button>
      <Button tone="primary" size="compact">
        開始會議
      </Button>
      <Button tone="primary" size="tiny">
        開始會議
      </Button>
    </div>
  );
}`,"icon-sizes":`import { Settings } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <IconButton label="設定" size="regular">
        <Icon icon={Settings} size={20} />
      </IconButton>
      <IconButton label="設定" size="small">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label="設定" size="compact">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label="設定" size="tiny">
        <Icon icon={Settings} size={14} />
      </IconButton>
    </div>
  );
}`,"dialog-actions":`import { Download, MoreHorizontal, X } from "lucide-react";
import { AgentIcon } from "./ui/agent-icons";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function DialogActions() {
  return (
    <section style={{ display: "grid", gap: "var(--space-6)", width: 360 }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <strong>匯出會議記錄</strong>
        <IconButton label="關閉" tone="plain" size="small">
          <Icon icon={X} size={16} />
        </IconButton>
      </header>
      <p style={{ margin: 0 }}>
        匯出決議與待辦事項，方便直接分享給所有出席者。
      </p>
      <footer style={{ display: "flex", gap: "var(--space-4)" }}>
        <IconButton label="更多選項" tone="ghost">
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
        <Button
          tone="ai"
          leading={<Icon icon={AgentIcon} />}
          style={{ flex: 1 }}
        >
          潤飾摘要
        </Button>
        <Button
          tone="primary"
          leading={<Icon icon={Download} />}
          style={{ flex: 1 }}
        >
          匯出
        </Button>
      </footer>
    </section>
  );
}`}};export{e as default};