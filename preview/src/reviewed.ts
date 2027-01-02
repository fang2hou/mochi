// The names of the screens the author of the kit has reviewed. Nobody else fills this list, and no agent does.
const reviewed: readonly string[] = [];

export const isReviewed = (screen: string) => reviewed.includes(screen);
