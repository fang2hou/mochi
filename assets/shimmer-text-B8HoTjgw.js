var e={texts:{basic:`Exemple de base`,basicNote:``,grounds:`Surfaces`,groundsNote:`Le reflet s’adapte automatiquement aux surfaces claires et sombres.`,quiet:`Texte atténué`,dark:`Fond sombre`,thinking:`Réflexion`,reading:`Lecture des fichiers`,writing:`Rédaction de la réponse`,checking:`Vérification des chiffres`,lines:`Sur plusieurs lignes`,linesNote:`Un seul reflet parcourt l’ensemble des lignes en même temps.`,paragraph:`Comparaison du compte rendu de la semaine dernière avec les trois devis de l’équipe commerciale. Les écarts principaux apparaissent en tête, suivis du détail complet.`,large:`Grand titre`,heading:`Préparation du budget du prochain trimestre`,slow:`Vitesse personnalisée`,wide:`Reflet plus large`,colour:`Couleur personnalisée`,cssNote:`Définissez la variable CSS sur le composant ou sur un conteneur parent.`,end:`Fin du traitement`,endNote:`Le reflet s’estompe une fois la tâche terminée et reste désactivé si la réduction des animations est active.`,comparing:`Comparaison des devis`,compared:`Devis comparés`,start:`Relancer`,stop:`Arrêter`},code:{basic:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>Réflexion</ShimmerText>;
}`,grounds:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>Réflexion</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>Lecture des fichiers</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>Vérification des chiffres</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>Rédaction de la réponse</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>Réflexion</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>Vérification des chiffres</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>Lecture des fichiers</ShimmerText>
      </Surface>
    </div>
  );
}`,quiet:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>Lecture des fichiers</ShimmerText>
    </span>
  );
}`,"on-dark":`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent-ink)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>Rédaction de la réponse</ShimmerText>
    </div>
  );
}`,"several-lines":`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "var(--leading-heading)",
      }}
    >
      <ShimmerText>
        Comparaison du compte rendu de la semaine dernière avec les trois devis
        de l’équipe commerciale. Les écarts principaux apparaissent en tête,
        suivis du détail complet.
      </ShimmerText>
    </p>
  );
}`,large:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-page)",
        fontWeight: 700,
        lineHeight: "var(--leading-page)",
      }}
    >
      <ShimmerText>Préparation du budget du prochain trimestre</ShimmerText>
    </span>
  );
}`,slower:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      Vérification des chiffres
    </ShimmerText>
  );
}`,wider:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      Vérification des chiffres
    </ShimmerText>
  );
}`,coloured:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      Vérification des chiffres
    </ShimmerText>
  );
}`,ending:`import { Check, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon, StopGlyph } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { TextMorph } from "./ui/text-morph";

export function Ending() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? "Comparaison des devis" : "Devis comparés"}
        </ShimmerText>
      </span>
      <Button
        tone="secondary"
        size="small"
        leading={
          working ? <StopGlyph size={14} /> : <Icon icon={Play} size={14} />
        }
        onClick={() => setWorking(!working)}
      >
        <TextMorph
          text={working ? "Arrêter" : "Relancer"}
          variants={["Arrêter", "Relancer"]}
          align="center"
        />
      </Button>
    </div>
  );
}`}};export{e as default};