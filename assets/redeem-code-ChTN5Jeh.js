var e={texts:{basic:`Saisie d’un code`,basicNote:`Essayez mhck 7k2p 9xw4. Espaces, tirets, minuscules et caractères pleine chasse sont acceptés.`,results:`Réponses possibles`,ownMessage:`Message personnalisé`,ownMessageNote:`message remplace le texte par défaut, par exemple pour indiquer le montant manquant à la commande.`,advice:`Expliquer comment corriger`,adviceDo:`Indiquer pourquoi le code est refusé et le laisser dans le champ.`,adviceDont:`« Invalide » n’aide pas, et vider le champ oblige à tout retaper.`,gain:`Remise 5 €`,tooSmall:`Valable dès 50 €. Ajoutez encore 2 € pour l’utiliser.`,vague:`Code invalide.`,code:`HIVER5`},code:{basic:`import { useState } from "react";
import { RedeemCode, type RedeemState } from "./ui/redeem-code";

export function Basic() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<RedeemState>("idle");
  const redeem = (read: string) => {
    setState("checking");
    setTimeout(
      () => setState(read === "MHCK7K2P9XW4" ? "done" : "missing"),
      900,
    );
  };
  return (
    <RedeemCode
      value={code}
      onValueChange={(next) => {
        setCode(next);
        if (state !== "checking") setState("idle");
      }}
      state={state}
      onRedeem={redeem}
      onRemove={() => setState("idle")}
      rule={{
        alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZ",
        groups: [4, 4, 4],
      }}
      gain="Remise 5 €"
      placeholder="XXXX-XXXX-XXXX"
      style={{ width: 400 }}
    />
  );
}`,results:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function Results() {
  const [since] = useState(Date.now);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <RedeemCode
        state="done"
        value="MHCK-7K2P"
        gain="Remise 5 €"
        onValueChange={nothing}
        onRedeem={nothing}
        onRemove={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="used"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="expired"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="unfit"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="missing"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="blocked"
        value="MHCK-7K2P"
        blockedUntil={since + 300_000}
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
    </div>
  );
}`,"own-message":`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function OwnMessage() {
  const [code, setCode] = useState("HIVER5");
  return (
    <RedeemCode
      value={code}
      onValueChange={setCode}
      state="unfit"
      message="Valable dès 50 €. Ajoutez encore 2 € pour l’utiliser."
      onRedeem={nothing}
      style={{ width: 400 }}
    />
  );
}`}};export{e as default};