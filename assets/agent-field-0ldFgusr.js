var e={texts:{readings:`Choisir entre plusieurs lectures`,readingsNote:`Si la valeur du champ est incertaine, passez les valeurs possibles à readings. Sélectionner une valeur l’applique et referme le champ.`,long:`Comparer un long numéro`,longNote:`Les longs numéros sont groupés par blocs et le chiffre qui diffère est mis en évidence.`,tax:`N° TVA`,taxValue:`FR 72 509418276`,taxOther:`FR 72 509413276`,taxAsks:`Aucune entreprise n’est inscrite sous ce numéro. Le pied du certificat indique un autre chiffre.`,found:`Inscrit au registre`,notFound:`Absent du registre`,footer:`Pied du certificat`,table:`Tableau du certificat`,changed:`Valeur modifiée`,changedNote:`before et source indiquent l’ancienne valeur et le document d’où vient la nouvelle.`,certain:`Valeur sûre`,certainNote:`Sans asks, le champ n’affiche aucune demande de vérification. Avec onCheck, vous pouvez l’ouvrir et corriger la valeur.`,empty:`Valeur introuvable`,choice:`Choix fermés`,choiceNote:`onlyReadings retire le champ de saisie libre.`,checked:`Vérifié et corrigé`,readOnly:`Lecture seule`,amount:`Montant`,amountValue:`42,80 €`,amountOther:`42,30 €`,amountAsks:`La ligne du total et le paiement par carte sur le ticket ne concordent pas. La somme des lignes donne 42,80 €, comme le paiement par carte.`,amountNote:`Correspond au détail`,street:`Rue`,streetValue:`42 rue de Gerland`,streetBefore:`15 quai Rambaud`,streetAsks:`Ils ont déménagé en juin. Votre fiche indique encore l’ancienne adresse.`,streetSource:`Extrait Kbis`,changedFlag:`Modifié`,city:`Ville`,cityValue:`Lyon`,phone:`Téléphone`,phoneAsks:`Aucun numéro trouvé dans les documents.`,missingFlag:`Manquant`,category:`Catégorie`,client:`Repas client`,travel:`Repas en mission`,categoryAsks:`Déjeuner pour deux, juste après un rendez-vous client.`,contact:`Contact`,contactValue:`Marc Delmas`,contactCorrection:`Lucie Garnier`},code:{readings:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Readings() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Montant"
      value="42,80 €"
      correction={correction}
      asks="La ligne du total et le paiement par carte sur le ticket ne concordent pas. La somme des lignes donne 42,80 €, comme le paiement par carte."
      readings={[
        { value: "42,80 €", note: "Correspond au détail", fits: true },
        { value: "42,30 €" },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,"long-number":`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function LongNumber() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="N° TVA"
      value="FR 72 509418276"
      correction={correction}
      asks="Aucune entreprise n’est inscrite sous ce numéro. Le pied du certificat indique un autre chiffre."
      readings={[
        {
          value: "FR 72 509413276",
          note: "Inscrit au registre",
          source: "Pied du certificat",
          fits: true,
        },
        {
          value: "FR 72 509418276",
          note: "Absent du registre",
          source: "Tableau du certificat",
          fits: false,
        },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,"changed-value":`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function ChangedValue() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Rue"
      value="42 rue de Gerland"
      correction={correction}
      before="15 quai Rambaud"
      source="Extrait Kbis"
      asks="Ils ont déménagé en juin. Votre fiche indique encore l’ancienne adresse."
      flag="Modifié"
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,certain:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Certain() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Ville"
      value="Lyon"
      correction={correction}
      source="Extrait Kbis"
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,empty:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Empty() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Téléphone"
      value=""
      correction={correction}
      asks="Aucun numéro trouvé dans les documents."
      flag="Manquant"
      checked={correction !== undefined}
      onCheck={setCorrection}
      onReopen={() => setCorrection(undefined)}
      style={{ width: 420 }}
    />
  );
}`,"fixed-choices":`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function FixedChoices() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Catégorie"
      value="Repas client"
      correction={correction}
      asks="Déjeuner pour deux, juste après un rendez-vous client."
      readings={[{ value: "Repas client" }, { value: "Repas en mission" }]}
      onlyReadings
      checked={checked}
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,checked:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Checked() {
  const [correction, setCorrection] = useState<string | undefined>(
    "Lucie Garnier",
  );
  return (
    <AgentField
      label="Contact"
      value="Marc Delmas"
      correction={correction}
      checked
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,"read-only":`import { AgentField } from "./ui/agent-field";

export function ReadOnly() {
  return (
    <AgentField
      label="Rue"
      value="42 rue de Gerland"
      checked
      style={{ width: 420 }}
    />
  );
}`}};export{e as default};