var e={texts:{basic:`Exemple de base`,sizes:`Tailles`,tones:`Teintes`,tonesNote:`Le point indique la teinte\xA0; un badge affiche uniquement un état, tandis que Chip sert aux étiquettes et Button aux actions.`,draft:`Brouillon`,selected:`Sélectionné`,done:`Terminé`,check:`À relire`,expired:`Expiré`,ai:`Suggestion IA`,withIcon:`Avec icône`,withIconNote:`Une icône à la place du point prend la couleur de la teinte.`,saved:`Enregistré`,left3:`3 restants`,recording:`Enregistrement`,scene:`Dans une liste`,sceneNote:`Placez le badge d’état à l’extrémité droite de la ligne pour faciliter le balayage visuel.`,task1:`Vérifier les montants du devis`,task2:`Fixer la date du prochain point`,task3:`Envoyer le calendrier de lancement`,overdue:`2 j de retard`,numberOnly:`Nombre seul`,unread:`Non lus`},code:{basic:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">Terminé</Badge>;
}`,tones:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">Brouillon</Badge>
      <Badge tone="info">Sélectionné</Badge>
      <Badge tone="success">Terminé</Badge>
      <Badge tone="warning">À relire</Badge>
      <Badge tone="danger">Expiré</Badge>
      <Badge tone="ai">Suggestion IA</Badge>
    </div>
  );
}`,sizes:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">Brouillon</Badge>
      <Badge size="row">Brouillon</Badge>
    </div>
  );
}`,"with-icon":`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Badge
        tone="success"
        size="row"
        leading={<Icon icon={Check} size={14} />}
      >
        Enregistré
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        3 restants
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        Enregistrement
      </Badge>
    </div>
  );
}`,"number-only":`import { Badge } from "./ui/badge";

export function NumberOnly() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--group-gap)",
      }}
    >
      Non lus
      <Badge leading={null}>12</Badge>
    </span>
  );
}`,"in-a-list":`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    {
      title: "Vérifier les montants du devis",
      tone: "warning",
      state: "À relire",
    },
    {
      title: "Fixer la date du prochain point",
      tone: "success",
      state: "Terminé",
    },
    {
      title: "Envoyer le calendrier de lancement",
      tone: "danger",
      state: "2 j de retard",
    },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`}};export{e as default};