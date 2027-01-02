var e={texts:{total:`Tri par coût total`,totalNote:`Passez le prix affiché et le détail des frais. L’offre au total le plus bas passe en tête, même si son prix de départ est plus élevé.`,notes:`Avec délais de livraison`,gone:`Rupture de stock`,goneNote:`gone indique pourquoi une offre n’est pas disponible et la place en fin de liste.`,label:`Lampe de bureau chez trois marchands`,lampStore:`Atelier Lumière`,market:`Halle Centrale`,home:`Maison Sereine`,shipping:`Livraison`,tax:`Frais d’emballage`,tomorrow:`Livré demain`,friday:`Livré vendredi`,soldOut:`Épuisé`,prices:{lampStore:42,market:39,home:45},shippings:{lampStore:3,market:8,home:4},taxes:{lampStore:1,market:2,home:1},write:e=>e<0?`−${-e} €`:`${e} €`},code:{"lowest-total":`import { PriceOffers } from "./ui/price-offers";

export function LowestTotal() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="Lampe de bureau chez trois marchands"
      format={(amount) => (amount < 0 ? \`−\${-amount} €\` : \`\${amount} €\`)}
      offers={[
        {
          value: "market",
          shop: "Halle Centrale",
          price: 39,
          parts: [
            { label: "Livraison", amount: 8 },
            { label: "Frais d’emballage", amount: 2 },
          ],
        },
        {
          value: "lamp-store",
          shop: "Atelier Lumière",
          price: 42,
          parts: [
            { label: "Livraison", amount: 3 },
            { label: "Frais d’emballage", amount: 1 },
          ],
        },
        {
          value: "home",
          shop: "Maison Sereine",
          price: 45,
          parts: [
            { label: "Livraison", amount: 4 },
            { label: "Frais d’emballage", amount: 1 },
          ],
        },
      ]}
    />
  );
}`,"with-notes":`import { PriceOffers } from "./ui/price-offers";

export function WithNotes() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="Lampe de bureau chez trois marchands"
      format={(amount) => (amount < 0 ? \`−\${-amount} €\` : \`\${amount} €\`)}
      offers={[
        {
          value: "lamp-store",
          shop: "Atelier Lumière",
          price: 42,
          note: "Livré vendredi",
        },
        {
          value: "home",
          shop: "Maison Sereine",
          price: 45,
          note: "Livré demain",
        },
      ]}
    />
  );
}`,"one-sold-out":`import { PriceOffers } from "./ui/price-offers";

export function OneSoldOut() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="Lampe de bureau chez trois marchands"
      format={(amount) => (amount < 0 ? \`−\${-amount} €\` : \`\${amount} €\`)}
      offers={[
        {
          value: "market",
          shop: "Halle Centrale",
          price: 39,
          gone: "Épuisé",
        },
        {
          value: "lamp-store",
          shop: "Atelier Lumière",
          price: 42,
        },
      ]}
    />
  );
}`}};export{e as default};