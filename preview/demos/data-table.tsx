import { useEffect, useState } from "react";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import {
  DataTable,
  type DataTableColumn,
  type DataTableSort,
} from "../../registry/ui/data-table";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "データテーブル", zh: "数据表格", en: "Data table" },
  group: "layout",
  order: 9.5,
};

export const texts = defineTexts({
  ja: {
    full: "並べ替え、絞り込み、選択、ページ送り",
    fullNote:
      "列の見出しを押すと並べ替え、Shift を押しながらで行の範囲を選択し、見出しの境界をドラッグすると幅を変えられます。",
    simple: "並べ替えのみ",
    sticky: "見出しの固定",
    stickyNote:
      "maxHeight を指定すると、見出しを残して行だけがスクロールします。",
    cards: "スマートフォンでのカード表示",
    cardsNote:
      "画面幅が560px未満になると各行がカードになり、primary を指定した列が見出しになります。",
    server: "サーバーからの行取得",
    serverNote:
      "rowCount を指定すると行はそのまま表示され、並べ替え、検索語、ページの変更だけが通知されます。",
    number: "請求書番号",
    customer: "取引先",
    state: "状態",
    date: "支払期限",
    amount: "金額",
    owner: "担当者",
    states: { paid: "入金済", sent: "送付済", late: "期限超過" },
    remind: "督促",
    export: "書き出し",
    locale: "ja-JP",
    currency: "JPY",
    invoices: [
      {
        id: "INV-2041",
        customer: "青葉食品",
        owner: "佐藤美咲",
        state: "paid",
        due: "2026-11-02",
        amount: 284000,
      },
      {
        id: "INV-2042",
        customer: "湊印刷",
        owner: "鈴木健太",
        state: "sent",
        due: "2026-12-18",
        amount: 98000,
      },
      {
        id: "INV-2043",
        customer: "楓クリニック",
        owner: "高橋由紀",
        state: "late",
        due: "2026-11-20",
        amount: 482000,
      },
      {
        id: "INV-2044",
        customer: "晴海トラベル",
        owner: "佐藤美咲",
        state: "paid",
        due: "2026-11-09",
        amount: 64000,
      },
      {
        id: "INV-2045",
        customer: "欅書店",
        owner: "鈴木健太",
        state: "sent",
        due: "2026-12-22",
        amount: 216000,
      },
      {
        id: "INV-2046",
        customer: "石橋機工",
        owner: "佐藤美咲",
        state: "paid",
        due: "2026-11-13",
        amount: 835000,
      },
      {
        id: "INV-2047",
        customer: "湖畔ホテル",
        owner: "高橋由紀",
        state: "late",
        due: "2026-11-27",
        amount: 145000,
      },
      {
        id: "INV-2048",
        customer: "若葉造園",
        owner: "鈴木健太",
        state: "sent",
        due: "2026-12-29",
        amount: 330000,
      },
      {
        id: "INV-2049",
        customer: "茜スタジオ",
        owner: "佐藤美咲",
        state: "paid",
        due: "2026-11-16",
        amount: 118000,
      },
      {
        id: "INV-2050",
        customer: "並木歯科",
        owner: "高橋由紀",
        state: "sent",
        due: "2027-01-08",
        amount: 540000,
      },
      {
        id: "INV-2051",
        customer: "銀輪サイクル",
        owner: "鈴木健太",
        state: "paid",
        due: "2026-11-23",
        amount: 248000,
      },
      {
        id: "INV-2052",
        customer: "麦穂ベーカリー",
        owner: "佐藤美咲",
        state: "sent",
        due: "2027-01-12",
        amount: 45000,
      },
    ],
  },
  zh: {
    full: "排序、筛选、选择与分页",
    fullNote:
      "点击列标题可排序，按住 Shift 可连续选择多行，拖动两列标题之间的分隔线可调整列宽。",
    simple: "仅排序",
    sticky: "固定表头",
    stickyNote: "设置 maxHeight 后，滚动数据行时表头保持固定。",
    cards: "移动端卡片视图",
    cardsNote: "宽度小于 560px 时每行转为卡片，标记 primary 的列作为卡片标题。",
    server: "服务端分页与排序",
    serverNote:
      "设置 rowCount 后，表格直接渲染传入的行，仅上报排序、搜索词和页码变化。",
    number: "账单号",
    customer: "客户",
    state: "状态",
    date: "到期日",
    amount: "金额",
    owner: "负责人",
    states: { paid: "已付款", sent: "已发送", late: "已逾期" },
    remind: "催款",
    export: "导出",
    locale: "zh-CN",
    currency: "CNY",
    invoices: [
      {
        id: "INV-2041",
        customer: "北原食品",
        owner: "林晓雯",
        state: "paid",
        due: "2026-11-02",
        amount: 14200,
      },
      {
        id: "INV-2042",
        customer: "海港印务",
        owner: "周明远",
        state: "sent",
        due: "2026-12-18",
        amount: 4600,
      },
      {
        id: "INV-2043",
        customer: "枫林门诊",
        owner: "陈思语",
        state: "late",
        due: "2026-11-20",
        amount: 23800,
      },
      {
        id: "INV-2044",
        customer: "澄水文旅",
        owner: "林晓雯",
        state: "paid",
        due: "2026-11-09",
        amount: 3200,
      },
      {
        id: "INV-2045",
        customer: "橡岭书店",
        owner: "周明远",
        state: "sent",
        due: "2026-12-22",
        amount: 9500,
      },
      {
        id: "INV-2046",
        customer: "石桥五金",
        owner: "林晓雯",
        state: "paid",
        due: "2026-11-13",
        amount: 41600,
      },
      {
        id: "INV-2047",
        customer: "湖畔酒店",
        owner: "陈思语",
        state: "late",
        due: "2026-11-27",
        amount: 6800,
      },
      {
        id: "INV-2048",
        customer: "翠山园艺",
        owner: "周明远",
        state: "sent",
        due: "2026-12-29",
        amount: 16500,
      },
      {
        id: "INV-2049",
        customer: "红杉设计",
        owner: "林晓雯",
        state: "paid",
        due: "2026-11-16",
        amount: 5700,
      },
      {
        id: "INV-2050",
        customer: "景道口腔",
        owner: "陈思语",
        state: "sent",
        due: "2027-01-08",
        amount: 26400,
      },
      {
        id: "INV-2051",
        customer: "银线单车",
        owner: "周明远",
        state: "paid",
        due: "2026-11-23",
        amount: 12300,
      },
      {
        id: "INV-2052",
        customer: "麦田烘焙",
        owner: "林晓雯",
        state: "sent",
        due: "2027-01-12",
        amount: 2150,
      },
    ],
  },
  en: {
    full: "Sorting, filtering, selection and pagination",
    fullNote:
      "Click a column header to sort, hold Shift to select a range of rows, and drag the divider between two headers to change the width.",
    simple: "Sorting only",
    sticky: "Sticky header",
    stickyNote: "With maxHeight, rows scroll beneath the fixed header.",
    cards: "Cards on mobile",
    cardsNote:
      "Below 560 px each row becomes a card, using the column marked primary as its title.",
    server: "Server-side rows",
    serverNote:
      "With rowCount, the table renders rows as given and only reports sort, query and page changes.",
    number: "Invoice",
    customer: "Customer",
    state: "Status",
    date: "Due",
    amount: "Amount",
    owner: "Owner",
    states: { paid: "Paid", sent: "Sent", late: "Overdue" },
    remind: "Remind",
    export: "Export",
    locale: "en-US",
    currency: "USD",
    invoices: [
      {
        id: "INV-2041",
        customer: "Northfield Foods",
        owner: "Emma Clark",
        state: "paid",
        due: "2026-11-02",
        amount: 1840,
      },
      {
        id: "INV-2042",
        customer: "Harbor Print",
        owner: "Daniel Reed",
        state: "sent",
        due: "2026-12-18",
        amount: 620,
      },
      {
        id: "INV-2043",
        customer: "Maple Clinic",
        owner: "Sofia Turner",
        state: "late",
        due: "2026-11-20",
        amount: 2975,
      },
      {
        id: "INV-2044",
        customer: "Brightwater Travel",
        owner: "Emma Clark",
        state: "paid",
        due: "2026-11-09",
        amount: 410,
      },
      {
        id: "INV-2045",
        customer: "Oakridge Books",
        owner: "Daniel Reed",
        state: "sent",
        due: "2026-12-22",
        amount: 1265,
      },
      {
        id: "INV-2046",
        customer: "Stonebridge Tools",
        owner: "Emma Clark",
        state: "paid",
        due: "2026-11-13",
        amount: 5380,
      },
      {
        id: "INV-2047",
        customer: "Lakeside Hotel",
        owner: "Sofia Turner",
        state: "late",
        due: "2026-11-27",
        amount: 890,
      },
      {
        id: "INV-2048",
        customer: "Fernhill Garden",
        owner: "Daniel Reed",
        state: "sent",
        due: "2026-12-29",
        amount: 2140,
      },
      {
        id: "INV-2049",
        customer: "Redwood Studio",
        owner: "Emma Clark",
        state: "paid",
        due: "2026-11-16",
        amount: 735,
      },
      {
        id: "INV-2050",
        customer: "Kingsway Dental",
        owner: "Sofia Turner",
        state: "sent",
        due: "2027-01-08",
        amount: 3420,
      },
      {
        id: "INV-2051",
        customer: "Silverline Bikes",
        owner: "Daniel Reed",
        state: "paid",
        due: "2026-11-23",
        amount: 1590,
      },
      {
        id: "INV-2052",
        customer: "Meadow Bakery",
        owner: "Emma Clark",
        state: "sent",
        due: "2027-01-12",
        amount: 275,
      },
    ],
  },
});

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
  const t = useTexts(texts);
  const states: Record<string, string> = t.states;
  const money = new Intl.NumberFormat(t.locale, {
    style: "currency",
    currency: t.currency,
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat(t.locale, { dateStyle: "medium" });
  return [
    { id: "customer", header: t.customer, primary: true, size: 160 },
    {
      id: "state",
      header: t.state,
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 104,
    },
    {
      id: "due",
      header: t.date,
      cell: ({ due }) => day.format(new Date(`${due}T00:00`)),
      size: 120,
    },
    { id: "owner", header: t.owner, size: 120 },
    {
      id: "amount",
      header: t.amount,
      numeric: true,
      cell: ({ amount }) => money.format(amount),
      size: 104,
    },
  ];
}

function Everything() {
  const t = useTexts(texts);
  const columns = useInvoiceColumns();
  return (
    <DataTable
      columns={columns}
      data={t.invoices}
      searchable
      selectable
      resizable
      columnMenu
      pageSize={5}
      actions={() => (
        <>
          <Button tone="plain">{t.remind}</Button>
          <Button tone="plain">{t.export}</Button>
        </>
      )}
    />
  );
}

function SortingOnly() {
  const t = useTexts(texts);
  const columns = useInvoiceColumns();
  return (
    <DataTable
      columns={columns}
      data={t.invoices.slice(0, 4)}
      defaultSort={{ id: "amount", desc: true }}
    />
  );
}

function StickyHead() {
  const t = useTexts(texts);
  const columns = useInvoiceColumns();
  return <DataTable columns={columns} data={t.invoices} maxHeight={280} />;
}

function AsCards() {
  const t = useTexts(texts);
  const columns = useInvoiceColumns();
  return (
    <DataTable
      columns={columns}
      data={t.invoices}
      searchable
      selectable
      columnMenu
      pageSize={2}
      style={{ width: 340 }}
    />
  );
}

function FromAServer() {
  const t = useTexts(texts);
  const columns = useInvoiceColumns();
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<DataTableSort | null>(null);
  const [answered, setAnswered] = useState("");
  const asked = `${page} ${sort?.desc}`;
  useEffect(() => {
    const timer = setTimeout(() => setAnswered(asked), 700);
    return () => clearTimeout(timer);
  }, [asked]);
  const rows = t.invoices.toSorted((one, other) =>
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
      rowCount={t.invoices.length}
      pageSize={4}
      page={page}
      onPageChange={setPage}
      sort={sort}
      onSortChange={setSort}
    />
  );
}

export default function DataTableDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.full} note={t.fullNote} of={Everything} />
      <Example title={t.simple} of={SortingOnly} />
      <Example title={t.sticky} note={t.stickyNote} of={StickyHead} />
      <Example title={t.cards} note={t.cardsNote} of={AsCards} />
      <Example title={t.server} note={t.serverNote} of={FromAServer} />
    </Examples>
  );
}
