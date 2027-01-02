var e={texts:{sizes:`尺寸`,leading:`搭配文字`,form:`基本樣式`,formNote:`會自動繼承所在位置的文字顏色，可直接放入按鈕、徽章或欄位中。`,enlarged:`大型尺寸`,button:`用於按鈕`,badge:`用於徽章`,field:`用於欄位`,refresh:`更新狀態`,checking:`檢查中`,sending:`傳送中`,syncing:`同步中`,address:`郵遞區號`,addressValue:`106`,addressNote:`正在查詢地址`,loading:`載入中`,scene:`搜尋載入狀態`,sceneNote:`載入期間固定結果區域的高度，畫面就不會上下跳動。`,contracts:`合約列表`,search:`重新搜尋`,searching:`正在搜尋合約`,searchingText:`正在查詢近三年的合約資料…`,none:`找不到符合的合約`,noneText:`請改用其他客戶名稱或年份再試一次。`},code:{basic:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="載入中" />;
}`,sizes:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`,enlarged:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent-ink)" }}
    />
  );
}`,"in-button":`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="檢查中"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      更新狀態
    </FeedbackButton>
  );
}`,leading:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        傳送中
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        檢查中
      </Button>
    </div>
  );
}`,"in-badge":`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="info" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        同步中
      </Badge>
    </div>
  );
}`,"in-field":`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
      <Input
        aria-label="郵遞區號"
        defaultValue="106"
        trailing={<Spinner label="正在查詢地址" />}
      />
      <Input
        size="compact"
        aria-label="郵遞區號"
        defaultValue="106"
        trailing={<Spinner size={12} label="正在查詢地址" />}
      />
    </div>
  );
}`,"contract-search":`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
        <strong>合約列表</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          重新搜尋
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="正在搜尋合約"
          description="正在查詢近三年的合約資料…"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="找不到符合的合約"
          description="請改用其他客戶名稱或年份再試一次。"
        />
      )}
    </Card>
  );
}`}};export{e as default};