var e={texts:{strip:`État quotidien`,stripNote:`Lorsque l’espace ne suffit pas pour afficher tous les jours, seuls les plus récents apparaissent.`,signIn:`Connexion`,sync:`Synchronisation de fichiers`,up:`Opérationnel`,slow:`Dégradé`,down:`Panne`,slowFor:`Ralenti pendant 3 h 10 min`,downFor:`En panne pendant 42 min`,bars:`Histogramme`,barsNote:`xKey indique la clé de l’axe horizontal et config définit les séries ; les objets Date suivent la langue de la page.`,grouped:`Barres groupées`,groupedNote:`Chaque série associe un motif distinct à sa couleur, et les touches fléchées permettent de passer d’un point à l’autre.`,stacked:`Barres empilées`,lines:`Courbes`,linesNote:`Chaque courbe possède son propre repère et valueFormat accepte les options de Intl.NumberFormat.`,area:`Graphique en aires`,areaNote:`Avec style: "currency", l’échelle abrège automatiquement les grands montants.`,shares:`Répartition`,sharesNote:`Chaque part s’affiche à côté de l’anneau avec son montant et son pourcentage.`,newValues:`Mise à jour des valeurs`,newValuesNote:`Lorsque les données changent, chaque point glisse depuis sa position au lieu de redessiner tout le graphique.`,inTiles:`Dans une carte d’indicateur`,inRows:`Dans les lignes d’un tableau`,belowZero:`Valeurs négatives`,onTheWay:`Chargement`,noData:`Sans données`,oneValue:`Valeur unique`,ordersByMonth:`Commandes par mois`,ordersByChannel:`Commandes par canal de vente`,salesByMonth:`Chiffre d’affaires mensuel`,replyTime:`Délai moyen de réponse`,orders:`Commandes`,sales:`Chiffre d’affaires`,web:`Boutique en ligne`,shop:`Magasins`,phone:`Téléphone`,partner:`Revendeurs`,chat:`Messagerie`,mail:`E-mail`,visitors:`Visiteurs`,returns:`Retours`,channel:`Canal`,lastWeeks:`6 dernières semaines`,balance:`Évolution des membres`,showThisYear:`Afficher cette année`,showLastYear:`Afficher l’an dernier`,toggleLoading:`Basculer le chargement`,currency:`EUR`,scale:1},code:{bars:`import { BarChart } from "./ui/chart";

export function Bars() {
  return (
    <BarChart
      label="Commandes par mois"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{ orders: { label: "Commandes" } }}
      data={[
        { month: new Date(2026, 0), orders: 186 },
        { month: new Date(2026, 1), orders: 245 },
        { month: new Date(2026, 2), orders: 237 },
        { month: new Date(2026, 3), orders: 173 },
        { month: new Date(2026, 4), orders: 309 },
        { month: new Date(2026, 5), orders: 264 },
      ]}
    />
  );
}`,grouped:`import { BarChart } from "./ui/chart";

export function Grouped() {
  return (
    <BarChart
      label="Commandes par mois"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "Boutique en ligne" },
        shop: { label: "Magasins" },
        phone: { label: "Téléphone" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
      ]}
    />
  );
}`,stacked:`import { BarChart } from "./ui/chart";

export function Stacked() {
  return (
    <BarChart
      stacked
      label="Commandes par mois"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "Boutique en ligne" },
        shop: { label: "Magasins" },
        phone: { label: "Téléphone" },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
        { month: new Date(2026, 5), web: 264, shop: 178, phone: 61 },
      ]}
    />
  );
}`,lines:`import { LineChart } from "./ui/chart";

export function Lines() {
  return (
    <LineChart
      label="Délai moyen de réponse"
      xKey="week"
      valueFormat={{ style: "unit", unit: "minute", unitDisplay: "narrow" }}
      config={{
        chat: { label: "Messagerie" },
        mail: { label: "E-mail" },
        phone: { label: "Téléphone" },
      }}
      data={[
        { week: new Date(2026, 3, 6), chat: 12, mail: 48, phone: 26 },
        { week: new Date(2026, 3, 13), chat: 14, mail: 44, phone: 24 },
        { week: new Date(2026, 3, 20), chat: 9, mail: 51, phone: 27 },
        { week: new Date(2026, 3, 27), chat: 8, mail: 39, phone: 21 },
        { week: new Date(2026, 4, 4), chat: 11, mail: 33, phone: 22 },
        { week: new Date(2026, 4, 11), chat: 7, mail: 30, phone: 18 },
        { week: new Date(2026, 4, 18), chat: 6, mail: 28, phone: 19 },
      ]}
    />
  );
}`,area:`import { AreaChart } from "./ui/chart";

export function Area() {
  return (
    <AreaChart
      label="Chiffre d’affaires mensuel"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }}
      config={{ sales: { label: "Chiffre d’affaires" } }}
      data={[
        { month: new Date(2026, 0), sales: 41200 * 1 },
        { month: new Date(2026, 1), sales: 38600 * 1 },
        { month: new Date(2026, 2), sales: 52900 * 1 },
        { month: new Date(2026, 3), sales: 49100 * 1 },
        { month: new Date(2026, 4), sales: 63400 * 1 },
        { month: new Date(2026, 5), sales: 71800 * 1 },
      ]}
    />
  );
}`,shares:`import { PieChart } from "./ui/chart";

export function Shares() {
  return (
    <PieChart
      label="Commandes par canal de vente"
      dataKey="orders"
      nameKey="channel"
      totalLabel="Commandes"
      config={{
        web: { label: "Boutique en ligne" },
        shop: { label: "Magasins" },
        phone: { label: "Téléphone" },
        partner: { label: "Revendeurs" },
      }}
      data={[
        { channel: "web", orders: 1414 },
        { channel: "shop", orders: 935 },
        { channel: "phone", orders: 283 },
        { channel: "partner", orders: 168 },
      ]}
    />
  );
}`,"new-values":`import { useState } from "react";
import { Button } from "./ui/button";
import { LineChart } from "./ui/chart";

export function NewValues() {
  const [isLastYear, setLastYear] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLastYear(!isLastYear)}
      >
        {isLastYear ? "Afficher cette année" : "Afficher l’an dernier"}
      </Button>
      <LineChart
        label="Commandes par mois"
        xKey="month"
        xFormat={{ month: "short" }}
        config={{
          web: { label: "Boutique en ligne" },
          shop: { label: "Magasins" },
        }}
        data={
          isLastYear
            ? [
                { month: new Date(2026, 0), web: 92, shop: 148 },
                { month: new Date(2026, 1), web: 104, shop: 139 },
                { month: new Date(2026, 2), web: 98, shop: 167 },
                { month: new Date(2026, 3), web: 131, shop: 158 },
                { month: new Date(2026, 4), web: 126, shop: 171 },
                { month: new Date(2026, 5), web: 152, shop: 163 },
              ]
            : [
                { month: new Date(2026, 0), web: 186, shop: 120 },
                { month: new Date(2026, 1), web: 245, shop: 132 },
                { month: new Date(2026, 2), web: 237, shop: 151 },
                { month: new Date(2026, 3), web: 273, shop: 140 },
                { month: new Date(2026, 4), web: 309, shop: 164 },
                { month: new Date(2026, 5), web: 364, shop: 178 },
              ]
        }
      />
    </div>
  );
}`,"in-tiles":`import { Sparkline } from "./ui/chart";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function InTiles() {
  return (
    <StatGroup style={{ width: "100%", maxWidth: 560 }}>
      <StatTile
        primary
        label="Commandes"
        value="264"
        note={
          <Sparkline
            label="Commandes"
            data={[186, 245, 237, 173, 309, 264]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="Visiteurs"
        value="1,820"
        note={
          <Sparkline
            form="area"
            label="Visiteurs"
            data={[1210, 1340, 1290, 1475, 1660, 1820]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="Retours"
        value="9"
        note={
          <Sparkline
            form="bar"
            label="Retours"
            data={[14, 11, 16, 12, 8, 9]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
    </StatGroup>
  );
}`,"in-rows":`import { Sparkline } from "./ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function InRows() {
  return (
    <Table style={{ width: 420 }}>
      <TableHeader>
        <TableRow>
          <TableHead>Canal</TableHead>
          <TableHead>6 dernières semaines</TableHead>
          <TableHead numeric>Commandes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Boutique en ligne</TableHead>
          <TableCell>
            <Sparkline
              label="Boutique en ligne"
              data={[31, 38, 35, 46, 52, 61]}
            />
          </TableCell>
          <TableCell numeric>263</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Magasins</TableHead>
          <TableCell>
            <Sparkline label="Magasins" data={[44, 40, 42, 37, 39, 36]} />
          </TableCell>
          <TableCell numeric>238</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Téléphone</TableHead>
          <TableCell>
            <Sparkline label="Téléphone" data={[9, 12, 7, 10, 11, 10]} />
          </TableCell>
          <TableCell numeric>59</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,"status-days":`import { dayOf, isoOf } from "./ui/calendar-days";
import { StateStrip, type StripDay } from "./ui/state-strip";

const daysBefore = (count: number) => {
  const day = new Date();
  day.setDate(day.getDate() - count);
  return isoOf(dayOf(day));
};

export function StatusDays() {
  const states = {
    up: { label: "Opérationnel", tone: "success" },
    slow: { label: "Dégradé", tone: "warning" },
    down: { label: "Panne", tone: "danger" },
  } as const;
  const signIn = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before === 12)
      return { day, state: "slow", note: "Ralenti pendant 3 h 10 min" };
    if (before === 41)
      return { day, state: "down", note: "En panne pendant 42 min" };
    return { day, state: "up" };
  });
  const sync = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before > 74) return { day, state: null };
    return before === 5 || before === 6
      ? { day, state: "slow", note: "Ralenti pendant 3 h 10 min" }
      : { day, state: "up" };
  });
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">Connexion</span>
        <StateStrip label="Connexion" data={signIn} config={states} />
      </div>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">Synchronisation de fichiers</span>
        <StateStrip
          label="Synchronisation de fichiers"
          data={sync}
          config={states}
        />
      </div>
    </div>
  );
}`,"below-zero":`import { BarChart } from "./ui/chart";

