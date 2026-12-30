/** The dist-tag of npm a version stands under: `alpha` for 0.0.2-alpha.1, `latest` for 0.0.2. */
export const distTagOf = (version: string) =>
  /-([a-z]+)/i.exec(version)?.[1] ?? "latest";

const isNumber = (part: string) => /^\d+$/.test(part);

function orderOf(one: string | undefined, other: string | undefined): number {
  if (one === other) return 0;
  if (one === undefined) return -1;
  if (other === undefined) return 1;
  if (isNumber(one) && isNumber(other)) return Number(one) - Number(other);
  if (isNumber(one) !== isNumber(other)) return isNumber(one) ? -1 : 1;
  return one < other ? -1 : 1;
}

function firstDifference(one: string, other: string): number {
  const [ours, theirs] = [one.split("."), other.split(".")];
  for (let at = 0; at < Math.max(ours.length, theirs.length); at += 1) {
    const order = orderOf(ours[at], theirs[at]);
    if (order !== 0) return order;
  }
  return 0;
}

/** Whether a version comes before another by the rules of semver, where a test version precedes its stable one. */
export function isEarlier(version: string, other: string): boolean {
  const [[ours = "", ourTest], [theirs = "", theirTest]] = [
    version.split(/-(.*)/),
    other.split(/-(.*)/),
  ];
  const order = firstDifference(ours, theirs);
  if (order !== 0) return order < 0;
  if (ourTest === undefined) return false;
  return theirTest === undefined || firstDifference(ourTest, theirTest) < 0;
}
