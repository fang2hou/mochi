var e={texts:{basic:`Trancher entre deux sources`,basicNote:`L’agent ne choisit jamais seul. Un clic tranche, et vous pouvez revenir sur ce choix.`,action:`Écouter l’extrait`,locked:`Choix verrouillé`,question:`Combien de personnes viennent ?`,twelve:`12 personnes`,fifteen:`15 personnes`,list:`Liste des inscrits`,mail:`E-mail de Camille`,row:`Ligne 14`,yesterday:`Hier`,listQuote:`Total : 12 personnes, dont deux menus végétariens`,mailQuote:`Avec les trois collègues de Lyon, on sera finalement 15.`,useTwelve:`Compter 12`,useFifteen:`Compter 15`,date:`Quand aura lieu la livraison ?`,friday:`Vendredi`,monday:`Lundi`,call:`Appel téléphonique`,note:`Bon de livraison`,page:`Page 1`,callQuote:`On peut déjà vous livrer dès vendredi.`,noteQuote:`Date de livraison prévue : lundi 8 mars`,useFriday:`Retenir vendredi`,useMonday:`Retenir lundi`,play:`Écouter à 02:15`},code:{undecided:`import { FileText } from "lucide-react";
import { useState } from "react";
import { SourceConflict } from "./ui/source-conflict";

export function Undecided() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="Combien de personnes viennent ?"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "12",
          label: "12 personnes",
          icon: FileText,
          source: "Liste des inscrits",
          place: "Ligne 14",
          quote: "Total : 12 personnes, dont deux menus végétariens",
          choose: "Compter 12",
        },
        {
          value: "15",
          label: "15 personnes",
          icon: FileText,
          source: "E-mail de Camille",
          place: "Hier",
          quote: "Avec les trois collègues de Lyon, on sera finalement 15.",
          choose: "Compter 15",
        },
      ]}
    />
  );
}`,"with-moment":`import { FileText, Mic, Play } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SourceConflict } from "./ui/source-conflict";

export function WithMoment() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="Quand aura lieu la livraison ?"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "friday",
          label: "Vendredi",
          icon: Mic,
          source: "Appel téléphonique",
          place: "02:15",
          quote: "On peut déjà vous livrer dès vendredi.",
          choose: "Retenir vendredi",
          action: (
            <IconButton label="Écouter à 02:15" size="compact" tone="plain">
              <Icon icon={Play} size={14} />
            </IconButton>
          ),
        },
        {
          value: "monday",
          label: "Lundi",
          icon: FileText,
          source: "Bon de livraison",
          place: "Page 1",
          quote: "Date de livraison prévue : lundi 8 mars",
          choose: "Retenir lundi",
        },
      ]}
    />
  );
}`,decided:`import { FileText } from "lucide-react";
import { SourceConflict } from "./ui/source-conflict";

export function Decided() {
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="Combien de personnes viennent ?"
      value="15"
      locked
      sources={[
        {
          value: "12",
          label: "12 personnes",
          icon: FileText,
          source: "Liste des inscrits",
          place: "Ligne 14",
          choose: "Compter 12",
        },
        {
          value: "15",
          label: "15 personnes",
          icon: FileText,
          source: "E-mail de Camille",
          place: "Hier",
          choose: "Compter 15",
        },
      ]}
    />
  );
}`}};export{e as default};