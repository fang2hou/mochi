var e={texts:{received:`Carte cadeau reçue`,receivedNote:`Un appui sur la carte affiche son code. Elle s’intègre aussi dans CardWallet aux côtés des cartes de fidélité.`,partly:`Utilisation partielle`,give:`Offrir une carte cadeau`,looks:`Motifs`,looksNote:`color modifie la teinte de la carte et de son motif.`,withPin:`Avec code PIN`,withPinNote:`codeNote ajoute une ligne sous le numéro.`,advice:`Afficher le solde restant`,adviceDo:`Le solde et la date de validité figurent sur la carte avant même le passage en caisse.`,adviceDont:`Le montant initial seul ne dit pas combien il reste.`,shop:`Librairie Carnot`,giver:`Clara`,message:`Bon anniversaire et bonne lecture`,until:`Valable jusqu’au 31/12/2027`,pay:`Payer 18,50 €`,startOver:`Recommencer`,giveTitle:`Envoyer une carte cadeau`,amountLabel:`Montant`,messageLabel:`Message`,toCheckout:`Passer au paiement`,pin:`PIN 4826`,currency:`EUR`,amount:50,purchase:18.5,sums:[15,30,50,100]},code:{received:`import { GiftCard } from "./ui/gift-card";

export function Received() {
  return (
    <GiftCard
      look="ribbon"
      color="var(--color-danger)"
      name="Librairie Carnot"
      number="2907315560948217"
      amount={50}
      currency="EUR"
      from="Clara"
      message="Bon anniversaire et bonne lecture"
      until="Valable jusqu’au 31/12/2027"
      style={{ width: 360 }}
    />
  );
}`,"partly-used":`import { useState } from "react";
import { Button } from "./ui/button";
import { GiftCard } from "./ui/gift-card";

export function PartlyUsed() {
  const [balance, setBalance] = useState(50);
  const isPaid = balance < 50;
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 360,
      }}
    >
      <Button tone="ghost" onClick={() => setBalance(isPaid ? 50 : 50 - 18.5)}>
        {isPaid ? "Recommencer" : "Payer 18,50 €"}
      </Button>
      <GiftCard
        look="mochi"
        color="var(--color-accent-fill)"
        name="Librairie Carnot"
        number="2907315560948217"
        amount={50}
        balance={balance}
        currency="EUR"
        until="Valable jusqu’au 31/12/2027"
      />
    </div>
  );
}`,give:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Field, FieldLabel } from "./ui/field";
import {
  GiftCard,
  type GiftCardLook,
  GiftCardDesignPicker,
} from "./ui/gift-card";
import { Input } from "./ui/input";
import { formatMoney } from "./ui/money-format";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { useUiLocale } from "./ui/ui-text";

export function Give() {
  const locale = useUiLocale();
  const [amount, setAmount] = useState(50);
  const [look, setLook] = useState<GiftCardLook>("mochi");
  const [message, setMessage] = useState("Bon anniversaire et bonne lecture");
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>Envoyer une carte cadeau</CardTitle>
      </CardHeader>
      <GiftCard
        look={look}
        color="var(--color-success)"
        name="Librairie Carnot"
        number="2907315560948217"
        amount={amount}
        currency="EUR"
        from="Clara"
        message={message}
      />
      <GiftCardDesignPicker
        value={look}
        onValueChange={setLook}
        color="var(--color-success)"
      />
      <RadioGroup aria-label="Montant" value={amount} onValueChange={setAmount}>
        {[15, 30, 50, 100].map((sum) => (
          <RadioTile key={sum} value={sum}>
            {formatMoney(sum, { currency: "EUR", locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <Field>
        <FieldLabel>Message</FieldLabel>
        <Input
          size="large"
          maxLength={40}
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
      </Field>
      <Button tone="primary">Passer au paiement</Button>
    </Card>
  );
}`,looks:`import { GiftCard } from "./ui/gift-card";

export function Looks() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <GiftCard
        look="plain"
        number="2907315560948217"
        amount={50}
        currency="EUR"
      />
      <GiftCard
        look="mochi"
        number="2907315560948217"
        amount={50}
        currency="EUR"
      />
      <GiftCard
        look="ribbon"
        number="2907315560948217"
        amount={50}
        currency="EUR"
      />
      <GiftCard
        look="dots"
        number="2907315560948217"
        amount={50}
        currency="EUR"
      />
    </div>
  );
}`,"with-pin":`import { GiftCard } from "./ui/gift-card";

export function WithPin() {
  return (
    <GiftCard
      defaultOpen
      look="dots"
      color="var(--color-ai)"
      name="Librairie Carnot"
      number="2907315560948217"
      codeNote="PIN 4826"
      amount={50}
      balance={50 - 18.5}
      currency="EUR"
      until="Valable jusqu’au 31/12/2027"
      style={{ width: 360 }}
    />
  );
}`}};export{e as default};