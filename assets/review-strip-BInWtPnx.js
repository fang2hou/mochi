var e={texts:{fields:`Passer en revue les champs ouverts`,fieldsNote:`useReview suit les champs vérifiés et le suivant. Chaque validation déplace le focus vers le prochain.`,groups:`Groupes dans un long formulaire`,groupsNote:`Les éléments ayant le même group sont rassemblés.`,done:`Tout est vérifié`,checkNext:`Vérifier le suivant`,name:`Société`,nameValue:`Papeteries de l’Aulne SAS`,street:`Rue`,streetValue:`42 rue de Gerland`,streetBefore:`15 quai Rambaud`,streetAsks:`Ils ont déménagé en juin. Votre fiche indique encore l’ancienne adresse.`,city:`Ville`,cityValue:`Lyon`,phone:`Téléphone`,phoneValue:`04 65 71 01 78`,phoneOther:`04 65 71 01 73`,phoneAsks:`Le dernier chiffre diffère entre le tableau et le pied de page du contrat. Lequel est le bon ?`,terms:`Échéance`,termsValue:`30 jours`,termsOther:`45 jours`,termsAsks:`Le contrat prévoit 30 jours, leur dernier e-mail propose 45.`},code:{"open-fields":`import { AgentField } from "./ui/agent-field";
import { ReviewStrip, useReview } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function OpenFields() {
  const { checks, current, takesFocus, check, reopen, goTo } = useReview({
    items: supplier,
  });
  const fieldOf = (id: string) => ({
    checked: checks[id] !== undefined,
    correction: checks[id]?.correction,
    open: current === id,
    takesFocus,
    onOpenChange: (open: boolean) => goTo(open ? id : undefined),
    onCheck: (correction?: string) => check(id, correction),
    onReopen: () => reopen(id),
  });
  return (
    <div style={{ width: 460 }}>
      <ReviewStrip
        items={supplier}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <AgentField
        label="Société"
        value="Papeteries de l’Aulne SAS"
        {...fieldOf("name")}
      />
      <AgentField
        label="Rue"
        value="42 rue de Gerland"
        before="15 quai Rambaud"
        asks="Ils ont déménagé en juin. Votre fiche indique encore l’ancienne adresse."
        {...fieldOf("street")}
      />
      <AgentField label="Ville" value="Lyon" {...fieldOf("city")} />
      <AgentField
        label="Téléphone"
        value="04 65 71 01 78"
        asks="Le dernier chiffre diffère entre le tableau et le pied de page du contrat. Lequel est le bon ?"
        readings={[{ value: "04 65 71 01 78" }, { value: "04 65 71 01 73" }]}
        {...fieldOf("phone")}
      />
      <AgentField
        label="Échéance"
        value="30 jours"
        asks="Le contrat prévoit 30 jours, leur dernier e-mail propose 45."
        readings={[{ value: "30 jours" }, { value: "45 jours" }]}
        {...fieldOf("terms")}
      />
    </div>
  );
}`,"in-groups":`import { Button } from "./ui/button";
import { ReviewStrip, useReview } from "./ui/review-strip";

const longForm = Array.from({ length: 36 }, (_, index) => ({
  id: \`field-\${index}\`,
  asks: [9, 14, 16, 26, 30].includes(index),
  group: \`section-\${Math.floor(index / 6)}\`,
}));

export function InGroups() {
  const { checks, current, check, goTo, open } = useReview({ items: longForm });
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 560 }}>
      <ReviewStrip
        items={longForm}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <Button
        tone="quiet"
        disabled={open === 0}
        onClick={() => current !== undefined && check(current)}
        style={{ justifySelf: "center" }}
      >
        Vérifier le suivant
      </Button>
    </div>
  );
}`,done:`import { useState } from "react";
import { type Checks, ReviewStrip } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function Done() {
  const [checks] = useState<Checks>({ street: {}, phone: {}, terms: {} });
  return (
    <ReviewStrip items={supplier} checks={checks} style={{ width: 360 }} />
  );
}`}};export{e as default};