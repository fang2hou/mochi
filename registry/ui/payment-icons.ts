import { createLucideIcon } from "lucide-react";

// The signs of what has no brand of its own among the ways to pay and what one pays or saves with.

export {
  CalendarClock as PayLaterIcon,
  HandCoins as CashOnDeliveryIcon,
  IdCard as MemberCardIcon,
  Landmark as BankTransferIcon,
  Nfc as ContactlessIcon,
  Smartphone as PhoneBillIcon,
  Store as ConvenienceStoreIcon,
  TicketCheck as RedeemCodeIcon,
  WalletMinimal as WalletIcon,
} from "lucide-react";

export const GiftCardIcon = createLucideIcon("gift-card", [
  ["rect", { key: "card", x: "2", y: "8", width: "20", height: "12", rx: "2" }],
  ["path", { key: "ribbon", d: "M9 8v12M2 13.5h20" }],
  [
    "path",
    {
      key: "bow",
      d: "M9 8C8.2 5.4 6.9 4 5.5 4a2 2 0 0 0 0 4ZM9 8c.8-2.6 2.1-4 3.5-4a2 2 0 0 1 0 4Z",
    },
  ],
]);
