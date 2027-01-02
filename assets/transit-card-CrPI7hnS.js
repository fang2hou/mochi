var e={texts:{basic:`Usage de base`,trip:`Trajet`,tripNote:`Omettez to tant que le voyageur est encore en route.`,gate:`Au portique`,gateNote:`Renseignez state selon ce que renvoie votre lecteur.`,touch:`Valider`,enter:`Entrée`,exit:`Sortie`,ready:`Présentez votre carte`,welcome:`Bon voyage`,reading:`Maintenez la carte`,goodbye:`Merci`,low:`Solde insuffisant`,lowNote:`Rechargez votre carte`,topUp:`Rechargement`,topUpNote:`Les montants qui feraient dépasser most ne peuvent pas être choisis.`,topUpButton:`Recharger`,trips:`Derniers trajets`,custom:`Nom, couleur et logo personnalisés`,customNote:`Le fond et le texte de la carte découlent de color afin de rester lisibles.`,customName:`Ligne Azur`,wallet:`Dans une application`,currency:`EUR`,balance:18.5,fare:2.5,sums:[10,20,30,50],most:100,from:`Châtelet`,to:`Gare de Lyon`,third:`Pyramides`,shop:`Kiosque de la station`,shopPaid:3.4,secondFare:2.5,toppedUp:20},code:{basic:`import { TransitCard } from "./ui/transit-card";

export function Basic() {
  return <TransitCard balance={18.5} currency="EUR" style={{ width: 340 }} />;
}`,trip:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";

export function Trip() {
  const [touches, setTouches] = useState(0);
  const arrived = touches % 2 === 1;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="secondary" onClick={() => setTouches(touches + 1)}>
        {arrived ? "Entrée" : "Sortie"}
      </Button>
      <TransitCard
        balance={18.5 - 2.5 * Math.ceil(touches / 2)}
        currency="EUR"
        trip={
          arrived
            ? { from: "Châtelet", to: "Gare de Lyon" }
            : { from: "Châtelet" }
        }
        style={{ width: 340 }}
      />
    </div>
  );
}`,gate:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Gate() {
  const [state, setState] = useState<"closed" | "touching" | "open">("closed");
  const [touches, setTouches] = useState(0);
  const inside = touches % 2 === 1;
  const saying = {
    closed: "Présentez votre carte",
    touching: "Maintenez la carte",
    open: inside ? "Bon voyage" : "Merci",
  };
  const touch = () => {
    setState("touching");
    setTimeout(() => {
      setTouches(touches + 1);
      setState("open");
    }, 420);
    setTimeout(() => setState("closed"), 3200);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="primary"
        disabled={state !== "closed"}
        focusableWhenDisabled
        onClick={touch}
      >
        Valider
      </Button>
      <TransitGate state={state} text={saying[state]} style={{ width: 340 }}>
        <TransitCard
          balance={18.5 - 2.5 * Math.floor(touches / 2)}
          currency="EUR"
          {...(touches > 0 && {
            trip: inside
              ? { from: "Châtelet" }
              : { from: "Châtelet", to: "Gare de Lyon" },
          })}
          tilt={false}
        />
      </TransitGate>
    </div>
  );
}`,refused:`import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Refused() {
  return (
    <TransitGate
      state="refused"
      text="Solde insuffisant"
      note="Rechargez votre carte"
      style={{ width: 340 }}
    >
      <TransitCard balance={0} currency="EUR" tilt={false} />
    </TransitGate>
  );
}`,"top-up":`import { useState } from "react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { TransitCard, TransitTopUp } from "./ui/transit-card";

export function TopUp() {
  const [balance, setBalance] = useState(18.5);
  const [sum, setSum] = useState(20);
  const { state, run } = useFeedback();
  const pay = async () => {
    await new Promise<void>((done) => setTimeout(done, 900));
    setBalance(balance + sum);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-10)", width: 340 }}>
      <TransitCard balance={balance} currency="EUR" />
      <TransitTopUp
        sums={[10, 20, 30, 50]}
        value={sum}
        onValueChange={setSum}
        balance={balance}
        most={100}
        currency="EUR"
      >
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={balance + sum > 100}
          onClick={() => void run(pay)}
        >
          Recharger
        </FeedbackButton>
      </TransitTopUp>
    </div>
  );
}`,trips:`import { TransitTrips } from "./ui/transit-card";

export function Trips() {
  return (
    <TransitTrips
      currency="EUR"
      style={{ width: 380 }}
      entries={[
        {
          id: "4",
          kind: "ride",
          from: "Châtelet",
          to: "Gare de Lyon",
          at: Date.UTC(2026, 11, 18, 3),
          amount: -2.5,
        },
        {
          id: "3",
          kind: "shop",
          from: "Kiosque de la station",
          at: Date.UTC(2026, 11, 17, 3),
          amount: -3.4,
        },
        {
          id: "2",
          kind: "top-up",
          at: Date.UTC(2026, 11, 17, 3),
          amount: 20,
        },
        {
          id: "1",
          kind: "ride",
          from: "Gare de Lyon",
          to: "Pyramides",
          at: Date.UTC(2026, 11, 16, 3),
          amount: -2.5,
        },
      ]}
    />
  );
}`,"custom-look":`import { Anchor } from "lucide-react";
import { Icon } from "./ui/icon";
import { TransitCard } from "./ui/transit-card";

export function CustomLook() {
  return (
    <TransitCard
      name="Ligne Azur"
      mark={<Icon icon={Anchor} size={20} />}
      color="var(--color-ai)"
      balance={18.5}
      currency="EUR"
      trip={{ from: "Châtelet", to: "Gare de Lyon" }}
      style={{ width: 340 }}
    />
  );
}`,"in-app":`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { TransitCard, TransitTrips } from "./ui/transit-card";

export function InApp() {
  return (
    <Card style={{ width: 380 }}>
      <TransitCard
        balance={18.5}
        currency="EUR"
        trip={{ from: "Châtelet", to: "Gare de Lyon" }}
      />
      <Button tone="primary">Recharger</Button>
      <Separator />
      <TransitTrips
        currency="EUR"
        entries={[
          {
            id: "2",
            kind: "ride",
            from: "Châtelet",
            to: "Gare de Lyon",
            at: Date.UTC(2026, 11, 18, 3),
            amount: -2.5,
          },
          {
            id: "1",
            kind: "top-up",
            at: Date.UTC(2026, 11, 17, 3),
            amount: 20,
          },
        ]}
      />
    </Card>
  );
}`}};export{e as default};