import type { ComponentType } from "react";
import type { Figures, Work } from "./chat-script";
import { ExpenseClaim } from "./expense-claim";
import { SupplierForm } from "./supplier-form";

export interface WorkProps {
  readonly work: Work;
  // What it gave to `onKeep`, after a visit to another conversation.
  readonly kept: unknown;
  readonly onKeep: (kept: unknown) => void;
  readonly delivered: boolean;
  readonly onDeliver: (script: string, figures: Figures) => void;
}

export const works: Readonly<Record<Work["kind"], ComponentType<WorkProps>>> = {
  expenses: ExpenseClaim,
  supplier: SupplierForm,
};
