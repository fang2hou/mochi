import {
  AreaChart,
  BarChart,
  LineChart,
  PieChart,
  Sparkline,
} from "../../../registry/ui/chart";
import { describePart } from "../description";

const data = [
  { month: "Jan", online: 42, counter: 28 },
  { month: "Feb", online: 51, counter: 24 },
  { month: "Mar", online: 47, counter: 31 },
  { month: "Apr", online: 63, counter: 29 },
  { month: "May", online: 58, counter: 35 },
];
const config = { online: { label: "Online" }, counter: { label: "Counter" } };
const shares = [
  { team: "Design", hours: 46 },
  { team: "Sales", hours: 32 },
  { team: "Support", hours: 22 },
];
const still = `
  [data-cell] * { transition: none !important; animation: none !important; }
  [data-cell] .ui-chart__legend { align-items: flex-start !important; }
  [data-cell] .ui-chart__scale {
    display: block;
    position: relative;
    width: 25px;
  }
  [data-cell] .ui-chart__scale > span {
    position: absolute;
    inset-inline-end: var(--space-5);
    height: var(--leading-label) !important;
    line-height: var(--leading-label) !important;
    margin-bottom: calc(var(--leading-label) / -2);
  }
  [data-cell] .ui-chart__names {
    grid-column: 1 / -1 !important;
    margin-inline-start: 25px;
  }
  [data-cell] .ui-chart__mark { stroke-width: 1 !important; }
  [data-cell] .ui-chart__bar {
    border-inline: 0 !important;
    transform: scaleX(0.92);
  }
  [data-cell] .ui-sparkline .ui-chart__bar { transform: scaleX(0.82); }
  [data-cell] .ui-chart__bar[data-stacked] {
    border-block: 0 !important;
    transform: scale(0.97);
    transform-origin: 50% 100%;
  }
  [data-cell] .ui-pie__amount { min-width: 2.4em; white-space: nowrap; }
  [data-cell] .ui-pie__part { align-items: center; }`;
const charts = { bar: BarChart, line: LineChart, area: AreaChart };

export default describePart(
  {
    component: "Chart",
    code: '<BarChart data={data} config={config} xKey="month" />',
    root: ".ui-chart:not(:has(.ui-pie))",
    variants: { kind: ["bar", "line", "area", "stacked"] },
    width: 420,
    restsAfter: 1200,
    sheet: still,
    render: ({ kind }) => {
      const Chart = charts[kind === "stacked" ? "bar" : (kind as "bar")];
      return (
        <Chart
          data={data}
          config={config}
          xKey="month"
          height={200}
          stacked={kind === "stacked"}
        />
      );
    },
    layers: { ".ui-chart": { width: "fixed" } },
  },
  {
    component: "PieChart",
    code: '<PieChart data={data} dataKey="hours" nameKey="team" />',
    root: ".ui-chart:has(.ui-pie)",
    variants: {},
    width: 420,
    restsAfter: 1200,
    sheet: still,
    render: () => (
      <PieChart
        data={shares}
        dataKey="hours"
        nameKey="team"
        totalLabel="Hours"
      />
    ),
    layers: {
      ".ui-chart": { width: "fixed" },
      ".ui-pie__ring > svg": {
        name: "ring",
        drawing: true,
        width: "fixed",
        height: "fixed",
      },
    },
  },
  {
    component: "Sparkline",
    code: "<Sparkline data={data} form={form} />",
    root: ".ui-sparkline",
    variants: { form: ["line", "area", "bar"] },
    restsAfter: 1200,
    sheet: still,
    render: ({ form }) => (
      <Sparkline
        data={[12, 18, 15, 22, 19, 27, 31]}
        form={form as "line" | "area" | "bar"}
      />
    ),
  },
);
