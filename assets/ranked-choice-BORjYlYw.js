var e={texts:{counting:`Pondérer les critères`,countingNote:`scores va de 0 à 1 par critère. Activer un critère augmente son poids et reclasse les options.`,pictures:`Avec images et arguments`,picturesNote:`reason et drawback prennent chacun une phrase. because indique pourquoi cette option arrive en tête.`,pending:`Pendant la recherche`,pendingNote:`pending indique le nombre d’options encore attendues.`,lamps:`Lampes de bureau`,bright:`Plus lumineux`,small:`Plus compact`,cheap:`Moins cher`,arm:`Bras Long`,clip:`Lampe Pince`,dome:`Petit Dôme`,armPrice:`64 €`,clipPrice:`29 €`,domePrice:`42 €`,armReason:`Éclaire tout le bureau, même avec deux écrans.`,armDrawback:`Le socle prend beaucoup de place.`,clipReason:`Se fixe à une étagère sans encombrer le plateau.`,clipDrawback:`Trop faible pour lire longtemps.`,domeReason:`Lumière douce et petit socle.`,domeDrawback:`Le bras ne s’oriente pas.`,because:`Petit Dôme est le plus adapté à un petit bureau.`,advice:`Mentionner aussi les limites`,adviceDo:`Indiquez un point faible pour chaque option, y compris celle mise en avant.`,adviceDont:`Évitez de vanter toutes les options. Impossible de trancher entre trois gagnants.`,praise:`La lampe idéale pour tous les bureaux.`},code:{"counts-more":`import { RankedChoice } from "./ui/ranked-choice";

export function CountsMore() {
  return (
    <RankedChoice
      style={{ width: 460 }}
      label="Lampes de bureau"
      criteria={[
        { id: "bright", label: "Plus lumineux" },
        { id: "small", label: "Plus compact" },
        { id: "cheap", label: "Moins cher" },
      ]}
      items={[
        {
          value: "arm",
          label: "Bras Long",
          price: "64 €",
          scores: { bright: 1, small: 0.3, cheap: 0.3 },
        },
        {
          value: "dome",
          label: "Petit Dôme",
          price: "42 €",
          scores: { bright: 0.6, small: 0.7, cheap: 0.6 },
        },
        {
          value: "clip",
          label: "Lampe Pince",
          price: "29 €",
          scores: { bright: 0.2, small: 1, cheap: 1 },
        },
      ]}
    />
  );
}`,"with-reasons":`import { RankedChoice } from "./ui/ranked-choice";

function LampPicture({ height }: { readonly height: number }) {
  return (
    <svg viewBox="0 0 72 72" fill="none">
      <rect width="72" height="72" rx="18" fill="var(--color-fill-quiet)" />
      <path
        d={\`M24 58V\${58 - height}l16-10\`}
        stroke="var(--color-text-3)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M36 14l18 10-4 8-20-8Z" fill="var(--color-accent-fill)" />
      <rect
        x="14"
        y="56"
        width="22"
        height="5"
        rx="2.5"
        fill="var(--color-text-2)"
      />
    </svg>
  );
}

export function WithReasons() {
  return (
    <RankedChoice
      style={{ width: 520 }}
      label="Lampes de bureau"
      because="Petit Dôme est le plus adapté à un petit bureau."
      defaultCounting={["small"]}
      criteria={[
        { id: "bright", label: "Plus lumineux" },
        { id: "small", label: "Plus compact" },
        { id: "cheap", label: "Moins cher" },
      ]}
      items={[
        {
          value: "arm",
          label: "Bras Long",
          price: "64 €",
          picture: <LampPicture height={30} />,
          scores: { bright: 1, small: 0.2, cheap: 0.3 },
          reason: "Éclaire tout le bureau, même avec deux écrans.",
          drawback: "Le socle prend beaucoup de place.",
        },
        {
          value: "dome",
          label: "Petit Dôme",
          price: "42 €",
          picture: <LampPicture height={22} />,
          scores: { bright: 0.7, small: 0.9, cheap: 0.6 },
          reason: "Lumière douce et petit socle.",
          drawback: "Le bras ne s’oriente pas.",
        },
      ]}
    />
  );
}`,searching:`import { RankedChoice } from "./ui/ranked-choice";

export function Searching() {
  return (
    <RankedChoice
      style={{ width: 460 }}
      label="Lampes de bureau"
      pending={2}
      criteria={[
        { id: "bright", label: "Plus lumineux" },
        { id: "small", label: "Plus compact" },
      ]}
      items={[
        {
          value: "arm",
          label: "Bras Long",
          price: "64 €",
          scores: { bright: 1, small: 0.3 },
          reason: "Éclaire tout le bureau, même avec deux écrans.",
        },
      ]}
    />
  );
}`}};export{e as default};