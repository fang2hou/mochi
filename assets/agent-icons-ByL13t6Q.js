var e={texts:{basic:`기본`,agent:`에이전트`,subAgent:`서브에이전트`,thinking:`추론`,voice:`음성`,sizes:`크기`,other:`로고 없는 에이전트`,otherNote:`자체 로고가 없는 에이전트를 다른 제품 로고와 나란히 둘 때 사용합니다.`,scene:`에이전트 작업 모드`,write:`다듬기`,split:`위임`,think:`추론`,talk:`대화`,advice:`사용 가이드`,adviceDo:`AI가 작성한 콘텐츠에는 어디서나 같은 에이전트 아이콘을 사용합니다.`,adviceDont:`AI 기능마다 반짝이, 로봇, 뇌 아이콘을 섞어 쓰지 않습니다.`},code:{basic:`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Basic() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>에이전트</span>
      </div>
      <div style={row}>
        <Icon icon={SubagentIcon} size={20} />
        <span>서브에이전트</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>추론</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>음성</span>
      </div>
    </div>
  );
}`,sizes:`import { AgentIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </div>
  );
}`,"other-agent":`import { AgentFilledIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}`,"ways-to-ask":`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WaysToAsk() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        다듬기
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubagentIcon} />}>
        위임
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        추론
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        대화
      </Button>
    </div>
  );
}`}};export{e as default};