import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  type IRunOptions,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from "docx";
import { chromium } from "playwright-core";
import PptxGenJS from "pptxgenjs";
import { createServer } from "vite";
import { languagesByKinship } from "../preview/src/languages";
import type { Proposal, Sheet } from "./document-sheets";

// Writes the files that the example `document-making` hands out, from its own texts.

const target = join(import.meta.dir, "../preview/public/documents");
const pageOfTheTool = join(
  import.meta.dir,
  "../preview/src/documents-page.tsx",
);

const ink = {
  ground: "FFFDF8",
  strong: "33271A",
  text: "4B4034",
  quiet: "786C5D",
  line: "E6DECE",
  bar: "CFC3AE",
  gold: "EDBD55",
  tint: "FAEDCB",
} as const;

// What Office has on every computer of that language.
const fonts: Readonly<Record<string, string>> = {
  ja: "Yu Gothic",
  zh: "Microsoft YaHei",
  "zh-Hant": "Microsoft JhengHei",
  ko: "Malgun Gothic",
};
const fontOf = (language: string) => fonts[language] ?? "Arial";

type Block = Sheet["blocks"][number];

const wide = 13.333;
// One hundredth of the width of a slide, in inches and in points.
const u = wide / 100;
const points = (size: number) => Math.round(size * u * 72 * 2) / 2;

