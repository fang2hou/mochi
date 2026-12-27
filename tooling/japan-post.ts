import type {
  AddressFileTown,
  AddressIndexPlace,
  AddressSpecial,
} from "../registry/ui/address-files";

// What Japan Post writes into the town column of its postal codes, taken apart: a town, a part of a town, a floor of a
// building, or a remark about the whole city.

const regions: readonly (readonly [string, string])[] = [
  ["北海道・東北", "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県"],
  ["関東", "茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県"],
  ["中部", "新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県"],
  ["近畿", "三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県"],
  ["中国", "鳥取県 島根県 岡山県 広島県 山口県"],
  ["四国", "徳島県 香川県 愛媛県 高知県"],
  ["九州・沖縄", "福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県"],
];

const regionOf = (prefecture: string) =>
  regions.find(([, names]) => names.split(" ").includes(prefecture))?.[0];

const narrow = (text: string) =>
  text
    .replace(/[！-～]/g, (each) =>
      String.fromCharCode(each.charCodeAt(0) - 0xfee0),
    )
    .replaceAll("−", "-")
    .replaceAll("~", "〜");

const hiragana = (text: string) =>
  narrow(text).replace(/[ァ-ヶ]/g, (kana) =>
    String.fromCharCode(kana.charCodeAt(0) - 0x60),
  );

export interface TownLine {
  readonly kind: "town" | "city" | "floor";
  // Of a floor: the town and the building in one, as the file has them.
  readonly name: string;
  readonly reading: string;
  // Which part of the town, or which floor.
  readonly note: string;
  readonly leavesOutBuildings?: boolean;
}

const longestNote = 40;

function shortened(note: string): string {
  if (note.length <= longestNote) return note;
  const cut = note.lastIndexOf("、", longestNote);
  return `${note.slice(0, cut > 0 ? cut : longestNote)}など`;
}

function noteOf(raw: string): string {
  if (raw === "丁目") return "丁目のある番地";
  if (raw === "番地") return "丁目のない番地";
  return shortened(narrow(raw.replace(/「[^」]*」/g, "")));
}

// The lots of Iwate, 種市第１５地割〜第２１地割 or 穴明２２地割、穴明２３地割: the town and a part of it.
function lotsOf(town: string): { name: string; lots: string } {
  const found = /^(.+?)(第?[０-９]+地割.*)$/.exec(town);
  if (found === null) return { name: town, lots: "" };
  const [, name = town, lots = ""] = found;
  return { name, lots: narrow(lots.replaceAll(name, "")) };
}

export function readTown(town: string, kana: string, city: string): TownLine {
  const open = town.indexOf("（");
  const head = open === -1 ? town : town.slice(0, open);
  const bracket = open === -1 ? "" : town.slice(open + 1, -1);
  const reading = hiragana(kana.split("（")[0] ?? "");
  const nothing = { kind: "city", name: "", reading: "" } as const;
  if (head === "以下に掲載がない場合") return { ...nothing, note: "その他" };
  const direct = /の次に(.*)番地(以降)?がくる場合$/.exec(head);
  if (direct !== null)
    return {
      ...nothing,
      note:
        direct[1] === ""
          ? "町名のない番地"
          : narrow(`${direct[1]}番地${direct[2] ?? ""}`),
    };
  if (
    head.endsWith("一円") &&
    city.endsWith(head.slice(0, -2)) &&
    head !== "一円"
  )
    return { ...nothing, note: "" };
  const floor = /^(.*?)([０-９]+階|地階・階層不明)$/.exec(bracket);
  if (floor !== null) {
    const wing = (floor[1] ?? "").replaceAll("）（", "");
    const height = floor[2]?.startsWith("地階") ? "" : narrow(floor[2] ?? "");
    return { kind: "floor", name: narrow(head) + wing, reading, note: height };
  }
  const { name, lots } = lotsOf(head);
  const leavesOutBuildings = bracket === "次のビルを除く";
  return {
    kind: "town",
    name: narrow(name),
    reading: hiragana(kana.split("（")[0] ?? "").replace(
      /だい?\d+ちわり.*$/,
      "",
    ),
    note: leavesOutBuildings ? "" : lots || noteOf(bracket),
    leavesOutBuildings,
  };
}

