export interface PlexFont {
  readonly sheet: string;
  readonly package: string;
  readonly folder: string;
  readonly filePrefix: string;
  readonly family: string;
  readonly metrics: readonly string[];
  /** Whether the preview speaks the language and needs the files. */
  readonly inPreview: boolean;
}

// Text is the regular weight made a little stronger, for small sizes; the other scripts are made to match it.
export const plexWeights = { Text: 400, Medium: 500, Bold: 700 } as const;

const line = [
  "ascent-override: 107.5%",
  "descent-override: 32%",
  "line-gap-override: 9%",
];

// Every font has the line of M PLUS 1p (1.075 above, 0.32 below, 0.09 between), so a box keeps its height and baseline in every language.
// Hangul is drawn on a smaller body: 104.6% brings its capitals to the height of the others, and the browser scales the line with it.
export const plexFonts: readonly PlexFont[] = [
  {
    sheet: "fonts-zh.css",
    package: "@ibm/plex-sans-sc",
    folder: "ibm-plex-sans-sc",
    filePrefix: "IBMPlexSansSC",
    family: "IBM Plex Sans SC",
    metrics: line,
    inPreview: true,
  },
  {
    sheet: "fonts-zh-hant.css",
    package: "@ibm/plex-sans-tc",
    folder: "ibm-plex-sans-tc",
    filePrefix: "IBMPlexSansTC",
    family: "IBM Plex Sans TC",
    metrics: line,
    inPreview: false,
  },
  {
    sheet: "fonts-ko.css",
    package: "@ibm/plex-sans-kr",
    folder: "ibm-plex-sans-kr",
    filePrefix: "IBMPlexSansKR",
    family: "IBM Plex Sans KR",
    metrics: [
      "size-adjust: 104.6%",
      "ascent-override: 102.77%",
      "descent-override: 30.59%",
      "line-gap-override: 8.6%",
    ],
    inPreview: true,
  },
];
