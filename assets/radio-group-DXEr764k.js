var e={texts:{basic:`Exemple de base`,row:`En ligne`,withText:`Avec descriptions`,cards:`En cartes`,cardsNote:``,oneDisabled:`Option désactivée`,disabled:`Désactivé`,scene:`Mode de livraison`,fee:`Livraison`,free:`Offerte`,yen:`5 €`,range:`Notifications`,all:`Toute l’activité`,mine:`Mentions et réponses`,none:`Aucune`,digest:`Résumé quotidien`,language:`Langue`,delivery:`Mode de livraison`,standard:`Standard`,standardNote:`3 à 5 jours ouvrés, offerte.`,express:`Express`,expressNote:`Lendemain ouvré, 5 €.`,pickup:`Retrait sur place`,pickupNote:`Vous recevrez un e-mail dès que la commande sera prête.`,tiles:`Tailles`,tilesNote:`gone permet de laisser visible une option épuisée.`,size:`Taille`,restock:`Retour en mai`,fewLeft:`Plus que 2`,colours:`Couleurs`,coloursNote:`swatch accepte tout arrière-plan CSS tandis que le libellé voisin nomme la couleur.`,colour:`Couleur`,sage:`Sauge`,clay:`Terre cuite`,oat:`Avoine`,stripe:`Rayures bleues`,times:`Créneaux`,time:`Heure de début`,seats3:`3 places`,seats1:`1 place`,full:`Complet`,differences:`Comparer au choix actuel`,differencesNote:`Calculez differences par rapport à l’option choisie pour que les écarts s’inversent à chaque sélection.`,reasons:`Suggestions avec explication`,reasonsNote:`La prop reason affiche l’icône de l’agent. Ne recommandez qu’une seule option à la fois.`,train:`Train pour Nantes`,arrives:`Arrivée à 11:59`,arrivesLater:`Arrivée à 12:29`,earlier:`30 min plus tôt`,later:`30 min plus tard`,cheaper:`−12 €`,dearer:`+12 €`,proposals:`Créneaux proposés`,tuesday:`Mardi 26 janvier`,wednesday:`Mercredi 27 janvier`,best:`Tout le monde est libre, personne avant 9:00`,straight:`Tout le monde est libre, Sarah enchaîne après une réunion`,sendTo:`Adresse`,sendToNote:`other signale le choix hors liste. Seul sur sa ligne, il en occupe toute la largeur.`,home:`Domicile`,homeAddress:`14 rue des Martyrs, 75009 Paris`,friend:`Clara`,friendAddress:`28 rue de la République, 69002 Lyon`,otherAddress:`Autre adresse`,amount:`Montant`,sums:[15,30,50,100],currency:`EUR`},code:{basic:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Basic() {
  return (
    <RadioGroup defaultValue="all" aria-label="Notifications">
      <FormControlLabel control={<Radio value="all" />}>
        Toute l’activité
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        Mentions et réponses
      </FormControlLabel>
      <FormControlLabel control={<Radio value="none" />}>
        Aucune
      </FormControlLabel>
    </RadioGroup>
  );
}`,"in-row":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function InRow() {
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label="Langue"
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <FormControlLabel control={<Radio value="ja" />}>日本語</FormControlLabel>
      <FormControlLabel control={<Radio value="zh" />}>
        简体中文
      </FormControlLabel>
      <FormControlLabel control={<Radio value="en" />}>
        English
      </FormControlLabel>
    </RadioGroup>
  );
}`,"with-description":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function WithDescription() {
  return (
    <RadioGroup defaultValue="standard" aria-label="Mode de livraison">
      <FormControlLabel
        control={<Radio value="standard" />}
        description="3 à 5 jours ouvrés, offerte."
      >
        Standard
      </FormControlLabel>
      <FormControlLabel
        control={<Radio value="express" />}
        description="Lendemain ouvré, 5 €."
      >
        Express
      </FormControlLabel>
    </RadioGroup>
  );
}`,cards:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Cards() {
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label="Mode de livraison"
      style={{ width: 420 }}
    >
      <FormControlLabel
        card
        control={<Radio value="standard" />}
        description="3 à 5 jours ouvrés, offerte."
      >
        Standard
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="express" />}
        description="Lendemain ouvré, 5 €."
      >
        Express
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="pickup" />}
        description="Vous recevrez un e-mail dès que la commande sera prête."
      >
        Retrait sur place
      </FormControlLabel>
    </RadioGroup>
  );
}`,sizes:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Sizes() {
  return (
    <RadioGroup defaultValue="m" aria-label="Taille" style={{ width: 340 }}>
      <RadioTile value="xs">XS</RadioTile>
      <RadioTile value="s">S</RadioTile>
      <RadioTile value="m">M</RadioTile>
      <RadioTile value="l" gone>
        L
      </RadioTile>
    </RadioGroup>
  );
}`,colors:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Colors() {
  return (
    <RadioGroup defaultValue="sage" aria-label="Couleur" style={{ width: 340 }}>
      <RadioTile value="sage" swatch="#a9b9a0">
        Sauge
      </RadioTile>
      <RadioTile value="clay" swatch="#a9573c">
        Terre cuite
      </RadioTile>
      <RadioTile value="oat" swatch="#f4eee0">
        Avoine
      </RadioTile>
      <RadioTile
        value="stripe"
        swatch="repeating-linear-gradient(90deg, #2f4a6d 0 3px, #ffffff 3px 6px)"
      >
        Rayures bleues
      </RadioTile>
    </RadioGroup>
  );
}`,times:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Times() {
  return (
    <RadioGroup
      defaultValue="10:30"
      aria-label="Heure de début"
      style={{ width: 420 }}
    >
      <RadioTile value="09:00" gone="Complet">
        9:00
      </RadioTile>
      <RadioTile value="10:30" note="3 places">
        10:30
      </RadioTile>
      <RadioTile value="13:00" note="1 place">
        13:00
      </RadioTile>
      <RadioTile value="14:30">14:30</RadioTile>
      <RadioTile value="16:00">16:00</RadioTile>
      <RadioTile value="17:30" note="3 places">
        17:30
      </RadioTile>
    </RadioGroup>
  );
}`,amounts:`import { formatMoney } from "./ui/money-format";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { useUiLocale } from "./ui/ui-text";

export function Amounts() {
  const locale = useUiLocale();
  return (
    <RadioGroup defaultValue={30} aria-label="Montant" style={{ width: 420 }}>
      {[15, 30, 50, 100].map((sum) => (
        <RadioTile key={sum} value={sum}>
          {formatMoney(sum, { currency: "EUR", locale, short: true })}
        </RadioTile>
      ))}
    </RadioGroup>
  );
}`,addresses:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Addresses() {
  return (
    <RadioGroup defaultValue="home" aria-label="Adresse" style={{ width: 400 }}>
      <RadioTile value="home" note="14 rue des Martyrs, 75009 Paris">
        Domicile
      </RadioTile>
      <RadioTile value="friend" note="28 rue de la République, 69002 Lyon">
        Clara
      </RadioTile>
      <RadioTile value="other" other>
        Autre adresse
      </RadioTile>
    </RadioGroup>
  );
}`,differences:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Differences() {
  return (
    <RadioGroup
      defaultValue="9:33"
      aria-label="Train pour Nantes"
      style={{ width: 400 }}
    >
      <RadioTile
        value="9:33"
        note="Arrivée à 11:59"
        differences={["30 min plus tôt", "−12 €"]}
      >
        09:33
      </RadioTile>
      <RadioTile
        value="10:03"
        note="Arrivée à 12:29"
        differences={["30 min plus tard", "+12 €"]}
      >
        10:03
      </RadioTile>
    </RadioGroup>
  );
}`,reasons:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Reasons() {
  return (
    <RadioGroup
      defaultValue="tuesday"
      aria-label="Créneaux proposés"
      style={{ width: 480 }}
    >
      <RadioTile
        value="tuesday"
        note="Mardi 26 janvier"
        reason="Tout le monde est libre, personne avant 9:00"
        recommended
      >
        17:00–18:00
      </RadioTile>
      <RadioTile
        value="wednesday"
        note="Mercredi 27 janvier"
        reason="Tout le monde est libre, Sarah enchaîne après une réunion"
      >
        17:00–18:00
      </RadioTile>
    </RadioGroup>
  );
}`,"one-disabled":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function OneDisabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="Notifications">
      <FormControlLabel control={<Radio value="all" />}>
        Toute l’activité
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        Mentions et réponses
      </FormControlLabel>
      <FormControlLabel control={<Radio value="digest" disabled />}>
        Résumé quotidien
      </FormControlLabel>
    </RadioGroup>
  );
}`,disabled:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Disabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="Notifications" disabled>
      <FormControlLabel control={<Radio value="all" />}>
        Toute l’activité
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        Mentions et réponses
      </FormControlLabel>
    </RadioGroup>
  );
}`,delivery:`import { useState } from "react";
import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Delivery() {
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label="Mode de livraison"
      >
        <FormControlLabel card control={<Radio value="standard" />}>
          Standard
        </FormControlLabel>
        <FormControlLabel card control={<Radio value="express" />}>
          Express
        </FormControlLabel>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>Livraison</span>
        <strong>{delivery === "express" ? "5 €" : "Offerte"}</strong>
      </div>
    </div>
  );
}`}};export{e as default};