async function slidesOf(sheets: readonly Sheet[], font: string) {
  const deck = new PptxGenJS();
  deck.layout = "LAYOUT_WIDE";
  deck.title = sheets[0]?.title ?? "";
  deck.theme = { headFontFace: font, bodyFontFace: font };
  const words = (size: number, color: string, bold = false) => ({
    fontFace: font,
    fontSize: points(size),
    color,
    bold,
    margin: 0,
  });
  const left = 6.5 * u;
  const width = wide - 2 * left;

  // Draws a block from a height on and gives the height below it.
  const draw = (
    slide: PptxGenJS.Slide,
    block: Block,
    x: number,
    y: number,
    w: number,
  ): number => {
    switch (block.kind) {
      case "text": {
        const h = 9 * u;
        slide.addText(block.text, {
          x,
          y,
          w,
          h,
          ...words(2.3, ink.text),
          valign: "top",
          lineSpacingMultiple: 1.25,
        });
        return y + h;
      }
      case "figures": {
        const step = w / block.items.length;
        block.items.forEach(({ value, unit, label }, at) => {
          slide.addText(
            [
              { text: value, options: words(6.6, ink.strong, true) },
              { text: ` ${unit}`, options: words(2.2, ink.strong, true) },
            ],
            { x: x + at * step, y, w: step, h: 8 * u, margin: 0 },
          );
          slide.addText(label, {
            x: x + at * step,
            y: y + 8 * u,
            w: step - 2 * u,
            h: 6 * u,
            ...words(2, ink.quiet),
            valign: "top",
          });
        });
        return y + 14.5 * u;
      }
      case "list": {
        if (block.look === "points") {
          slide.addText(
            block.items.map(({ head }) => ({
              text: head,
              options: {
                bullet: { indent: 14 },
                breakLine: true,
                paraSpaceAfter: 7,
              },
            })),
            { x, y, w, h: 25 * u, ...words(2.3, ink.text), valign: "top" },
          );
          return y + 25 * u;
        }
        const gap = 3 * u;
        const each = (w - gap * (block.items.length - 1)) / block.items.length;
        block.items.forEach(({ mark, head, body }, at) => {
          const from = x + at * (each + gap);
          slide.addShape("rect", {
            x: from,
            y,
            w: each,
            h: 0.35 * u,
            fill: { color: ink.gold },
            line: { color: ink.gold, width: 0 },
          });
          slide.addText(
            [
              ...(mark === undefined
                ? []
                : [
                    {
                      text: mark,
                      options: { ...words(2, ink.quiet), breakLine: true },
                    },
                  ]),
              {
                text: head,
                options: { ...words(2.5, ink.strong, true), breakLine: true },
              },
              { text: body ?? "", options: words(2.1, ink.text) },
            ],
            {
              x: from,
              y: y + 1.8 * u,
              w: each,
              h: 20 * u,
              margin: 0,
              valign: "top",
              paraSpaceAfter: 5,
            },
          );
        });
        return y + 22 * u;
      }
      case "table":
        slide.addTable(
          block.rows.map((row, at) =>
            row.map((text, column) => ({
              text,
              options: {
                ...words(
                  2.1,
                  ink.strong,
                  at === 0 || column === 0 || column === row.length - 1,
                ),
                margin: [0, 0.1, 0, 0.1] as [number, number, number, number],
                valign: "middle" as const,
                ...(column === row.length - 1 && { fill: { color: ink.tint } }),
                border: [
                  { type: "none" as const },
                  { type: "none" as const },
                  {
                    type: "solid" as const,
                    pt: 1,
                    color: at === 0 ? ink.quiet : ink.line,
                  },
                  { type: "none" as const },
                ] as [
                  PptxGenJS.BorderProps,
                  PptxGenJS.BorderProps,
                  PptxGenJS.BorderProps,
                  PptxGenJS.BorderProps,
                ],
              },
            })),
          ),
          { x, y, w, rowH: 5.6 * u },
        );
        return y + block.rows.length * 5.6 * u;
      case "chart":
        slide.addText(
          [
            { text: block.name, options: words(2.1, ink.strong, true) },
            { text: `  ${block.unit}`, options: words(1.8, ink.quiet) },
          ],
          { x, y, w, h: 3.5 * u, margin: 0 },
        );
        slide.addChart(
          deck.ChartType.bar,
          [
            {
              name: block.name,
              labels: [...block.labels],
              values: [...block.values],
            },
          ],
          {
            x: x - 0.1,
            y: y + 3.5 * u,
            w: w + 0.2,
            h: 28 * u,
            chartColors: block.values.map((_, at) =>
              at === block.values.length - 1 ? ink.gold : ink.bar,
            ),
            barGapWidthPct: 60,
            valAxisHidden: true,
            valAxisMinVal: 0,
            valGridLine: { style: "none" },
            catAxisLabelColor: ink.quiet,
            catAxisLabelFontFace: font,
            catAxisLabelFontSize: points(1.8),
            showValue: true,
            dataLabelColor: ink.strong,
            dataLabelFontFace: font,
            dataLabelFontSize: points(1.9),
            dataLabelPosition: "outEnd",
            showLegend: false,
          },
        );
        return y + 32 * u;
    }
  };

  for (const sheet of sheets) {
    const slide = deck.addSlide();
    slide.background = { color: ink.ground };
    if (sheet.id === "cover") {
      const [lead, ...facts] = sheet.blocks;
      slide.addShape("rect", {
        x: 0,
        y: 0,
        w: wide,
        h: 5,
        fill: { color: ink.strong },
      });
      slide.addText(sheet.title, {
        x: left,
        y: 1,
        w: width,
        h: 2.4,
        ...words(5.2, ink.ground, true),
        valign: "bottom",
      });
      if (lead?.kind === "text")
        slide.addText(lead.text, {
          x: left,
          y: 3.6,
          w: width,
          h: 0.7,
          ...words(2.3, ink.ground),
          valign: "top",
        });
      facts.forEach((fact, at) => {
        if (fact.kind !== "text") return;
        slide.addText(fact.text, {
          x: left + (at * width) / facts.length,
          y: 5.8,
          w: width / facts.length - 0.2,
          h: 0.8,
          ...words(2.3, ink.text),
          valign: "middle",
        });
      });
      continue;
    }
    slide.addText(sheet.title, {
      x: left,
      y: 5 * u,
      w: width,
      h: 6 * u,
      ...words(3.6, ink.strong, true),
      valign: "middle",
      fit: "shrink",
    });
    const top = 14.5 * u;
    const [first, ...beside] = sheet.blocks;
    if (first?.kind === "chart") {
      draw(slide, first, left, top, width * 0.64);
      let y = top + 5 * u;
      for (const block of beside)
        y = draw(slide, block, left + width * 0.7, y, width * 0.3);
    } else {
      let y = top;
      for (const block of sheet.blocks)
        y = draw(slide, block, left, y, width) + 2 * u;
    }
  }
  return (await deck.write({ outputType: "nodebuffer" })) as Buffer;
}

