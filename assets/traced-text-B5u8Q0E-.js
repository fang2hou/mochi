var e={texts:{sources:`Source sous la phrase`,sourcesNote:`Appuyez sur une phrase\xA0: le passage exact sur lequel elle s’appuie s’ouvre juste en dessous.`,assumed:`Hypothèses sans source`,assumedNote:`Un point sans source est signalé comme tel, avec la raison qui l’explique.`,flag:`Repère personnalisé`,change:`Répercussions d’un changement`,changeNote:`Passez à change les identifiants de tous les passages touchés, en commençant par celui d’où part la modification.`,opening:`Le café ouvre le 3 juin, deux semaines avant les vacances d’été.`,seats:`Il peut accueillir 40 personnes, dont 16 en terrasse.`,minutes:`Réunion de chantier`,minute:`12:40`,openingBefore:`Si la cuisine est livrée à temps, `,openingWords:`on peut ouvrir deux semaines avant les vacances d’été`,openingAfter:`, pas avant.`,plan:`Plan d’aménagement`,page:`Page 2`,seatsBefore:`24 couverts en salle, `,seatsWords:`16 en terrasse`,seatsAfter:`, tous sous le store.`,hours:`Le café est ouvert de 8\xA0h à 18\xA0h.`,hoursWhy:`Aucun horaire n’ayant été précisé, j’ai repris ceux de l’autre café.`,permit:`L’autorisation de terrasse est valable jusqu’en octobre.`,expired:`Périmé`,permitWhy:`Une nouvelle autorisation est arrivée la semaine dernière.`,start:`Les travaux démarrent le 10 mai.`,kitchen:`La cuisine est livrée le 24 mai.`,open:`Ouverture le 3 juin.`,show:`Voir ce qui décale`,hide:`Masquer`,several:`Sources multiples et passage partagé`,severalNote:"Une même source peut citer plusieurs phrases dans `of`, et plusieurs `SourceQuote` peuvent tenir dans un seul `StatementSource`.",whole:`Source complète`,wholeNote:"`action` accepte votre propre bouton pour ouvrir la source directement au bon endroit.",buildBefore:`Les travaux intérieurs `,buildStart:`commencent le 10 mai`,buildBetween:` et la cuisine `,buildDelivery:`arrive le 24 mai`,buildAfter:`.`,startBefore:`Les autorisations sont accordées\xA0; on `,startWords:`démarre les travaux le 10 mai`,startAfter:`.`,deliveryBefore:`Le matériel sera `,deliveryWords:`livré le 24 mai`,deliveryAfter:`, entre 8\xA0h et 12\xA0h.`,terraceBefore:`Sur les 40 places, `,terraceWords:`16 sont en terrasse`,terraceAfter:`.`,awningBefore:`Elles restent utilisables sous la pluie, car `,awningWords:`toutes se trouvent sous l’auvent`,awningAfter:`.`,plannedBefore:`24 places en salle, `,plannedSeats:`16 en terrasse`,plannedBetween:`, `,plannedAwning:`toutes couvertes par l’auvent`,plannedAfter:`.`,manager:`Conducteur de travaux`,mail:`Livraison de la cuisine`,mailPlace:`6 mai`,openSource:`Ouvrir la source complète à cet endroit`,otherHours:`Ouvrir plutôt de 7\xA0h à 17\xA0h`,hoursSet:`Le café est ouvert de 7\xA0h à 17\xA0h.`},code:{sources:`import { FileText, Mic } from "lucide-react";
import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function Sources() {
  return (
    <TracedText defaultOpen="opening" style={{ width: 480 }}>
      <p style={{ margin: 0 }}>
        <Statement id="opening">
          Le café ouvre le 3 juin, deux semaines avant les vacances d’été.
        </Statement>{" "}
        <Statement id="seats">
          Il peut accueillir 40 personnes, dont 16 en terrasse.
        </Statement>
      </p>
      <StatementSource
        of="opening"
        icon={Mic}
        title="Réunion de chantier"
        place={["Conducteur de travaux", "12:40"]}
        before="Si la cuisine est livrée à temps, "
        words="on peut ouvrir deux semaines avant les vacances d’été"
        after=", pas avant."
      />
      <StatementSource
        of="seats"
        icon={FileText}
        title="Plan d’aménagement"
        place="Page 2"
        before="24 couverts en salle, "
        words="16 en terrasse"
        after=", tous sous le store."
      />
    </TracedText>
  );
}`,several:`import { FileText, Mail, Mic } from "lucide-react";
import {
  EvidenceHighlight,
  SourceQuote,
  Statement,
  StatementSource,
  TracedText,
} from "./ui/traced-text";

export function Several() {
  return (
    <TracedText defaultOpen="build" style={{ width: 480 }}>
      <p style={{ margin: 0 }}>
        <Statement id="build">
          {"Les travaux intérieurs "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            commencent le 10 mai
          </EvidenceHighlight>
          {" et la cuisine "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            arrive le 24 mai
          </EvidenceHighlight>
          .
        </Statement>{" "}
        <Statement id="terrace">
          {"Sur les 40 places, "}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            16 sont en terrasse
          </EvidenceHighlight>
          .
        </Statement>{" "}
        <Statement id="awning">
          {"Elles restent utilisables sous la pluie, car "}
          <EvidenceHighlight>
            toutes se trouvent sous l’auvent
          </EvidenceHighlight>
          .
        </Statement>
      </p>
      <StatementSource of="build">
        <SourceQuote
          icon={Mic}
          title="Réunion de chantier"
          place={["Conducteur de travaux", "03:15"]}
          before="Les autorisations sont accordées\xA0; on "
          words="démarre les travaux le 10 mai"
          after="."
        />
        <SourceQuote
          icon={Mail}
          title="Livraison de la cuisine"
          place="6 mai"
          before="Le matériel sera "
          words="livré le 24 mai"
          after=", entre 8\xA0h et 12\xA0h."
        />
      </StatementSource>
      <StatementSource of={["terrace", "awning"]}>
        <SourceQuote icon={FileText} title="Plan d’aménagement" place="Page 2">
          {"24 places en salle, "}
          <EvidenceHighlight of="terrace">16 en terrasse</EvidenceHighlight>
          {", "}
          <EvidenceHighlight of="awning">
            toutes couvertes par l’auvent
          </EvidenceHighlight>
          .
        </SourceQuote>
      </StatementSource>
    </TracedText>
  );
}`,"whole-source":`import { Maximize2, Mic } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Prose } from "./ui/prose";
import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function WholeSource() {
  const [isShown, setShown] = useState(false);
  return (
    <>
      <TracedText style={{ width: 480 }}>
        <Statement id="opening">
          Le café ouvre le 3 juin, deux semaines avant les vacances d’été.
        </Statement>
        <StatementSource
          of="opening"
          icon={Mic}
          title="Réunion de chantier"
          place={["Conducteur de travaux", "12:40"]}
          before="Si la cuisine est livrée à temps, "
          words="on peut ouvrir deux semaines avant les vacances d’été"
          after=", pas avant."
          action={
            <IconButton
              label="Ouvrir la source complète à cet endroit"
              size="compact"
              onClick={() => setShown(true)}
            >
              <Icon icon={Maximize2} size={14} />
            </IconButton>
          }
        />
      </TracedText>
      <Dialog open={isShown} onOpenChange={setShown}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Réunion de chantier</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <Prose>
            <p>
              {"Les autorisations sont accordées\xA0; on "}
              démarre les travaux le 10 mai .
            </p>
            <p>
              {"Si la cuisine est livrée à temps, "}
              <mark>on peut ouvrir deux semaines avant les vacances d’été</mark>
              , pas avant.
            </p>
          </Prose>
        </DialogContent>
      </Dialog>
    </>
  );
}`,assumed:`import { useState } from "react";
import { Button } from "./ui/button";
import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function Assumed() {
  const [isSet, setSet] = useState(false);
  if (isSet)
    return (
      <p style={{ width: 480, margin: 0 }}>Le café est ouvert de 7\xA0h à 17\xA0h.</p>
    );
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="hours" certainty="assumed">
        Le café est ouvert de 8\xA0h à 18\xA0h.
      </Statement>
      <StatementSource
        of="hours"
        reason="Aucun horaire n’ayant été précisé, j’ai repris ceux de l’autre café."
      >
        <Button
          tone="primary"
          size="small"
          style={{ alignSelf: "start" }}
          onClick={() => setSet(true)}
        >
          Ouvrir plutôt de 7\xA0h à 17\xA0h
        </Button>
      </StatementSource>
    </TracedText>
  );
}`,"own-mark":`import { Statement, StatementSource, TracedText } from "./ui/traced-text";

export function OwnMark() {
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="permit" certainty="missing" flag="Périmé">
        L’autorisation de terrasse est valable jusqu’en octobre.
      </Statement>
      <StatementSource
        of="permit"
        reason="Une nouvelle autorisation est arrivée la semaine dernière."
      />
    </TracedText>
  );
}`,change:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangeAnchor, TracedText } from "./ui/traced-text";

export function Change() {
  const [shown, setShown] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 480 }}>
      <Button
        tone="secondary"
        style={{ justifySelf: "start" }}
        onClick={() => setShown(!shown)}
      >
        {shown ? "Masquer" : "Voir ce qui décale"}
      </Button>
      <TracedText change={shown ? ["start", "kitchen", "open"] : undefined}>
        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          <ChangeAnchor id="start">
            Les travaux démarrent le 10 mai.
          </ChangeAnchor>
          <ChangeAnchor id="kitchen">
            La cuisine est livrée le 24 mai.
          </ChangeAnchor>
          <ChangeAnchor id="open">Ouverture le 3 juin.</ChangeAnchor>
        </div>
      </TracedText>
    </div>
  );
}`}};export{e as default};