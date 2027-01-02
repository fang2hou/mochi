var e={texts:{basic:`Détail du total`,changed:`Total mis à jour`,changedNote:`before conserve l’ancien total à côté du nouveau, par exemple après un changement de livraison.`,several:`Plusieurs articles`,severalNote:`note sous le total sert à préciser un avantage crédité plus tard ou des frais réglés à part.`,lamp:`Petit Dôme`,lampNote:`Sauge, quantité 1`,lampPrice:`42 €`,bulb:`Ampoule de rechange`,bulbNote:`Blanc chaud, quantité 2`,bulbPrice:`12 €`,shipping:`Livraison`,shippingPrice:`4 €`,fast:`Livraison express`,fastPrice:`9 €`,tax:`Emballage cadeau`,taxPrice:`3 €`,taxPriceSeveral:`4 €`,sum:`49 €`,fastSum:`54 €`,severalSum:`62 €`,points:`2 € en points fidélité crédités après la livraison.`},code:{"with-parts":`import { OrderSummary } from "./ui/order-summary";

export function WithParts() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "Petit Dôme",
          note: "Sauge, quantité 1",
          amount: "42 €",
        },
      ]}
      parts={[
        ["Livraison", "4 €"],
        ["Emballage cadeau", "3 €"],
      ]}
      total="49 €"
    />
  );
}`,"several-items":`import { OrderSummary } from "./ui/order-summary";

export function SeveralItems() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "Petit Dôme",
          note: "Sauge, quantité 1",
          amount: "42 €",
        },
        {
          id: "bulb",
          name: "Ampoule de rechange",
          note: "Blanc chaud, quantité 2",
          amount: "12 €",
        },
      ]}
      parts={[
        ["Livraison", "4 €"],
        ["Emballage cadeau", "4 €"],
      ]}
      total="62 €"
      note="2 € en points fidélité crédités après la livraison."
    />
  );
}`,changed:`import { OrderSummary } from "./ui/order-summary";

export function Changed() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "Petit Dôme",
          note: "Sauge, quantité 1",
          amount: "42 €",
        },
      ]}
      parts={[
        ["Livraison express", "9 €"],
        ["Emballage cadeau", "3 €"],
      ]}
      total="54 €"
      before="49 €"
    />
  );
}`}};export{e as default};