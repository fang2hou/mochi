import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    train: "Train du matin",
    from: "Paris",
    to: "Nantes",
    seat: "Place",
    seatValue: "12A, fenêtre",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/booking-card")>;
