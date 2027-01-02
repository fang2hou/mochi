var e={texts:{basic:`기본`,tones:`톤`,tonesNote:`가장 중요한 동작 하나에만 primary를 쓰고, 나머지에는 차분한 톤을 사용합니다.`,onColour:`색상 배경 위`,onColourNote:`색이 깔린 배경 위에 흰색 버튼을 놓을 때는 surface를 사용하세요.`,withIcon:`아이콘과 함께 사용`,iconOnly:`아이콘 단독`,iconOnlyNote:`접근성 이름과 호버 툴팁이 표시되도록 label을 전달하세요.`,iconTones:`아이콘 버튼 톤`,link:`링크로 사용`,linkNote:`다른 페이지로 이동할 때는 render prop에 <a> 태그를 전달합니다.`,pressed:`눌린 상태`,disabled:`비활성화`,loading:`불러오는 중`,loadingNote:`불러오는 중 상태와 완료 상태로 바뀌어도 버튼 너비는 흔들리지 않고 유지됩니다.`,sizes:`크기`,sizesNote:`높이는 36px, 32px, 28px, 24px 네 가지이며 모서리 둥글기도 크기에 맞춰 조절됩니다.`,iconSizes:`아이콘 버튼 크기`,saveIt:`저장`,backToDraft:`초안으로 되돌리기`,cancelIt:`취소`,details:`자세히 보기`,later:`나중에`,sort:`정렬`,remove:`삭제`,revoke:`권한 해제`,leave:`나가기`,overwrite:`덮어쓰기`,review:`검토하기`,summary:`요약 작성`,start:`회의 시작`,addItem:`항목 추가`,next:`계속`,guide:`가이드 읽기`,settings:`설정`,pin:`고정`,edit:`수정`,scene:`다이얼로그 하단 버튼`,sceneNote:`다이얼로그 하단에서는 버튼들이 너비를 고르게 나눠 가지며, primary는 하나만 둡니다.`,exportMinutes:`회의록 내보내기`,close:`닫기`,sceneText:`결정 사항과 할 일을 참석자 전원에게 바로 공유할 수 있게 정리해 내보냅니다.`,more:`더보기`,polish:`요약 다듬기`,exportIt:`내보내기`,advice:`사용 가이드`,adviceDo:`가장 중요한 동작 하나에만 primary를 사용합니다.`,adviceDont:`primary 버튼 두 개를 나란히 배치하지 않습니다.`,count:`개수 표시`,countNote:`스크린 리더는 label 뒤에 count를 읽어 주므로 셀 항목이 없을 때는 생략합니다.`,basket:`장바구니`,news:`알림`},code:{basic:`import { Button } from "./ui/button";

export function Basic() {
  return <Button tone="primary">저장</Button>;
}`,tones:`import { Button } from "./ui/button";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="primary">저장</Button>
      <Button tone="secondary">초안으로 되돌리기</Button>
      <Button tone="ghost">취소</Button>
      <Button tone="quiet">자세히 보기</Button>
      <Button tone="plain">나중에</Button>
      <Button tone="danger">삭제</Button>
      <Button tone="danger-soft">권한 해제</Button>
      <Button tone="danger-tint">나가기</Button>
      <Button tone="warning">덮어쓰기</Button>
      <Button tone="warning-soft">검토하기</Button>
      <Button tone="ai">요약 작성</Button>
    </div>
  );
}`,"on-colour":`import { Button } from "./ui/button";

export function OnColour() {
  return <Button tone="surface">정렬</Button>;
}`,"with-icon":`import { ArrowRight, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Icon icon={Plus} />}>
        항목 추가
      </Button>
      <Button tone="secondary" trailing={<Icon icon={ArrowRight} />}>
        계속
      </Button>
    </div>
  );
}`,"icon-only":`import { Settings } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconOnly() {
  return (
    <IconButton label="설정">
      <Icon icon={Settings} size={20} />
    </IconButton>
  );
}`,"icon-tones":`import { Pencil, Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <IconButton label="수정" tone="primary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="수정" tone="secondary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="수정" tone="ghost">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="수정" tone="quiet">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="수정" tone="plain">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="삭제" tone="danger">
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
      <IconButton label="알림" tone="plain" count={3}>
        <Icon icon={Bell} size={20} />
      </IconButton>
      <IconButton label="장바구니" count={2}>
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
      가이드 읽기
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
      label="고정"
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
      저장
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
      저장
    </FeedbackButton>
  );
}`,sizes:`import { Button } from "./ui/button";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="primary" size="regular">
        회의 시작
      </Button>
      <Button tone="primary" size="small">
        회의 시작
      </Button>
      <Button tone="primary" size="compact">
        회의 시작
      </Button>
      <Button tone="primary" size="tiny">
        회의 시작
      </Button>
    </div>
  );
}`,"icon-sizes":`import { Settings } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <IconButton label="설정" size="regular">
        <Icon icon={Settings} size={20} />
      </IconButton>
      <IconButton label="설정" size="small">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label="설정" size="compact">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label="설정" size="tiny">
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
        <strong>회의록 내보내기</strong>
        <IconButton label="닫기" tone="plain" size="small">
          <Icon icon={X} size={16} />
        </IconButton>
      </header>
      <p style={{ margin: 0 }}>
        결정 사항과 할 일을 참석자 전원에게 바로 공유할 수 있게 정리해
        내보냅니다.
      </p>
      <footer style={{ display: "flex", gap: "var(--space-4)" }}>
        <IconButton label="더보기" tone="ghost">
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
        <Button
          tone="ai"
          leading={<Icon icon={AgentIcon} />}
          style={{ flex: 1 }}
        >
          요약 다듬기
        </Button>
        <Button
          tone="primary"
          leading={<Icon icon={Download} />}
          style={{ flex: 1 }}
        >
          내보내기
        </Button>
      </footer>
    </section>
  );
}`}};export{e as default};