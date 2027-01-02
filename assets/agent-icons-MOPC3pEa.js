var e={texts:{basic:`Exemple de base`,agent:`Agent`,subAgent:`Sous-agent`,thinking:`Réflexion`,voice:`Voix`,sizes:`Tailles`,other:`Agent sans marque`,otherNote:`À utiliser pour un agent sans logo propre affiché à côté de logos de produits.`,scene:`Modes de l’agent`,write:`Reformuler`,split:`Déléguer`,think:`Raisonner`,talk:`Parler`,advice:`Bonnes pratiques`,adviceDo:`Utilisez partout la même icône d’agent pour signaler les contenus produits par l’IA.`,adviceDont:`Ne mélangez pas étoiles, robots et cerveaux d’une fonctionnalité IA à l’autre.`},code:{basic:`import {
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
        <span>Sous-agent</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>Réflexion</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>Voix</span>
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
        Reformuler
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubagentIcon} />}>
        Déléguer
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        Raisonner
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        Parler
      </Button>
    </div>
  );
}`}};export{e as default};