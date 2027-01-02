var e={texts:{full:`Tri, filtre, sélection et pagination`,fullNote:`Cliquez sur l’en-tête d’une colonne pour trier, maintenez Shift pour sélectionner une plage de lignes et faites glisser la bordure entre deux en-têtes pour régler la largeur.`,simple:`Tri seul`,sticky:`En-tête fixe`,stickyNote:`Avec maxHeight, les lignes défilent sous l’en-tête fixe.`,cards:`Cartes sur mobile`,cardsNote:`En dessous de 560 px, chaque ligne devient une carte dont le titre est la colonne marquée primary.`,server:`Lignes côté serveur`,serverNote:`Avec rowCount, le tableau affiche les lignes telles quelles et signale uniquement le tri, la recherche et la page.`,number:`Facture`,customer:`Client`,state:`Statut`,date:`Échéance`,amount:`Montant`,owner:`Responsable`,states:{paid:`Payée`,sent:`Envoyée`,late:`En retard`},remind:`Relancer`,export:`Exporter`,locale:`fr-FR`,currency:`EUR`,invoices:[{id:`INV-2041`,customer:`Saveurs du Nord`,owner:`Camille Laurent`,state:`paid`,due:`2026-11-02`,amount:1960},{id:`INV-2042`,customer:`Imprimerie du Port`,owner:`Thomas Moreau`,state:`sent`,due:`2026-12-18`,amount:640},{id:`INV-2043`,customer:`Clinique des Érables`,owner:`Léa Bernard`,state:`late`,due:`2026-11-20`,amount:3180},{id:`INV-2044`,customer:`Voyages Eau-Vive`,owner:`Camille Laurent`,state:`paid`,due:`2026-11-09`,amount:430},{id:`INV-2045`,customer:`Librairie du Chêne`,owner:`Thomas Moreau`,state:`sent`,due:`2026-12-22`,amount:1350},{id:`INV-2046`,customer:`Outillage Pont-de-Pierre`,owner:`Camille Laurent`,state:`paid`,due:`2026-11-13`,amount:5640},{id:`INV-2047`,customer:`Hôtel du Lac`,owner:`Léa Bernard`,state:`late`,due:`2026-11-27`,amount:920},{id:`INV-2048`,customer:`Jardins de Fougères`,owner:`Thomas Moreau`,state:`sent`,due:`2026-12-29`,amount:2280},{id:`INV-2049`,customer:`Atelier Séquoia`,owner:`Camille Laurent`,state:`paid`,due:`2026-11-16`,amount:780},{id:`INV-2050`,customer:`Cabinet Dentaire Royal`,owner:`Léa Bernard`,state:`sent`,due:`2027-01-08`,amount:3650},{id:`INV-2051`,customer:`Cycles Ligne d’Argent`,owner:`Thomas Moreau`,state:`paid`,due:`2026-11-23`,amount:1690},{id:`INV-2052`,customer:`Boulangerie des Prés`,owner:`Camille Laurent`,state:`sent`,due:`2027-01-12`,amount:290}]},code:{everything:`import { Badge, type BadgeTone } from "./ui/badge";
import { Button } from "./ui/button";
import { DataTable, type DataTableColumn } from "./ui/data-table";

interface Invoice {
  readonly id: string;
  readonly customer: string;
  readonly owner: string;
  readonly state: string;
  readonly due: string;
  readonly amount: number;
}

const tones: Record<string, BadgeTone> = {
  paid: "success",
  sent: "neutral",
  late: "danger",
};

function useInvoiceColumns(): readonly DataTableColumn<Invoice>[] {
  const states: Record<string, string> = {
    paid: "Payée",
    sent: "Envoyée",
    late: "En retard",
  };
  const money = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Client", primary: true, size: 152 },
    {
      id: "state",
      header: "Statut",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Échéance",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Responsable", size: 112 },
    {
      id: "amount",
      header: "Montant",
      numeric: true,
      cell: ({ amount }) => money.format(amount),
      size: 104,
    },
  ];
}

export function Everything() {
  const columns = useInvoiceColumns();
  return (
    <DataTable
      columns={columns}
      data={[
        {
          id: "INV-2041",
          customer: "Saveurs du Nord",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-02",
          amount: 1960,
        },
        {
          id: "INV-2042",
          customer: "Imprimerie du Port",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-18",
          amount: 640,
        },
        {
          id: "INV-2043",
          customer: "Clinique des Érables",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-20",
          amount: 3180,
        },
        {
          id: "INV-2044",
          customer: "Voyages Eau-Vive",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-09",
          amount: 430,
        },
        {
          id: "INV-2045",
          customer: "Librairie du Chêne",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-22",
          amount: 1350,
        },
        {
          id: "INV-2046",
          customer: "Outillage Pont-de-Pierre",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-13",
          amount: 5640,
        },
        {
          id: "INV-2047",
          customer: "Hôtel du Lac",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-27",
          amount: 920,
        },
        {
          id: "INV-2048",
          customer: "Jardins de Fougères",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-29",
          amount: 2280,
        },
        {
          id: "INV-2049",
          customer: "Atelier Séquoia",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-16",
          amount: 780,
        },
        {
          id: "INV-2050",
          customer: "Cabinet Dentaire Royal",
          owner: "Léa Bernard",
          state: "sent",
          due: "2027-01-08",
          amount: 3650,
        },
        {
          id: "INV-2051",
          customer: "Cycles Ligne d’Argent",
          owner: "Thomas Moreau",
          state: "paid",
          due: "2026-11-23",
          amount: 1690,
        },
        {
          id: "INV-2052",
          customer: "Boulangerie des Prés",
          owner: "Camille Laurent",
          state: "sent",
          due: "2027-01-12",
          amount: 290,
        },
      ]}
      searchable
      selectable
      resizable
      columnMenu
      pageSize={5}
      actions={() => (
        <>
          <Button tone="plain">Relancer</Button>
          <Button tone="plain">Exporter</Button>
        </>
      )}
    />
  );
}`,"sorting-only":`import { Badge, type BadgeTone } from "./ui/badge";
import { DataTable, type DataTableColumn } from "./ui/data-table";

interface Invoice {
  readonly id: string;
  readonly customer: string;
  readonly owner: string;
  readonly state: string;
  readonly due: string;
  readonly amount: number;
}

const tones: Record<string, BadgeTone> = {
  paid: "success",
  sent: "neutral",
  late: "danger",
};

function useInvoiceColumns(): readonly DataTableColumn<Invoice>[] {
  const states: Record<string, string> = {
    paid: "Payée",
    sent: "Envoyée",
    late: "En retard",
  };
  const money = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Client", primary: true, size: 152 },
    {
      id: "state",
      header: "Statut",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Échéance",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Responsable", size: 112 },
    {
      id: "amount",
      header: "Montant",
      numeric: true,
      cell: ({ amount }) => money.format(amount),
      size: 104,
    },
  ];
}

export function SortingOnly() {
  const columns = useInvoiceColumns();
  return (
    <DataTable
      columns={columns}
      data={[
        {
          id: "INV-2041",
          customer: "Saveurs du Nord",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-02",
          amount: 1960,
        },
        {
          id: "INV-2042",
          customer: "Imprimerie du Port",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-18",
          amount: 640,
        },
        {
          id: "INV-2043",
          customer: "Clinique des Érables",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-20",
          amount: 3180,
        },
        {
          id: "INV-2044",
          customer: "Voyages Eau-Vive",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-09",
          amount: 430,
        },
        {
          id: "INV-2045",
          customer: "Librairie du Chêne",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-22",
          amount: 1350,
        },
        {
          id: "INV-2046",
          customer: "Outillage Pont-de-Pierre",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-13",
          amount: 5640,
        },
        {
          id: "INV-2047",
          customer: "Hôtel du Lac",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-27",
          amount: 920,
        },
        {
          id: "INV-2048",
          customer: "Jardins de Fougères",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-29",
          amount: 2280,
        },
        {
          id: "INV-2049",
          customer: "Atelier Séquoia",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-16",
          amount: 780,
        },
        {
          id: "INV-2050",
          customer: "Cabinet Dentaire Royal",
          owner: "Léa Bernard",
          state: "sent",
          due: "2027-01-08",
          amount: 3650,
        },
        {
          id: "INV-2051",
          customer: "Cycles Ligne d’Argent",
          owner: "Thomas Moreau",
          state: "paid",
          due: "2026-11-23",
          amount: 1690,
        },
        {
          id: "INV-2052",
          customer: "Boulangerie des Prés",
          owner: "Camille Laurent",
          state: "sent",
          due: "2027-01-12",
          amount: 290,
        },
      ].slice(0, 4)}
      defaultSort={{ id: "amount", desc: true }}
    />
  );
}`,"sticky-head":`import { Badge, type BadgeTone } from "./ui/badge";
import { DataTable, type DataTableColumn } from "./ui/data-table";

interface Invoice {
  readonly id: string;
  readonly customer: string;
  readonly owner: string;
  readonly state: string;
  readonly due: string;
  readonly amount: number;
}

const tones: Record<string, BadgeTone> = {
  paid: "success",
  sent: "neutral",
  late: "danger",
};

function useInvoiceColumns(): readonly DataTableColumn<Invoice>[] {
  const states: Record<string, string> = {
    paid: "Payée",
    sent: "Envoyée",
    late: "En retard",
  };
  const money = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Client", primary: true, size: 152 },
    {
      id: "state",
      header: "Statut",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Échéance",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Responsable", size: 112 },
    {
      id: "amount",
      header: "Montant",
      numeric: true,
      cell: ({ amount }) => money.format(amount),
      size: 104,
    },
  ];
}

export function StickyHead() {
  const columns = useInvoiceColumns();
  return (
    <DataTable
      columns={columns}
      data={[
        {
          id: "INV-2041",
          customer: "Saveurs du Nord",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-02",
          amount: 1960,
        },
        {
          id: "INV-2042",
          customer: "Imprimerie du Port",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-18",
          amount: 640,
        },
        {
          id: "INV-2043",
          customer: "Clinique des Érables",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-20",
          amount: 3180,
        },
        {
          id: "INV-2044",
          customer: "Voyages Eau-Vive",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-09",
          amount: 430,
        },
        {
          id: "INV-2045",
          customer: "Librairie du Chêne",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-22",
          amount: 1350,
        },
        {
          id: "INV-2046",
          customer: "Outillage Pont-de-Pierre",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-13",
          amount: 5640,
        },
        {
          id: "INV-2047",
          customer: "Hôtel du Lac",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-27",
          amount: 920,
        },
        {
          id: "INV-2048",
          customer: "Jardins de Fougères",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-29",
          amount: 2280,
        },
        {
          id: "INV-2049",
          customer: "Atelier Séquoia",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-16",
          amount: 780,
        },
        {
          id: "INV-2050",
          customer: "Cabinet Dentaire Royal",
          owner: "Léa Bernard",
          state: "sent",
          due: "2027-01-08",
          amount: 3650,
        },
        {
          id: "INV-2051",
          customer: "Cycles Ligne d’Argent",
          owner: "Thomas Moreau",
          state: "paid",
          due: "2026-11-23",
          amount: 1690,
        },
        {
          id: "INV-2052",
          customer: "Boulangerie des Prés",
          owner: "Camille Laurent",
          state: "sent",
          due: "2027-01-12",
          amount: 290,
        },
      ]}
      maxHeight={280}
    />
  );
}`,"as-cards":`import { Badge, type BadgeTone } from "./ui/badge";
import { DataTable, type DataTableColumn } from "./ui/data-table";

interface Invoice {
  readonly id: string;
  readonly customer: string;
  readonly owner: string;
  readonly state: string;
  readonly due: string;
  readonly amount: number;
}

const tones: Record<string, BadgeTone> = {
  paid: "success",
  sent: "neutral",
  late: "danger",
};

function useInvoiceColumns(): readonly DataTableColumn<Invoice>[] {
  const states: Record<string, string> = {
    paid: "Payée",
    sent: "Envoyée",
    late: "En retard",
  };
  const money = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Client", primary: true, size: 152 },
    {
      id: "state",
      header: "Statut",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Échéance",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Responsable", size: 112 },
    {
      id: "amount",
      header: "Montant",
      numeric: true,
      cell: ({ amount }) => money.format(amount),
      size: 104,
    },
  ];
}

export function AsCards() {
  const columns = useInvoiceColumns();
  return (
    <DataTable
      columns={columns}
      data={[
        {
          id: "INV-2041",
          customer: "Saveurs du Nord",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-02",
          amount: 1960,
        },
        {
          id: "INV-2042",
          customer: "Imprimerie du Port",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-18",
          amount: 640,
        },
        {
          id: "INV-2043",
          customer: "Clinique des Érables",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-20",
          amount: 3180,
        },
        {
          id: "INV-2044",
          customer: "Voyages Eau-Vive",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-09",
          amount: 430,
        },
        {
          id: "INV-2045",
          customer: "Librairie du Chêne",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-22",
          amount: 1350,
        },
        {
          id: "INV-2046",
          customer: "Outillage Pont-de-Pierre",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-13",
          amount: 5640,
        },
        {
          id: "INV-2047",
          customer: "Hôtel du Lac",
          owner: "Léa Bernard",
          state: "late",
          due: "2026-11-27",
          amount: 920,
        },
        {
          id: "INV-2048",
          customer: "Jardins de Fougères",
          owner: "Thomas Moreau",
          state: "sent",
          due: "2026-12-29",
          amount: 2280,
        },
        {
          id: "INV-2049",
          customer: "Atelier Séquoia",
          owner: "Camille Laurent",
          state: "paid",
          due: "2026-11-16",
          amount: 780,
        },
        {
          id: "INV-2050",
          customer: "Cabinet Dentaire Royal",
          owner: "Léa Bernard",
          state: "sent",
          due: "2027-01-08",
          amount: 3650,
        },
        {
          id: "INV-2051",
          customer: "Cycles Ligne d’Argent",
          owner: "Thomas Moreau",
          state: "paid",
          due: "2026-11-23",
          amount: 1690,
        },
        {
          id: "INV-2052",
          customer: "Boulangerie des Prés",
          owner: "Camille Laurent",
          state: "sent",
          due: "2027-01-12",
          amount: 290,
        },
      ]}
      searchable
      selectable
      columnMenu
      pageSize={2}
      style={{ width: 340 }}
    />
  );
}`,"from-a-server":`import { useEffect, useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import {
  DataTable,
  type DataTableColumn,
  type DataTableSort,
} from "./ui/data-table";

interface Invoice {
  readonly id: string;
  readonly customer: string;
  readonly owner: string;
  readonly state: string;
  readonly due: string;
  readonly amount: number;
}

const tones: Record<string, BadgeTone> = {
  paid: "success",
  sent: "neutral",
  late: "danger",
};

function useInvoiceColumns(): readonly DataTableColumn<Invoice>[] {
  const states: Record<string, string> = {
    paid: "Payée",
    sent: "Envoyée",
    late: "En retard",
  };
  const money = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Client", primary: true, size: 152 },
    {
      id: "state",
      header: "Statut",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Échéance",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Responsable", size: 112 },
    {
      id: "amount",
      header: "Montant",
      numeric: true,
      cell: ({ amount }) => money.format(amount),
      size: 104,
    },
  ];
}

export function FromAServer() {
  const columns = useInvoiceColumns();
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<DataTableSort | null>(null);
  const [answered, setAnswered] = useState("");
  const asked = \`\${page} \${sort?.desc}\`;
  useEffect(() => {
    const timer = setTimeout(() => setAnswered(asked), 700);
    return () => clearTimeout(timer);
  }, [asked]);
  const rows = [
    {
      id: "INV-2041",
      customer: "Saveurs du Nord",
      owner: "Camille Laurent",
      state: "paid",
      due: "2026-11-02",
      amount: 1960,
    },
    {
      id: "INV-2042",
      customer: "Imprimerie du Port",
      owner: "Thomas Moreau",
      state: "sent",
      due: "2026-12-18",
      amount: 640,
    },
    {
      id: "INV-2043",
      customer: "Clinique des Érables",
      owner: "Léa Bernard",
      state: "late",
      due: "2026-11-20",
      amount: 3180,
    },
    {
      id: "INV-2044",
      customer: "Voyages Eau-Vive",
      owner: "Camille Laurent",
      state: "paid",
      due: "2026-11-09",
      amount: 430,
    },
    {
      id: "INV-2045",
      customer: "Librairie du Chêne",
      owner: "Thomas Moreau",
      state: "sent",
      due: "2026-12-22",
      amount: 1350,
    },
    {
      id: "INV-2046",
      customer: "Outillage Pont-de-Pierre",
      owner: "Camille Laurent",
      state: "paid",
      due: "2026-11-13",
      amount: 5640,
    },
    {
      id: "INV-2047",
      customer: "Hôtel du Lac",
      owner: "Léa Bernard",
      state: "late",
      due: "2026-11-27",
      amount: 920,
    },
    {
      id: "INV-2048",
      customer: "Jardins de Fougères",
      owner: "Thomas Moreau",
      state: "sent",
      due: "2026-12-29",
      amount: 2280,
    },
    {
      id: "INV-2049",
      customer: "Atelier Séquoia",
      owner: "Camille Laurent",
      state: "paid",
      due: "2026-11-16",
      amount: 780,
    },
    {
      id: "INV-2050",
      customer: "Cabinet Dentaire Royal",
      owner: "Léa Bernard",
      state: "sent",
      due: "2027-01-08",
      amount: 3650,
    },
    {
      id: "INV-2051",
      customer: "Cycles Ligne d’Argent",
      owner: "Thomas Moreau",
      state: "paid",
      due: "2026-11-23",
      amount: 1690,
    },
    {
      id: "INV-2052",
      customer: "Boulangerie des Prés",
      owner: "Camille Laurent",
      state: "sent",
      due: "2027-01-12",
      amount: 290,
    },
  ].toSorted((one, other) =>
    sort === null ? 0 : (one.amount - other.amount) * (sort.desc ? -1 : 1),
  );
  return (
    <DataTable
      columns={columns.map((column) => ({
        ...column,
        enableSorting: column.id === "amount",
      }))}
      data={rows.slice((page - 1) * 4, page * 4)}
      loading={asked !== answered}
      rowCount={12}
      pageSize={4}
      page={page}
      onPageChange={setPage}
      sort={sort}
      onSortChange={setSort}
    />
  );
}`}};export{e as default};