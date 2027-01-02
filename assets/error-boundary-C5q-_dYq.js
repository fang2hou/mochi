var e={texts:{card:`Dans une carte`,dialog:`Dans une boîte de dialogue`,words:`Message personnalisé`,dialogNote:`Si le contenu plante dans une boîte de dialogue, elle se ferme avec un toast et réessaie à l’ouverture suivante.`,message:`Données d’utilisation indisponibles`,again:`Recharger`,kept:`Affichage de secours`,keptNote:`Une erreur dans ce périmètre laisse le reste de la page fonctionnel. Un clic sur Réessayer ne relance que cette section.`,usage:`Utilisation`,usageText:`128 documents ce mois-ci.`,raise:`Simuler une erreur`,custom:`Cadre personnalisé`},code:{basic:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents ce mois-ci.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Simuler une erreur
      </Button>
      <ErrorBoundary
        id="usage"
        name="Utilisation"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"as-card":`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents ce mois-ci.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Simuler une erreur
      </Button>
      <ErrorBoundary
        id="usage"
        name="Utilisation"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"from-dialog":`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents ce mois-ci.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Simuler une erreur
      </Button>
      <ErrorBoundary
        id="usage"
        name="Utilisation"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"own-words":`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents ce mois-ci.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Simuler une erreur
      </Button>
      <ErrorBoundary
        id="usage"
        name="Utilisation"
        frame="bar"
        message="Données d’utilisation indisponibles"
        retryLabel="Recharger"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"own-frame":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents ce mois-ci.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Simuler une erreur
      </Button>
      <ErrorBoundary
        id="usage"
        name="Utilisation"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>Utilisation</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`}};export{e as default};