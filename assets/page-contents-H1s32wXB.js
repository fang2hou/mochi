var e={texts:{basic:`À côté d’un article`,line:`Sur une ligne`,lineNote:`Sous breakpoint, le composant tient sur une ligne avec le titre en cours et déplie la liste au clic.`,progress:`Progression de lecture`,read:`Progression de lecture`,before:`Avant le départ`,beforeText:`Demandez la validation de votre responsable au moins une semaine à l’avance. Indiquez la destination, les dates et le budget prévu.`,booking:`Réservations`,bookingText:`Réservez via le portail voyage afin que l’entreprise soit facturée directement. Si vous passez par un autre site, conservez la confirmation.`,trains:`Train`,trainsText:`Réservez une place en seconde classe. La première classe est autorisée pour les trajets de plus de quatre heures.`,hotels:`Hôtel`,hotelsText:`Le plafond est fixé à 180 € TTC par nuit. Demandez au préalable si aucun hôtel n’est disponible à ce tarif.`,receipts:`Justificatifs`,receiptsText:`Photographiez chaque justificatif le jour même. Les reçus papier ne sont plus collectés.`,allowance:`Indemnité journalière`,allowanceText:`Elle est versée avec votre prochain salaire.`,questions:`Questions`,questionsText:`Écrivez au service voyages.`},code:{"beside-an-article":`import { PageContents } from "./ui/page-contents";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";

export function BesideAnArticle() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap-reverse",
        gap: "var(--space-6) var(--space-12)",
        width: "100%",
      }}
    >
      <ScrollArea style={{ flex: "3 1 280px", height: 320 }}>
        <Prose>
          <h3 id="before">Avant le départ</h3>
          <p>
            Demandez la validation de votre responsable au moins une semaine à
            l’avance. Indiquez la destination, les dates et le budget prévu.
          </p>
          <h3 id="booking">Réservations</h3>
          <p>
            Réservez via le portail voyage afin que l’entreprise soit facturée
            directement. Si vous passez par un autre site, conservez la
            confirmation.
          </p>
          <h4 id="trains">Train</h4>
          <p>
            Réservez une place en seconde classe. La première classe est
            autorisée pour les trajets de plus de quatre heures.
          </p>
          <h4 id="hotels">Hôtel</h4>
          <p>
            Le plafond est fixé à 180 € TTC par nuit. Demandez au préalable si
            aucun hôtel n’est disponible à ce tarif.
          </p>
          <h3 id="receipts">Justificatifs</h3>
          <p>
            Photographiez chaque justificatif le jour même. Les reçus papier ne
            sont plus collectés.
          </p>
          <h3 id="allowance">Indemnité journalière</h3>
          <p>Elle est versée avec votre prochain salaire.</p>
          <h3 id="questions">Questions</h3>
          <p>Écrivez au service voyages.</p>
        </Prose>
      </ScrollArea>
      <PageContents
        breakpoint={600}
        style={{ flex: "1 1 160px", maxHeight: 320 }}
        items={[
          { id: "before", label: "Avant le départ" },
          { id: "booking", label: "Réservations" },
          { id: "trains", label: "Train", level: 2 },
          { id: "hotels", label: "Hôtel", level: 2 },
          { id: "receipts", label: "Justificatifs" },
          { id: "allowance", label: "Indemnité journalière" },
          { id: "questions", label: "Questions" },
        ]}
      />
    </div>
  );
}`,"on-one-line":`import { PageContents } from "./ui/page-contents";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";

export function OnOneLine() {
  return (
    <ScrollArea style={{ width: 360, height: 320 }}>
      <article style={{ paddingInline: "var(--space-6)" }}>
        <PageContents
          breakpoint={100_000}
          items={[
            { id: "line-before", label: "Avant le départ" },
            { id: "line-booking", label: "Réservations" },
            { id: "line-hotels", label: "Hôtel" },
            { id: "line-receipts", label: "Justificatifs" },
            { id: "line-allowance", label: "Indemnité journalière" },
          ]}
        />
        <Prose size="compact">
          <h3 id="line-before">Avant le départ</h3>
          <p>
            Demandez la validation de votre responsable au moins une semaine à
            l’avance. Indiquez la destination, les dates et le budget prévu.
          </p>
          <h3 id="line-booking">Réservations</h3>
          <p>
            Réservez via le portail voyage afin que l’entreprise soit facturée
            directement. Si vous passez par un autre site, conservez la
            confirmation.
          </p>
          <h3 id="line-hotels">Hôtel</h3>
          <p>
            Le plafond est fixé à 180 € TTC par nuit. Demandez au préalable si
            aucun hôtel n’est disponible à ce tarif.
          </p>
          <h3 id="line-receipts">Justificatifs</h3>
          <p>
            Photographiez chaque justificatif le jour même. Les reçus papier ne
            sont plus collectés.
          </p>
          <h3 id="line-allowance">Indemnité journalière</h3>
          <p>Elle est versée avec votre prochain salaire.</p>
        </Prose>
      </article>
    </ScrollArea>
  );
}`,"reading-progress":`import { Progress } from "./ui/progress";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { useReadingBar, useReadingShare } from "./ui/use-reading";

export function ReadingProgress() {
  const parts = [
    { id: "progress-before" },
    { id: "progress-booking" },
    { id: "progress-hotels" },
  ];
  const share = useReadingShare(parts);
  const bar = useReadingBar(parts);
  return (
    <div style={{ width: 360 }}>
      <Progress
        label="Progression de lecture"
        tone="accent"
        value={share * 100}
        fillRef={bar}
      />
      <ScrollArea style={{ height: 240, marginTop: "var(--space-6)" }}>
        <article>
          <Prose size="compact">
            <h3 id="progress-before">Avant le départ</h3>
            <p>
              Demandez la validation de votre responsable au moins une semaine à
              l’avance. Indiquez la destination, les dates et le budget prévu.
            </p>
            <h3 id="progress-booking">Réservations</h3>
            <p>
              Réservez via le portail voyage afin que l’entreprise soit facturée
              directement. Si vous passez par un autre site, conservez la
              confirmation.
            </p>
            <h3 id="progress-hotels">Hôtel</h3>
            <p>
              Le plafond est fixé à 180 € TTC par nuit. Demandez au préalable si
              aucun hôtel n’est disponible à ce tarif.
            </p>
          </Prose>
        </article>
      </ScrollArea>
    </div>
  );
}`}};export{e as default};