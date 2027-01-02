var e={texts:{form:`Formulaire de carte`,formNote:`PaymentCardForm reflète la saisie en direct. Réservé aux prototypes, utilisez en production les champs hébergés de votre prestataire de paiement.`,hosted:`Champs hébergés`,hostedNote:`Les champs hébergés ne dévoilent jamais le numéro. Passez le réseau détecté et le champ actif via network et focus.`,networks:`Réseaux`,networksNote:`Le réseau est déduit du numéro et définit le logo, la teinte de la carte, le groupement des chiffres et la longueur du code.`,code:`Code de sécurité`,codeNote:`focus="code" retourne la carte. Sur une carte Amex, le code figure au recto.`,saved:`Carte enregistrée`,savedNote:`Passez last4 pour n’afficher que les quatre derniers chiffres.`,selected:`Sélectionnée`,expired:`Expirée`,sizes:`Tailles`,list:`Dans une liste`,listNote:`size="mini" tient sur une ligne de liste.`,custom:`Couleur et logo personnalisés`,customNote:`color change le fond de la carte et marks remplace le logo fourni par votre propre visuel.`,errors:`Erreurs`,numberError:`Vérifiez le numéro de carte`,expiryError:`Cette carte a expiré`,holder:`Claire Moreau`,work:`Carte pro`,private:`Carte perso`,expires:`Expire fin 08/29`,ended:`Expirée fin 03/26`,expiredBadge:`Expirée`,pay:`Payer 48,00 €`,advice:`N’afficher que le nécessaire`,adviceDo:`Affichez uniquement les quatre derniers chiffres d’une carte enregistrée.`,adviceDont:`Ne réaffichez pas le numéro complet.`,accepted:`Réseaux acceptés`,acceptedNote:`accepted affiche les logos des réseaux acceptés tant que le numéro n’est pas reconnu. Une liste vide masque cette rangée.`},code:{"card-form":`import { useState } from "react";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";

export function CardForm() {
  const [card, setCard] = useState(emptyCard);
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  return (
    <Form onFormSubmit={pay} style={{ width: 720 }}>
      <PaymentCardForm value={card} onValueChange={setCard} />
      <FormActions>
        <FormSubmit>Payer 48,00 €</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"hosted-fields":`import { PaymentCard } from "./ui/payment-card";

export function HostedFields() {
  return (
    <PaymentCard
      number="••••••••••••••••"
      network="mastercard"
      name="Claire Moreau"
      focus="expiry"
      style={{ width: 340 }}
    />
  );
}`,networks:`import { PaymentCard } from "./ui/payment-card";

export function Networks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-12)",
      }}
    >
      <PaymentCard
        number="4242424242424242"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="5555555555554444"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="3566002020360505"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6205500000000000004"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="378282246310005"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="30569309025904"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6011111111111117"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 272 }}
      />
    </div>
  );
}`,"accepted-networks":`import { PaymentCard } from "./ui/payment-card";

export function AcceptedNetworks() {
  return (
    <PaymentCard
      number="••••"
      accepted={["visa", "mastercard", "amex", "diners", "discover"]}
      style={{ width: 340 }}
    />
  );
}`,"security-code":`import { PaymentCard } from "./ui/payment-card";

export function SecurityCode() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        network="visa"
        number="4242424242424242"
        name="Claire Moreau"
        expiry="0829"
        code="123"
        focus="code"
        style={{ width: 272 }}
      />
      <PaymentCard
        network="amex"
        number="378282246310005"
        name="Claire Moreau"
        expiry="0829"
        code="1234"
        focus="code"
        style={{ width: 272 }}
      />
    </div>
  );
}`,saved:`import { PaymentCard } from "./ui/payment-card";

export function Saved() {
  return (
    <PaymentCard
      network="jcb"
      last4="0505"
      name="Claire Moreau"
      expiry="0829"
      style={{ width: 300 }}
    />
  );
}`,selected:`import { PaymentCard } from "./ui/payment-card";

export function Selected() {
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name="Claire Moreau"
      expiry="0829"
      selected
      style={{ width: 300 }}
    />
  );
}`,"expired-card":`import { PaymentCard } from "./ui/payment-card";

export function ExpiredCard() {
  return (
    <PaymentCard
      network="mastercard"
      last4="4444"
      name="Claire Moreau"
      expiry="0326"
      expired
      style={{ width: 300 }}
    />
  );
}`,sizes:`import { PaymentCard } from "./ui/payment-card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        size="regular"
        network="visa"
        last4="4242"
        name="Claire Moreau"
        expiry="0829"
        style={{ width: 300 }}
      />
      <PaymentCard size="mini" network="visa" last4="4242" />
    </div>
  );
}`,"in-list":`import { Badge } from "./ui/badge";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { PaymentCard } from "./ui/payment-card";

export function InList() {
  return (
    <List style={{ width: 380 }}>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="visa" last4="4242" selected />
          <ListText title="Carte pro" description="Expire fin 08/29" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="mastercard" last4="4444" expired />
          <ListText title="Carte perso" description="Expirée fin 03/26" />
          <Badge tone="danger">Expirée</Badge>
        </ListRow>
      </ListItem>
    </List>
  );
}`,"custom-look":`import { PaymentCard } from "./ui/payment-card";

export function CustomLook() {
  const mark = (
    <svg viewBox="0 0 40 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0 0 20c6 0 8-4 8-10S18 2 12 2Z" />
      <path d="M28 2c-6 0-8 4-8 10s2 10 8 10a10 10 0 0 0 0-20Z" opacity="0.5" />
    </svg>
  );
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name="Claire Moreau"
      expiry="0829"
      color="var(--color-accent-fill)"
      marks={{ visa: mark }}
      style={{ width: 300 }}
    />
  );
}`,"with-errors":`import { useState } from "react";
import { PaymentCardForm } from "./ui/payment-card-fields";

export function WithErrors() {
  const [card, setCard] = useState({
    number: "4242424242424243",
    name: "Claire Moreau",
    expiry: "0326",
    code: "123",
  });
  return (
    <PaymentCardForm
      value={card}
      onValueChange={setCard}
      errors={{
        number: "Vérifiez le numéro de carte",
        expiry: "Cette carte a expiré",
      }}
      style={{ width: 720 }}
    />
  );
}`}};export{e as default};