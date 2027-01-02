var e={texts:{till:`En caisse`,tillNote:`Passez une prop value à chaque carte. Escape ou un second appui la range, et l’écran reste allumé tant qu’un code est affiché.`,programs:`Programmes de points japonais`,programsNote:`Les logos viennent de point-marks. Les cartes restent sobres car le visuel des vraies cartes est protégé.`,one:`Carte seule`,oneNote:`defaultOpen affiche le code dès l’ouverture. Un appui sur le numéro le copie.`,levels:`Statut et progression`,stamps:`Carte à tampons`,formats:`Code-barres ou QR code`,formatsNote:`Le code-barres utilise le format Code 128 et n’accepte que les lettres latines et les chiffres.`,codeNote:`Code distinct du numéro`,codeNoteNote:`code définit la valeur scannée, number le numéro affiché et copié.`,advice:`Garder la carte visible`,adviceDo:`En caisse, on reconnaît tout de suite la carte et on scanne le code juste à côté.`,adviceDont:`Un numéro seul oblige à le saisir à la main.`,link:`Associer une carte`,addStamp:`Ajouter un tampon`,newCard:`Nouvelle carte`,codeChanges:`Change toutes les 5 minutes`,market:`Valprix`,marketNote:`100 pts expirent le 31 janvier`,drug:`Espace Para`,drugNote:`5 € de remise dès 200 points`,cinema:`Cinémas Courval`,cinemaLabel:`Places restantes`,cinemaUnit:`places`,cinemaNote:`Valable jusqu'au 31 mars 2027`,bakery:`Maison Tessier`,bakeryNote:`1 pain offert pour 10 tampons`,bakeryReady:`Le prochain pain est offert`,airline:`Fréquence Air`,airlineLabel:`Miles qualifiants`,airlineLevel:`Argent`,airlineNext:`Or`,airlineLeft:`11 800 miles`,studio:`L'Atelier Yoga`,studioLabel:`Cours restants`,studioUnit:`cours`,studioNote:`Valable jusqu'au 30 avril 2027`,coffee:`La Brûlerie`,coffeeLabel:`Solde`,coffeeNote:`10e café offert avec la carte`,prepaid:`Entrées et solde prépayé`,backgrounds:`Arrière-plans`,backgroundsNote:`background accepte un CardPattern, un élément ou l'URL d'une image. Le logo reste alors petit.`,picture:`Image personnalisée`,pictureNote:`L'image est atténuée sous le texte pour que tout reste lisible.`,numberOnly:`Numéro de carte`,country:`FR`,currency:`EUR`,marketNumber:`2913048572164`,points:640,worth:6.4,drugNumber:`2907518630942`,drugPoints:185,drugWorth:0,cinemaNumber:`2928604173501`,cinemaCount:3,visits:6,coffeeNumber:`2904197368258`,stored:18.4},code:{"at-the-till":`import {
  Clapperboard,
  Coffee,
  Croissant,
  Link,
  Pill,
  ShoppingBasket,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";
import { CardWallet } from "./ui/till-card";

export function AtTheTill() {
  const [card, setCard] = useState<string>();
  const country: string = "FR";
  return (
    <CardWallet
      value={card}
      onValueChange={setCard}
      style={{ width: 360 }}
      action={
        <Button tone="plain" leading={<Icon icon={Link} size={16} />}>
          Associer une carte
        </Button>
      }
    >
      <MemberCard
        value="market"
        name="Valprix"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2913048572164"
        points={640}
        worth={6.4}
        currency="EUR"
        note="100 pts expirent le 31 janvier"
      />
      <MemberCard
        value="drug"
        name="Espace Para"
        mark={<Icon icon={country === "CN" ? Coffee : Pill} size={24} />}
        color="var(--color-ai)"
        number="2907518630942"
        points={185}
        {...(0 > 0 && { worth: 0 })}
        currency="EUR"
        note="5 € de remise dès 200 points"
      />
      <MemberCard
        value="cinema"
        name="Cinémas Courval"
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number="2928604173501"
        points={3}
        pointsLabel="Places restantes"
        unit="places"
        note="Valable jusqu'au 31 mars 2027"
      />
      <MemberCard
        value="bakery"
        name="Maison Tessier"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got: 7, of: 10 }}
        note="1 pain offert pour 10 tampons"
      />
    </CardWallet>
  );
}`,"japanese-programs":`import { MemberCard } from "./ui/member-card";
import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "./ui/point-marks";
import { CardWallet } from "./ui/till-card";

export function JapanesePrograms() {
  return (
    <CardWallet style={{ width: 360 }} defaultValue="ponta">
      <MemberCard
        value="ponta"
        name="Ponta"
        wordmark={<PontaMark form="full" />}
        number="290071385642017"
        points={1240}
      />
      <MemberCard
        value="d-point"
        name="dポイント"
        mark={<DPointMark />}
        number="290346918250734"
        points={386}
      />
      <MemberCard
        value="rakuten"
        name="楽天ポイント"
        mark={<RakutenPointMark />}
        number="2905681730294715"
        points={2050}
      />
      <MemberCard
        value="v-point"
        name="Vポイント"
        mark={<VPointMark />}
        number="2908317640592836"
        points={92}
      />
    </CardWallet>
  );
}`,"one-card":`import { ShoppingBasket } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function OneCard() {
  return (
    <MemberCard
      defaultOpen
      name="Valprix"
      mark={<Icon icon={ShoppingBasket} size={24} />}
      color="var(--color-success)"
      number="2913048572164"
      points={640}
      worth={6.4}
      currency="EUR"
      note="100 pts expirent le 31 janvier"
      style={{ width: 360 }}
    />
  );
}`,level:`import { Plane } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function Level() {
  return (
    <MemberCard
      name="Fréquence Air"
      mark={<Icon icon={Plane} size={24} />}
      level="Argent"
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel="Miles qualifiants"
      next={{ name: "Or", left: "11 800 miles", share: 0.764 }}
      style={{ width: 360 }}
    />
  );
}`,"visits-and-balance":`import { Coffee, Dumbbell, Scissors } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";
import { CardWallet } from "./ui/till-card";

export function VisitsAndBalance() {
  const country: string = "FR";
  return (
    <CardWallet defaultValue="studio" style={{ width: 360 }}>
      <MemberCard
        value="studio"
        name="L'Atelier Yoga"
        mark={<Icon icon={country === "JP" ? Scissors : Dumbbell} size={24} />}
        color="var(--color-series-5)"
        format="qr"
        number="29160483"
        points={6}
        pointsLabel="Cours restants"
        unit="cours"
        note="Valable jusqu'au 30 avril 2027"
      />
      <MemberCard
        value="coffee"
        name="La Brûlerie"
        mark={<Icon icon={country === "CN" ? Scissors : Coffee} size={24} />}
        color="var(--color-warning)"
        number="2904197368258"
        balance={18.4}
        currency="EUR"
        pointsLabel="Solde"
        note="10e café offert avec la carte"
      />
    </CardWallet>
  );
}`,stamps:`import { Croissant } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function Stamps() {
  const [got, setGot] = useState(7);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 360,
      }}
    >
      <Button tone="ghost" onClick={() => setGot(got === 10 ? 0 : got + 1)}>
        {got === 10 ? "Nouvelle carte" : "Ajouter un tampon"}
      </Button>
      <MemberCard
        name="Maison Tessier"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got, of: 10 }}
        note={
          got === 10
            ? "Le prochain pain est offert"
            : "1 pain offert pour 10 tampons"
        }
      />
    </div>
  );
}`,backgrounds:`import {
  Clapperboard,
  Coffee,
  Croissant,
  Plane,
  ShoppingBasket,
} from "lucide-react";
import { CardPattern } from "./ui/card-pattern";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function Backgrounds() {
  const country: string = "FR";
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        alignItems: "start",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <MemberCard
        background={<CardPattern kind="beans" />}
        name={country === "CN" ? "Espace Para" : "La Brûlerie"}
        mark={<Icon icon={Coffee} size={24} />}
        color="var(--color-warning)"
        number={country === "CN" ? "2907518630942" : "2904197368258"}
        points={country === "CN" ? 185 : 12}
      />
      <MemberCard
        background={<CardPattern kind="leaves" />}
        name="Valprix"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2913048572164"
        points={640}
        worth={6.4}
        currency="EUR"
      />
      <MemberCard
        background={<CardPattern kind="waves" />}
        name="Fréquence Air"
        mark={<Icon icon={Plane} size={24} />}
        level="Argent"
        color="var(--color-series-4)"
        number="290481736"
        groups={[3, 3, 3]}
        points={38_200}
        pointsLabel="Miles qualifiants"
      />
      <MemberCard
        background={<CardPattern kind="seats" />}
        name="Cinémas Courval"
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number="2928604173501"
        points={3}
        pointsLabel="Places restantes"
        unit="places"
      />
      <MemberCard
        background={<CardPattern kind="sweets" />}
        name="Maison Tessier"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        note="Le prochain pain est offert"
      />
    </div>
  );
}`,"own-picture":`import { Plane } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 856 540"><path fill="skyblue" d="M0 0h856v540H0z"/><circle cx="668" cy="150" r="58" fill="lemonchiffon"/><path fill="steelblue" d="M300 400 520 170l90 96 74-70 172 190v154H300z"/><path fill="seagreen" d="M0 430q220-130 440-30t416-40v180H0z"/><path fill="darkgreen" d="M0 500q260-90 500-20t356-30v90H0z"/></svg>',
)}\`;

export function OwnPicture() {
  return (
    <MemberCard
      background={picture}
      name="Fréquence Air"
      mark={<Icon icon={Plane} size={24} />}
      level="Argent"
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel="Miles qualifiants"
      next={{ name: "Or", left: "11 800 miles", share: 0.764 }}
      style={{ width: 360 }}
    />
  );
}`,"code-format":`import { ShoppingBasket } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function CodeFormat() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberCard
        format="bar"
        defaultOpen
        name="Valprix"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2913048572164"
        points={640}
      />
      <MemberCard
        format="qr"
        defaultOpen
        name="Valprix"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2913048572164"
        points={640}
      />
    </div>
  );
}`,"code-note":`import { Clapperboard } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function CodeNote() {
  return (
    <MemberCard
      defaultOpen
      name="Cinémas Courval"
      mark={<Icon icon={Clapperboard} size={24} />}
      color="var(--color-danger)"
      number="2928604173501"
      code={\`M\${"2928604173501"}7340\`}
      codeNote="Change toutes les 5 minutes"
      points={3}
      pointsLabel="Places restantes"
      unit="places"
      style={{ width: 360 }}
    />
  );
}`}};export{e as default};