interface Codes {
  readonly reading: string;
  readonly codes: Map<string, string>;
}

const add = (codes: Map<string, string>, code: string, note: string) => {
  const before = codes.get(code);
  codes.set(
    code,
    before === undefined || before === note || before === ""
      ? (before ?? note)
      : shortened(`${before}、${note}`),
  );
};

// Remarks matter only where one has to choose by them.
function postalCodeOf(codes: ReadonlyMap<string, string>) {
  const [first] = codes;
  if (codes.size <= 1) return first?.[0];
  return [...codes].map(
    ([code, note]) => [code, note === "" ? "その他" : note] as const,
  );
}

const bigCity = /^(.+?市)(.+区)$/;

interface City {
  readonly reading: string;
  readonly own: Map<string, string>;
  readonly towns: Map<string, Codes>;
  readonly floors: { readonly code: string; readonly line: TownLine }[];
  readonly bases: Set<string>;
}

export interface Prefecture {
  readonly id: string;
  readonly index: AddressIndexPlace;
  readonly towns: Readonly<Record<string, readonly AddressFileTown[]>>;
  readonly specials: readonly AddressSpecial[];
}

const bySound = (
  [, one]: AddressFileTown,
  [, other]: AddressFileTown,
): number => (one < other ? -1 : one > other ? 1 : 0);

const keyOfCity = (city: string) => city.replace(bigCity, "$1 $2");

// 北１条西 in one file is 北一条西 in the other, and 大字 is left out in one of them.
const kanjiDigits = "〇一二三四五六七八九";
const loose = (name: string) =>
  narrow(name)
    .replace(/^大字/, "")
    .replaceAll("ヶ", "ケ")
    .replace(/[一二三四五六七八九]?十[一二三四五六七八九]?/g, (each) => {
      const [tens = "", ones = ""] = each.split("十");
      return String(
        (tens === "" ? 1 : kanjiDigits.indexOf(tens)) * 10 +
          (ones === "" ? 0 : kanjiDigits.indexOf(ones)),
      );
    })
    .replace(/[〇一二三四五六七八九]/g, (each) =>
      String(kanjiDigits.indexOf(each)),
    );

const officeNumber =
  /^(?:字[^0-9]+)?(?:[甲乙丙丁]\s*)?\d+(?:(?:丁目|番地の?|番|号|-|の)\s*\d*)*/;
const officeBox = /[（(]([^（()）]*私書箱[^（()）]*)[）)]/;

// The number alone. What the building or the company is called stays out.
export function readOffice(place: string): readonly [string, string] {
  const written = narrow(place);
  return [
    officeNumber.exec(written)?.[0] ?? "",
    officeBox.exec(written)?.[1] ?? "",
  ];
}

