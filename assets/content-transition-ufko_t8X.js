var e={texts:{loading:`Chargement`,loadingNote:`Passez loading et un skeleton aux dimensions du contenu attendu pour éviter tout flash.`,reload:`Recharger`,swap:`Fondu enchaîné`,swapNote:`ContentTransition enchaîne les vues en fondu et anime la hauteur en douceur, même en cas de nouveau changement en cours de route.`,plan:`Formule`,names:{light:`Solo`,team:`Équipe`,company:`Entreprise`},facts:{light:[[`Membres`,`1`],[`Historique`,`30 jours`]],team:[[`Membres`,`Jusqu’à 20`],[`Historique`,`1 an`],[`Partage`,`Équipe uniquement`],[`Assistance`,`Par e-mail`]],company:[[`Membres`,`Illimité`],[`Historique`,`Illimité`],[`Partage`,`Interne et externe`]]},below:`Vous pouvez changer de formule à tout moment.`},code:{basic:`import { useState } from "react";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "Solo",
      facts: [
        ["Membres", "1"],
        ["Historique", "30 jours"],
      ],
    },
    team: {
      name: "Équipe",
      facts: [
        ["Membres", "Jusqu’à 20"],
        ["Historique", "1 an"],
        ["Partage", "Équipe uniquement"],
        ["Assistance", "Par e-mail"],
      ],
    },
    company: {
      name: "Entreprise",
      facts: [
        ["Membres", "Illimité"],
        ["Historique", "Illimité"],
        ["Partage", "Interne et externe"],
      ],
    },
  } satisfies Record<
    string,
    { name: string; facts: readonly (readonly [string, string])[] }
  >;
  const [plan, setPlan] = useState<keyof typeof plans>("light");
  return (
    <Surface
      outlined
      radius="section"
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 420,
        padding: "var(--space-10)",
      }}
    >
      <SegmentedControl
        label="Formule"
        fill
        options={[
          { value: "light", label: plans.light.name },
          { value: "team", label: plans.team.name },
          { value: "company", label: plans.company.name },
        ]}
        value={plan}
        onValueChange={setPlan}
      />
      <ContentTransition value={plan}>
        <DescriptionList items={plans[plan].facts} />
      </ContentTransition>
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      >
        Vous pouvez changer de formule à tout moment.
      </p>
    </Surface>
  );
}`,loading:`import { useState } from "react";
import { Button } from "./ui/button";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SkeletonShape } from "./ui/skeleton-shape";

export function Loading() {
  const [loading, setLoading] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <ContentTransition
        value="plan"
        loading={loading}
        skeleton={<SkeletonShape shape="text" count={2} />}
        style={{ width: "100%" }}
      >
        <DescriptionList
          items={[
            ["Membres", "1"],
            ["Historique", "30 jours"],
          ]}
        />
      </ContentTransition>
      <Button
        tone="secondary"
        disabled={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1600);
        }}
      >
        Recharger
      </Button>
    </div>
  );
}`}};export{e as default};