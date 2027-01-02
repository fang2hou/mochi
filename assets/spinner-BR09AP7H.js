var e={texts:{sizes:`크기`,leading:`텍스트와 함께`,form:`기본`,formNote:`주변 텍스트 색상을 그대로 물려받아 버튼, 배지, 입력 필드 어디에든 자연스럽게 어우러집니다.`,enlarged:`큰 크기`,button:`버튼`,badge:`배지`,field:`입력 필드`,refresh:`상태 새로고침`,checking:`확인하는 중`,sending:`전송하는 중`,syncing:`동기화 중`,address:`우편번호`,addressValue:`06164`,addressNote:`주소 조회 중`,loading:`불러오는 중`,scene:`조회 중 화면`,sceneNote:`불러오는 동안 결과 영역 높이를 고정해 두면 완료 후에도 레이아웃 밀림이 없습니다.`,contracts:`계약서`,search:`다시 검색`,searching:`계약서 검색 중`,searchingText:`최근 3년간 체결된 계약서를 찾고 있습니다…`,none:`일치하는 계약서 없음`,noneText:`다른 고객사 이름이나 연도로 검색해 보세요.`},code:{basic:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="불러오는 중" />;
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
      workingLabel="확인하는 중"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      상태 새로고침
    </FeedbackButton>
  );
}`,leading:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        전송하는 중
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        확인하는 중
      </Button>
    </div>
  );
}`,"in-badge":`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        동기화 중
      </Badge>
      <Badge tone="info" leading={<Spinner size={12} />}>
        동기화 중
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        동기화 중
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        동기화 중
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        동기화 중
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        동기화 중
      </Badge>
    </div>
  );
}`,"in-field":`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
      <Input
        aria-label="우편번호"
        defaultValue="06164"
        trailing={<Spinner label="주소 조회 중" />}
      />
      <Input
        size="compact"
        aria-label="우편번호"
        defaultValue="06164"
        trailing={<Spinner size={12} label="주소 조회 중" />}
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
        <strong>계약서</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          다시 검색
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="계약서 검색 중"
          description="최근 3년간 체결된 계약서를 찾고 있습니다…"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="일치하는 계약서 없음"
          description="다른 고객사 이름이나 연도로 검색해 보세요."
        />
      )}
    </Card>
  );
}`}};export{e as default};