export function prefecturesOf(
  codeRows: readonly (readonly string[])[],
  officeRows: readonly (readonly string[])[],
): readonly Prefecture[] {
  const all = new Map<
    string,
    {
      readonly id: string;
      readonly reading: string;
      readonly cities: Map<string, City>;
      readonly specials: AddressSpecial[];
      readonly begins: Set<string>;
    }
  >();
  for (const row of codeRows) {
    const [area = "", , code = "", kana = "", cityKana = "", townKana = ""] =
      row;
    const [prefecture = "", city = "", town = ""] = row.slice(6);
    const known = all.get(prefecture) ?? {
      id: area.slice(0, 2),
      reading: hiragana(kana),
      cities: new Map<string, City>(),
      specials: [],
      begins: new Set<string>(),
    };
    all.set(prefecture, known);
    known.begins.add(code.slice(0, 3));
    const at: City = known.cities.get(city) ?? {
      reading: hiragana(cityKana),
      own: new Map(),
      towns: new Map(),
      floors: [],
      bases: new Set(),
    };
    known.cities.set(city, at);
    const line = readTown(town, townKana, city);
    if (line.kind === "city") add(at.own, code, line.note);
    else if (line.kind === "floor") at.floors.push({ code, line });
    else {
      if (line.leavesOutBuildings) at.bases.add(line.name);
      const readings = line.reading.split("、");
      // 井道、奥井道、内井道 are three towns with one code.
      for (const [index, each] of line.name.split("、").entries()) {
        const same = at.towns.get(each) ?? {
          reading: readings[index] ?? "",
          codes: new Map<string, string>(),
        };
        at.towns.set(each, same);
        add(same.codes, code, line.note);
      }
    }
  }

  for (const known of all.values())
    for (const [name, { floors, towns, bases }] of known.cities)
      for (const { code, line } of floors) {
        const longest = (names: Iterable<string>) =>
          [...names]
            .filter((each) => line.name.startsWith(each))
            .toSorted((one, other) => other.length - one.length)[0];
        const town = longest(bases) ?? longest(towns.keys()) ?? "";
        known.specials.push([
          code,
          keyOfCity(name),
          town,
          "",
          `${line.name.slice(town.length)}${/[A-Za-z0-9]$/.test(line.name) ? " " : ""}${line.note}`.trim(),
        ]);
      }

  for (const row of officeRows) {
    const [prefecture = "", city = "", town = "", place = "", code = ""] =
      row.slice(3);
    const known = all.get(prefecture);
    if (known === undefined) continue;
    known.begins.add(code.slice(0, 3));
    const names = [...(known.cities.get(city)?.towns.keys() ?? [])];
    const name =
      names.find((each) => each === narrow(town)) ??
      names.find((each) => loose(each) === loose(town)) ??
      narrow(town);
    const [street, box] = readOffice(place);
    known.specials.push([
      code,
      keyOfCity(city),
      name,
      street,
      ...(box === "" ? [] : [box]),
    ] as unknown as AddressSpecial);
  }

  return [...all].map(([name, { id, reading, cities, specials, begins }]) => {
    const towns: Record<string, readonly AddressFileTown[]> = {};
    const children: AddressIndexPlace[] = [];
    const big = new Map<string, AddressIndexPlace[]>();
    for (const [city, at] of cities) {
      const list = [...at.towns]
        .map(([town, { reading: said, codes }]): AddressFileTown => [
          town,
          said,
          postalCodeOf(codes) ?? "",
        ])
        .toSorted(bySound);
      if (list.length > 0) towns[keyOfCity(city)] = list;
      const [, whole, ward] = bigCity.exec(city) ?? [];
      const own = {
        reading: at.reading,
        ...(at.own.size > 0 && { postalCode: postalCodeOf(at.own) }),
        ...(list.length === 0 && { isLast: true }),
      };
      if (whole === undefined || ward === undefined) {
        children.push({ name: city, ...own });
        continue;
      }
      const wards = big.get(whole);
      if (wards !== undefined) wards.push({ name: ward, ...own });
      else {
        const started: AddressIndexPlace[] = [{ name: ward, ...own }];
        big.set(whole, started);
        children.push({ name: whole, reading: "", children: started });
      }
    }
    return {
      id,
      index: {
        name,
        reading,
        group: regionOf(name),
        id,
        codes: [...begins].toSorted().join(" "),
        children: children.map((city) =>
          city.children === undefined ? city : withReadings(city),
        ),
      },
      towns,
      specials: specials.toSorted(([one], [other]) => (one < other ? -1 : 1)),
    };
  });
}

// さっぽろしちゅうおうく holds the readings of both; the city is what all its wards begin with.
function withReadings(city: AddressIndexPlace): AddressIndexPlace {
  const wards = city.children ?? [];
  const [first = "", ...others] = wards.map(({ reading }) => reading);
  let length = first.length;
  for (const other of others)
    while (!other.startsWith(first.slice(0, length))) length--;
  const reading = first.slice(0, first.lastIndexOf("し", length - 1) + 1);
  return {
    ...city,
    reading,
    children: wards.map((ward) => ({
      ...ward,
      reading: ward.reading.slice(reading.length),
    })),
  };
}
