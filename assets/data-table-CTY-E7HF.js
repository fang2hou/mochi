var e={texts:{full:`정렬, 필터, 선택 및 페이지네이션`,fullNote:`열 머리글을 눌러 정렬하고, Shift를 누른 채로 행 범위를 선택하며, 두 머리글 사이 경계선을 끌어 너비를 조절합니다.`,simple:`정렬만 사용`,sticky:`고정 머리글`,stickyNote:`maxHeight를 지정하면 머리글 아래에서 행만 스크롤됩니다.`,cards:`모바일 카드 보기`,cardsNote:`너비가 560px 미만이면 각 행이 카드로 바뀌며, primary가 지정된 열이 제목이 됩니다.`,server:`서버 측 행 데이터`,serverNote:`rowCount를 지정하면 전달된 행을 그대로 표시하고 정렬, 검색어, 페이지 변경만 알립니다.`,number:`청구서 번호`,customer:`고객사`,state:`상태`,date:`납부기한`,amount:`금액`,owner:`담당자`,states:{paid:`입금완료`,sent:`발송됨`,late:`연체`},remind:`독촉`,export:`내보내기`,locale:`ko-KR`,currency:`KRW`,invoices:[{id:`INV-2041`,customer:`청솔식품`,owner:`김서연`,state:`paid`,due:`2026-11-02`,amount:264e4},{id:`INV-2042`,customer:`나루인쇄`,owner:`박지훈`,state:`sent`,due:`2026-12-18`,amount:84e4},{id:`INV-2043`,customer:`단풍의원`,owner:`이수진`,state:`late`,due:`2026-11-20`,amount:415e4},{id:`INV-2044`,customer:`맑은물여행`,owner:`김서연`,state:`paid`,due:`2026-11-09`,amount:58e4},{id:`INV-2045`,customer:`느티나무서점`,owner:`박지훈`,state:`sent`,due:`2026-12-22`,amount:178e4},{id:`INV-2046`,customer:`돌다리공구`,owner:`김서연`,state:`paid`,due:`2026-11-13`,amount:745e4},{id:`INV-2047`,customer:`호수호텔`,owner:`이수진`,state:`late`,due:`2026-11-27`,amount:125e4},{id:`INV-2048`,customer:`푸른언덕조경`,owner:`박지훈`,state:`sent`,due:`2026-12-29`,amount:298e4},{id:`INV-2049`,customer:`붉은숲스튜디오`,owner:`김서연`,state:`paid`,due:`2026-11-16`,amount:104e4},{id:`INV-2050`,customer:`한길치과`,owner:`이수진`,state:`sent`,due:`2027-01-08`,amount:482e4},{id:`INV-2051`,customer:`은빛자전거`,owner:`박지훈`,state:`paid`,due:`2026-11-23`,amount:223e4},{id:`INV-2052`,customer:`들판베이커리`,owner:`김서연`,state:`sent`,due:`2027-01-12`,amount:39e4}]},code:{everything:`import { Badge, type BadgeTone } from "./ui/badge";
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
    paid: "입금완료",
    sent: "발송됨",
    late: "연체",
  };
  const money = new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "고객사", primary: true, size: 152 },
    {
      id: "state",
      header: "상태",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "납부기한",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "담당자", size: 112 },
    {
      id: "amount",
      header: "금액",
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
          customer: "청솔식품",
          owner: "김서연",
          state: "paid",
          due: "2026-11-02",
          amount: 2640000,
        },
        {
          id: "INV-2042",
          customer: "나루인쇄",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-18",
          amount: 840000,
        },
        {
          id: "INV-2043",
          customer: "단풍의원",
          owner: "이수진",
          state: "late",
          due: "2026-11-20",
          amount: 4150000,
        },
        {
          id: "INV-2044",
          customer: "맑은물여행",
          owner: "김서연",
          state: "paid",
          due: "2026-11-09",
          amount: 580000,
        },
        {
          id: "INV-2045",
          customer: "느티나무서점",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-22",
          amount: 1780000,
        },
        {
          id: "INV-2046",
          customer: "돌다리공구",
          owner: "김서연",
          state: "paid",
          due: "2026-11-13",
          amount: 7450000,
        },
        {
          id: "INV-2047",
          customer: "호수호텔",
          owner: "이수진",
          state: "late",
          due: "2026-11-27",
          amount: 1250000,
        },
        {
          id: "INV-2048",
          customer: "푸른언덕조경",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-29",
          amount: 2980000,
        },
        {
          id: "INV-2049",
          customer: "붉은숲스튜디오",
          owner: "김서연",
          state: "paid",
          due: "2026-11-16",
          amount: 1040000,
        },
        {
          id: "INV-2050",
          customer: "한길치과",
          owner: "이수진",
          state: "sent",
          due: "2027-01-08",
          amount: 4820000,
        },
        {
          id: "INV-2051",
          customer: "은빛자전거",
          owner: "박지훈",
          state: "paid",
          due: "2026-11-23",
          amount: 2230000,
        },
        {
          id: "INV-2052",
          customer: "들판베이커리",
          owner: "김서연",
          state: "sent",
          due: "2027-01-12",
          amount: 390000,
        },
      ]}
      searchable
      selectable
      resizable
      columnMenu
      pageSize={5}
      actions={() => (
        <>
          <Button tone="plain">독촉</Button>
          <Button tone="plain">내보내기</Button>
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
    paid: "입금완료",
    sent: "발송됨",
    late: "연체",
  };
  const money = new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "고객사", primary: true, size: 152 },
    {
      id: "state",
      header: "상태",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "납부기한",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "담당자", size: 112 },
    {
      id: "amount",
      header: "금액",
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
          customer: "청솔식품",
          owner: "김서연",
          state: "paid",
          due: "2026-11-02",
          amount: 2640000,
        },
        {
          id: "INV-2042",
          customer: "나루인쇄",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-18",
          amount: 840000,
        },
        {
          id: "INV-2043",
          customer: "단풍의원",
          owner: "이수진",
          state: "late",
          due: "2026-11-20",
          amount: 4150000,
        },
        {
          id: "INV-2044",
          customer: "맑은물여행",
          owner: "김서연",
          state: "paid",
          due: "2026-11-09",
          amount: 580000,
        },
        {
          id: "INV-2045",
          customer: "느티나무서점",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-22",
          amount: 1780000,
        },
        {
          id: "INV-2046",
          customer: "돌다리공구",
          owner: "김서연",
          state: "paid",
          due: "2026-11-13",
          amount: 7450000,
        },
        {
          id: "INV-2047",
          customer: "호수호텔",
          owner: "이수진",
          state: "late",
          due: "2026-11-27",
          amount: 1250000,
        },
        {
          id: "INV-2048",
          customer: "푸른언덕조경",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-29",
          amount: 2980000,
        },
        {
          id: "INV-2049",
          customer: "붉은숲스튜디오",
          owner: "김서연",
          state: "paid",
          due: "2026-11-16",
          amount: 1040000,
        },
        {
          id: "INV-2050",
          customer: "한길치과",
          owner: "이수진",
          state: "sent",
          due: "2027-01-08",
          amount: 4820000,
        },
        {
          id: "INV-2051",
          customer: "은빛자전거",
          owner: "박지훈",
          state: "paid",
          due: "2026-11-23",
          amount: 2230000,
        },
        {
          id: "INV-2052",
          customer: "들판베이커리",
          owner: "김서연",
          state: "sent",
          due: "2027-01-12",
          amount: 390000,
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
    paid: "입금완료",
    sent: "발송됨",
    late: "연체",
  };
  const money = new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "고객사", primary: true, size: 152 },
    {
      id: "state",
      header: "상태",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "납부기한",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "담당자", size: 112 },
    {
      id: "amount",
      header: "금액",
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
          customer: "청솔식품",
          owner: "김서연",
          state: "paid",
          due: "2026-11-02",
          amount: 2640000,
        },
        {
          id: "INV-2042",
          customer: "나루인쇄",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-18",
          amount: 840000,
        },
        {
          id: "INV-2043",
          customer: "단풍의원",
          owner: "이수진",
          state: "late",
          due: "2026-11-20",
          amount: 4150000,
        },
        {
          id: "INV-2044",
          customer: "맑은물여행",
          owner: "김서연",
          state: "paid",
          due: "2026-11-09",
          amount: 580000,
        },
        {
          id: "INV-2045",
          customer: "느티나무서점",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-22",
          amount: 1780000,
        },
        {
          id: "INV-2046",
          customer: "돌다리공구",
          owner: "김서연",
          state: "paid",
          due: "2026-11-13",
          amount: 7450000,
        },
        {
          id: "INV-2047",
          customer: "호수호텔",
          owner: "이수진",
          state: "late",
          due: "2026-11-27",
          amount: 1250000,
        },
        {
          id: "INV-2048",
          customer: "푸른언덕조경",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-29",
          amount: 2980000,
        },
        {
          id: "INV-2049",
          customer: "붉은숲스튜디오",
          owner: "김서연",
          state: "paid",
          due: "2026-11-16",
          amount: 1040000,
        },
        {
          id: "INV-2050",
          customer: "한길치과",
          owner: "이수진",
          state: "sent",
          due: "2027-01-08",
          amount: 4820000,
        },
        {
          id: "INV-2051",
          customer: "은빛자전거",
          owner: "박지훈",
          state: "paid",
          due: "2026-11-23",
          amount: 2230000,
        },
        {
          id: "INV-2052",
          customer: "들판베이커리",
          owner: "김서연",
          state: "sent",
          due: "2027-01-12",
          amount: 390000,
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
    paid: "입금완료",
    sent: "발송됨",
    late: "연체",
  };
  const money = new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "고객사", primary: true, size: 152 },
    {
      id: "state",
      header: "상태",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "납부기한",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "담당자", size: 112 },
    {
      id: "amount",
      header: "금액",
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
          customer: "청솔식품",
          owner: "김서연",
          state: "paid",
          due: "2026-11-02",
          amount: 2640000,
        },
        {
          id: "INV-2042",
          customer: "나루인쇄",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-18",
          amount: 840000,
        },
        {
          id: "INV-2043",
          customer: "단풍의원",
          owner: "이수진",
          state: "late",
          due: "2026-11-20",
          amount: 4150000,
        },
        {
          id: "INV-2044",
          customer: "맑은물여행",
          owner: "김서연",
          state: "paid",
          due: "2026-11-09",
          amount: 580000,
        },
        {
          id: "INV-2045",
          customer: "느티나무서점",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-22",
          amount: 1780000,
        },
        {
          id: "INV-2046",
          customer: "돌다리공구",
          owner: "김서연",
          state: "paid",
          due: "2026-11-13",
          amount: 7450000,
        },
        {
          id: "INV-2047",
          customer: "호수호텔",
          owner: "이수진",
          state: "late",
          due: "2026-11-27",
          amount: 1250000,
        },
        {
          id: "INV-2048",
          customer: "푸른언덕조경",
          owner: "박지훈",
          state: "sent",
          due: "2026-12-29",
          amount: 2980000,
        },
        {
          id: "INV-2049",
          customer: "붉은숲스튜디오",
          owner: "김서연",
          state: "paid",
          due: "2026-11-16",
          amount: 1040000,
        },
        {
          id: "INV-2050",
          customer: "한길치과",
          owner: "이수진",
          state: "sent",
          due: "2027-01-08",
          amount: 4820000,
        },
        {
          id: "INV-2051",
          customer: "은빛자전거",
          owner: "박지훈",
          state: "paid",
          due: "2026-11-23",
          amount: 2230000,
        },
        {
          id: "INV-2052",
          customer: "들판베이커리",
          owner: "김서연",
          state: "sent",
          due: "2027-01-12",
          amount: 390000,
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
    paid: "입금완료",
    sent: "발송됨",
    late: "연체",
  };
  const money = new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  });
  const day = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium" });
  return [
    { id: "customer", header: "고객사", primary: true, size: 152 },
    {
      id: "state",
      header: "상태",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 128,
    },
    {
      id: "due",
      header: "납부기한",
      cell: ({ due }) => day.format(new Date(\`\${due}T00:00\`)),
      size: 120,
    },
    { id: "owner", header: "담당자", size: 112 },
    {
      id: "amount",
      header: "금액",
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
      customer: "청솔식품",
      owner: "김서연",
      state: "paid",
      due: "2026-11-02",
      amount: 2640000,
    },
    {
      id: "INV-2042",
      customer: "나루인쇄",
      owner: "박지훈",
      state: "sent",
      due: "2026-12-18",
      amount: 840000,
    },
    {
      id: "INV-2043",
      customer: "단풍의원",
      owner: "이수진",
      state: "late",
      due: "2026-11-20",
      amount: 4150000,
    },
    {
      id: "INV-2044",
      customer: "맑은물여행",
      owner: "김서연",
      state: "paid",
      due: "2026-11-09",
      amount: 580000,
    },
    {
      id: "INV-2045",
      customer: "느티나무서점",
      owner: "박지훈",
      state: "sent",
      due: "2026-12-22",
      amount: 1780000,
    },
    {
      id: "INV-2046",
      customer: "돌다리공구",
      owner: "김서연",
      state: "paid",
      due: "2026-11-13",
      amount: 7450000,
    },
    {
      id: "INV-2047",
      customer: "호수호텔",
      owner: "이수진",
      state: "late",
      due: "2026-11-27",
      amount: 1250000,
    },
    {
      id: "INV-2048",
      customer: "푸른언덕조경",
      owner: "박지훈",
      state: "sent",
      due: "2026-12-29",
      amount: 2980000,
    },
    {
      id: "INV-2049",
      customer: "붉은숲스튜디오",
      owner: "김서연",
      state: "paid",
      due: "2026-11-16",
      amount: 1040000,
    },
    {
      id: "INV-2050",
      customer: "한길치과",
      owner: "이수진",
      state: "sent",
      due: "2027-01-08",
      amount: 4820000,
    },
    {
      id: "INV-2051",
      customer: "은빛자전거",
      owner: "박지훈",
      state: "paid",
      due: "2026-11-23",
      amount: 2230000,
    },
    {
      id: "INV-2052",
      customer: "들판베이커리",
      owner: "김서연",
      state: "sent",
      due: "2027-01-12",
      amount: 390000,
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