async function paperOf(
  sheets: readonly Sheet[],
  font: string,
  chart: { readonly data: Buffer; readonly ratio: number },
) {
  const run = (text: string, options: IRunOptions = {}) =>
    new TextRun({ text, ...options });
  const none = { style: BorderStyle.NONE, size: 0, color: "auto" };
  const noBorders = { top: none, bottom: none, left: none, right: none };
  const full = 9638;
  const columns = (
    cells: readonly (readonly Paragraph[])[],
    top: { readonly style: typeof BorderStyle.SINGLE } | undefined,
  ) => {
    const each = Math.floor(full / cells.length);
    return new Table({
      width: { size: full, type: WidthType.DXA },
      columnWidths: cells.map(() => each),
      layout: TableLayoutType.FIXED,
      borders: { ...noBorders, insideHorizontal: none, insideVertical: none },
      rows: [
        new TableRow({
          children: cells.map(
            (children) =>
              new TableCell({
                width: { size: each, type: WidthType.DXA },
                borders: {
                  ...noBorders,
                  ...(top && { top: { ...top, size: 12, color: ink.gold } }),
                },
                margins: { top: 100, bottom: 100, left: 0, right: 160 },
                children: [...children],
              }),
          ),
        }),
      ],
    });
  };
  const small = (text: string) =>
    new Paragraph({ children: [run(text, { size: 18, color: ink.quiet })] });

  const drawn = (block: Block): (Paragraph | Table)[] => {
    switch (block.kind) {
      case "text":
        return [
          new Paragraph({
            spacing: { before: 120, after: 160 },
            children: [run(block.text)],
          }),
        ];
      case "figures":
        return [
          columns(
            block.items.map(({ value, unit, label }) => [
              new Paragraph({
                children: [
                  run(value, { size: 52, bold: true, color: ink.strong }),
                  run(` ${unit}`, { bold: true, color: ink.strong }),
                ],
              }),
              small(label),
            ]),
            undefined,
          ),
        ];
      case "list":
        return block.look === "points"
          ? block.items.map(
              ({ head }) =>
                new Paragraph({
                  bullet: { level: 0 },
                  spacing: { after: 60 },
                  children: [run(head)],
                }),
            )
          : [
              columns(
                block.items.map(({ mark, head, body }) => [
                  ...(mark === undefined ? [] : [small(mark)]),
                  new Paragraph({
                    spacing: { after: 40 },
                    children: [run(head, { bold: true, color: ink.strong })],
                  }),
                  new Paragraph({
                    children: [run(body ?? "", { size: 19 })],
                  }),
                ]),
                { style: BorderStyle.SINGLE },
              ),
            ];
      case "table": {
        const each = Math.floor(full / (block.rows[0]?.length ?? 1));
        return [
          new Table({
            width: { size: full, type: WidthType.DXA },
            columnWidths: (block.rows[0] ?? []).map(() => each),
            layout: TableLayoutType.FIXED,
            borders: {
              ...noBorders,
              insideHorizontal: none,
              insideVertical: none,
            },
            rows: block.rows.map(
              (row, at) =>
                new TableRow({
                  children: row.map(
                    (text, column) =>
                      new TableCell({
                        width: { size: each, type: WidthType.DXA },
                        verticalAlign: VerticalAlign.CENTER,
                        margins: { top: 90, bottom: 90, left: 100, right: 100 },
                        borders: {
                          ...noBorders,
                          bottom: {
                            style: BorderStyle.SINGLE,
                            size: 6,
                            color: at === 0 ? ink.quiet : ink.line,
                          },
                        },
                        ...(column === row.length - 1 && {
                          shading: {
                            type: ShadingType.CLEAR,
                            color: "auto",
                            fill: ink.tint,
                          },
                        }),
                        children: [
                          new Paragraph({
                            children: [
                              run(text, {
                                size: 19,
                                color: ink.strong,
                                bold:
                                  at === 0 ||
                                  column === 0 ||
                                  column === row.length - 1,
                              }),
                            ],
                          }),
                        ],
                      }),
                  ),
                }),
            ),
          }),
        ];
      }
      case "chart":
        return [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [
              new ImageRun({
                type: "png",
                data: chart.data,
                transformation: {
                  width: 440,
                  height: Math.round(440 / chart.ratio),
                },
                altText: {
                  name: block.name,
                  title: block.name,
                  description: block.labels
                    .map((label, at) => `${label} ${block.values[at]}`)
                    .join(", "),
                },
              }),
            ],
          }),
        ];
    }
  };

  const children = sheets.flatMap((sheet, at) => {
    if (sheet.id !== "cover")
      return [
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          keepNext: true,
          pageBreakBefore: at > 0 && at % 2 === 0,
          spacing: { before: at % 2 === 0 ? 0 : 480, after: 200 },
          children: [run(sheet.title)],
        }),
        ...sheet.blocks.flatMap(drawn),
      ];
    const [lead, ...facts] = sheet.blocks;
    return [
      new Table({
        width: { size: full, type: WidthType.DXA },
        columnWidths: [full],
        borders: { ...noBorders, insideHorizontal: none, insideVertical: none },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: noBorders,
                shading: {
                  type: ShadingType.CLEAR,
                  color: "auto",
                  fill: ink.strong,
                },
                margins: { top: 1000, bottom: 480, left: 480, right: 480 },
                children: [
                  new Paragraph({
                    heading: HeadingLevel.TITLE,
                    children: [run(sheet.title)],
                  }),
                  ...(lead?.kind === "text"
                    ? [
                        new Paragraph({
                          children: [run(lead.text, { color: ink.ground })],
                        }),
                      ]
                    : []),
                ],
              }),
            ],
          }),
        ],
      }),
      columns(
        facts.map((fact) => [
          new Paragraph({
            spacing: { before: 160 },
            children: [run(fact.kind === "text" ? fact.text : "")],
          }),
        ]),
        undefined,
      ),
    ];
  });

  return Packer.toBuffer(
    new Document({
      title: sheets[0]?.title ?? "",
      creator: "",
      styles: {
        default: {
          document: {
            run: { font, size: 21, color: ink.text },
            paragraph: { spacing: { line: 320 } },
          },
          title: {
            run: { font, size: 44, bold: true, color: ink.ground },
            paragraph: { spacing: { after: 160, line: 300 } },
          },
          heading1: { run: { font, size: 30, bold: true, color: ink.strong } },
        },
      },
      sections: [
        {
          properties: {
            page: {
              size: { width: 11906, height: 16838 },
              margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 },
            },
          },
          children,
        },
      ],
    }),
  );
}

