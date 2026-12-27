import { Fragment } from "react";
import { useLanguage } from "./language";
import { phrasesOf } from "./word-joints";
import "./phrased-text.css";

// Running text that fills its lines and breaks between phrases alone, also where the browser does not know them.
export function PhrasedText({ text }: { readonly text: string }) {
  const language = useLanguage();
  return (
    <span className="pv-phrased">
      {phrasesOf(text, language).map((piece, place) => (
        <Fragment key={place}>
          {place > 0 && <wbr />}
          {piece}
        </Fragment>
      ))}
    </span>
  );
}
