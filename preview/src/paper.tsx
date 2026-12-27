import { type ReactNode, use, createContext } from "react";
import { DocumentPage, DocumentPlace } from "../../registry/ui/document-view";
import "./paper.css";

// Where two readings of a value part, the print is damaged as the agent says: blurred on a scanned sheet, broken by a
// fold on a receipt.
const WornContext = createContext<Readonly<Record<string, readonly string[]>>>(
  {},
);

export const WornPrint = WornContext.Provider;

const partsAt = (one: string, other: string) =>
  [...one].findIndex((letter, at) => letter !== other[at]);

interface PrintedProps {
  readonly id: string;
  readonly children: string;
}

// A printed value that lights up.
export function Printed({ id, children }: PrintedProps) {
  const [one, other] = use(WornContext)[id] ?? [];
  const at =
    one === undefined || other === undefined || one.length !== other.length
      ? -1
      : partsAt(one, other);
  const words: ReactNode =
    at === -1 || children.length !== one?.length ? (
      children
    ) : (
      <>
        {children.slice(0, at)}
        <span className="pv-paper__worn">
          <span>{children[at]}</span>
        </span>
        {children.slice(at + 1)}
      </>
    );
  return <DocumentPlace id={id}>{words}</DocumentPlace>;
}

interface PaperProps {
  readonly shape: "sheet" | "slip";
  readonly heading: string;
  // Who has written it, above the heading on a sheet and in its place on a slip.
  readonly head: ReactNode;
  readonly foot: string;
  readonly children: ReactNode;
}

export function Paper({ shape, heading, head, foot, children }: PaperProps) {
  return (
    <DocumentPage shape={shape} className="pv-paper">
      <div className="pv-paper__head">{head}</div>
      <p className="pv-paper__heading">{heading}</p>
      {children}
      <p className="pv-paper__foot">{foot}</p>
      {shape === "slip" && <div className="pv-paper__code" aria-hidden />}
    </DocumentPage>
  );
}
