var e={texts:{done:`Terminé`,doneNote:`Cliquez sur un appel terminé pour afficher ses paramètres et son résultat.`,running:`En cours`,failed:`Échec`,failedNote:`Un appel en échec se déplie de lui-même pour rendre l’erreur visible aussitôt.`,simple:`Sans détail`,scene:`Exécution complète`,again:`Rejouer`,looking:`Recherche des salles disponibles la semaine prochaine`,looked:`Salles disponibles vérifiées pour la semaine prochaine`,daysLabel:`Jours`,days:`Du lun. 5 au ven. 9 janv.`,peopleLabel:`Places`,people:`8 ou plus`,timeLabel:`Créneau`,time:`13 h à 17 h`,free:`La grande salle est libre mercredi de 13 h à 17 h. Les autres salles sont trop petites.`,contacts:`Recherche d’un contact dans le fichier clients`,companyLabel:`Société`,company:`Atelier Rivage`,departmentLabel:`Service`,department:`Achats`,found:`Votre interlocutrice aux achats est Hélène Marchand. Elle est joignable par téléphone après 10 h.`,mail:`Échec de l’envoi de l’e-mail à Hélène Marchand`,toLabel:`À`,to:`Hélène Marchand, Atelier Rivage`,subjectLabel:`Objet`,subject:`Votre devis Atelier Rivage`,refused:`La pièce jointe dépasse 25 Mo et a été refusée par le serveur de messagerie du destinataire.`},code:{done:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="Recherche d’un contact dans le fichier clients"
      durationMs={1400}
      input={[
        ["Société", "Atelier Rivage"],
        ["Service", "Achats"],
      ]}
      output="Votre interlocutrice aux achats est Hélène Marchand. Elle est joignable par téléphone après 10 h."
      style={{ width: 560 }}
    />
  );
}`,"line-alone":`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall
      state="done"
      text="Salles disponibles vérifiées pour la semaine prochaine"
      durationMs={3200}
    />
  );
}`,running:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="Recherche des salles disponibles la semaine prochaine"
      since={since}
      input={[
        ["Jours", "Du lun. 5 au ven. 9 janv."],
        ["Places", "8 ou plus"],
        ["Créneau", "13 h à 17 h"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="Échec de l’envoi de l’e-mail à Hélène Marchand"
      durationMs={5200}
      input={[
        ["À", "Hélène Marchand, Atelier Rivage"],
        ["Objet", "Votre devis Atelier Rivage"],
      ]}
      error="La pièce jointe dépasse 25 Mo et a été refusée par le serveur de messagerie du destinataire."
      style={{ width: 560 }}
    />
  );
}`,lookup:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        Rejouer
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done
            ? "Salles disponibles vérifiées pour la semaine prochaine"
            : "Recherche des salles disponibles la semaine prochaine"
        }
        since={since}
        durationMs={done ? 3200 : undefined}
        input={[
          ["Jours", "Du lun. 5 au ven. 9 janv."],
          ["Places", "8 ou plus"],
          ["Créneau", "13 h à 17 h"],
        ]}
        output={
          done
            ? "La grande salle est libre mercredi de 13 h à 17 h. Les autres salles sont trop petites."
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`}};export{e as default};