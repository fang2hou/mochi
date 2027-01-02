var e={texts:{changelog:`Journal des modifications`,v3Title:`Les exports tournent désormais en arrière-plan`,v3a:`Vous pouvez continuer à travailler pendant la préparation d’un gros fichier`,v3b:`Un export terminé reste disponible pendant sept jours`,v2Title:`Partage des factures par lien`,v2a:`Chaque lien peut avoir une date d’expiration`,v1Title:`Recherche plus rapide`,v1a:`Les résultats s’affichent dès la saisie`,comments:`Commentaires et réponses`,anna:`Camille Laurent`,ben:`Lucas Moreau`,clara:`Chloé Bernard`,me:`Thomas Petit`,comment1:`La troisième question porte sur deux sujets à la fois, on la coupe en deux ?`,reply1:`Bien vu, je l’ai divisée en deux questions.`,comment2:`La date de clôture tombe un jour férié, décalons-la d’un jour.`,reply:`Répondre`,write:`Écrire une réponse`,post:`Publier`,history:`Historique d’un enregistrement`,created:`a créé ce client`,owner:`a transféré le compte à Lucas Moreau`,limit:`a porté le plafond de crédit à 25 000 €`,file:`a joint le contrat signé`,ticket:`Ticket d’assistance`,ask:`Depuis ce matin, impossible de télécharger le rapport mensuel : seule une page blanche s’ouvre.`,internal:`Interne`,note:`Même erreur sur deux autres comptes, apparue après la mise à jour d’hier soir.`,priority:`Priorité définie sur haute`,answer:`Nous avons identifié la cause et déployons un correctif, vous pourrez de nouveau le télécharger d’ici midi.`,incident:`Suivi d’incident`,resolved:`Résolu`,resolvedText:`La connexion fonctionne normalement depuis 30 minutes.`,found:`Cause identifiée`,foundText:`Un certificat expiré bloquait la connexion, nous sommes en train de le remplacer.`,looking:`Analyse en cours`,lookingText:`Certains utilisateurs ne parviennent pas à se connecter.`},code:{changelog:`import { Badge } from "./ui/badge";
import { DateLabel } from "./ui/date-label";
import { Prose } from "./ui/prose";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Changelog() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        title={<h3>Les exports tournent désormais en arrière-plan</h3>}
        at={<DateLabel at={new Date(2026, 11, 14).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.2</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>
              Vous pouvez continuer à travailler pendant la préparation d’un
              gros fichier
            </li>
            <li>Un export terminé reste disponible pendant sept jours</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>Partage des factures par lien</h3>}
        at={<DateLabel at={new Date(2026, 11, 1).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.1</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>Chaque lien peut avoir une date d’expiration</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>Recherche plus rapide</h3>}
        at={<DateLabel at={new Date(2026, 10, 12).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.0</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>Les résultats s’affichent dès la saisie</li>
          </ul>
        </Prose>
      </TimelineItem>
    </Timeline>
  );
}`,comments:`import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Comments() {
  const [draft, setDraft] = useState("");
  const [answers, setAnswers] = useState<
    readonly { readonly text: string; readonly at: number }[]
  >([]);
  return (
    <div style={{ width: 520 }}>
      <Timeline line={false}>
        <TimelineItem
          by="Camille Laurent"
          face="strawberry"
          at={new Date(2026, 11, 17, 10, 24).getTime()}
          replies={
            <>
              <TimelineItem
                by="Lucas Moreau"
                face="mugwort"
                at={new Date(2026, 11, 17, 11, 5).getTime()}
              >
                Bien vu, je l’ai divisée en deux questions.
              </TimelineItem>
              {answers.map((answer) => (
                <TimelineItem
                  key={answer.at}
                  by="Thomas Petit"
                  face="plain"
                  at={answer.at}
                >
                  {answer.text}
                </TimelineItem>
              ))}
            </>
          }
        >
          La troisième question porte sur deux sujets à la fois, on la coupe en
          deux ?
        </TimelineItem>
        <TimelineItem
          by="Chloé Bernard"
          face="yuzu"
          at={new Date(2026, 11, 17, 14, 40).getTime()}
        >
          La date de clôture tombe un jour férié, décalons-la d’un jour.
        </TimelineItem>
      </Timeline>
      <form
        style={{
          display: "flex",
          gap: "var(--space-4)",
          marginTop: "var(--space-12)",
        }}
        onSubmit={(event) => {
          event.preventDefault();
          if (draft.trim() === "") return;
          setAnswers([...answers, { text: draft.trim(), at: Date.now() }]);
          setDraft("");
        }}
      >
        <Input
          aria-label="Écrire une réponse"
          placeholder="Écrire une réponse"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" tone="secondary">
          Publier
        </Button>
      </form>
    </div>
  );
}`,history:`import { FilePlus2, Gauge, UserRoundCheck, UserRoundPlus } from "lucide-react";
import { Timeline, TimelineItem } from "./ui/timeline";

export function History() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        icon={FilePlus2}
        by="Camille Laurent"
        title="a joint le contrat signé"
        at={new Date(2026, 11, 16, 16, 12).getTime()}
      />
      <TimelineItem
        icon={Gauge}
        by="Chloé Bernard"
        title="a porté le plafond de crédit à 25 000 €"
        at={new Date(2026, 11, 9, 9, 30).getTime()}
      />
      <TimelineItem
        icon={UserRoundCheck}
        by="Chloé Bernard"
        title="a transféré le compte à Lucas Moreau"
        at={new Date(2026, 10, 27, 13, 8).getTime()}
      />
      <TimelineItem
        icon={UserRoundPlus}
        by="Camille Laurent"
        title="a créé ce client"
        at={new Date(2026, 10, 24, 10, 45).getTime()}
      />
    </Timeline>
  );
}`,ticket:`import { Flag } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Surface } from "./ui/surface";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Ticket() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        by="Camille Laurent"
        face="strawberry"
        at={new Date(2026, 11, 17, 8, 52).getTime()}
        actions={
          <Button tone="secondary" size="compact">
            Répondre
          </Button>
        }
      >
        Depuis ce matin, impossible de télécharger le rapport mensuel : seule
        une page blanche s’ouvre.
      </TimelineItem>
      <TimelineItem
        icon={Flag}
        title="Priorité définie sur haute"
        at={new Date(2026, 11, 17, 8, 58).getTime()}
      />
      <TimelineItem
        by="Lucas Moreau"
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 10).getTime()}
        trailing={<Badge>Interne</Badge>}
      >
        <Surface
          tone="sunken"
          radius="control"
          style={{ padding: "var(--space-5) var(--space-6)" }}
        >
          Même erreur sur deux autres comptes, apparue après la mise à jour
          d’hier soir.
        </Surface>
      </TimelineItem>
      <TimelineItem
        by="Lucas Moreau"
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 24).getTime()}
      >
        Nous avons identifié la cause et déployons un correctif, vous pourrez de
        nouveau le télécharger d’ici midi.
      </TimelineItem>
    </Timeline>
  );
}`,incident:`import { Timeline, TimelineItem } from "./ui/timeline";

export function Incident() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        tone="success"
        title="Résolu"
        at={new Date(2026, 11, 17, 11, 40).getTime()}
      >
        La connexion fonctionne normalement depuis 30 minutes.
      </TimelineItem>
      <TimelineItem
        tone="warning"
        title="Cause identifiée"
        at={new Date(2026, 11, 17, 10, 55).getTime()}
      >
        Un certificat expiré bloquait la connexion, nous sommes en train de le
        remplacer.
      </TimelineItem>
      <TimelineItem
        tone="danger"
        title="Analyse en cours"
        at={new Date(2026, 11, 17, 10, 32).getTime()}
      >
        Certains utilisateurs ne parviennent pas à se connecter.
      </TimelineItem>
    </Timeline>
  );
}`}};export{e as default};