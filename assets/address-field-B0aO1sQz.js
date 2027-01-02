var e={texts:{basic:`Adresse au Japon`,basicNote:`Saisissez un code comme 150-0001 ou choisissez les lieux par leur nom ; le numéro s’écrit juste après le quartier, sur la même ligne.`,china:`Adresse en Chine continentale`,chinaNote:`Aucun code postal n’est demandé par défaut ; le pinyin et les initiales comme «\xA0hangzhou\xA0» ou «\xA0hz\xA0» permettent de trouver un lieu.`,several:`Un code postal partagé par plusieurs quartiers`,severalHint:`Essayez 452-0961`,severalCodes:`Un quartier avec plusieurs codes postaux`,severalCodesHint:`Choisissez successivement 北海道, 札幌市, 中央区, 大通西`,offices:`Codes des grands immeubles et établissements`,officesHint:`Essayez 106-6101`,filled:`Avec une valeur`,filledNote:`Cliquez sur un lieu choisi pour revenir à son niveau ; si le code postal et les lieux ne correspondent plus, un clic suffit pour les accorder.`,invalid:`Invalide`,missing:`L’adresse est requise`,disabled:`Désactivé`,sizes:`Tailles`,parts:`Disposition libre des champs`,partsNote:`À l’intérieur d’Address, le code postal, la ligne d’adresse et le bâtiment peuvent être disposés librement.`,placesOnly:`Lieux sans numéro`,area:`Zone de livraison`,codeOnly:`Code postal seul`,service:`Connexion à votre propre service`,serviceNote:`Passez des fonctions renvoyant les sous-lieux d’un chemin, les lieux d’un code postal et, en option, des résultats de recherche.`,scene:`Formulaire de livraison`,recipient:`Nom du destinataire`,person:`Camille Laurent`,deliverTo:`Adresse de livraison`,noAddress:`Aucune adresse saisie`,letter:`Aperçu sur l’enveloppe`,save:`Enregistrer l’adresse`,advice:`Bonnes pratiques`,adviceDo:`Demandez d’abord le code postal, puis laissez saisir l’adresse sur une seule ligne jusqu’au numéro.`,adviceDont:`Ne séparez pas l’adresse en listes déroulantes pour la préfecture, la ville et le quartier avec un champ à part pour le numéro.`,prefecture:`Préfecture`,city:`Ville ou arrondissement`,town:`Quartier`,adviceDoCode:`Acceptez le code postal dans un seul champ, avec ou sans tiret, en chiffres demi-chasse ou pleine chasse, et lancez la recherche aussitôt.`,codeHint:`Exemple : 150-0001`,adviceDontCode:`Ne coupez pas le code postal en deux champs et n’imposez pas de cliquer en plus sur un bouton de recherche.`,code:`Code postal`,lookUp:`Rechercher l’adresse`},code:{basic:`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Basic() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={inJapan} />
    </Form>
  );
}`,"in-china":`import { china } from "./ui/address-china";
import { AddressField } from "./ui/address-field";
import { type AddressEntry, addressList } from "./ui/address-list";
import { Form } from "./ui/form";

const inChina = addressList(
  china,
  async () => {
    const answer = await fetch("addresses/china.json");
    return answer.json() as Promise<readonly AddressEntry[]>;
  },
  { hasPostalCodes: false },
);

export function InChina() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={china} source={inChina} />
    </Form>
  );
}`,"several-places":`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function SeveralPlaces() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        postalCodeDescription="Essayez 452-0961"
      />
    </Form>
  );
}`,"several-codes":`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function SeveralCodes() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        description="Choisissez successivement 北海道, 札幌市, 中央区, 大通西"
      />
    </Form>
  );
}`,offices:`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Offices() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        country={japan}
        source={inJapan}
        postalCodeDescription="Essayez 106-6101"
      />
    </Form>
  );
}`,filled:`import { type AddressValue } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

const office: AddressValue = {
  postalCode: "150-0001",
  path: [
    { name: "東京都" },
    { name: "渋谷区" },
    { name: "神宮前", isLast: true },
  ],
  street: "1-2-3",
  building: "青葉ビル 4階",
};

export function Filled() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={inJapan} defaultValue={office} />
    </Form>
  );
}`,invalid:`import { useState } from "react";
import { emptyAddress } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Invalid() {
  const [address, setAddress] = useState(emptyAddress);
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        required
        country={japan}
        source={inJapan}
        value={address}
        onValueChange={setAddress}
        error={address.path.length === 0 ? "L’adresse est requise" : undefined}
      />
    </Form>
  );
}`,disabled:`import { type AddressValue } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

const office: AddressValue = {
  postalCode: "150-0001",
  path: [
    { name: "東京都" },
    { name: "渋谷区" },
    { name: "神宮前", isLast: true },
  ],
  street: "1-2-3",
  building: "青葉ビル 4階",
};

export function Disabled() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField
        disabled
        country={japan}
        source={inJapan}
        defaultValue={office}
      />
    </Form>
  );
}`,sizes:`import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Sizes() {
  return (
    <Form style={{ width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <AddressField
          size="large"
          country={japan}
          source={inJapan}
          style={{ width: 280 }}
        />
        <AddressField
          size="regular"
          country={japan}
          source={inJapan}
          style={{ width: 280 }}
        />
      </div>
    </Form>
  );
}`,"own-layout":`import { AddressBuilding } from "./ui/address-building";
import { china } from "./ui/address-china";
import { type AddressEntry, addressList } from "./ui/address-list";
import { AddressPlaces } from "./ui/address-places";
import { AddressPostalCode } from "./ui/address-postal-code";
import { Address } from "./ui/address-root";
import { Form } from "./ui/form";

const inChina = addressList(
  china,
  async () => {
    const answer = await fetch("addresses/china.json");
    return answer.json() as Promise<readonly AddressEntry[]>;
  },
  { hasPostalCodes: false },
);

export function OwnLayout() {
  return (
    <Form style={{ width: 440 }}>
      <Address country={china} source={inChina}>
        <AddressPlaces />
        <AddressBuilding />
        <AddressPostalCode />
      </Address>
    </Form>
  );
}`,"places-only":`import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { AddressPlaces } from "./ui/address-places";
import { Address } from "./ui/address-root";
import { Form } from "./ui/form";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function PlacesOnly() {
  return (
    <Form style={{ width: 440 }}>
      <Address country={japan} source={inJapan}>
        <AddressPlaces label="Zone de livraison" number={false} />
      </Address>
    </Form>
  );
}`,"code-only":`import { Form } from "./ui/form";
import { PostalCodeField } from "./ui/postal-code-field";

const nothing = () => undefined;

export function CodeOnly() {
  return (
    <Form onFormSubmit={nothing}>
      <PostalCodeField />
    </Form>
  );
}`,"own-service":`import { type AddressPlace, type AddressSource } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { japan } from "./ui/address-japan";
import { Form } from "./ui/form";

const known: Readonly<Record<string, readonly AddressPlace[]>> = {
  "": [{ name: "東京都", reading: "とうきょうと", id: "13" }],
  "13": [{ name: "渋谷区", reading: "しぶやく", id: "13113" }],
  "13113": [
    { name: "神宮前", reading: "じんぐうまえ", postalCode: "1500001" },
    { name: "神南", reading: "じんなん", postalCode: "1500041" },
  ],
};

const service: AddressSource = {
  children: (path) => Promise.resolve(known[path.at(-1)?.id ?? ""] ?? []),
  lookUp: (code) => {
    const town = known["13113"]?.find(({ postalCode }) => postalCode === code);
    return Promise.resolve(
      town === undefined
        ? []
        : [{ path: [{ name: "東京都" }, { name: "渋谷区" }, town] }],
    );
  },
};

export function OwnService() {
  return (
    <Form style={{ width: 440 }}>
      <AddressField country={japan} source={service} />
    </Form>
  );
}`,delivery:`import { useState } from "react";
import { addressLines, emptyAddress } from "./ui/address";
import { AddressField } from "./ui/address-field";
import { addressFiles } from "./ui/address-files";
import { japan } from "./ui/address-japan";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const inJapan = addressFiles(japan, async (name) => {
  const answer = await fetch(\`addresses/japan/\${name}.json\`);
  if (!answer.ok) throw new Error(answer.statusText);
  return answer.json();
});

export function Delivery() {
  const [name, setName] = useState("Camille Laurent");
  const [address, setAddress] = useState(emptyAddress);
  const lines = addressLines(japan, address);
  return (
    <Form
      onFormSubmit={() => new Promise((done) => setTimeout(done, 700))}
      style={{ width: 440 }}
    >
      <div style={{ display: "grid", gap: 36 }}>
        <Field>
          <FieldLabel>Nom du destinataire</FieldLabel>
          <Input
            autoComplete="shipping name"
            value={name}
            onValueChange={setName}
          />
        </Field>
        <AddressField
          label="Adresse de livraison"
          country={japan}
          source={inJapan}
          value={address}
          onValueChange={setAddress}
          autoComplete="shipping"
        />
        <div style={{ display: "grid", gap: "var(--space-2)", minHeight: 118 }}>
          <span
            className="ui-label"
            style={{
              color: "var(--color-text-2)",
              fontSize: "var(--text-label)",
            }}
          >
            Aperçu sur l’enveloppe
          </span>
          {lines.length === 0 ? (
            <span style={{ color: "var(--color-text-3)" }}>
              Aucune adresse saisie
            </span>
          ) : (
            [...lines, name].map((line) => (
              <span key={line} lang="ja">
                {line}
              </span>
            ))
          )}
        </div>
        <FormSubmit
          disabled={address.street === ""}
          style={{ justifySelf: "end" }}
        >
          Enregistrer l’adresse
        </FormSubmit>
      </div>
    </Form>
  );
}`}};export{e as default};