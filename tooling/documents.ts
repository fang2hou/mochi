import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  LevelFormat,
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
import type { Block, Box, Look, Proposal } from "./document-sheets";

// Writes the files that the example `document-making` hands out, from its own texts.

const target = join(import.meta.dir, "../preview/public/documents");
const pageOfTheTool = join(
  import.meta.dir,
  "../preview/src/documents-page.tsx",
);

// What Office has on every computer of that language.
const fonts: Readonly<Record<string, string>> = {
  ja: "Yu Gothic",
  zh: "Microsoft YaHei",
  "zh-Hant": "Microsoft JhengHei",
  ko: "Malgun Gothic",
};
const fontOf = (language: string) => fonts[language] ?? "Arial";

// Office writes a colour without its sign.
const inkOf = ({ ink }: Look) =>
  Object.fromEntries(
    Object.entries(ink).map(([name, colour]) => [name, colour.slice(1)]),
  ) as Look["ink"];

const slideWidth = 13.333;

async function slidesOf(
  { sheets, look, boxes }: Proposal,
  font: string,
): Promise<Buffer> {
  const ink = inkOf(look);
  const { corners, sizes } = look;
  const inches = (pixels: number) => (pixels / look.width) * slideWidth;
  const points = (pixels: number) => inches(pixels) * 72;
  const deck = new PptxGenJS();
  deck.layout = "LAYOUT_WIDE";
  deck.title = sheets[0]?.title ?? "";
  deck.theme = { headFontFace: font, bodyFontFace: font };

  const at = ({ x, y, w, h }: Box) => ({
    x: inches(x),
    y: inches(y),
    w: inches(w),
    h: inches(h),
  });
  const words = (size: keyof Look["sizes"], color: string, bold = false) => ({
    fontFace: font,
    fontSize: Math.round(points(sizes[size]) * 2) / 2,
    color,
    bold,
    margin: 0,
  });
  // A corner has its size whatever the size of the shape; without one the shape would take that of PowerPoint.
  const round = (radius: number) =>
    radius > 0
      ? { shape: "roundRect" as const, rectRadius: inches(radius) }
      : { shape: "rect" as const };
  const ground = (
    slide: PptxGenJS.Slide,
    box: Box,
    radius: number,
    look: Pick<PptxGenJS.ShapeProps, "fill" | "line">,
  ) => {
    const { shape, ...corner } = round(radius);
    slide.addShape(shape, { ...at(box), ...corner, ...look });
  };
  const line = (slide: PptxGenJS.Slide, box: Omit<Box, "h">, color: string) =>
    slide.addShape("line", {
      ...at({ ...box, h: 0 }),
      line: { color, width: 0.75 },
    });
  const columnsOf = (box: Box, count: number, gap: number) => {
    const w = (box.w - gap * (count - 1)) / count;
    return Array.from({ length: count }, (_, index) => ({
      ...box,
      x: box.x + index * (w + gap),
      w,
    }));
  };
  const card = (
    slide: PptxGenJS.Slide,
    box: Box,
    text: PptxGenJS.TextProps[],
  ) =>
    slide.addText(text, {
      ...at(box),
      ...round(corners.inside),
      fill: { color: ink.panel },
      margin: points(16),
      valign: "top",
    });

  const draw = (slide: PptxGenJS.Slide, block: Block, box: Box) => {
    switch (block.kind) {
      case "text":
        slide.addText(block.text, {
          ...at(box),
          ...words("body", ink.text),
          valign: "top",
          lineSpacingMultiple: 1.2,
        });
        return;
      case "figures":
        columnsOf(box, block.items.length, 12).forEach((column, index) => {
          const item = block.items[index];
          if (item === undefined) return;
          card(slide, column, [
            { text: item.value, options: words("figure", ink.strong, true) },
            {
              text: ` ${item.unit}`,
              options: { ...words("note", ink.strong, true), breakLine: true },
            },
            { text: item.label, options: words("label", ink.quiet) },
          ]);
        });
        return;
      case "list":
        if (block.look === "points") {
          ground(slide, box, corners.inside, { fill: { color: ink.panel } });
          const height = (box.h - 12) / block.items.length;
          block.items.forEach(({ head }, index) => {
            const row = {
              x: box.x + 16,
              y: box.y + 6 + index * height,
              w: box.w - 32,
              h: height,
            };
            if (index > 0) line(slide, row, ink.line);
            slide.addText(String(index + 1), {
              ...at({ x: row.x, y: row.y + (height - 20) / 2, w: 20, h: 20 }),
              ...round(corners.tag),
              ...words("label", ink.strong, true),
              fill: { color: ink.tint },
              align: "center",
              valign: "middle",
            });
            slide.addText(head, {
              ...at({ ...row, x: row.x + 32, w: row.w - 32 }),
              ...words("body", ink.text),
              valign: "middle",
            });
          });
          return;
        }
        columnsOf(box, block.items.length, 12).forEach((column, index) => {
          const item = block.items[index];
          if (item === undefined) return;
          const { mark, head, body = "" } = item;
          const above = mark === undefined ? 0 : 30;
          if (mark !== undefined) {
            slide.addShape("ellipse", {
              ...at({ x: column.x, y: column.y + 4, w: 10, h: 10 }),
              fill: { color: ink.gold },
            });
            slide.addText(mark, {
              ...at({ ...column, x: column.x + 18, w: 40, h: 18 }),
              ...words("label", ink.strong, true),
              valign: "middle",
              wrap: false,
            });
            if (index < block.items.length - 1)
              line(
                slide,
                { x: column.x + 62, y: column.y + 9, w: column.w - 62 },
                ink.bar,
              );
          }
          card(slide, { ...column, y: column.y + above, h: column.h - above }, [
            {
              text: head,
              options: {
                ...words("body", ink.strong, true),
                breakLine: true,
                paraSpaceAfter: points(4),
              },
            },
            { text: body, options: words("note", ink.text) },
          ]);
        });
        return;
      case "table": {
        // A table has square cells: its line and the ground of the last column are shapes behind it.
        const count = block.rows[0]?.length ?? 1;
        const inner = {
          x: box.x + 4,
          y: box.y + 4,
          w: box.w - 8,
          h: box.h - 8,
        };
        const w = inner.w / count;
        ground(slide, box, corners.inside, {
          line: { color: ink.line, width: 0.75 },
        });
        ground(
          slide,
          { ...inner, x: inner.x + w * (count - 1), w },
          Math.max(corners.inside - 4, 0),
          { fill: { color: ink.tint } },
        );
        const none = { type: "none" as const };
        slide.addTable(
          block.rows.map((row, index) =>
            row.map((text, column) => ({
              text,
              options: {
                ...words(
                  "note",
                  ink.strong,
                  index === 0 || column === 0 || column === count - 1,
                ),
                margin: [0, inches(12), 0, inches(12)] as [
                  number,
                  number,
                  number,
                  number,
                ],
                valign: "middle" as const,
                border: [
                  none,
                  none,
                  index === block.rows.length - 1
                    ? none
                    : { type: "solid" as const, pt: 0.75, color: ink.line },
                  none,
                ] as [
                  PptxGenJS.BorderProps,
                  PptxGenJS.BorderProps,
                  PptxGenJS.BorderProps,
                  PptxGenJS.BorderProps,
                ],
              },
            })),
          ),
          {
            x: inches(inner.x),
            y: inches(inner.y),
            w: inches(inner.w),
            colW: block.rows[0]?.map(() => inches(w)) ?? [],
            rowH: inches(inner.h / block.rows.length),
          },
        );
        return;
      }
      case "chart":
        ground(slide, box, corners.inside, { fill: { color: ink.panel } });
        slide.addText(
          [
            { text: block.name, options: words("note", ink.strong, true) },
            { text: `  ${block.unit}`, options: words("label", ink.quiet) },
          ],
          {
            ...at({ x: box.x + 16, y: box.y + 16, w: box.w - 32, h: 20 }),
            margin: 0,
            valign: "middle",
          },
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
            ...at({
              x: box.x + 10,
              y: box.y + 38,
              w: box.w - 20,
              h: box.h - 46,
            }),
            chartColors: block.values.map((_, index) =>
              index === block.values.length - 1 ? ink.gold : ink.bar,
            ),
            barGapWidthPct: 60,
            valAxisHidden: true,
            valAxisMinVal: 0,
            valGridLine: { style: "none" },
            catGridLine: { style: "none" },
            catAxisLineColor: ink.bar,
            catAxisLabelColor: ink.quiet,
            catAxisLabelFontFace: font,
            catAxisLabelFontSize: points(sizes.label),
            showValue: true,
            dataLabelColor: ink.strong,
            dataLabelFontFace: font,
            dataLabelFontSize: points(sizes.label),
            dataLabelPosition: "outEnd",
            showLegend: false,
          },
        );
    }
  };

  for (const sheet of sheets) {
    const slide = deck.addSlide();
    slide.background = { color: ink.ground };
    const boxOf = (name: string): Box => {
      const box = boxes[`${sheet.id} ${name}`];
      if (box === undefined) throw new Error(`${sheet.id}: no ${name}`);
      return box;
    };
    const isCover = sheet.id === "cover";
    if (isCover) {
      const lead = boxOf("lead");
      ground(
        slide,
        { x: 8, y: 8, w: look.width - 16, h: lead.y + lead.h + 28 - 8 },
        corners.inside,
        { fill: { color: ink.deep } },
      );
    }
    const title = boxOf("title");
    slide.addText(sheet.title, {
      ...at(title),
      ...words(
        isCover ? "cover" : "title",
        isCover ? ink.ground : ink.strong,
        true,
      ),
      valign: isCover ? "bottom" : "middle",
    });
    for (const block of sheet.blocks) {
      const box = boxOf(block.id);
      if (isCover && block.kind === "text")
        slide.addText(block.text, {
          ...at(box),
          ...words("body", block.id === "lead" ? ink.ground : ink.text),
          valign: "middle",
        });
      else draw(slide, block, box);
    }
  }
  return (await deck.write({ outputType: "nodebuffer" })) as Buffer;
}

