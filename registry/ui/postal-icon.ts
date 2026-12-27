import { createLucideIcon } from "lucide-react";

// 〒 on Lucide's grid and with its stroke, so `Icon` draws it like any other.
export const PostalIcon = createLucideIcon("postal", [
  ["path", { key: "bars", d: "M3 4.5h18M3 11h18" }],
  ["path", { key: "stem", d: "M12 11v10" }],
]);
