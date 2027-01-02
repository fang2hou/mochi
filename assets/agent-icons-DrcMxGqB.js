var e={texts:{basic:`基本用法`,agent:`Agent`,subAgent:`子 Agent`,thinking:`思考`,voice:`語音`,sizes:`尺寸`,other:`無品牌標誌的 Agent`,otherNote:`與其他產品標誌並排時，用來代表沒有專屬標誌的 Agent。`,scene:`Agent 模式`,write:`潤飾`,split:`委派`,think:`推理`,talk:`對話`,advice:`使用準則`,adviceDo:`凡是 AI 產生的內容，皆統一使用同一個 Agent 圖示。`,adviceDont:`避免在不同 AI 功能之間混用星星、機器人與大腦等圖示。`},code:{basic:`import {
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
        <span>Agent</span>
      </div>
      <div style={row}>
        <Icon icon={SubagentIcon} size={20} />
        <span>子 Agent</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>思考</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>語音</span>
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
        潤飾
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubagentIcon} />}>
        委派
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        推理
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        對話
      </Button>
    </div>
  );
}`}};export{e as default};