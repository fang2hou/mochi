var e={texts:{basic:`Exemple de base`,basicNote:``,sizes:`Tailles`,sizesNote:`Trois hauteurs disponibles : 40, 36 et 32 px.`,icons:`Avec icônes`,iconOnly:`Icônes seules`,shortNames:`Libellés courts`,shortIcons:`Repli en icônes`,shortening:`Repli automatique`,weekday:`Jour`,monday:`Lundi`,tuesday:`Mardi`,wednesday:`Mercredi`,mon:`Lun`,tue:`Mar`,wed:`Mer`,iconColors:`Icônes colorées`,app:`Outil`,docs:`Docs`,sheets:`Feuilles`,slides:`Diapos`,counts:`Avec compteurs`,loading:`Compteurs en chargement`,disabled:`Désactivé`,option:`Option désactivée`,fill:`Répartition sur toute la largeur`,scene:`Filtrer une liste`,period:`Période`,day:`Jour`,week:`Semaine`,month:`Mois`,quarter:`Trimestre`,view:`Affichage`,list:`Liste`,grid:`Cartes`,board:`Tableau`,state:`Statut`,filter:`Filtrer par statut`,all:`Tout`,open:`À venir`,done:`Terminé`,m1:`Point trimestriel`,m2:`Lancement de la V2`,m3:`Débrief candidat`,room:`Adaptation à l’espace disponible`,roomNote:`Avec shorten="auto", tous les libellés se réduisent en icônes d’un coup dès que le reste du contenu laisse trop peu d’espace.`,projects:`Projets`,search:`Rechercher des projets`,closeSearch:`Fermer la recherche`},code:{basic:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="Période"
      options={[
        { value: "day", label: "Jour" },
        { value: "week", label: "Semaine" },
        { value: "month", label: "Mois" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,"with-icons":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="Affichage"
      options={[
        { value: "list", label: "Liste", icon: List },
        { value: "grid", label: "Cartes", icon: LayoutGrid },
        { value: "board", label: "Tableau", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"icon-only":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="Affichage"
      options={[
        { value: "list", label: "Liste", icon: List },
        { value: "grid", label: "Cartes", icon: LayoutGrid },
        { value: "board", label: "Tableau", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"icon-colors":`import { FileText, Presentation, Table2 } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconColors() {
  const [app, setApp] = useState("docs");
  return (
    <SegmentedControl
      label="Outil"
      options={[
        {
          value: "docs",
          label: "Docs",
          icon: FileText,
          iconColor: "#2f80ed",
        },
        {
          value: "sheets",
          label: "Feuilles",
          icon: Table2,
          iconColor: "#1f9d61",
        },
        {
          value: "slides",
          label: "Diapos",
          icon: Presentation,
          iconColor: "#f2994a",
        },
      ]}
      value={app}
      onValueChange={setApp}
    />
  );
}`,"short-names":`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortNames() {
  const [day, setDay] = useState("monday");
  return (
    <SegmentedControl
      shorten="all"
      label="Jour"
      options={[
        { value: "monday", label: "Lundi", short: "Lun" },
        { value: "tuesday", label: "Mardi", short: "Mar" },
        { value: "wednesday", label: "Mercredi", short: "Mer" },
      ]}
      value={day}
      onValueChange={setDay}
    />
  );
}`,"short-icons":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      shorten="others"
      widths="own"
      label="Affichage"
      options={[
        { value: "list", label: "Liste", short: List },
        { value: "grid", label: "Cartes", short: LayoutGrid },
        { value: "board", label: "Tableau", short: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"beside-content":`import { Columns3, LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { SearchField } from "./ui/search-field";
import { SegmentedControl } from "./ui/segmented-control";

export function BesideContent() {
  const [view, setView] = useState("list");
  const [searching, setSearching] = useState(false);
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (searching) field.current?.querySelector("input")?.focus();
  }, [searching]);
  return (
    <ResizableFrame
      defaultSize={{ width: 440 }}
      minSize={{ width: 280 }}
      style={{ padding: "var(--space-8)" }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <strong
          style={{
            flex: "none",
            maxWidth: searching ? 0 : 120,
            marginInlineEnd: "auto",
            overflow: "clip",
            whiteSpace: "nowrap",
            opacity: searching ? 0 : 1,
            transition:
              "max-width var(--duration-screen) var(--ease-move), opacity var(--fade-out)",
          }}
        >
          Projets
        </strong>
        <div
          ref={field}
          inert={!searching}
          style={{
            flex: searching ? "0 1 240px" : "0 1 0px",
            minWidth: 0,
            overflow: "clip",
            overflowClipMargin: 4,
            opacity: searching ? 1 : 0,
            transition:
              "flex-basis var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
          }}
        >
          <SearchField
            size="regular"
            label="Rechercher des projets"
            placeholder="Rechercher des projets"
          />
        </div>
        <IconButton
          label={searching ? "Fermer la recherche" : "Rechercher des projets"}
          aria-expanded={searching}
          style={{ marginInline: "var(--group-gap)" }}
          onClick={() => setSearching(!searching)}
        >
          <Icon icon={searching ? X : Search} />
        </IconButton>
        <SegmentedControl
          shorten="auto"
          label="Affichage"
          options={[
            { value: "list", label: "Liste", short: List },
            { value: "grid", label: "Cartes", short: LayoutGrid },
            { value: "board", label: "Tableau", short: Columns3 },
          ]}
          value={view}
          onValueChange={setView}
        />
      </div>
    </ResizableFrame>
  );
}`,shortening:`import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Shortening() {
  const [day, setDay] = useState("monday");
  const options = [
    { value: "monday", label: "Lundi", short: "Lun" },
    { value: "tuesday", label: "Mardi", short: "Mar" },
    { value: "wednesday", label: "Mercredi", short: "Mer" },
  ];
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 160 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <SegmentedControl
          shorten="never"
          label="Jour"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="auto"
          label="Jour"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="others"
          label="Jour"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="all"
          label="Jour"
          options={options}
          value={day}
          onValueChange={setDay}
        />
      </div>
    </ResizableFrame>
  );
}`,counts:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="Statut"
      options={[
        { value: "all", label: "Tout", count: 24 },
        { value: "open", label: "À venir", count: 6 },
        { value: "done", label: "Terminé", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,sizes:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "Jour" },
    { value: "week", label: "Semaine" },
    { value: "month", label: "Mois" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="Période"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="Période"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="Période"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,loading:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="Statut"
      options={[
        { value: "all", label: "Tout", count: "loading" },
        { value: "open", label: "À venir", count: "loading" },
        { value: "done", label: "Terminé", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,disabled:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="Période"
      options={[
        { value: "day", label: "Jour" },
        { value: "week", label: "Semaine" },
        { value: "month", label: "Mois" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`,"disabled-option":`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="Période"
      options={[
        { value: "day", label: "Jour" },
        { value: "week", label: "Semaine" },
        { value: "month", label: "Mois", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,fill:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
  const [period, setPeriod] = useState("week");
  return (
    <div style={{ width: 420 }}>
      <SegmentedControl
        fill
        label="Période"
        options={[
          { value: "day", label: "Jour" },
          { value: "week", label: "Semaine" },
          { value: "month", label: "Mois" },
          { value: "quarter", label: "Trimestre" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,filtering:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "Point trimestriel", state: "done" },
    { title: "Lancement de la V2", state: "open" },
    { title: "Débrief candidat", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="Filtrer par statut"
        options={[
          { value: "all", label: "Tout", count: 24 },
          { value: "open", label: "À venir", count: 6 },
          { value: "done", label: "Terminé", count: 18 },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ul
        style={{
          height: 108,
          margin: 0,
          padding: "0 var(--space-6)",
          lineHeight: "36px",
          listStyle: "none",
        }}
      >
        {meetings
          .filter((meeting) => state === "all" || meeting.state === state)
          .map((meeting) => (
            <li key={meeting.title}>{meeting.title}</li>
          ))}
      </ul>
    </div>
  );
}`}};export{e as default};