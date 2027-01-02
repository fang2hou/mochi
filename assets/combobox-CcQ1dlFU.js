var e={texts:{adding:`Ajout de nouvelles entrées`,addingNote:`Collez plusieurs adresses en une fois, séparées par des virgules ou des retours à la ligne.`,inviteTo:`Inviter au projet`,nameOrMail:`Nom ou adresse e-mail`,cities:[`Angers`,`Bordeaux`,`Brest`,`Caen`,`Dijon`,`Grenoble`,`Lille`,`Lyon`,`Marseille`,`Montpellier`,`Nantes`,`Nice`,`Paris`,`Rennes`,`Strasbourg`,`Toulouse`],typing:`Filtrage à la saisie`,typingNote:`En cours de composition IME, Entrée valide les caractères saisis sans choisir d’option.`,chosen:`Valeur par défaut`,disabled:`Désactivé`,city:`Ville`,enterCity:`Choisir une ville`,inside:`Recherche dans le menu`,insideNote:`Le déclencheur reprend l’aspect d’une liste déroulante et place le champ de recherche dans le menu.`,owner:`Responsable`,chooseOwner:`Choisir un responsable`,byName:`Rechercher par nom`,none:`Aucun résultat`,invite:`Inviter un membre`,scene:`Sélection multiple en chips`,sceneNote:`Retour arrière retire le dernier chip ; les flèches déplacent le focus d’un chip à l’autre.`,guests:`Participants`,addGuest:`Ajouter un participant`,sendTo:e=>e>1?`${e} personnes seront invitées`:`${e} personne sera invitée`,sato:`Claire Moreau`,suzuki:`Thomas Laurent`,takahashi:`Inès Bernard`,tanaka:`Lucas Petit`,ito:`Aminata Diallo`,watanabe:`Julien Garnier`,sales:`Commercial`,dev:`Technique`,design:`Design`,hr:`RH`},code:{basic:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
        "Angers",
        "Bordeaux",
        "Brest",
        "Caen",
        "Dijon",
        "Grenoble",
        "Lille",
        "Lyon",
        "Marseille",
        "Montpellier",
        "Nantes",
        "Nice",
        "Paris",
        "Rennes",
        "Strasbourg",
        "Toulouse",
      ]}
    >
      <ComboboxInput
        placeholder="Choisir une ville"
        aria-label="Ville"
        style={{ width: 260 }}
      />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,chosen:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
        "Angers",
        "Bordeaux",
        "Brest",
        "Caen",
        "Dijon",
        "Grenoble",
        "Lille",
        "Lyon",
        "Marseille",
        "Montpellier",
        "Nantes",
        "Nice",
        "Paris",
        "Rennes",
        "Strasbourg",
        "Toulouse",
      ]}
      defaultValue="Dijon"
    >
      <ComboboxInput aria-label="Ville" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,disabled:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
        "Angers",
        "Bordeaux",
        "Brest",
        "Caen",
        "Dijon",
        "Grenoble",
        "Lille",
        "Lyon",
        "Marseille",
        "Montpellier",
        "Nantes",
        "Nice",
        "Paris",
        "Rennes",
        "Strasbourg",
        "Toulouse",
      ]}
      defaultValue="Montpellier"
      disabled
    >
      <ComboboxInput aria-label="Ville" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,owner:`import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "./ui/combobox";
import { Icon } from "./ui/icon";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team?: string;
};

export function Owner() {
  const people: readonly Person[] = [
    { value: "sato", label: "Claire Moreau", team: "Commercial" },
    { value: "suzuki", label: "Thomas Laurent", team: "Technique" },
    { value: "takahashi", label: "Inès Bernard", team: "Design" },
    { value: "tanaka", label: "Lucas Petit", team: "Technique" },
    { value: "ito", label: "Aminata Diallo", team: "RH" },
    { value: "watanabe", label: "Julien Garnier", team: "Commercial" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="Responsable" style={{ width: 260 }}>
        <ComboboxValue placeholder="Choisir un responsable" />
      </ComboboxTrigger>
      <ComboboxContent
        search="Rechercher par nom"
        empty="Aucun résultat"
        footer={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            Inviter un membre
          </Button>
        }
      >
        {(person: Person) => (
          <ComboboxItem
            key={person.value}
            value={person}
            description={person.team}
          >
            {person.label}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,guests:`import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team?: string;
};

export function Guests() {
  const people: readonly Person[] = [
    { value: "sato", label: "Claire Moreau", team: "Commercial" },
    { value: "suzuki", label: "Thomas Laurent", team: "Technique" },
    { value: "takahashi", label: "Inès Bernard", team: "Design" },
    { value: "tanaka", label: "Lucas Petit", team: "Technique" },
    { value: "ito", label: "Aminata Diallo", team: "RH" },
    { value: "watanabe", label: "Julien Garnier", team: "Commercial" },
  ];
  const [guests, setGuests] = useState<Person[]>(people.slice(0, 2));
  return (
    <div style={{ width: 440 }}>
      <Combobox
        multiple
        items={people}
        value={guests}
        onValueChange={setGuests}
      >
        <ComboboxChips<Person>
          aria-label="Participants"
          placeholder="Ajouter un participant"
        >
          {(chosen) =>
            chosen.map((person) => (
              <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
            ))
          }
        </ComboboxChips>
        <ComboboxContent>
          {(person: Person) => (
            <ComboboxItem
              key={person.value}
              value={person}
              description={person.team}
            >
              {person.label}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
      <p
        style={{
          margin: "var(--space-4) var(--space-6) 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      >
        {guests.length > 1
          ? \`\${guests.length} personnes seront invit\\xE9es\`
          : \`\${guests.length} personne sera invit\\xE9e\`}
      </p>
    </div>
  );
}`,invite:`import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";
import { Field, FieldLabel } from "./ui/field";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team?: string;
};

export function Invite() {
  const people: readonly Person[] = [
    { value: "sato", label: "Claire Moreau", team: "Commercial" },
    { value: "suzuki", label: "Thomas Laurent", team: "Technique" },
    { value: "takahashi", label: "Inès Bernard", team: "Design" },
    { value: "tanaka", label: "Lucas Petit", team: "Technique" },
  ];
  const [invited, setInvited] = useState<Person[]>([
    { value: "sato", label: "Claire Moreau", team: "Commercial" },
    { value: "studio@example.com", label: "studio@example.com" },
  ]);
  return (
    <Field style={{ width: 440 }}>
      <FieldLabel>Inviter au projet</FieldLabel>
      <Combobox
        multiple
        items={people}
        value={invited}
        onValueChange={setInvited}
        create={(typed) =>
          /^\\S+@\\S+\\.\\S+$/.test(typed)
            ? { value: typed, label: typed }
            : undefined
        }
      >
        <ComboboxChips<Person> placeholder="Nom ou adresse e-mail">
          {(chosen) =>
            chosen.map((person) => (
              <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
            ))
          }
        </ComboboxChips>
        <ComboboxContent>
          {(person: Person) => (
            <ComboboxItem
              key={person.value}
              value={person}
              description={person.team}
            >
              {person.label}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}`}};export{e as default};