var e={texts:{basic:`Surligner une valeur`,basicNote:`Passez l’identifiant d’un DocumentRegion dans place pour le surligner au marqueur.`,close:`Cadrer de près`,closeNote:`Avec zoom="close", la page se déplace vers chaque zone ciblée et l’agrandit.`,slip:`Ticket de caisse`,picture:`Zones sur une image`,pictureNote:`Passez box avec left, top, width et height en pourcentage de l’image.`,invoice:`Facture`,issuer:`Papeteries de l’Aulne SAS`,number:`Numéro`,numberValue:`2026-118`,due:`Échéance`,dueValue:`15 janvier 2027`,amount:`Montant`,amountValue:`1 280,00 €`,thanks:`Merci pour votre commande.`,receipt:`Ticket`,shop:`Bistrot du Quai`,lunch:`Formule midi`,lunchPrice:`19,00 €`,coffee:`Café`,coffeePrice:`2,40 €`,total:`Total`,totalValue:`21,40 €`,plan:`Plan d’étage`,quiet:`Salle calme`,kitchen:`Cuisine`},code:{highlight:`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>Papeteries de l’Aulne SAS</strong>
      <h3>Facture</h3>
      <DescriptionList
        items={[
          [
            "Numéro",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "Échéance",
            <DocumentRegion key="due" id="due">
              15 janvier 2027
            </DocumentRegion>,
          ],
          [
            "Montant",
            <DocumentRegion key="amount" id="amount">
              1 280,00 €
            </DocumentRegion>,
          ],
        ]}
      />
      <p>Merci pour votre commande.</p>
    </DocumentPage>
  );
}

export function Highlight() {
  const [place, setPlace] = useState("amount");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("number")}>
          Numéro
        </Button>
        <Button tone="quiet" onClick={() => setPlace("due")}>
          Échéance
        </Button>
        <Button tone="quiet" onClick={() => setPlace("amount")}>
          Montant
        </Button>
      </div>
      <DocumentView label="Facture" place={place} style={{ height: 320 }}>
        <Invoice />
      </DocumentView>
    </div>
  );
}`,"close-up":`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

function Invoice() {
  return (
    <DocumentPage>
      <strong>Papeteries de l’Aulne SAS</strong>
      <h3>Facture</h3>
      <DescriptionList
        items={[
          [
            "Numéro",
            <DocumentRegion key="number" id="number">
              2026-118
            </DocumentRegion>,
          ],
          [
            "Échéance",
            <DocumentRegion key="due" id="due">
              15 janvier 2027
            </DocumentRegion>,
          ],
          [
            "Montant",
            <DocumentRegion key="amount" id="amount">
              1 280,00 €
            </DocumentRegion>,
          ],
        ]}
      />
      <p>Merci pour votre commande.</p>
    </DocumentPage>
  );
}

export function CloseUp() {
  return (
    <DocumentView
      label="Facture"
      place="due"
      defaultZoom="close"
      style={{ width: 420, height: 240 }}
    >
      <Invoice />
    </DocumentView>
  );
}`,"till-receipt":`import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { DescriptionList } from "./ui/metadata";

export function TillReceipt() {
  return (
    <DocumentView
      label="Ticket"
      place="total"
      style={{ width: 320, height: 280 }}
    >
      <DocumentPage shape="slip">
        <strong>Bistrot du Quai</strong>
        <DescriptionList
          items={[
            ["Formule midi", "19,00 €"],
            ["Café", "2,40 €"],
            [
              "Total",
              <DocumentRegion key="total" id="total">
                21,40 €
              </DocumentRegion>,
            ],
          ]}
          style={{ marginTop: "var(--space-6)" }}
        />
      </DocumentPage>
    </DocumentView>
  );
}`,"on-picture":`import { useState } from "react";
import { Button } from "./ui/button";
import { DocumentRegion, DocumentView } from "./ui/document-view";

export function OnPicture() {
  const [place, setPlace] = useState("quiet");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 420 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="quiet" onClick={() => setPlace("quiet")}>
          Salle calme
        </Button>
        <Button tone="quiet" onClick={() => setPlace("kitchen")}>
          Cuisine
        </Button>
      </div>
      <DocumentView label="Plan d’étage" place={place} style={{ height: 280 }}>
        <div className="light" style={{ position: "relative" }}>
          <svg width={380} height={240} viewBox="0 0 380 240" fill="none">
            <path fill="var(--color-surface)" d="M0 0h380v240H0z" />
            <path
              stroke="var(--color-text-2)"
              strokeWidth={4}
              d="M20 20h340v200H20zM140 20v70M140 130v90M20 110h80M250 20v90h110M250 150v70"
            />
          </svg>
          <DocumentRegion id="quiet" box={[6.5, 11, 29, 33]} />
          <DocumentRegion id="kitchen" box={[67.5, 11, 26, 33]} />
        </div>
      </DocumentView>
    </div>
  );
}`}};export{e as default};