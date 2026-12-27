import {
  CalendarSearch,
  ClipboardList,
  FilePenLine,
  Luggage,
  type LucideIcon,
  ReceiptText,
  ShoppingBag,
} from "lucide-react";
import type { Script } from "./chat-script";
import { expenseTexts } from "./expense-texts";
import { type SiteLanguage, type Texts, textsIn } from "./language";
import { meetingTexts } from "./meeting-texts";
import { shoppingTexts } from "./shopping-texts";
import { proposalTexts } from "./proposal-texts";
import { supplierTexts } from "./supplier-texts";
import { tripTexts } from "./trip-texts";

export interface SceneTexts {
  readonly title: string;
  // What it shows, in one sentence.
  readonly note: string;
  // The request it begins with, one of `scripts`.
  readonly ask: string;
  readonly scripts: Readonly<Record<string, Script>>;
}

// A piece of work one can play through, from the request to the result.
export interface ChatScene extends SceneTexts {
  readonly id: string;
  readonly icon: LucideIcon;
}

const scene =
  (id: string, icon: LucideIcon, texts: Texts<SceneTexts>) =>
  (language: SiteLanguage): ChatScene => ({
    ...textsIn(texts, language),
    id,
    icon,
  });

const scenes = [
  scene("shopping", ShoppingBag, shoppingTexts),
  scene("trip", Luggage, tripTexts),
  scene("meeting", CalendarSearch, meetingTexts),
  scene("proposal", FilePenLine, proposalTexts),
  scene("expenses", ReceiptText, expenseTexts),
  scene("supplier", ClipboardList, supplierTexts),
];

export const chatScenes = (language: SiteLanguage): readonly ChatScene[] =>
  scenes.map((each) => each(language));

export const scriptsOfScenes = (
  language: SiteLanguage,
): Readonly<Record<string, Script>> =>
  Object.fromEntries(
    chatScenes(language).flatMap(({ scripts }) => Object.entries(scripts)),
  );
