import { TransitCard } from "../../registry/ui/transit-card";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./transit-card.css";

export const texts = defineTexts({
  ja: { currency: "JPY", balance: 5420, fare: 178, from: "表参道", to: "渋谷" },
  zh: { currency: "CNY", balance: 46.5, fare: 3, from: "东单", to: "王府井" },
  en: {
    currency: "GBP",
    balance: 18.4,
    fare: 2.8,
    from: "Oxford Circus",
    to: "Green Park",
  },
});

// The mochi gets off, and the fare with it.
export default function TransitCardScene() {
  const t = useTexts(texts);
  const beat = useBeats(1900);
  return (
    <Scene name="transit-card" beat={beat} ground="sunken">
      <TransitCard
        balance={beat === 1 ? t.balance - t.fare : t.balance}
        currency={t.currency}
        trip={beat === 1 ? { from: t.from, to: t.to } : { from: t.from }}
        tilt={false}
      />
    </Scene>
  );
}
