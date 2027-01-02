var e={texts:{basic:`기본`,titled:`제목 포함`,narrow:`좁은 컨테이너`,again:`다시 표시`,tones:`톤 종류`,tonesNote:`톤에 맞는 아이콘이 자동으로 붙고 스크린 리더에도 중요도에 맞게 전달됩니다.`,readOnly2:`읽기 전용 문서입니다`,prices:`내일부터 새 요금제가 적용됩니다`,drafted:`검토 대기 중인 초안이 있습니다`,allSaved:`변경 사항이 모두 저장되었습니다`,notSaved:`다른 세션에서 먼저 수정되어 변경 사항을 저장하지 못했습니다`,payment:`결제 정보를 확인하지 못했습니다`,withActions:`작업 버튼 포함`,withActionsNote:``,offline:`오프라인 상태입니다`,offlineText:`네트워크에 다시 연결되면 변경 사항이 자동으로 저장됩니다.`,close:`닫기`,reconnect:`재연결`,scene:`버전 충돌`,minutes:`회의록`,latest:`최신본 불러오기`,keep:`현재 내용 유지`,elsewhere:`다른 탭에서 수정됨`,agreed:`3월 10일에 정식 출시하고 2월 중 고객 설명회를 두 차례 열기로 확정했습니다.`,strengths:`강조 수준`,strengthsNote:`기본은 quiet를 쓰고, strong은 작업을 막는 오류처럼 놓치면 안 되는 안내 하나에만 씁니다.`,strongTones:`strong 톤 종류`,closable:`닫기 버튼 포함`,flush:`상단 전체 너비`,flushNote:`페이지 전체에 관한 안내를 양쪽 끝까지 빈틈없이 채워 보여줄 때 씁니다.`,banner:`오류 배너`,usage:`사용량 정보를 불러오지 못했습니다`,exported:`내보내기 실패`,exportedNote:`무엇이 실패했는지 분명히 알리고 바로 복구할 수 있는 동작을 함께 제공합니다.`,retry:`다시 시도`,failed:`회의록을 내보내지 못했습니다`,failedNote:`네트워크 연결을 확인한 뒤 다시 시도해 주세요.`},code:{basic:`import { Notice } from "./ui/notice";

export function Basic() {
  return <Notice style={{ width: 640 }}>읽기 전용 문서입니다</Notice>;
}`,tones:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">읽기 전용 문서입니다</Notice>
      <Notice tone="info">내일부터 새 요금제가 적용됩니다</Notice>
      <Notice tone="ai">검토 대기 중인 초안이 있습니다</Notice>
      <Notice tone="success">변경 사항이 모두 저장되었습니다</Notice>
      <Notice tone="warning">
        다른 세션에서 먼저 수정되어 변경 사항을 저장하지 못했습니다
      </Notice>
      <Notice tone="danger">결제 정보를 확인하지 못했습니다</Notice>
    </div>
  );
}`,strengths:`import { Notice } from "./ui/notice";

export function Strengths() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="warning" emphasis="quiet" title="오프라인 상태입니다">
        네트워크에 다시 연결되면 변경 사항이 자동으로 저장됩니다.
      </Notice>
      <Notice tone="warning" emphasis="strong" title="오프라인 상태입니다">
        네트워크에 다시 연결되면 변경 사항이 자동으로 저장됩니다.
      </Notice>
    </div>
  );
}`,"strong-tones":`import { Notice } from "./ui/notice";

export function StrongTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral" emphasis="strong" title="읽기 전용 문서입니다" />
      <Notice
        tone="info"
        emphasis="strong"
        title="내일부터 새 요금제가 적용됩니다"
      />
      <Notice
        tone="ai"
        emphasis="strong"
        title="검토 대기 중인 초안이 있습니다"
      />
      <Notice
        tone="success"
        emphasis="strong"
        title="변경 사항이 모두 저장되었습니다"
      />
      <Notice
        tone="warning"
        emphasis="strong"
        title="다른 세션에서 먼저 수정되어 변경 사항을 저장하지 못했습니다"
      />
      <Notice
        tone="danger"
        emphasis="strong"
        title="결제 정보를 확인하지 못했습니다"
      />
    </div>
  );
}`,"with-title":`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="오프라인 상태입니다" style={{ width: 640 }}>
      네트워크에 다시 연결되면 변경 사항이 자동으로 저장됩니다.
    </Notice>
  );
}`,"with-actions":`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="오프라인 상태입니다"
      style={{ width: 640 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            닫기
          </Button>
          <Button tone="ghost" size="compact">
            재연결
          </Button>
        </>
      }
    >
      네트워크에 다시 연결되면 변경 사항이 자동으로 저장됩니다.
    </Notice>
  );
}`,narrow:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="오프라인 상태입니다"
      style={{ width: 340 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            닫기
          </Button>
          <Button tone="ghost" size="compact">
            재연결
          </Button>
        </>
      }
    >
      네트워크에 다시 연결되면 변경 사항이 자동으로 저장됩니다.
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
      변경 사항이 모두 저장되었습니다
    </Notice>
  ) : (
    <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
      다시 표시
    </Button>
  );
}`,failed:`import { ErrorBanner } from "./ui/notice";

export function Failed() {
  return <ErrorBanner>사용량 정보를 불러오지 못했습니다</ErrorBanner>;
}`,"export-failed":`import { Button } from "./ui/button";
import { ErrorBanner } from "./ui/notice";

export function ExportFailed() {
  return (
    <ErrorBanner
      title="회의록을 내보내지 못했습니다"
      style={{ width: 440 }}
      actions={
        <Button tone="ghost" size="compact">
          다시 시도
        </Button>
      }
    >
      네트워크 연결을 확인한 뒤 다시 시도해 주세요.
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
          내일부터 새 요금제가 적용됩니다
        </Notice>
      )}
      <div style={{ padding: "var(--space-8)" }}>
        {open ? (
          "3월 10일에 정식 출시하고 2월 중 고객 설명회를 두 차례 열기로 확정했습니다."
        ) : (
          <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
            다시 표시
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
        <CardTitle>회의록</CardTitle>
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
                최신본 불러오기
              </Button>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                현재 내용 유지
              </Button>
            </>
          }
        >
          다른 탭에서 수정됨
        </Notice>
      )}
      3월 10일에 정식 출시하고 2월 중 고객 설명회를 두 차례 열기로 확정했습니다.
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          다시 표시
        </Button>
      )}
    </Card>
  );
}`}};export{e as default};