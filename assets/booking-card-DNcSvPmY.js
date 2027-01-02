var e={texts:{ticket:`Billet de train`,ticketNote:`from et to tracent le parcours. number et facts s’affichent sous la découpe, et la référence se copie en un clic.`,hotel:`Réservation d’hôtel`,held:`Pas encore réservé`,heldNote:`L’état held sert pour une option posée mais pas encore confirmée.`,cancelled:`Réservation annulée`,train:`Train pour Nantes`,date:`Mercredi 20 janvier`,from:`Paris`,to:`Nantes`,trainName:`Train`,trainValue:`Sillon 822`,seat:`Place`,seatValue:`Voiture 4, 12A`,price:`58 €`,number:`SL-48C7Q2`,house:`Maison Verrière`,nights:`Mercredi 20 janvier, 1 nuit`,guests:`Personnes`,guestsValue:`1 personne`,breakfast:`Petit-déjeuner`,breakfastValue:`Inclus`,housePrice:`145 €`,houseNumber:`MV-20714`},code:{ticket:`import { TrainFront } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Ticket() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={TrainFront}
      title="Train pour Nantes"
      note="Mercredi 20 janvier"
      from={{ time: "09:33", place: "Paris" }}
      to={{ time: "11:59", place: "Nantes" }}
      number="SL-48C7Q2"
      facts={[
        ["Train", "Sillon 822"],
        ["Place", "Voiture 4, 12A"],
      ]}
      price="58 €"
    />
  );
}`,stay:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Stay() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="Maison Verrière"
      note="Mercredi 20 janvier, 1 nuit"
      number="MV-20714"
      facts={[["Petit-déjeuner", "Inclus"]]}
      price="145 €"
    />
  );
}`,held:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Held() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="Maison Verrière"
      note="Mercredi 20 janvier, 1 nuit"
      state="held"
      facts={[["Personnes", "1 personne"]]}
      price="145 €"
    />
  );
}`,cancelled:`import { Hotel } from "lucide-react";
import { BookingCard } from "./ui/booking-card";

export function Cancelled() {
  return (
    <BookingCard
      style={{ width: 460 }}
      icon={Hotel}
      title="Maison Verrière"
      note="Mercredi 20 janvier, 1 nuit"
      state="cancelled"
      number="MV-20714"
      price="145 €"
    />
  );
}`}};export{e as default};