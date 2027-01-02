var e={texts:{basic:`Une journée en déplacement`,basicNote:`Donnez seulement le début et la fin de chaque étape : les durées et les temps libres sont calculés.`,tight:`Correspondance trop courte`,tightNote:`En dessous de tightMinutes entre deux étapes, le trait s’affine et le warning de l’étape suivante s’affiche.`,choose:`Changer de train sur place`,chooseNote:`Le contenu passé dans children s’ouvre sous l’étape. Gardez le même id quand l’horaire change pour qu’elle se replace.`,nights:`Deux jours avec une nuit sur place`,nightsNote:`La prop opens prolonge la nuit d’un jour sur l’autre.`,day:`Mercredi 20 janvier`,nextDay:`Jeudi 21 janvier`,out:`Train pour Nantes`,outNote:`Sillon 822`,lateNote:`Sillon 826`,ride:`Tram jusqu’à Saveurs de l’Erdre`,meeting:`Réunion chez Saveurs de l’Erdre`,home:`Train pour Paris`,homeNote:`Sillon 875`,flight:`Vol pour Lyon`,flightNote:`Air Méridien 208, terminal 1`,connection:`Vol pour Bastia`,connectionNote:`Air Méridien 31, terminal 2`,warning:`Rien que pour changer de terminal, comptez 15 minutes à pied.`,other:`Voir les vols suivants`,trains:`Train pour Nantes`,earlier:`30 min plus tôt`,later:`30 min plus tard`,same:`Même prix`,price:`58 €`,hotel:`Maison Verrière`,hotelNote:`Petit-déjeuner inclus`,hotelPrice:`145 €`,checkout:`Départ de l’hôtel`},code:{"one-day":`import { Handshake, TrainFront, TramFront } from "lucide-react";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function OneDay() {
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: "Mercredi 20 janvier",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: wednesday + 9.5 * hour,
              end: wednesday + 12 * hour,
              title: "Train pour Nantes",
              note: "Sillon 822",
              price: "58 €",
            },
            {
              id: "ride",
              icon: TramFront,
              start: wednesday + 12 * hour,
              end: wednesday + 12.25 * hour,
              title: "Tram jusqu’à Saveurs de l’Erdre",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "Réunion chez Saveurs de l’Erdre",
              main: true,
            },
            {
              id: "home",
              icon: TrainFront,
              start: wednesday + 18.5 * hour,
              end: wednesday + 21 * hour,
              title: "Train pour Paris",
              note: "Sillon 875",
              price: "58 €",
            },
          ],
        },
      ]}
    />
  );
}`,"choose-in-place":`import { Handshake, TrainFront, TramFront } from "lucide-react";
import { useState } from "react";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function ChooseInPlace() {
  const [train, setTrain] = useState("late");
  const isLate = train === "late";
  const leaves = wednesday + (isLate ? 10 : 9.5) * hour;
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: "Mercredi 20 janvier",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: leaves,
              end: leaves + 2.5 * hour,
              title: "Train pour Nantes",
              note: isLate ? "Sillon 826" : "Sillon 822",
              price: "58 €",
              children: (
                <RadioGroup
                  aria-label="Train pour Nantes"
                  value={train}
                  onValueChange={setTrain}
                >
                  <RadioTile
                    value="early"
                    differences={["30 min plus tôt", "Même prix"]}
                  >
                    09:30
                  </RadioTile>
                  <RadioTile
                    value="late"
                    differences={["30 min plus tard", "Même prix"]}
                  >
                    10:00
                  </RadioTile>
                </RadioGroup>
              ),
            },
            {
              id: "ride",
              icon: TramFront,
              start: leaves + 2.5 * hour,
              end: leaves + 2.8 * hour,
              title: "Tram jusqu’à Saveurs de l’Erdre",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 15 * hour,
              title: "Réunion chez Saveurs de l’Erdre",
              main: true,
            },
          ],
        },
      ]}
    />
  );
}`,"tight-change":`import { Plane } from "lucide-react";
import { Button } from "./ui/button";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function TightChange() {
  return (
    <TripTimeline
      style={{ width: 360 }}
      tightMinutes={45}
      days={[
        {
          id: "wednesday",
          label: "Mercredi 20 janvier",
          start: wednesday + 8 * hour,
          stops: [
            {
              id: "flight",
              icon: Plane,
              start: wednesday + 8.25 * hour,
              end: wednesday + 9.75 * hour,
              title: "Vol pour Lyon",
              note: "Air Méridien 208, terminal 1",
            },
            {
              id: "connection",
              icon: Plane,
              start: wednesday + 10.25 * hour,
              end: wednesday + 12 * hour,
              title: "Vol pour Bastia",
              note: "Air Méridien 31, terminal 2",
              warning: (
                <>
                  Rien que pour changer de terminal, comptez 15 minutes à pied.
                  <Button tone="quiet" size="compact">
                    Voir les vols suivants
                  </Button>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}`,"over-night":`import { Handshake, Hotel, TrainFront } from "lucide-react";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const thursday = new Date(2027, 0, 21).getTime();

const hour = 3_600_000;

export function OverNight() {
  return (
    <TripTimeline
      style={{ width: 640 }}
      days={[
        {
          id: "wednesday",
          label: "Mercredi 20 janvier",
          start: wednesday + 13 * hour,
          stops: [
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "Réunion chez Saveurs de l’Erdre",
              main: true,
            },
            {
              id: "hotel",
              icon: Hotel,
              start: wednesday + 17 * hour,
              end: wednesday + 20 * hour,
              title: "Maison Verrière",
              note: "Petit-déjeuner inclus",
              price: "145 €",
              opens: "end",
            },
          ],
        },
        {
          id: "thursday",
          label: "Jeudi 21 janvier",
          start: thursday + 8 * hour,
          stops: [
            {
              id: "night",
              icon: Hotel,
              start: thursday + 8 * hour,
              end: thursday + 9.5 * hour,
              title: "Départ de l’hôtel",
              opens: "start",
            },
            {
              id: "home",
              icon: TrainFront,
              start: thursday + 10.5 * hour,
              end: thursday + 13 * hour,
              title: "Train pour Paris",
              note: "Sillon 875",
              price: "58 €",
            },
          ],
        },
      ]}
    />
  );
}`}};export{e as default};