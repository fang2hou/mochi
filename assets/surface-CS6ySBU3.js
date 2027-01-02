var e={texts:{basic:`Exemple de base`,basicNote:`Utilisez Surface pour doter une mise en page sur mesure d’un fond et d’angles au thème.`,scroll:`Contenu défilant`,body:`Rendez-vous à la salle associative, à cinq minutes à pied de la gare, de 13 h à 16 h. Pensez à prendre un tablier et un torchon. L’atelier est maintenu même s’il pleut ; en cas d’empêchement, prévenez la veille.`,tones:`Teintes`,tonesNote:`Une ScrollArea placée à l’intérieur accorde d’elle-même ses fondus de bord au fond de la surface.`,outline:`Avec bordure`,radius:`Rayons d’angle`,side:`Mode local`,sideNote:`Ajoutez la classe light ou dark pour appliquer un mode à une seule surface ; les menus ouverts depuis celle-ci le reprennent automatiquement.`,party:`Atelier crêpes d’équipe`,joined:`Inscrit`,people:[`Emma Martin`,`Nathan Roux`,`Léa Simon`],you:`Vous`,answer:`Votre réponse`,yes:`Présent`,maybe:`Peut-être`,no:`Absent`,note:`Mot pour l’organisation`,bring:`J’apporte un tablier`,remind:`Me le rappeler la veille`,rice:`Parts`,pin:`Épingler`,send:`Envoyer`,more:`Plus`,calendar:`Ajouter à l’agenda`,copy:`Copier le lien`,leave:`Décliner l’invitation`},code:{basic:`import { Surface } from "./ui/surface";

export function Basic() {
  return (
    <Surface outlined style={{ padding: "var(--space-12)", width: 360 }}>
      Atelier crêpes d’équipe
    </Surface>
  );
}`,tones:`import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  height: 72,
  fontSize: "var(--text-note)",
  fontWeight: 700,
} as const;

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" style={tile}>
        surface
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        subtle
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        sunken
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        accent
      </Surface>
      <Surface tone="ai" radius="control" style={tile}>
        ai
      </Surface>
      <Surface tone="success" radius="control" style={tile}>
        success
      </Surface>
      <Surface tone="warning" radius="control" style={tile}>
        warning
      </Surface>
      <Surface tone="danger" radius="control" style={tile}>
        danger
      </Surface>
    </div>
  );
}`,outlined:`import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  height: 72,
  fontSize: "var(--text-note)",
  fontWeight: 700,
} as const;

export function Outlined() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        surface
      </Surface>
      <Surface tone="subtle" radius="control" outlined style={tile}>
        subtle
      </Surface>
      <Surface tone="sunken" radius="control" outlined style={tile}>
        sunken
      </Surface>
      <Surface tone="accent" radius="control" outlined style={tile}>
        accent
      </Surface>
      <Surface tone="ai" radius="control" outlined style={tile}>
        ai
      </Surface>
      <Surface tone="success" radius="control" outlined style={tile}>
        success
      </Surface>
      <Surface tone="warning" radius="control" outlined style={tile}>
        warning
      </Surface>
      <Surface tone="danger" radius="control" outlined style={tile}>
        danger
      </Surface>
    </div>
  );
}`,corners:`import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  height: 72,
  fontSize: "var(--text-note)",
  fontWeight: 700,
} as const;

export function Corners() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface radius="control" outlined style={{ ...tile, height: 120 }}>
        control
      </Surface>
      <Surface radius="section" outlined style={{ ...tile, height: 120 }}>
        section
      </Surface>
      <Surface radius="card" outlined style={{ ...tile, height: 120 }}>
        card
      </Surface>
      <Surface radius="dialog" outlined style={{ ...tile, height: 120 }}>
        dialog
      </Surface>
      <Surface radius="sheet" outlined style={{ ...tile, height: 120 }}>
        sheet
      </Surface>
    </div>
  );
}`,scrolling:`import { ScrollArea } from "./ui/scroll-area";
import { Surface } from "./ui/surface";

export function Scrolling() {
  return (
    <Surface tone="sunken" radius="card" style={{ width: 360 }}>
      <ScrollArea style={{ height: 120 }}>
        <p
          style={{
            margin: 0,
            padding: "var(--space-8)",
            lineHeight: "var(--leading-heading)",
          }}
        >
          Rendez-vous à la salle associative, à cinq minutes à pied de la gare,
          de 13 h à 16 h. Pensez à prendre un tablier et un torchon. L’atelier
          est maintenu même s’il pleut ; en cas d’empêchement, prévenez la
          veille.
        </p>
      </ScrollArea>
    </Surface>
  );
}`,"two-sides":`import { PinFilled } from "lucide-extended-react";
import { Check, ChevronDown, CircleQuestionMark, Pin, X } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { SegmentedControl } from "./ui/segmented-control";
import { Slider } from "./ui/slider";
import { Surface } from "./ui/surface";
import { Switch } from "./ui/switch";
import { Toggle } from "./ui/toggle";

function Invitation() {
  const [answer, setAnswer] = useState("yes");
  const row = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "var(--space-4)",
  } as const;
  return (
    <>
      <div style={row}>
        <h4
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-lead)",
            lineHeight: "var(--leading-heading)",
          }}
        >
          Atelier crêpes d’équipe
        </h4>
        <Badge tone="info">Inscrit</Badge>
      </div>
      <AvatarGroup>
        <Avatar name="Emma Martin" face="strawberry" size="small" />
        <Avatar name="Nathan Roux" face="matcha" size="small" />
        <Avatar name="Léa Simon" face="kinako" size="small" />
        <Avatar name="Vous" face="yuzu" size="small" />
      </AvatarGroup>
      <SegmentedControl
        shorten="auto"
        label="Votre réponse"
        fill
        options={[
          { value: "yes", label: "Présent", short: Check },
          { value: "maybe", label: "Peut-être", short: CircleQuestionMark },
          { value: "no", label: "Absent", short: X },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input
        aria-label="Mot pour l’organisation"
        placeholder="Mot pour l’organisation"
      />
      <Slider label="Parts" defaultValue={6} max={10} />
      <FormControlLabel control={<Checkbox defaultChecked />}>
        J’apporte un tablier
      </FormControlLabel>
      <FormControlLabel control={<Switch defaultChecked />} controlAtEnd>
        Me le rappeler la veille
      </FormControlLabel>
      <div style={row}>
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
          pressedIcon={<Icon icon={PinFilled} size={16} />}
        >
          Épingler
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                Plus
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>Ajouter à l’agenda</MenuItem>
            <MenuItem>Copier le lien</MenuItem>
            <MenuItem tone="danger">Décliner l’invitation</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">Envoyer</Button>
      </div>
    </>
  );
}

export function TwoSides() {
  const side = {
    padding: "var(--space-10)",
    borderRadius: "var(--surface-radius-dialog)",
    background: "var(--color-desk)",
  } as const;
  const card = {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-8)",
    padding: "var(--space-12)",
  } as const;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div className="light" style={side}>
        <Surface tone="surface" style={card}>
          <Invitation />
        </Surface>
      </div>
      <div className="dark" style={side}>
        <Surface tone="accent" style={card}>
          <Invitation />
        </Surface>
      </div>
    </div>
  );
}`}};export{e as default};