import { Fragment, type ReactNode } from "react";
import { brand } from "../../tooling/brand";
import { useLanguage } from "./language";
import { BrandWord } from "./mark";
import { clausesOf, piecesOf } from "./word-joints";
import "./jointed-text.css";

const aroundName = new RegExp(`(\\S*${brand.name}\\S*)`);

// What stands without a space at the name stays in one line with it: beside a picture a line could break.
function branded(piece: string): ReactNode {
  return piece.split(aroundName).map((part, index) => {
    const [before, after] = part.split(brand.name);
    return after === undefined ? (
      part
    ) : (
      <span key={index} className="pv-jointed__name">
        {before}
        <BrandWord />
        {after}
      </span>
    );
  });
}

interface JointedTextProps {
  readonly text: string;
  // The name of the library is drawn as in the head.
  readonly hasBrand?: boolean;
}

// A short text in balanced lines. It breaks between its clauses first and then between its words alone, also where the
// browser does not know them.
export function JointedText({ text, hasBrand = false }: JointedTextProps) {
  const language = useLanguage();
  return (
    <span className="pv-jointed">
      {clausesOf(text).map((clause, place) => (
        <Fragment key={place}>
          <span className="pv-jointed__clause">
            {piecesOf(clause.trimEnd(), language).map((piece, index) => (
              <Fragment key={index}>
                {index > 0 && <wbr />}
                {hasBrand ? branded(piece) : piece}
              </Fragment>
            ))}
          </span>
          {clause.endsWith(" ") && " "}
        </Fragment>
      ))}
    </span>
  );
}