async function paperOf(
  { sheets, look }: Proposal,
  font: string,
  chart: { readonly data: Buffer; readonly ratio: number },
) {
  const ink = inkOf(look);
  // Word counts in halves of a point, and the letters of a letter are smaller than those of a slide.
  const halves = (size: keyof Look["sizes"]) =>
    Math.round(look.sizes[size] * 1.5);
  const run = (text: string, options: IRunOptions = {}) =>
    new TextRun({ text, ...options });
  const none = { style: BorderStyle.NONE, size: 0, color: "auto" };
  const noBorders = { top: none, bottom: none, left: none, right: none };
  const hairline = (color: string) => ({
    style: BorderStyle.SINGLE,
    size: 4,
    color,
  });
  const full = 9638;
  // Cells on a quiet ground, with a line of the paper between them.
  const columns = (
    cells: readonly (readonly Paragraph[])[],
    fill: string | undefined,
  ) => {
    const each = Math.floor(full / cells.length);
    const gap = { style: BorderStyle.SINGLE, size: 48, color: ink.ground };
    return new Table({
      width: { size: full, type: WidthType.DXA },
      columnWidths: cells.map(() => each),
      layout: TableLayoutType.FIXED,
      borders: { ...noBorders, insideHorizontal: none, insideVertical: none },
      rows: [
        new TableRow({
          cantSplit: true,
          children: cells.map(
            (children, index) =>
              new TableCell({
                width: { size: each, type: WidthType.DXA },
                borders: {
                  ...noBorders,
                  ...(fill !== undefined && {
                    left: index === 0 ? none : gap,
                    right: index === cells.length - 1 ? none : gap,
                  }),
                },
                ...(fill !== undefined && {
                  shading: { type: ShadingType.CLEAR, color: "auto", fill },
                }),
                margins: { top: 180, bottom: 180, left: 200, right: 160 },
                children: [...children],
              }),
          ),
        }),
      ],
    });
  };
  const small = (text: string) =>
    new Paragraph({
      children: [run(text, { size: halves("label"), color: ink.quiet })],
    });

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
                  run(value, {
                    size: halves("figure"),
                    bold: true,
                    color: ink.strong,
                  }),
                  run(` ${unit}`, { bold: true, color: ink.strong }),
                ],
              }),
              small(label),
            ]),
            ink.panel,
          ),
        ];
      case "list":
        return block.look === "points"
          ? block.items.map(
              ({ head }) =>
                new Paragraph({
                  numbering: { reference: "points", level: 0 },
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
                    children: [run(body ?? "", { size: halves("note") })],
                  }),
                ]),
                ink.panel,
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
                          bottom: hairline(ink.line),
                          ...(at === 0 && { top: hairline(ink.line) }),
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
                                size: halves("note"),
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
                  fill: ink.deep,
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
      numbering: {
        config: [
          {
            reference: "points",
            levels: [
              {
                level: 0,
                format: LevelFormat.DECIMAL,
                text: "%1",
                alignment: AlignmentType.LEFT,
                style: {
                  run: { bold: true, color: ink.strong },
                  paragraph: { indent: { left: 400, hanging: 400 } },
                },
              },
            ],
          },
        ],
      },
      styles: {
        default: {
          document: {
            run: { font, size: halves("body"), color: ink.text },
            paragraph: { spacing: { line: 320 } },
          },
          title: {
            run: { font, size: halves("cover"), bold: true, color: ink.ground },
            paragraph: { spacing: { after: 160, line: 300 } },
          },
          heading1: {
            run: { font, size: halves("title"), bold: true, color: ink.strong },
          },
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
      const proposal = await page.evaluate(async (path) => {
        const page = (await import(path)) as {
          readonly show: () => Promise<Proposal>;
        };
        return page.show();
      }, `/@fs${pageOfTheTool}`);
      const { file } = proposal;
      const chart = page.locator("[data-chart]");
      const box = await chart.boundingBox();
      if (box === null) throw new Error(`${language}: the chart is not there`);
      const font = fontOf(language);
      const [pdf, pptx, docx] = await Promise.all([
        page.pdf({ width: "1280px", height: "720px", printBackground: true }),
        slidesOf(proposal, font),
        chart
          .screenshot()
          .then((data) =>
            paperOf(proposal, font, { data, ratio: box.width / box.height }),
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