const server = await createServer({
  configFile: join(import.meta.dir, "../preview/vite.config.ts"),
  server: { port: 5198, strictPort: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  await mkdir(target, { recursive: true });
  const address = server.resolvedUrls?.local[0];
  await Promise.all(
    languagesByKinship.map(async (language) => {
      const page = await browser.newPage({
        viewport: { width: 1280, height: 720 },
        deviceScaleFactor: 2,
        colorScheme: "light",
      });
      page.setDefaultTimeout(40_000);
      await page.goto(`${address}?lang=${language}#/document-making`);
      await page.locator(".pv-example__stage textarea").waitFor();
      const { file, sheets } = await page.evaluate(async (path) => {
        const page = (await import(path)) as {
          readonly show: () => Promise<Proposal>;
        };
        return page.show();
      }, `/@fs${pageOfTheTool}`);
      const drawing = page.locator("#effect [data-field=name]").first();
      await drawing.waitFor();
      await page.evaluate(() => document.fonts.ready);
      const chart = page
        .locator("#effect div:has(> div > strong > [data-field=name])")
        .last();
      const box = await chart.boundingBox();
      if (box === null) throw new Error(`${language}: the chart is not there`);
      const font = fontOf(language);
      const [pdf, pptx, docx] = await Promise.all([
        page.pdf({ width: "1280px", height: "720px", printBackground: true }),
        slidesOf(sheets, font),
        chart
          .screenshot()
          .then((data) =>
            paperOf(sheets, font, { data, ratio: box.width / box.height }),
          ),
      ]);
      await Promise.all(
        Object.entries({ pdf, pptx, docx }).map(([kind, data]) =>
          writeFile(join(target, `${file}.${kind}`), data),
        ),
      );
      console.log(file, pdf.length, pptx.length, docx.length);
      await page.close();
    }),
  );
} finally {
  await Promise.all([browser.close(), server.close()]);
}
