var e={texts:{basic:`Trouver un créneau à plusieurs`,basicNote:`Cliquez, tracez une plage ou déplacez le créneau choisi : il se cale sur 15 minutes et se déplace aussi aux flèches.`,length:`Durée de la réunion`,lengthNote:`Seules les plages libres pendant toute la durée minutes restent ouvertes.`,zone:`Participant sur un autre fuseau`,zoneNote:`zone affiche une seconde colonne d’heures avec la nuit en sombre. Marquez les heures hors travail avec away.`,loading:`Pendant le chargement des agendas`,loadingNote:`Une personne en état loading n’est pas comptée tant que son agenda n’est pas chargé.`,read:`Lecture seule`,readNote:`Sans onValueChange, aucun créneau ne peut être sélectionné.`,minutes:`Durée`,half:`30 min`,hour:`1 h`,anna:`Sarah`,ben:`Thomas`,far:`Julien`,farPlace:`MTL`},code:{"for-several":`import { useState } from "react";
import { Availability } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ForSeveral() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "Sarah", busy: grace },
        { id: "daniel", name: "Thomas", busy: daniel },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,"by-length":`import { useState } from "react";
import { Availability } from "./ui/availability";
import { SegmentedControl } from "./ui/segmented-control";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ByLength() {
  const [minutes, setMinutes] = useState("60");
  const [range, setRange] = useState<TimeRange>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 520 }}>
      <SegmentedControl
        label="Durée"
        value={minutes}
        onValueChange={(next) => {
          setMinutes(next);
          setRange(undefined);
        }}
        options={[
          { value: "30", label: "30 min" },
          { value: "60", label: "1 h" },
        ]}
        style={{ justifySelf: "start" }}
      />
      <Availability
        days={days}
        to={17}
        people={[
          { id: "grace", name: "Sarah", busy: grace },
          { id: "daniel", name: "Thomas", busy: daniel },
        ]}
        minutes={Number(minutes)}
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}`,"another-zone":`import { useState } from "react";
import { Availability, type AvailabilityPerson } from "./ui/availability";
import { type TimeRange } from "./ui/time-slots";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function AnotherZone() {
  const [range, setRange] = useState<TimeRange>({
    start: tuesday + 16 * hour,
    end: tuesday + 17 * hour,
  });
  const people: readonly AvailabilityPerson[] = [
    { id: "grace", name: "Sarah", busy: grace },
    {
      id: "mateo",
      name: "Julien",
      busy: [
        { start: monday + 9 * hour, end: monday + 11 * hour, away: true },
        { start: tuesday + 9 * hour, end: tuesday + 11 * hour, away: true },
        { start: wednesday + 9 * hour, end: wednesday + 11 * hour, away: true },
        { start: monday + 16 * hour, end: monday + 17 * hour },
      ],
    },
  ];
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={people}
      zone={{ label: "MTL", offset: -180 }}
      proposals={[
        { start: tuesday + 16 * hour, end: tuesday + 17 * hour },
        { start: wednesday + 13 * hour, end: wednesday + 14 * hour },
      ]}
      value={range}
      onValueChange={setRange}
    />
  );
}`,loading:`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

export function Loading() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "Sarah", busy: grace },
        { id: "daniel", name: "Thomas", busy: [], loading: true },
      ]}
    />
  );
}`,"read-only":`import { Availability } from "./ui/availability";

const monday = new Date(2027, 0, 25).getTime();

const tuesday = new Date(2027, 0, 26).getTime();

const wednesday = new Date(2027, 0, 27).getTime();

const days = [monday, tuesday, wednesday];

const hour = 3_600_000;

const grace = [
  { start: monday + 9 * hour, end: monday + 11 * hour },
  { start: monday + 13 * hour, end: monday + 14.5 * hour },
  { start: tuesday + 10 * hour, end: tuesday + 12 * hour },
  { start: tuesday + 14.5 * hour, end: tuesday + 16 * hour },
  { start: wednesday + 9 * hour, end: wednesday + 10.5 * hour },
];

const daniel = [
  { start: monday + 10 * hour, end: monday + 13 * hour },
  { start: monday + 15 * hour, end: monday + 17 * hour },
  { start: tuesday + 9 * hour, end: tuesday + 11 * hour },
  { start: tuesday + 12.5 * hour, end: tuesday + 14.5 * hour },
  { start: wednesday + 12 * hour, end: wednesday + 16 * hour },
];

export function ReadOnly() {
  return (
    <Availability
      style={{ width: 520 }}
      days={days}
      to={17}
      people={[
        { id: "grace", name: "Sarah", busy: grace },
        { id: "daniel", name: "Thomas", busy: daniel },
      ]}
      value={{ start: wednesday + 10.5 * hour, end: wednesday + 12 * hour }}
    />
  );
}`}};export{e as default};