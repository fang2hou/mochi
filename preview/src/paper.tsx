import type { ReactNode } from "react";
import { DocumentPage } from "../../registry/ui/document-view";
import "./paper.css";

interface PaperProps {
  readonly shape: "sheet" | "slip";
  readonly heading: string;
  // Who has written it, above the heading on a sheet and in its place on a slip.
  readonly head: ReactNode;
  readonly foot: ReactNode;
  readonly children: ReactNode;
}

export function Paper({ shape, heading, head, foot, children }: PaperProps) {
  return (
    <DocumentPage shape={shape} className="pv-paper">
      <div className="pv-paper__head">{head}</div>
      <p className="pv-paper__heading">{heading}</p>
      {children}
      <div className="pv-paper__foot">{foot}</div>
      {shape === "slip" && <div className="pv-paper__code" aria-hidden />}
    </DocumentPage>
  );
}
