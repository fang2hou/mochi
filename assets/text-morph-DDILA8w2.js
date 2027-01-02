var e={texts:{figures:`Nombres`,figuresNote:`Les chiffres inchangés restent en place tandis que ceux qui changent défilent.`,more:`Plus`,less:`Moins`,going:e=>`${e} ${e>1?`participants`:`participant`}`,price:`Total`,priceOf:e=>`${(e*24).toLocaleString(`fr-FR`)} €`,words:`Texte`,wordsNote:`Le texte et les boutons voisins glissent en douceur quand la longueur du libellé change.`,next:`Suivant`,states:[`Réponse avant le 12 mars`,`Réponse avant le 5 avril`,`Réponse reçue`,`Aucune réponse requise`],line:`Commande`,lineNote:``,tool:`Outil`,room:`Texte à largeur fixe`,align:`Alignement`,body:`Paragraphe`,heading:`Titre`,numbered:`Liste numérotée`,quote:`Citation`,change:`Changer`,pause:`Pause`,resume:`Reprendre l’enregistrement`,end:`Terminer`,recording:`Commandes d’enregistrement`,recordingNote:`Passer de « Pause » à « Reprendre l’enregistrement » ne décale jamais le bouton voisin.`,roomNote:`Passez les libellés à variants pour figer la largeur sur le plus long sans rien décaler. Cliquez pour changer.`},code:{figures:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-lead)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="Moins"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="Plus"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <TextMorph
          style={figure}
          text={\`\${count} \${count > 1 ? "participants" : "participant"}\`}
        />
      </div>
      <div style={row}>
        <span>Total</span>
        <TextMorph
          style={figure}
          text={\`\${(count * 24).toLocaleString("fr-FR")} €\`}
        />
      </div>
    </div>
  );
}`,words:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "Réponse avant le 12 mars",
    "Réponse avant le 5 avril",
    "Réponse reçue",
    "Aucune réponse requise",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <TextMorph text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        Suivant
      </Button>
    </div>
  );
}`,"stable-width":`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function StableWidth() {
  const views = ["Paragraphe", "Titre", "Liste numérotée", "Citation"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <TextMorph text={views[view] ?? ""} variants={views} />
    </Button>
  );
}`,alignment:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function Alignment() {
  const views = ["Paragraphe", "Titre", "Liste numérotée", "Citation"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <TextMorph text={views[view] ?? ""} variants={views} align="start" />
        <TextMorph text={views[view] ?? ""} variants={views} align="center" />
        <TextMorph text={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        Changer
      </Button>
    </div>
  );
}`,command:`import { useState } from "react";
import { TextMorph } from "./ui/text-morph";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="Outil"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <TextMorph render={<code />} text={commands[tool]} />
    </div>
  );
}`,recording:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon, PauseGlyph } from "./ui/icon";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <TextMorph
          text={running ? "Pause" : "Reprendre l’enregistrement"}
          variants={["Pause", "Reprendre l’enregistrement"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">Terminer</Button>
    </div>
  );
}`}};export{e as default};