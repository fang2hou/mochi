var e={texts:{basic:`Exemple de base`,pressed:`Activé`,pressedTones:`Teintes à l’état actif`,iconOnly:`Icône seule`,pressedIcons:`Icônes actives`,counted:`Avec compteur`,iconSizes:`Tailles d’icône`,iconNote:`Passez label pour donner un nom accessible à un bouton sans texte.`,tones:`Teintes`,tonesNote:`Le libellé passe en gras à l’activation sans élargir le bouton.`,unread:`Non lus`,pin:`Épingler`,disabled:`Désactivé`,sizes:`Tailles`,star:`Favori`,filled:`Icône pleine à l’activation`,filledNote:`La prop pressedIcon remplace l’icône au trait par une icône pleine quand le bouton est actif.`,bookmark:`Marque-page`,notify:`Notifications`,mine:`À moi`,bold:`Gras`,scene:`Bouton de suivi`,follow:`Suivre les mises à jour`,group:`Boutons bascule`,several:`Sélection multiple`,joined:`Barre soudée`,joinedNote:`La prop joined réunit les boutons dans une seule barre.`,kind:`Catégorie`,customer:`Clients`,product:`Produits`,person:`Contacts`,term:`Termes`,format:`Style du texte`,italic:`Italique`,underline:`Souligné`,strike:`Barré`,sentence:`Cette phrase reflète les styles actifs.`,groupNote:`Par défaut, un seul élément peut être choisi et un second clic annule la sélection.`,styled:`Mise en forme de texte`},code:{basic:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>Non lus</Toggle>;
}`,group:`import { Toggle, ToggleGroup } from "./ui/toggle";

export function Group() {
  return (
    <ToggleGroup label="Catégorie" defaultValue={["customer"]}>
      <Toggle value="customer">Clients</Toggle>
      <Toggle value="product">Produits</Toggle>
      <Toggle value="person">Contacts</Toggle>
    </ToggleGroup>
  );
}`,several:`import { useState } from "react";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup
      label="Catégorie"
      multiple
      value={kinds}
      onValueChange={setKinds}
    >
      <Toggle value="customer">Clients</Toggle>
      <Toggle value="product">Produits</Toggle>
      <Toggle value="person">Contacts</Toggle>
      <Toggle value="term">Termes</Toggle>
    </ToggleGroup>
  );
}`,pressed:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>Non lus</Toggle>;
}`,tones:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">Non lus</Toggle>
      <Toggle tone="quiet">Non lus</Toggle>
      <Toggle tone="plain">Non lus</Toggle>
    </div>
  );
}`,"pressed-tones":`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        Non lus
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        Non lus
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        Non lus
      </Toggle>
    </div>
  );
}`,"icon-only":`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="Épingler"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="Épingler"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="Épingler"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,"pressed-icons":`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="Épingler"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="Épingler"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="Épingler"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,"filled-when-on":`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function FilledWhenOn() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label="Épingler"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label="Favori"
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label="Marque-page" pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label="Notifications" pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}`,joined:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Joined() {
  return (
    <ToggleGroup label="Style du texte" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="Gras" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="Italique" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="Souligné" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,disabled:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>Non lus</Toggle>
      <Toggle disabled defaultPressed>
        Non lus
      </Toggle>
    </div>
  );
}`,sizes:`import { StarFilled } from "lucide-extended-react";
import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        Favori
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        Favori
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        Favori
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        Favori
      </Toggle>
    </div>
  );
}`,"with-count":`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        À moi
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        À moi
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        À moi
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        À moi
      </Toggle>
    </div>
  );
}`,"icon-sizes":`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="Gras" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="Gras" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="Gras" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="Gras" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,following:`import { BellFilled } from "lucide-extended-react";
import { Bell } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      Suivre les mises à jour
    </Toggle>
  );
}`,"styled-sentence":`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="Style du texte"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="Gras" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="Italique" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="Souligné" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label="Barré" tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        Cette phrase reflète les styles actifs.
      </p>
    </div>
  );
}`}};export{e as default};