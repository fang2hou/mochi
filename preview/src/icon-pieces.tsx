import type { LucideIcon } from "lucide-react";
import "./icon-pieces.css";

interface IconPiecesProps {
  readonly icon: LucideIcon;
  readonly size: number;
  // How many strokes it has, four at most.
  readonly pieces: 2 | 3 | 4;
}

// An icon whose strokes move one by one. A browser paints a picture anew in which something moves, so each stroke is a
// picture of its own, in the order of the icon.
export function IconPieces({ icon: Glyph, size, pieces }: IconPiecesProps) {
  return (
    <span className="pv-pieces" style={{ width: size, height: size }}>
      {Array.from({ length: pieces }, (_, index) => (
        <Glyph key={index} aria-hidden size={size} />
      ))}
    </span>
  );
}
