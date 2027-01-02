var e={texts:{full:`排序、篩選、選取與分頁`,fullNote:`點擊欄位標題即可排序，按住 Shift 可連續選取多列，拖曳兩個欄位標題之間的分隔線可調整欄寬。`,simple:`僅排序`,sticky:`固定標題列`,stickyNote:`設定 maxHeight 後，捲動資料列時標題列會保持固定。`,cards:`手機版卡片檢視`,cardsNote:`寬度小於 560px 時每列會轉為卡片，設定 primary 的欄位會作為卡片標題。`,server:`伺服器端資料列`,serverNote:`設定 rowCount 後，表格會直接顯示傳入的資料列，僅回報排序、搜尋字串與頁碼變更。`,number:`請款單號`,customer:`客戶`,state:`狀態`,date:`到期日`,amount:`金額`,owner:`承辦人`,states:{paid:`已付款`,sent:`已寄出`,late:`已逾期`},remind:`催繳`,export:`匯出`,locale:`zh-TW`,currency:`TWD`,invoices:[{id:`INV-2041`,customer:`青山食品`,owner:`林雅婷`,state:`paid`,due:`2026-11-02`,amount:56800},{id:`INV-2042`,customer:`港都印刷`,owner:`陳冠宇`,state:`sent`,due:`2026-12-18`,amount:18600},{id:`INV-2043`,customer:`松柏診所`,owner:`張家瑜`,state:`late`,due:`2026-11-20`,amount:89400},{id:`INV-2044`,customer:`晴川旅遊`,owner:`林雅婷`,state:`paid`,due:`2026-11-09`,amount:12800},{id:`INV-2045`,customer:`樟樹書房`,owner:`陳冠宇`,state:`sent`,due:`2026-12-22`,amount:39200},{id:`INV-2046`,customer:`石橋五金`,owner:`林雅婷`,state:`paid`,due:`2026-11-13`,amount:164e3},{id:`INV-2047`,customer:`澄湖旅店`,owner:`張家瑜`,state:`late`,due:`2026-11-27`,amount:27500},{id:`INV-2048`,customer:`翠谷園藝`,owner:`陳冠宇`,state:`sent`,due:`2026-12-29`,amount:65e3},{id:`INV-2049`,customer:`赤木設計`,owner:`林雅婷`,state:`paid`,due:`2026-11-16`,amount:22400},{id:`INV-2050`,customer:`康道牙醫`,owner:`張家瑜`,state:`sent`,due:`2027-01-08`,amount:105e3},{id:`INV-2051`,customer:`銀線單車`,owner:`陳冠宇`,state:`paid`,due:`2026-11-23`,amount:48600},{id:`INV-2052`,customer:`麥香烘焙`,owner:`林雅婷`,state:`sent`,due:`2027-01-12`,amount:8500}]},code:{everything:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "已付款",
    sent: "已寄出",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-TW", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客戶", primary: true, size: 152 },
    {
      id: "state",
      header: "狀態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "到期日",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "承辦人", size: 112 },
    {
      id: "amount",
      header: "金額",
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
          customer: "青山食品",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-02",
          amount: 56800,
        },
        {
          id: "INV-2042",
          customer: "港都印刷",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-18",
          amount: 18600,
        },
        {
          id: "INV-2043",
          customer: "松柏診所",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-20",
          amount: 89400,
        },
        {
          id: "INV-2044",
          customer: "晴川旅遊",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-09",
          amount: 12800,
        },
        {
          id: "INV-2045",
          customer: "樟樹書房",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-22",
          amount: 39200,
        },
        {
          id: "INV-2046",
          customer: "石橋五金",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-13",
          amount: 164000,
        },
        {
          id: "INV-2047",
          customer: "澄湖旅店",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-27",
          amount: 27500,
        },
        {
          id: "INV-2048",
          customer: "翠谷園藝",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-29",
          amount: 65000,
        },
        {
          id: "INV-2049",
          customer: "赤木設計",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-16",
          amount: 22400,
        },
        {
          id: "INV-2050",
          customer: "康道牙醫",
          owner: "張家瑜",
          state: "sent",
          due: "2027-01-08",
          amount: 105000,
        },
        {
          id: "INV-2051",
          customer: "銀線單車",
          owner: "陳冠宇",
          state: "paid",
          due: "2026-11-23",
          amount: 48600,
        },
        {
          id: "INV-2052",
          customer: "麥香烘焙",
          owner: "林雅婷",
          state: "sent",
          due: "2027-01-12",
          amount: 8500,
        },
      ]}
      searchable
      selectable
      resizable
      columnMenu
      pageSize={5}
      actions={() => (
        <>
          <Button tone="plain">催繳</Button>
          <Button tone="plain">匯出</Button>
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
    paid: "已付款",
    sent: "已寄出",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-TW", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客戶", primary: true, size: 152 },
    {
      id: "state",
      header: "狀態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "到期日",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "承辦人", size: 112 },
    {
      id: "amount",
      header: "金額",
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
          customer: "青山食品",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-02",
          amount: 56800,
        },
        {
          id: "INV-2042",
          customer: "港都印刷",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-18",
          amount: 18600,
        },
        {
          id: "INV-2043",
          customer: "松柏診所",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-20",
          amount: 89400,
        },
        {
          id: "INV-2044",
          customer: "晴川旅遊",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-09",
          amount: 12800,
        },
        {
          id: "INV-2045",
          customer: "樟樹書房",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-22",
          amount: 39200,
        },
        {
          id: "INV-2046",
          customer: "石橋五金",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-13",
          amount: 164000,
        },
        {
          id: "INV-2047",
          customer: "澄湖旅店",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-27",
          amount: 27500,
        },
        {
          id: "INV-2048",
          customer: "翠谷園藝",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-29",
          amount: 65000,
        },
        {
          id: "INV-2049",
          customer: "赤木設計",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-16",
          amount: 22400,
        },
        {
          id: "INV-2050",
          customer: "康道牙醫",
          owner: "張家瑜",
          state: "sent",
          due: "2027-01-08",
          amount: 105000,
        },
        {
          id: "INV-2051",
          customer: "銀線單車",
          owner: "陳冠宇",
          state: "paid",
          due: "2026-11-23",
          amount: 48600,
        },
        {
          id: "INV-2052",
          customer: "麥香烘焙",
          owner: "林雅婷",
          state: "sent",
          due: "2027-01-12",
          amount: 8500,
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
    paid: "已付款",
    sent: "已寄出",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-TW", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客戶", primary: true, size: 152 },
    {
      id: "state",
      header: "狀態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "到期日",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "承辦人", size: 112 },
    {
      id: "amount",
      header: "金額",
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
          customer: "青山食品",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-02",
          amount: 56800,
        },
        {
          id: "INV-2042",
          customer: "港都印刷",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-18",
          amount: 18600,
        },
        {
          id: "INV-2043",
          customer: "松柏診所",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-20",
          amount: 89400,
        },
        {
          id: "INV-2044",
          customer: "晴川旅遊",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-09",
          amount: 12800,
        },
        {
          id: "INV-2045",
          customer: "樟樹書房",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-22",
          amount: 39200,
        },
        {
          id: "INV-2046",
          customer: "石橋五金",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-13",
          amount: 164000,
        },
        {
          id: "INV-2047",
          customer: "澄湖旅店",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-27",
          amount: 27500,
        },
        {
          id: "INV-2048",
          customer: "翠谷園藝",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-29",
          amount: 65000,
        },
        {
          id: "INV-2049",
          customer: "赤木設計",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-16",
          amount: 22400,
        },
        {
          id: "INV-2050",
          customer: "康道牙醫",
          owner: "張家瑜",
          state: "sent",
          due: "2027-01-08",
          amount: 105000,
        },
        {
          id: "INV-2051",
          customer: "銀線單車",
          owner: "陳冠宇",
          state: "paid",
          due: "2026-11-23",
          amount: 48600,
        },
        {
          id: "INV-2052",
          customer: "麥香烘焙",
          owner: "林雅婷",
          state: "sent",
          due: "2027-01-12",
          amount: 8500,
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
    paid: "已付款",
    sent: "已寄出",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-TW", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客戶", primary: true, size: 152 },
    {
      id: "state",
      header: "狀態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "到期日",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "承辦人", size: 112 },
    {
      id: "amount",
      header: "金額",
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
          customer: "青山食品",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-02",
          amount: 56800,
        },
        {
          id: "INV-2042",
          customer: "港都印刷",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-18",
          amount: 18600,
        },
        {
          id: "INV-2043",
          customer: "松柏診所",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-20",
          amount: 89400,
        },
        {
          id: "INV-2044",
          customer: "晴川旅遊",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-09",
          amount: 12800,
        },
        {
          id: "INV-2045",
          customer: "樟樹書房",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-22",
          amount: 39200,
        },
        {
          id: "INV-2046",
          customer: "石橋五金",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-13",
          amount: 164000,
        },
        {
          id: "INV-2047",
          customer: "澄湖旅店",
          owner: "張家瑜",
          state: "late",
          due: "2026-11-27",
          amount: 27500,
        },
        {
          id: "INV-2048",
          customer: "翠谷園藝",
          owner: "陳冠宇",
          state: "sent",
          due: "2026-12-29",
          amount: 65000,
        },
        {
          id: "INV-2049",
          customer: "赤木設計",
          owner: "林雅婷",
          state: "paid",
          due: "2026-11-16",
          amount: 22400,
        },
        {
          id: "INV-2050",
          customer: "康道牙醫",
          owner: "張家瑜",
          state: "sent",
          due: "2027-01-08",
          amount: 105000,
        },
        {
          id: "INV-2051",
          customer: "銀線單車",
          owner: "陳冠宇",
          state: "paid",
          due: "2026-11-23",
          amount: 48600,
        },
        {
          id: "INV-2052",
          customer: "麥香烘焙",
          owner: "林雅婷",
          state: "sent",
          due: "2027-01-12",
          amount: 8500,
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
    paid: "已付款",
    sent: "已寄出",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-TW", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客戶", primary: true, size: 152 },
    {
      id: "state",
      header: "狀態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "到期日",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "承辦人", size: 112 },
    {
      id: "amount",
      header: "金額",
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
      customer: "青山食品",
      owner: "林雅婷",
      state: "paid",
      due: "2026-11-02",
      amount: 56800,
    },
    {
      id: "INV-2042",
      customer: "港都印刷",
      owner: "陳冠宇",
      state: "sent",
      due: "2026-12-18",
      amount: 18600,
    },
    {
      id: "INV-2043",
      customer: "松柏診所",
      owner: "張家瑜",
      state: "late",
      due: "2026-11-20",
      amount: 89400,
    },
    {
      id: "INV-2044",
      customer: "晴川旅遊",
      owner: "林雅婷",
      state: "paid",
      due: "2026-11-09",
      amount: 12800,
    },
    {
      id: "INV-2045",
      customer: "樟樹書房",
      owner: "陳冠宇",
      state: "sent",
      due: "2026-12-22",
      amount: 39200,
    },
    {
      id: "INV-2046",
      customer: "石橋五金",
      owner: "林雅婷",
      state: "paid",
      due: "2026-11-13",
      amount: 164000,
    },
    {
      id: "INV-2047",
      customer: "澄湖旅店",
      owner: "張家瑜",
      state: "late",
      due: "2026-11-27",
      amount: 27500,
    },
    {
      id: "INV-2048",
      customer: "翠谷園藝",
      owner: "陳冠宇",
      state: "sent",
      due: "2026-12-29",
      amount: 65000,
    },
    {
      id: "INV-2049",
      customer: "赤木設計",
      owner: "林雅婷",
      state: "paid",
      due: "2026-11-16",
      amount: 22400,
    },
    {
      id: "INV-2050",
      customer: "康道牙醫",
      owner: "張家瑜",
      state: "sent",
      due: "2027-01-08",
      amount: 105000,
    },
    {
      id: "INV-2051",
      customer: "銀線單車",
      owner: "陳冠宇",
      state: "paid",
      due: "2026-11-23",
      amount: 48600,
    },
    {
      id: "INV-2052",
      customer: "麥香烘焙",
      owner: "林雅婷",
      state: "sent",
      due: "2027-01-12",
      amount: 8500,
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