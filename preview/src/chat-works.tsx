import type { ComponentType } from "react";
import type { Figures, Work } from "./chat-script";
import { ExpenseClaim } from "./expense-claim";
import { MeetingAnswers } from "./meeting-answers";
import { MeetingTime } from "./meeting-time";
import { ShoppingFind } from "./shopping-find";
import { ShoppingOrder } from "./shopping-order";
import { ShoppingParcel, ShoppingRedirect } from "./shopping-parcel";
import { ProposalDraft } from "./proposal-draft";
import { ProposalMaterial } from "./proposal-material";
import { ProposalRecording } from "./proposal-recording";
import { SupplierForm } from "./supplier-form";
import { TripBookings } from "./trip-bookings";
import { TripPlan } from "./trip-plan";

export interface WorkProps {
  readonly work: Work;
  // What it gave to `onKeep`, after a visit to another conversation.
  readonly kept: unknown;
  readonly onKeep: (kept: unknown) => void;
  readonly delivered: boolean;
  // Nothing has been said after it, so what it shows is how things are now.
  readonly isLast: boolean;
  readonly onDeliver: (script: string, figures: Figures) => void;
}

export const works: Readonly<Record<Work["kind"], ComponentType<WorkProps>>> = {
  expenses: ExpenseClaim,
  supplier: SupplierForm,
  trip: TripPlan,
  bookings: TripBookings,
  meeting: MeetingTime,
  answers: MeetingAnswers,
  shopping: ShoppingFind,
  order: ShoppingOrder,
  parcel: ShoppingParcel,
  redirect: ShoppingRedirect,
  material: ProposalMaterial,
  recording: ProposalRecording,
  proposal: ProposalDraft,
};
