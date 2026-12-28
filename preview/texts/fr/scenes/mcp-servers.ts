import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    search: "Rechercher des pages",
    remove: "Supprimer une page",
    always: "Accepter",
    ask: "Demander",
    never: "Refuser",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/mcp-servers")>;
