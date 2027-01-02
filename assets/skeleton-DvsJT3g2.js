var e={texts:{basic:`Exemple de base`,preparing:`À venir`,ready:`Confirmée`,scene:`Liste en chargement`,sceneNote:`Calibrez les barres sur la taille des lignes attendues pour éviter tout décalage de mise en page.`,show:`Afficher le contenu`,back:`Revenir au chargement`,compare:`Superposer`,first:`Lancement version 2`,second:`Bilan mensuel`,third:`Effectifs T3`,sato:`Clara Moreau`,takahashi:`Lucas Bernard`,nakamura:`Inès Laurent`,textShape:`Texte`,rowShape:`Lignes de liste`,tableShape:`Tableau`,cardShape:`Carte`,chartShape:`Graphique`,shapesNote:`Chaque forme reprend la hauteur exacte du contenu en regard pour que le remplacement se fasse sans saut.`,slow:`Lent (1,5 s)`,quick:`Immédiat`,page:`Transition de chargement`,pageNote:`Pour éviter un flash, le skeleton ne s’affiche pas si le contenu arrive en moins de 0,12 s et reste visible au moins 0,3 s une fois apparu.`,text:`Nous avons convenu d’envoyer deux devis avant le lancement du mois prochain. Un tableau comparera les coûts et les délais, et l’ensemble des participants le recevra d’ici vendredi.`,people:[[`Clara Moreau`,`Commercial`],[`Lucas Bernard`,`Ingénierie`],[`Inès Laurent`,`Ressources humaines`]],head:[`Action`,`Responsable`,`Échéance`],rows:[[`Envoyer les devis`,`Clara`,`4 déc.`],[`Préparer les serveurs`,`Lucas`,`9 déc.`],[`Envoyer les invitations`,`Inès`,`11 déc.`],[`Relire le contrat`,`Clara`,`15 déc.`]],card:`En cours`,cardText:`Deux actions sur quatre sont terminées. Les responsables font le point cette semaine et présentent la suite mardi.`,chart:[`Juil.`,`Août`,`Sept.`,`Oct.`,`Nov.`,`Déc.`],bar:`Barres simples`,barNote:`Skeleton est une barre grise simple. Réglez width, height et radius selon la mise en page à réserver.`},code:{basic:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`,text:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        Nous avons convenu d’envoyer deux devis avant le lancement du mois
        prochain. Un tableau comparera les coûts et les délais, et l’ensemble
        des participants le recevra d’ici vendredi.
      </p>
    </div>
  );
}`,rows:`import { Avatar, type AvatarFace } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="Clara Moreau" team="Commercial" face="strawberry" />
        <Person name="Lucas Bernard" team="Ingénierie" face="matcha" />
        <Person
          name="Inès Laurent"
          team="Ressources humaines"
          face="chestnut"
        />
      </List>
    </div>
  );
}`,tasks:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Task({
  task,
  owner,
  due,
}: {
  readonly task: string;
  readonly owner: string;
  readonly due: string;
}) {
  return (
    <TableRow>
      <TableCell>{task}</TableCell>
      <TableCell>{owner}</TableCell>
      <TableCell>{due}</TableCell>
    </TableRow>
  );
}

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>Action</TableHead>
            <TableHead>Responsable</TableHead>
            <TableHead>Échéance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="Envoyer les devis" owner="Clara" due="4 déc." />
          <Task task="Préparer les serveurs" owner="Lucas" due="9 déc." />
          <Task task="Envoyer les invitations" owner="Inès" due="11 déc." />
          <Task task="Relire le contrat" owner="Clara" due="15 déc." />
        </TableBody>
      </Table>
    </div>
  );
}`,summary:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>En cours</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          Deux actions sur quatre sont terminées. Les responsables font le point
          cette semaine et présentent la suite mardi.
        </CardDescription>
      </Card>
    </div>
  );
}`,chart:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Bar({
  name,
  height,
}: {
  readonly name: string;
  readonly height: number;
}) {
  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-2)",
      }}
    >
      <i
        style={{
          height,
          borderRadius: "var(--radius-button-tiny)",
          cornerShape: "squircle",
          background: "var(--color-border-strong)",
        }}
      />
      {name}
    </li>
  );
}

export function Chart() {
  return (
    <div style={pair}>
      <SkeletonShape shape="chart" />
      <ol
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(0, 1fr)",
          gap: "var(--space-4)",
          height: 132,
          margin: 0,
          padding: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--leading-label)",
          textAlign: "center",
          listStyle: "none",
        }}
      >
        <Bar name="Juil." height={52} />
        <Bar name="Août" height={61} />
        <Bar name="Sept." height={58} />
        <Bar name="Oct." height={74} />
        <Bar name="Nov." height={80} />
        <Bar name="Déc." height={96} />
      </ol>
    </div>
  );
}`,shapes:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`,"loading-list":`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { ContentTransition } from "./ui/content-transition";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton
          width="min(180px, 100%)"
          height={12}
          line="var(--leading-body)"
        />
        <Skeleton width={56} height={10} line="var(--leading-label)" />
      </span>
      <Skeleton width={84} height={12} line="var(--leading-body)" />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {owner}
        </span>
      </span>
      <DateLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="Lancement version 2"
        owner="Clara Moreau"
        at={new Date(2026, 11, 7).getTime()}
        state="À venir"
        tone="neutral"
      />
      <Meeting
        title="Bilan mensuel"
        owner="Lucas Bernard"
        at={new Date(2026, 11, 8).getTime()}
        state="Confirmée"
        tone="success"
      />
      <Meeting
        title="Effectifs T3"
        owner="Inès Laurent"
        at={new Date(2026, 11, 9).getTime()}
        state="À venir"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <TextMorph
            text={loading ? "Afficher le contenu" : "Revenir au chargement"}
            variants={["Afficher le contenu", "Revenir au chargement"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          Superposer
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <ContentTransition value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </ContentTransition>
        )}
      </div>
    </div>
  );
}`,"one-view":`import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function OneView() {
  const [wait, setWait] = useState<number>();
  useEffect(() => {
    if (wait === undefined) return undefined;
    const timer = window.setTimeout(() => setWait(undefined), wait);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setWait(1500)}>
          Lent (1,5 s)
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          Immédiat
        </Button>
      </div>
      <ContentTransition
        value="view"
        loading={wait !== undefined}
        skeleton={
          <SkeletonGroup style={pair}>
            <SkeletonShape shape="card" />
            <SkeletonShape shape="row" />
          </SkeletonGroup>
        }
      >
        <div style={pair}>
          <Card outlined>
            <CardHeader>
              <CardTitle>En cours</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              Deux actions sur quatre sont terminées. Les responsables font le
              point cette semaine et présentent la suite mardi.
            </CardDescription>
          </Card>
          <List>
            <Person name="Clara Moreau" team="Commercial" face="strawberry" />
            <Person name="Lucas Bernard" team="Ingénierie" face="matcha" />
            <Person
              name="Inès Laurent"
              team="Ressources humaines"
              face="chestnut"
            />
          </List>
        </div>
      </ContentTransition>
    </div>
  );
}`}};export{e as default};