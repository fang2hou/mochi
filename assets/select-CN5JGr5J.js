var e={texts:{basic:`Exemple de base`,placeholder:`Texte indicatif`,invalid:`Invalide`,disabled:`Désactivé`,tag:`Avec badge`,sizes:`Tailles`,views:{week:`Hebdomadaire`,month:`Mensuel`,quarter:`Trimestriel`,year:`Annuel`},period:`Période`,choosePeriod:`Choisir une période`,iconText:`Icône et description`,mine:`Moi uniquement`,mineNote:`Visible par vous seul`,team:`Membres de l’équipe`,teamNote:`Toute l’équipe peut modifier`,link:`Toute personne disposant du lien`,linkNote:`Consultable sans connexion`,scope:`Visibilité`,long:`Options longues`,minutes:`Compte rendu`,plan:`Proposition`,report:`Point hebdomadaire`,longReport:`Suivi trimestriel client : synthèse, décisions clés et actions à suivre`,template:`Modèle`,usual:`Par défaut`,groups:`Groupes`,zone:`Fuseau horaire`,asia:`Asie`,europe:`Europe`,america:`Amérique du Nord`,tokyo:`Tokyo, Osaka, Sapporo`,seoul:`Séoul`,shanghai:`Pékin, Shanghai, Hong Kong`,singapore:`Singapour, Kuala Lumpur`,london:`Londres, Dublin`,paris:`Paris, Berlin, Madrid`,newyork:`New York, Toronto`,losangeles:`Los Angeles, Vancouver`,many:`Liste défilante`,startTime:`Heure de début`,oclock:`:00`,scene:`Filtre à choix multiples`,sceneNote:`En sélection multiple, le menu reste ouvert pendant que l’on coche les options.`,filter:`Filtrer par type`,all:`Tous les types`,comma:`, `,document:`Documents`,event:`Événements`,note:`Notes`,noOptions:`Liste vide`,place:`Lieu`,choosePlace:`Choisir un lieu`,noPlace:`Aucun lieu disponible`,north:`Aile nord, 3e étage`,south:`Aile sud, 1er étage`,online:`En visio`,light:`Essentiel`,standard:`Standard`,enterprise:`Entreprise`,p3:`3`,p20:`20`,p100:`100`,unlimited:`Illimité`,perMonth:`Par mois`,price:`Tarif`,storage:`Stockage`,people:`Places`,nextBill:`Prochaine échéance`,prices:{light:`9 €`,standard:`24 €`,team:`79 €`,enterprise:`240 €`},compare:`Comparatif de forfaits`,compareNote:`Ajoutez des colonnes aux options pour aligner places, stockage et tarif.`,teamPlan:`Équipe`,contract:`Forfait`,basicNote:`Passez un tableau à options. Pour des groupes, choix multiples ou lignes dédiées, utilisez SelectItem.`},code:{basic:`import { useState } from "react";
import { Select } from "./ui/select";

export function Basic() {
  const rooms = [
    { value: "north", label: "Aile nord, 3e étage" },
    { value: "south", label: "Aile sud, 1er étage" },
    { value: "online", label: "En visio" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="Lieu"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,placeholder:`import { useState } from "react";
import { Select } from "./ui/select";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "Aile nord, 3e étage" },
    { value: "south", label: "Aile sud, 1er étage" },
    { value: "online", label: "En visio" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="Lieu"
        placeholder="Choisir un lieu"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,"no-options":`import { Select } from "./ui/select";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 240 }}>
      <Select
        label="Lieu"
        placeholder="Aucun lieu disponible"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,sizes:`import { useState } from "react";
import { Select } from "./ui/select";

export function Sizes() {
  const rooms = [
    { value: "north", label: "Aile nord, 3e étage" },
    { value: "south", label: "Aile sud, 1er étage" },
    { value: "online", label: "En visio" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Select
        size="large"
        label="Lieu"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="regular"
        label="Lieu"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="small"
        label="Lieu"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="compact"
        label="Lieu"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,invalid:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "Hebdomadaire", month: "Mensuel" }}>
      <SelectTrigger
        aria-label="Période"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="Choisir une période" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Hebdomadaire</SelectItem>
        <SelectItem value="month">Mensuel</SelectItem>
      </SelectContent>
    </Select>
  );
}`,disabled:`import { Select } from "./ui/select";

export function Disabled() {
  const rooms = [
    { value: "north", label: "Aile nord, 3e étage" },
    { value: "south", label: "Aile sud, 1er étage" },
    { value: "online", label: "En visio" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="Lieu"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,descriptions:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{
        private: "Moi uniquement",
        team: "Membres de l’équipe",
        public: "Toute personne disposant du lien",
      }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="Visibilité" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          value="private"
          icon={Lock}
          description="Visible par vous seul"
        >
          Moi uniquement
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="Toute l’équipe peut modifier"
        >
          Membres de l’équipe
        </SelectItem>
        <SelectItem
          value="public"
          icon={Globe}
          description="Consultable sans connexion"
          disabled
        >
          Toute personne disposant du lien
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,"with-tag":`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{
        minutes: "Compte rendu",
        plan: "Proposition",
        report: "Point hebdomadaire",
      }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="Modèle" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>Par défaut</Badge>}>
          Compte rendu
        </SelectItem>
        <SelectItem value="plan">Proposition</SelectItem>
        <SelectItem value="report">Point hebdomadaire</SelectItem>
      </SelectContent>
    </Select>
  );
}`,"long-option":`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "Point hebdomadaire",
        long: "Suivi trimestriel client : synthèse, décisions clés et actions à suivre",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="Modèle" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">Point hebdomadaire</SelectItem>
        <SelectItem value="long">
          Suivi trimestriel client : synthèse, décisions clés et actions à
          suivre
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,groups:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "Tokyo, Osaka, Sapporo",
        seoul: "Séoul",
        shanghai: "Pékin, Shanghai, Hong Kong",
        singapore: "Singapour, Kuala Lumpur",
        london: "Londres, Dublin",
        paris: "Paris, Berlin, Madrid",
        newyork: "New York, Toronto",
        losangeles: "Los Angeles, Vancouver",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="Fuseau horaire" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>Asie</SelectGroupLabel>
          <SelectItem value="tokyo">Tokyo, Osaka, Sapporo</SelectItem>
          <SelectItem value="seoul">Séoul</SelectItem>
          <SelectItem value="shanghai">Pékin, Shanghai, Hong Kong</SelectItem>
          <SelectItem value="singapore">Singapour, Kuala Lumpur</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>Europe</SelectGroupLabel>
          <SelectItem value="london">Londres, Dublin</SelectItem>
          <SelectItem value="paris">Paris, Berlin, Madrid</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>Amérique du Nord</SelectGroupLabel>
          <SelectItem value="newyork">New York, Toronto</SelectItem>
          <SelectItem value="losangeles">Los Angeles, Vancouver</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,"many-options":`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + ":00"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="Heure de début" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,multiple:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "Documents", event: "Événements", note: "Notes" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="Filtrer par type"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
            chosen.length === 0
              ? "Tous les types"
              : chosen.map((kind) => kinds[kind]).join(", ")
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="document" icon={FileText}>
          Documents
        </SelectItem>
        <SelectItem value="event" icon={Calendar}>
          Événements
        </SelectItem>
        <SelectItem value="note" icon={BookOpen}>
          Notes
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,plans:`import { useState } from "react";
import { Select } from "./ui/select";

export function Plans() {
  const plans = [
    { value: "light", label: "Essentiel", cells: ["9 €", "10 GB", "3"] },
    {
      value: "standard",
      label: "Standard",
      tag: "Par défaut",
      cells: ["24 €", "100 GB", "20"],
    },
    {
      value: "team",
      label: "Équipe",
      cells: ["79 €", "500 GB", "100"],
    },
    {
      value: "enterprise",
      label: "Entreprise",
      cells: ["240 €", "2 TB", "Illimité"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>Forfait</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          Prochaine échéance {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <Select
          label="Forfait"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "Par mois", names: ["Tarif", "Stockage", "Places"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`}};export{e as default};