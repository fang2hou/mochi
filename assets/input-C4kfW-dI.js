var e={texts:{basic:`Exemple de base`,withIcon:`Avec icône`,withUnit:`Avec unité`,withButton:`Avec bouton`,passwordField:`Mot de passe`,emailWrong:`thomas@`,mail:`claire.moreau@atelier-nord.fr`,number:`Identifiant de réunion`,sizesNote:`Quatre hauteurs au choix (40, 36, 32 et 28 px), avec un rayon d’angle proportionnel.`,scene:`Ajout avec Entrée`,sizes:`Tailles`,meeting:`Nom de la réunion`,review:`Point trimestriel`,enterName:`Saisir un nom de réunion`,invalid:`Invalide`,readOnly:`Lecture seule`,disabled:`Désactivé`,email:`Adresse e-mail`,room:`Salle`,room2:`Salle 2`,budget:`Budget`,tax:`TTC`,password:`Mot de passe`,hide:`Masquer`,show:`Afficher`,invite:`Lien d’invitation`,copy:`Copier`,sceneNote:`La touche Entrée ajoute l’élément, sans interférer avec une saisie IME en cours.`,lastTime:`Actions à suivre de la dernière réunion`,nextTerm:`Répartition des rôles au prochain trimestre`,addAgenda:`Ajouter un point`,add:`Ajouter`,sign:`€`},code:{basic:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="Nom de la réunion"
      placeholder="Saisir un nom de réunion"
      style={{ width: 280 }}
    />
  );
}`,"with-icon":`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="Adresse e-mail"
      placeholder="claire.moreau@atelier-nord.fr"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,"with-unit":`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="Budget"
      defaultValue="1,280,000"
      leading="€"
      trailing="TTC"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`,"with-button":`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="Lien d’invitation"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="Copier"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`,password:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Form } from "./ui/form";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Form onFormSubmit={() => setShown(false)} style={{ width: 280 }}>
      <Input
        type={shown ? "text" : "password"}
        aria-label="Mot de passe"
        defaultValue="asagao-2048"
        trailing={
          <IconButton
            label={shown ? "Masquer" : "Afficher"}
            tone="plain"
            size="compact"
            onClick={() => setShown(!shown)}
          >
            <Icon icon={shown ? EyeOff : Eye} />
          </IconButton>
        }
      />
    </Form>
  );
}`,invalid:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="Adresse e-mail"
      defaultValue="thomas@"
      style={{ width: 280 }}
    />
  );
}`,"read-only":`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="Identifiant de réunion"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,disabled:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="Salle"
      defaultValue="Salle 2"
      style={{ width: 280 }}
    />
  );
}`,sizes:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input
        size="large"
        aria-label="Nom de la réunion"
        defaultValue="Point trimestriel"
      />
      <Input
        size="regular"
        aria-label="Nom de la réunion"
        defaultValue="Point trimestriel"
      />
      <Input
        size="small"
        aria-label="Nom de la réunion"
        defaultValue="Point trimestriel"
      />
      <Input
        size="compact"
        aria-label="Nom de la réunion"
        defaultValue="Point trimestriel"
      />
    </div>
  );
}`,agenda:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState([
    "Actions à suivre de la dernière réunion",
    "Répartition des rôles au prochain trimestre",
  ]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <Input
        aria-label="Ajouter un point"
        placeholder="Ajouter un point"
        value={text}
        onValueChange={setText}
        onEnter={add}
        trailing={
          <IconButton
            label="Ajouter"
            tone="plain"
            size="compact"
            disabled={text.trim() === ""}
            onClick={add}
          >
            <Icon icon={Plus} />
          </IconButton>
        }
      />
    </div>
  );
}`}};export{e as default};