export function BelowZero() {
  return (
    <BarChart
      label="Évolution des membres"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{ signDisplay: "exceptZero" }}
      config={{ change: { label: "Évolution des membres" } }}
      data={[
        { month: new Date(2026, 0), change: 14 },
        { month: new Date(2026, 1), change: 22 },
        { month: new Date(2026, 2), change: -8 },
        { month: new Date(2026, 3), change: -15 },
        { month: new Date(2026, 4), change: 9 },
        { month: new Date(2026, 5), change: 31 },
      ]}
    />
  );
}`,"on-the-way":`import { useState } from "react";
import { Button } from "./ui/button";
import { BarChart } from "./ui/chart";

export function OnTheWay() {
  const [isLoading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLoading(!isLoading)}
      >
        Basculer le chargement
      </Button>
      <BarChart
        loading={isLoading}
        label="Commandes par mois"
        height={200}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ orders: { label: "Commandes" } }}
        data={[
          { month: new Date(2026, 0), orders: 186 },
          { month: new Date(2026, 1), orders: 245 },
          { month: new Date(2026, 2), orders: 237 },
          { month: new Date(2026, 3), orders: 173 },
        ]}
      />
    </div>
  );
}`,"no-data":`import { LineChart } from "./ui/chart";

export function NoData() {
  return (
    <LineChart
      label="Commandes par mois"
      height={180}
      xKey="month"
      config={{ orders: { label: "Commandes" } }}
      data={[]}
    />
  );
}`,"one-value":`import { LineChart } from "./ui/chart";

export function OneValue() {
  return (
    <LineChart
      label="Commandes par mois"
      height={180}
      xKey="month"
      xFormat={{ month: "long" }}
      config={{ orders: { label: "Commandes" } }}
      data={[{ month: new Date(2026, 5), orders: 264 }]}
    />
  );
}`}};export{e as default};