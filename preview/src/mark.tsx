import {
  brand,
  mark,
  markSize,
  wordmark,
  type Piece,
} from "../../tooling/brand";
import "./mark.css";

// Mark, room and name as they stand in the head: 28, 8 and 18 px.
const unit = wordmark.height / 18;
const markInLine = 28 * unit;
const nameStart = markInLine + 8 * unit;

function Pieces({ pieces }: { readonly pieces: readonly Piece[] }) {
  return pieces.map(({ token, path }) => (
    <path key={path} d={path} style={{ fill: `var(${token})` }} />
  ));
}

interface MarkProps {
  readonly size?: number;
}

export function Mark({ size }: MarkProps) {
  return (
    <svg
      className="pv-mark"
      width={size}
      height={size}
      viewBox={`0 0 ${markSize} ${markSize}`}
      aria-hidden
    >
      <Pieces pieces={mark} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <svg
      className="pv-wordmark"
      viewBox={`0 0 ${wordmark.width} ${wordmark.height}`}
      role="img"
      aria-label={brand.name}
    >
      <path d={wordmark.path} />
    </svg>
  );
}

// The brand as a word of a line. It stands on the baseline by the letters of its name, and is copied and read as text.
export function BrandWord() {
  return (
    <>
      <span className="ui-beside-words">
        <span className="ui-spoken ui-content">{brand.name}</span>
      </span>
      <svg
        className="pv-brand-word"
        viewBox={`0 0 ${nameStart + wordmark.width} ${wordmark.height}`}
        aria-hidden
      >
        <g
          transform={`translate(0 ${(wordmark.height - markInLine) / 2}) scale(${markInLine / markSize})`}
        >
          <Pieces pieces={mark} />
        </g>
        <path d={wordmark.path} transform={`translate(${nameStart} 0)`} />
      </svg>
    </>
  );
}
