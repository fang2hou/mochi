import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Ul as i,b as a,ku as o,qi as s,y as c}from"./index-BQNLF7kw.js";import{t as l}from"./data-table-B6horRUh.js";var u=e(n(),1),d=t(),f={title:{ja:`データテーブル`,zh:`数据表格`,en:`Data table`},group:`data`},p=r({ja:{full:`並べ替え、絞り込み、選択、ページ送り`,fullNote:`列の見出しを押すと並べ替え、Shift を押しながらで行の範囲を選択し、見出しの境界をドラッグすると幅を変えられます。`,simple:`並べ替えのみ`,sticky:`見出しの固定`,stickyNote:`maxHeight を指定すると、見出しを残して行だけがスクロールします。`,cards:`スマートフォンでのカード表示`,cardsNote:`画面幅が560px未満になると各行がカードになり、primary を指定した列が見出しになります。`,server:`サーバーからの行取得`,serverNote:`rowCount を指定すると行はそのまま表示され、並べ替え、検索語、ページの変更だけが通知されます。`,number:`請求書番号`,customer:`取引先`,state:`状態`,date:`支払期限`,amount:`金額`,owner:`担当者`,states:{paid:`入金済`,sent:`送付済`,late:`期限超過`},remind:`督促`,export:`書き出し`,locale:`ja-JP`,currency:`JPY`,invoices:[{id:`INV-2041`,customer:`青葉食品`,owner:`佐藤美咲`,state:`paid`,due:`2026-11-02`,amount:284e3},{id:`INV-2042`,customer:`湊印刷`,owner:`鈴木健太`,state:`sent`,due:`2026-12-18`,amount:98e3},{id:`INV-2043`,customer:`楓クリニック`,owner:`高橋由紀`,state:`late`,due:`2026-11-20`,amount:482e3},{id:`INV-2044`,customer:`晴海トラベル`,owner:`佐藤美咲`,state:`paid`,due:`2026-11-09`,amount:64e3},{id:`INV-2045`,customer:`欅書店`,owner:`鈴木健太`,state:`sent`,due:`2026-12-22`,amount:216e3},{id:`INV-2046`,customer:`石橋機工`,owner:`佐藤美咲`,state:`paid`,due:`2026-11-13`,amount:835e3},{id:`INV-2047`,customer:`湖畔ホテル`,owner:`高橋由紀`,state:`late`,due:`2026-11-27`,amount:145e3},{id:`INV-2048`,customer:`若葉造園`,owner:`鈴木健太`,state:`sent`,due:`2026-12-29`,amount:33e4},{id:`INV-2049`,customer:`茜スタジオ`,owner:`佐藤美咲`,state:`paid`,due:`2026-11-16`,amount:118e3},{id:`INV-2050`,customer:`並木歯科`,owner:`高橋由紀`,state:`sent`,due:`2027-01-08`,amount:54e4},{id:`INV-2051`,customer:`銀輪サイクル`,owner:`鈴木健太`,state:`paid`,due:`2026-11-23`,amount:248e3},{id:`INV-2052`,customer:`麦穂ベーカリー`,owner:`佐藤美咲`,state:`sent`,due:`2027-01-12`,amount:45e3}]},zh:{full:`排序、筛选、选择与分页`,fullNote:`点击列标题可排序，按住 Shift 可连续选择多行，拖动两列标题之间的分隔线可调整列宽。`,simple:`仅排序`,sticky:`固定表头`,stickyNote:`设置 maxHeight 后，滚动数据行时表头保持固定。`,cards:`移动端卡片视图`,cardsNote:`宽度小于 560px 时每行转为卡片，标记 primary 的列作为卡片标题。`,server:`服务端分页与排序`,serverNote:`设置 rowCount 后，表格直接渲染传入的行，仅上报排序、搜索词和页码变化。`,number:`账单号`,customer:`客户`,state:`状态`,date:`到期日`,amount:`金额`,owner:`负责人`,states:{paid:`已付款`,sent:`已发送`,late:`已逾期`},remind:`催款`,export:`导出`,locale:`zh-CN`,currency:`CNY`,invoices:[{id:`INV-2041`,customer:`北原食品`,owner:`林晓雯`,state:`paid`,due:`2026-11-02`,amount:14200},{id:`INV-2042`,customer:`海港印务`,owner:`周明远`,state:`sent`,due:`2026-12-18`,amount:4600},{id:`INV-2043`,customer:`枫林门诊`,owner:`陈思语`,state:`late`,due:`2026-11-20`,amount:23800},{id:`INV-2044`,customer:`澄水文旅`,owner:`林晓雯`,state:`paid`,due:`2026-11-09`,amount:3200},{id:`INV-2045`,customer:`橡岭书店`,owner:`周明远`,state:`sent`,due:`2026-12-22`,amount:9500},{id:`INV-2046`,customer:`石桥五金`,owner:`林晓雯`,state:`paid`,due:`2026-11-13`,amount:41600},{id:`INV-2047`,customer:`湖畔酒店`,owner:`陈思语`,state:`late`,due:`2026-11-27`,amount:6800},{id:`INV-2048`,customer:`翠山园艺`,owner:`周明远`,state:`sent`,due:`2026-12-29`,amount:16500},{id:`INV-2049`,customer:`红杉设计`,owner:`林晓雯`,state:`paid`,due:`2026-11-16`,amount:5700},{id:`INV-2050`,customer:`景道口腔`,owner:`陈思语`,state:`sent`,due:`2027-01-08`,amount:26400},{id:`INV-2051`,customer:`银线单车`,owner:`周明远`,state:`paid`,due:`2026-11-23`,amount:12300},{id:`INV-2052`,customer:`麦田烘焙`,owner:`林晓雯`,state:`sent`,due:`2027-01-12`,amount:2150}]},en:{full:`Sorting, filtering, selection and pagination`,fullNote:`Click a column header to sort, hold Shift to select a range of rows, and drag the divider between two headers to change the width.`,simple:`Sorting only`,sticky:`Sticky header`,stickyNote:`With maxHeight, rows scroll beneath the fixed header.`,cards:`Cards on mobile`,cardsNote:`Below 560 px each row becomes a card, using the column marked primary as its title.`,server:`Server-side rows`,serverNote:`With rowCount, the table renders rows as given and only reports sort, query and page changes.`,number:`Invoice`,customer:`Customer`,state:`Status`,date:`Due`,amount:`Amount`,owner:`Owner`,states:{paid:`Paid`,sent:`Sent`,late:`Overdue`},remind:`Remind`,export:`Export`,locale:`en-US`,currency:`USD`,invoices:[{id:`INV-2041`,customer:`Northfield Foods`,owner:`Emma Clark`,state:`paid`,due:`2026-11-02`,amount:1840},{id:`INV-2042`,customer:`Harbor Print`,owner:`Daniel Reed`,state:`sent`,due:`2026-12-18`,amount:620},{id:`INV-2043`,customer:`Maple Clinic`,owner:`Sofia Turner`,state:`late`,due:`2026-11-20`,amount:2975},{id:`INV-2044`,customer:`Brightwater Travel`,owner:`Emma Clark`,state:`paid`,due:`2026-11-09`,amount:410},{id:`INV-2045`,customer:`Oakridge Books`,owner:`Daniel Reed`,state:`sent`,due:`2026-12-22`,amount:1265},{id:`INV-2046`,customer:`Stonebridge Tools`,owner:`Emma Clark`,state:`paid`,due:`2026-11-13`,amount:5380},{id:`INV-2047`,customer:`Lakeside Hotel`,owner:`Sofia Turner`,state:`late`,due:`2026-11-27`,amount:890},{id:`INV-2048`,customer:`Fernhill Garden`,owner:`Daniel Reed`,state:`sent`,due:`2026-12-29`,amount:2140},{id:`INV-2049`,customer:`Redwood Studio`,owner:`Emma Clark`,state:`paid`,due:`2026-11-16`,amount:735},{id:`INV-2050`,customer:`Kingsway Dental`,owner:`Sofia Turner`,state:`sent`,due:`2027-01-08`,amount:3420},{id:`INV-2051`,customer:`Silverline Bikes`,owner:`Daniel Reed`,state:`paid`,due:`2026-11-23`,amount:1590},{id:`INV-2052`,customer:`Meadow Bakery`,owner:`Emma Clark`,state:`sent`,due:`2027-01-12`,amount:275}]}},`data-table.texts`),m={paid:`success`,sent:`neutral`,late:`danger`};function h(){let e=s(p),t=e.states,n=new Intl.NumberFormat(e.locale,{style:`currency`,currency:e.currency,maximumFractionDigits:0}),r=new Intl.DateTimeFormat(e.locale,{dateStyle:`medium`});return[{id:`customer`,header:e.customer,primary:!0,size:152},{id:`state`,header:e.state,accessorFn:({state:e})=>t[e],cell:({state:e})=>(0,d.jsx)(o,{tone:m[e],children:t[e]}),size:128},{id:`due`,header:e.date,cell:({due:e})=>r.format(new Date(`${e}T00:00`)),size:120},{id:`owner`,header:e.owner,size:112},{id:`amount`,header:e.amount,numeric:!0,cell:({amount:e})=>n.format(e),size:104}]}function g(){let e=s(p),t=h();return(0,d.jsx)(l,{columns:t,data:e.invoices,searchable:!0,selectable:!0,resizable:!0,columnMenu:!0,pageSize:5,actions:()=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{tone:`plain`,children:e.remind}),(0,d.jsx)(i,{tone:`plain`,children:e.export})]})})}function _(){let e=s(p),t=h();return(0,d.jsx)(l,{columns:t,data:e.invoices.slice(0,4),defaultSort:{id:`amount`,desc:!0}})}function v(){let e=s(p),t=h();return(0,d.jsx)(l,{columns:t,data:e.invoices,maxHeight:280})}function y(){let e=s(p),t=h();return(0,d.jsx)(l,{columns:t,data:e.invoices,searchable:!0,selectable:!0,columnMenu:!0,pageSize:2,style:{width:340}})}function b(){let e=s(p),t=h(),[n,r]=(0,u.useState)(1),[i,a]=(0,u.useState)(null),[o,c]=(0,u.useState)(``),f=`${n} ${i?.desc}`;(0,u.useEffect)(()=>{let e=setTimeout(()=>c(f),700);return()=>clearTimeout(e)},[f]);let m=e.invoices.toSorted((e,t)=>i===null?0:(e.amount-t.amount)*(i.desc?-1:1));return(0,d.jsx)(l,{columns:t.map(e=>({...e,enableSorting:e.id===`amount`})),data:m.slice((n-1)*4,n*4),loading:f!==o,rowCount:e.invoices.length,pageSize:4,page:n,onPageChange:r,sort:i,onSortChange:a})}function x(){let e=s(p);return(0,d.jsxs)(a,{children:[(0,d.jsx)(c,{id:`everything`,code:{ja:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "入金済",
    sent: "送付済",
    late: "期限超過",
  };
  const money = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium" });
  return [
    { id: "customer", header: "取引先", primary: true, size: 152 },
    {
      id: "state",
      header: "状態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "支払期限",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "担当者", size: 112 },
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
      ]}
      searchable
      selectable
      resizable
      columnMenu
      pageSize={5}
      actions={() => (
        <>
          <Button tone="plain">督促</Button>
          <Button tone="plain">書き出し</Button>
        </>
      )}
    />
  );
}`,zh:`import { Badge, type BadgeTone } from "./ui/badge";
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
    sent: "已发送",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客户", primary: true, size: 152 },
    {
      id: "state",
      header: "状态",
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
    { id: "owner", header: "负责人", size: 112 },
    {
      id: "amount",
      header: "金额",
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
      ]}
      searchable
      selectable
      resizable
      columnMenu
      pageSize={5}
      actions={() => (
        <>
          <Button tone="plain">催款</Button>
          <Button tone="plain">导出</Button>
        </>
      )}
    />
  );
}`,en:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "Paid",
    sent: "Sent",
    late: "Overdue",
  };
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Customer", primary: true, size: 152 },
    {
      id: "state",
      header: "Status",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Due",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Owner", size: 112 },
    {
      id: "amount",
      header: "Amount",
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
      ]}
      searchable
      selectable
      resizable
      columnMenu
      pageSize={5}
      actions={() => (
        <>
          <Button tone="plain">Remind</Button>
          <Button tone="plain">Export</Button>
        </>
      )}
    />
  );
}`,key:`data-table.code.everything`},needs:{parts:[`badge`],packages:[]},title:e.full,note:e.fullNote,of:g}),(0,d.jsx)(c,{id:`sorting-only`,code:{ja:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "入金済",
    sent: "送付済",
    late: "期限超過",
  };
  const money = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium" });
  return [
    { id: "customer", header: "取引先", primary: true, size: 152 },
    {
      id: "state",
      header: "状態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "支払期限",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "担当者", size: 112 },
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
      ].slice(0, 4)}
      defaultSort={{ id: "amount", desc: true }}
    />
  );
}`,zh:`import { Badge, type BadgeTone } from "./ui/badge";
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
    sent: "已发送",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客户", primary: true, size: 152 },
    {
      id: "state",
      header: "状态",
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
    { id: "owner", header: "负责人", size: 112 },
    {
      id: "amount",
      header: "金额",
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
      ].slice(0, 4)}
      defaultSort={{ id: "amount", desc: true }}
    />
  );
}`,en:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "Paid",
    sent: "Sent",
    late: "Overdue",
  };
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Customer", primary: true, size: 152 },
    {
      id: "state",
      header: "Status",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Due",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Owner", size: 112 },
    {
      id: "amount",
      header: "Amount",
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
      ].slice(0, 4)}
      defaultSort={{ id: "amount", desc: true }}
    />
  );
}`,key:`data-table.code.sorting-only`},needs:{parts:[`badge`],packages:[]},title:e.simple,of:_}),(0,d.jsx)(c,{id:`sticky-head`,code:{ja:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "入金済",
    sent: "送付済",
    late: "期限超過",
  };
  const money = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium" });
  return [
    { id: "customer", header: "取引先", primary: true, size: 152 },
    {
      id: "state",
      header: "状態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "支払期限",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "担当者", size: 112 },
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
      ]}
      maxHeight={280}
    />
  );
}`,zh:`import { Badge, type BadgeTone } from "./ui/badge";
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
    sent: "已发送",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客户", primary: true, size: 152 },
    {
      id: "state",
      header: "状态",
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
    { id: "owner", header: "负责人", size: 112 },
    {
      id: "amount",
      header: "金额",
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
      ]}
      maxHeight={280}
    />
  );
}`,en:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "Paid",
    sent: "Sent",
    late: "Overdue",
  };
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Customer", primary: true, size: 152 },
    {
      id: "state",
      header: "Status",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Due",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Owner", size: 112 },
    {
      id: "amount",
      header: "Amount",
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
      ]}
      maxHeight={280}
    />
  );
}`,key:`data-table.code.sticky-head`},needs:{parts:[`badge`],packages:[]},title:e.sticky,note:e.stickyNote,of:v}),(0,d.jsx)(c,{id:`as-cards`,code:{ja:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "入金済",
    sent: "送付済",
    late: "期限超過",
  };
  const money = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium" });
  return [
    { id: "customer", header: "取引先", primary: true, size: 152 },
    {
      id: "state",
      header: "状態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "支払期限",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "担当者", size: 112 },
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
      ]}
      searchable
      selectable
      columnMenu
      pageSize={2}
      style={{ width: 340 }}
    />
  );
}`,zh:`import { Badge, type BadgeTone } from "./ui/badge";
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
    sent: "已发送",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客户", primary: true, size: 152 },
    {
      id: "state",
      header: "状态",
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
    { id: "owner", header: "负责人", size: 112 },
    {
      id: "amount",
      header: "金额",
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
      ]}
      searchable
      selectable
      columnMenu
      pageSize={2}
      style={{ width: 340 }}
    />
  );
}`,en:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "Paid",
    sent: "Sent",
    late: "Overdue",
  };
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Customer", primary: true, size: 152 },
    {
      id: "state",
      header: "Status",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Due",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Owner", size: 112 },
    {
      id: "amount",
      header: "Amount",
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
      ]}
      searchable
      selectable
      columnMenu
      pageSize={2}
      style={{ width: 340 }}
    />
  );
}`,key:`data-table.code.as-cards`},needs:{parts:[`badge`],packages:[]},title:e.cards,note:e.cardsNote,of:y}),(0,d.jsx)(c,{id:`from-a-server`,code:{ja:`import { useEffect, useState } from "react";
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
    paid: "入金済",
    sent: "送付済",
    late: "期限超過",
  };
  const money = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium" });
  return [
    { id: "customer", header: "取引先", primary: true, size: 152 },
    {
      id: "state",
      header: "状態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "支払期限",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "担当者", size: 112 },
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
}`,zh:`import { useEffect, useState } from "react";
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
    sent: "已发送",
    late: "已逾期",
  };
  const money = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" });
  return [
    { id: "customer", header: "客户", primary: true, size: 152 },
    {
      id: "state",
      header: "状态",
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
    { id: "owner", header: "负责人", size: 112 },
    {
      id: "amount",
      header: "金额",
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
}`,en:`import { useEffect, useState } from "react";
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
    paid: "Paid",
    sent: "Sent",
    late: "Overdue",
  };
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
  return [
    { id: "customer", header: "Customer", primary: true, size: 152 },
    {
      id: "state",
      header: "Status",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "Due",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "Owner", size: 112 },
    {
      id: "amount",
      header: "Amount",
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
}`,key:`data-table.code.from-a-server`},needs:{parts:[`badge`],packages:[]},title:e.server,note:e.serverNote,of:b})]})}export{x as default,f as meta,p as texts};