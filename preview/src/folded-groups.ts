export function foldedIn(text: string | undefined): readonly string[] {
  try {
    const kept: unknown = JSON.parse(text ?? "[]");
    return Array.isArray(kept)
      ? kept.filter((each): each is string => typeof each === "string")
      : [];
  } catch {
    return [];
  }
}

export const toggled = (
  folded: readonly string[],
  group: string,
): readonly string[] =>
  folded.includes(group)
    ? folded.filter((each) => each !== group)
    : [...folded, group];
