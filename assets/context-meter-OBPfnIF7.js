var e={texts:{statesNote:`Survolez ou pressez l’anneau pour voir le détail des tokens. Il passe à l’orange à 80 % et au rouge à 95 %.`,enough:`Utilisation normale`,low:`Seuil proche`,full:`Presque saturé`,conversation:`Historique de l’échange`,files:`Pièces jointes`,instructions:`Instructions système`,lowNote:`Retirez les fichiers inutilisés pour prolonger l’échange.`,fullNote:`Dans cet exemple, l’application résume les anciens messages à partir de la prochaine réponse. Pour garder le texte original, copiez les passages nécessaires dans une nouvelle conversation.`},code:{basic:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["Historique de l’échange", 46_000],
        ["Pièces jointes", 32_000],
        ["Instructions système", 6000],
      ]}
    />
  );
}`,"almost-used":`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["Historique de l’échange", 71_000],
        ["Pièces jointes", 91_000],
        ["Instructions système", 6000],
      ]}
      note="Retirez les fichiers inutilisés pour prolonger l’échange."
    />
  );
}`,full:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["Historique de l’échange", 97_000],
        ["Pièces jointes", 91_000],
        ["Instructions système", 6000],
      ]}
      note="Dans cet exemple, l’application résume les anciens messages à partir de la prochaine réponse. Pour garder le texte original, copiez les passages nécessaires dans une nouvelle conversation."
    />
  );
}`}};export{e as default};