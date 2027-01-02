import type { CSSProperties } from "react";
import type { Demo } from "./demos";
import { usePurposes } from "./purposes";
import { fullRows, pairsAfterThree } from "./row-sums";
import { Tile } from "./tile";

// A row of tiles is divided into six, for three, two or one of them.
const spansOf = (rows: readonly number[]) =>
  rows.flatMap((tiles) => Array.from({ length: tiles }, () => 6 / tiles));

interface TilesProps {
  readonly demos: readonly Demo[];
  // Two in a row, each with a sentence.
  readonly large?: boolean;
}

export function Tiles({ demos, large = false }: TilesProps) {
  const { own } = usePurposes();
  const { length } = demos;
  const wide = spansOf(large ? pairsAfterThree(length) : fullRows(length, 3));
  const narrow = spansOf(fullRows(length, 2));
  return (
    <div className="pv-tiles" data-large={large || undefined}>
      {demos.map((demo, index) => (
        <Tile
          key={demo.name}
          demo={demo}
          note={large ? (own?.[demo.name]?.use ?? "") : undefined}
          style={
            {
              "--of-three": wide[index],
              "--of-two": narrow[index],
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
