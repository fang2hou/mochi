import { pageCode } from "./page-code";

export const chatCode = pageCode(
  () => import("./chat-page"),
  "chat",
  "chat-expenses",
  "chat-supplier",
  "chat-trip",
  "chat-meeting",
  "chat-shopping",
  "chat-proposal",
);
