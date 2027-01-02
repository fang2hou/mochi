var e={texts:{document:`Points tirés d’un document`,documentNote:`Cliquez sur un point pour ouvrir le passage correspondant.`,kinds:`Souhaits, contraintes et questions`,kindsNote:`plays renvoie à un moment d’un enregistrement et open signale une question restée sans réponse.`,plain:`Sans renvoi vers la source`,lease:`Bail rue des Acacias.pdf`,leaseTitle:`Bail commercial`,rent:`Loyer de 1 800 € par mois`,rentPlace:`Page 1`,rentWords:`Loyer mensuel hors charges : 1 800 €`,notice:`Préavis de trois mois`,noticePlace:`Page 3`,noticeWords:`Délai de préavis : 3 mois`,found:`Relevé dans le bail`,call:`Relevé pendant l’appel`,wish:`Souhait`,limit:`Contrainte`,question:`En suspens`,light:`Une pièce lumineuse pour deux bureaux`,budget:`1 900 € par mois maximum`,parking:`Y a-t-il une place de parking ?`},code:{"from-document":`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { FindingList } from "./ui/finding-list";

export function FromDocument() {
  const [place, setPlace] = useState("rent");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 400 }}>
      <DocumentView
        label="Bail rue des Acacias.pdf"
        place={place}
        style={{ height: 200 }}
      >
        <DocumentPage>
          <strong>Bail commercial</strong>
          <p>
            <DocumentRegion id="rent">
              Loyer mensuel hors charges : 1 800 €
            </DocumentRegion>
          </p>
          <p>
            <DocumentRegion id="notice">
              Délai de préavis : 3 mois
            </DocumentRegion>
          </p>
        </DocumentPage>
      </DocumentView>
      <Attachment
        size="compact"
        name="Bail rue des Acacias.pdf"
        style={{ width: "100%" }}
      />
      <FindingList
        label="Relevé dans le bail"
        current={place}
        onSelect={setPlace}
        findings={[
          { id: "rent", text: "Loyer de 1 800 € par mois", place: "Page 1" },
          { id: "notice", text: "Préavis de trois mois", place: "Page 3" },
        ]}
      />
    </div>
  );
}`,kinds:`import { useState } from "react";
import { FindingList } from "./ui/finding-list";

export function Kinds() {
  const [current, setCurrent] = useState<string>();
  return (
    <div style={{ width: 440 }}>
      <FindingList
        label="Relevé pendant l’appel"
        current={current}
        onSelect={setCurrent}
        findings={[
          {
            id: "light",
            kind: "Souhait",
            text: "Une pièce lumineuse pour deux bureaux",
            place: "01:12",
            plays: true,
          },
          {
            id: "budget",
            kind: "Contrainte",
            text: "1 900 € par mois maximum",
            place: "03:40",
            plays: true,
          },
          {
            id: "parking",
            kind: "En suspens",
            text: "Y a-t-il une place de parking ?",
            place: "05:05",
            plays: true,
            open: true,
          },
        ]}
      />
    </div>
  );
}`,plain:`import { FindingList } from "./ui/finding-list";

export function Plain() {
  return (
    <div style={{ width: 400 }}>
      <FindingList
        label="Relevé dans le bail"
        findings={[
          { id: "rent", text: "Loyer de 1 800 € par mois" },
          { id: "notice", text: "Préavis de trois mois" },
        ]}
      />
    </div>
  );
}`}};export{e as default};