var e={texts:{basic:`Citation dans le texte`,list:`Liste des sources`,scene:`Réponse avec sources`,sceneNote:`Survolez ou donnez le focus au numéro pour prévisualiser l’extrait correspondant.`,first:`Vous pouvez reporter jusqu’à cinq jours de congés payés non pris sur l’année suivante`,second:`. Ces jours doivent être posés avant le 31 mars`,third:`. Faites valider votre demande avant le 19 décembre pour qu’ils apparaissent sur le solde de janvier`,end:`.`,sources:[{title:`Règles de congés, article 4`,place:`Livret d’accueil`,excerpt:`Chaque salarié peut reporter au maximum cinq jours ouvrés de congés annuels non pris.`,href:`#source`},{title:`Jusqu’à quand utiliser ses congés reportés ?`,place:`Questions-réponses RH`,excerpt:`Les jours reportés sont perdus s’ils ne sont pas pris au plus tard le 31 mars.`,href:`#source`},{title:`Clôture des congés 2026`,place:`Actualités internes`,excerpt:`Les demandes validées avant le 19 décembre figurent sur le compteur de janvier.`}]},code:{basic:`import { type Source, InlineCitation } from "./ui/citation";

export function Basic() {
  const policy: Source = {
    title: "Règles de congés, article 4",
    place: "Livret d’accueil",
    excerpt:
      "Chaque salarié peut reporter au maximum cinq jours ouvrés de congés annuels non pris.",
    href: "#source",
  }!;
  return (
    <p style={{ width: 480, margin: 0 }}>
      Vous pouvez reporter jusqu’à cinq jours de congés payés non pris sur
      l’année suivante
      <InlineCitation number={1} source={policy} />.
    </p>
  );
}`,"list-only":`import { SourceList } from "./ui/citation";

export function ListOnly() {
  return (
    <SourceList
      sources={[
        {
          title: "Règles de congés, article 4",
          place: "Livret d’accueil",
          excerpt:
            "Chaque salarié peut reporter au maximum cinq jours ouvrés de congés annuels non pris.",
          href: "#source",
        },
        {
          title: "Jusqu’à quand utiliser ses congés reportés ?",
          place: "Questions-réponses RH",
          excerpt:
            "Les jours reportés sont perdus s’ils ne sont pas pris au plus tard le 31 mars.",
          href: "#source",
        },
        {
          title: "Clôture des congés 2026",
          place: "Actualités internes",
          excerpt:
            "Les demandes validées avant le 19 décembre figurent sur le compteur de janvier.",
        },
      ]}
    />
  );
}`,answer:`import { type Source, SourceList, InlineCitation } from "./ui/citation";

export function Answer() {
  const sources: readonly Source[] = [
    {
      title: "Règles de congés, article 4",
      place: "Livret d’accueil",
      excerpt:
        "Chaque salarié peut reporter au maximum cinq jours ouvrés de congés annuels non pris.",
      href: "#source",
    },
    {
      title: "Jusqu’à quand utiliser ses congés reportés ?",
      place: "Questions-réponses RH",
      excerpt:
        "Les jours reportés sont perdus s’ils ne sont pas pris au plus tard le 31 mars.",
      href: "#source",
    },
    {
      title: "Clôture des congés 2026",
      place: "Actualités internes",
      excerpt:
        "Les demandes validées avant le 19 décembre figurent sur le compteur de janvier.",
    },
  ];
  const [policy, answers, notice] = sources as [Source, Source, Source];
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 640,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <p style={{ margin: 0 }}>
        Vous pouvez reporter jusqu’à cinq jours de congés payés non pris sur
        l’année suivante
        <InlineCitation number={1} source={policy} />
        . Ces jours doivent être posés avant le 31 mars
        <InlineCitation number={2} source={answers} />
        . Faites valider votre demande avant le 19 décembre pour qu’ils
        apparaissent sur le solde de janvier
        <InlineCitation number={3} source={notice} />.
      </p>
      <SourceList sources={sources} />
    </div>
  );
}`}};export{e as default};